/**
 * The Academy (PRD "Training / Academy"): short guided lessons, each a scripted fight with steps the player
 * completes in order. Pure and deterministic like the rest of the sim: a lesson builds its Duel, flies the
 * enemy, may inject events at set times (a missile to defeat), and checks each step against the fight as it
 * stands, so the lessons are tested end to end without a browser (tests/academy.test.ts).
 */
import { makeState, pathAttitude, RONIN, WARDEN } from '../flight/model';
import { createDuel, type Duel, type DuelEvent } from './duel';
import { makeFighter, type Command } from './fighter';
import { isNotching, launchMissile } from './missile';
import { RONIN_SENSORS, trackLevel, WARDEN_SENSORS } from './sensors';
import { positionOf, velocityOf } from './vec';

export interface LessonContext {
  d: Duel;
  /** Holding the padlock this frame. */
  padlock: boolean;
  /** Every fight event since the last check. */
  events: readonly DuelEvent[];
}

export interface LessonStep {
  text: string; // what to do, shown on the HUD
  how: string; // the controls for it
  done: (c: LessonContext) => boolean;
}

export interface Lesson {
  id: string;
  title: string;
  summary: string;
  setup: (seed: number) => Duel;
  /** The enemy's controls each step (lessons script it). Absent: the AI flies the enemy (campaign missions). */
  enemy?: (d: Duel) => Command;
  /** Called after every simulation step: scripted events. */
  script?: (d: Duel) => void;
  /** Start with the radar off (the lesson asks to switch it on). */
  radarOff?: boolean;
  steps: LessonStep[];
  /** A reason the lesson failed, or null while it can still be completed. */
  failed?: (c: LessonContext) => string | null;
}

const FT = 0.3048;
const DEG = Math.PI / 180;
const cruise = (throttle = 0.6): Command => ({ input: { pitch: 0, roll: 0, throttle, assist: 'assisted' }, fire: false, radar: false });
const hit = (c: LessonContext, by: 'a' | 'b', type: DuelEvent['type']) => c.events.some((e) => e.type === type && 'by' in e && e.by === by);
const angleDiff = (a: number, b: number) => Math.abs(((a - b + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);

/** A duel with the player at the origin heading north and the enemy placed relative to it. */
function lessonDuel(seed: number, enemy: { ahead: number; side?: number; alt?: number; heading: number; speed: number }, opts: { dronesA?: number; alt?: number; speed?: number } = {}): Duel {
  const alt = opts.alt ?? 3000;
  const me = makeState({ x: 0, y: alt, z: 0, heading: 0, speed: opts.speed ?? 250 });
  const foe = makeState({ x: enemy.side ?? 0, y: enemy.alt ?? alt, z: -enemy.ahead, heading: enemy.heading, speed: enemy.speed });
  return createDuel(seed, makeFighter(me, WARDEN, WARDEN_SENSORS), makeFighter(foe, RONIN, RONIN_SENSORS), { dronesA: opts.dronesA ?? 0 });
}

export const LESSONS: Lesson[] = [
  {
    id: 'flight',
    title: 'Flight basics',
    summary: 'Climb, turn, pull G and level off.',
    setup: (seed) => lessonDuel(seed, { ahead: 90000, heading: 0, speed: 220 }, { alt: 2000 }),
    enemy: () => cruise(),
    steps: [
      { text: 'Climb to 12,000 ft', how: 'Pull back: S / ↓, or the stick toward you', done: (c) => c.d.a.state.y >= 12000 * FT },
      { text: 'Turn to heading 090 (east)', how: 'Roll right and pull: D / →, then S / ↓', done: (c) => angleDiff(pathAttitude(c.d.a.state).heading, 90 * DEG) < 8 * DEG },
      { text: 'Pull to 5 G', how: 'Roll into a turn and pull hard; watch the G on the HUD', done: (c) => c.d.a.state.gLoad >= 5 },
      { text: 'Level off: wings level, nose on the horizon', how: 'Let go of the stick, then small corrections', done: (c) => { const a = pathAttitude(c.d.a.state); return Math.abs(a.roll) < 8 * DEG && Math.abs(a.pitch) < 4 * DEG && Math.abs(c.d.a.state.gLoad - 1) < 0.3; } },
    ],
  },
  {
    id: 'guns',
    title: 'Padlock and guns',
    summary: 'Keep your eyes on the target and shoot it down with the gun.',
    setup: (seed) => lessonDuel(seed, { ahead: 1500, side: 150, heading: 0, speed: 200 }),
    enemy: () => cruise(0.45),
    steps: [
      { text: 'Lock your view on the target', how: 'Hold Space, or tap LOCK (padlock)', done: (c) => c.padlock && trackLevel(c.d.a.track) !== 'none' },
      { text: 'Put the pipper on him and fire', how: 'Hold F, FIRE or the trigger when the pipper (circle) covers him', done: (c) => hit(c, 'a', 'gun-hit') },
      { text: 'Shoot him down', how: 'Keep firing in short bursts', done: (c) => c.d.b.health <= 0 },
    ],
  },
  {
    id: 'bvr',
    title: 'Beyond visual range',
    summary: 'Find him with the radar and shoot from inside the launch zone.',
    radarOff: true,
    setup: (seed) => lessonDuel(seed, { ahead: 32000, side: 600, alt: 3300, heading: Math.PI, speed: 230 }),
    enemy: () => cruise(),
    steps: [
      { text: 'Switch the radar on', how: 'V, RDR, or a long press of B in VR', done: (c) => c.d.a.radarOn },
      { text: 'Build a weapons-quality track (WPN)', how: 'Keep the nose toward him (the arrow, or the cockpit map)', done: (c) => trackLevel(c.d.a.track) === 'weapons' },
      { text: 'Fire a radar missile when the caret is inside the launch zone', how: 'T, MRM, or B in VR (the bar left of the altitude)', done: (c) => hit(c, 'a', 'launch') },
      { text: 'Keep the radar on him until it hits', how: 'Radar on, nose roughly toward him (the missile listens to your radar)', done: (c) => hit(c, 'a', 'missile-hit') },
    ],
    failed: (c) => (c.d.a.radarMissiles === 0 && c.d.missiles.every((m) => m.owner !== 'a') && !hit(c, 'a', 'missile-hit') && c.d.b.health >= 100 ? 'Both radar missiles missed.' : null),
  },
  {
    id: 'defense',
    title: 'Missile defence',
    summary: 'A radar missile is coming: notch it and drop chaff.',
    setup: (seed) => lessonDuel(seed, { ahead: 13000, side: 300, heading: Math.PI, speed: 230 }),
    enemy: () => cruise(),
    script: (d) => {
      // At 3 s the enemy fires one training radar missile, already on its own seeker (call after stepDuel).
      if (d.t < 3 || d.t >= 3.5 || d.missiles.some((m) => m.owner === 'b')) return;
      const m = launchMissile(d.nextMissileId++, 'b', 'a', d.b.state, 'radar', { pos: positionOf(d.a.state), vel: velocityOf(d.a.state) });
      m.active = true;
      m.notchChance = 0.85;
      d.missiles.push(m);
    },
    steps: [
      { text: 'Missile coming: turn to put it on your wing (notch)', how: 'Turn 90° to the missile (the MISSILE warning; look at the cockpit map)', done: (c) => c.d.missiles.some((m) => m.owner === 'b' && isNotching(m, c.d.a.state)) },
      { text: 'Release chaff while notching', how: 'Hold C, FLR, or the left trigger / thumbstick click in VR', done: (c) => hit(c, 'a', 'flare') },
      { text: 'Survive: let it go past', how: 'Hold the notch until the warning goes away', done: (c) => c.d.t > 4 && c.d.missiles.every((m) => m.owner !== 'b') && c.d.a.health > 0 },
    ],
    failed: (c) => (hit(c, 'b', 'missile-hit') ? 'The missile hit you. Turn harder to 90° and drop chaff as it closes.' : null),
  },
  {
    id: 'drones',
    title: 'Drone command',
    summary: 'Send your Wisps to find him, then to attack.',
    radarOff: true,
    setup: (seed) => lessonDuel(seed, { ahead: 36000, side: 800, heading: Math.PI, speed: 220 }, { dronesA: 2 }),
    enemy: () => cruise(),
    steps: [
      { text: 'Order your Wisps to scout ahead', how: 'Key 6, ORD → SCOUT, or Y in VR', done: (c) => c.d.orders.a.order === 'scout' },
      { text: 'Get a track from their datalink (radar off)', how: 'Fly on; they share what they see', done: (c) => !!c.d.a.track.by.datalink && trackLevel(c.d.a.track) !== 'none' },
      { text: 'Order them to attack your target', how: 'Key 4, ORD → ATTACK, or Y in VR', done: (c) => c.d.orders.a.order === 'attack' },
      { text: 'Bring him down (they shoot, you can help)', how: 'Follow them in', done: (c) => c.d.b.health <= 0 || c.d.b.state.crashed },
    ],
  },
];

export const lessonById = (id: string): Lesson | undefined => LESSONS.find((l) => l.id === id);

/** Progress through one lesson: which step is current, and whether it is over. */
export class LessonRun {
  step = 0;
  failure: string | null = null;
  constructor(readonly lesson: Lesson) {}

  get complete(): boolean {
    return this.step >= this.lesson.steps.length;
  }

  /** Checks the current step (and the next ones, if they are already true) and the failure condition. */
  check(c: LessonContext): void {
    if (this.complete || this.failure) return;
    while (!this.complete && this.lesson.steps[this.step]!.done(c)) this.step++;
    if (!this.complete) this.failure = this.lesson.failed?.(c) ?? null;
  }
}
