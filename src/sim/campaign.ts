/**
 * Campaign "Sixth Sky", arc 1: Lantern (PRD "Campaign": 8 missions, first-person story told over the radio).
 * A fictional 2038 crisis over a fictional island chain; every name here is invented.
 *
 * Missions reuse the Academy's machinery (`Lesson`, `LessonRun`): a setup that builds the fight, ordered
 * objectives, an optional failure rule. Unlike lessons, the enemy is flown by the real AI at the mission's
 * skill, and radio lines arrive at set times or when an objective is reached. Pure and deterministic.
 */
import { makeState, RONIN } from '../flight/model';
import type { Difficulty } from '../core/save';
import type { Lesson, LessonContext } from './academy';
import { createDuel, type Duel, type DuelOptions } from './duel';
import { makeFighter } from './fighter';
import { makeJet, type JetId } from './jets';
import { RONIN_SENSORS } from './sensors';

export interface RadioLine {
  from: string; // callsign
  text: string;
  /** Mission seconds at which it plays… */
  at?: number;
  /** …or the objective index that triggers it (when that objective becomes current). */
  step?: number;
}

export interface Mission extends Lesson {
  briefing: string;
  /** How well the enemy flies (the Trainee setting lowers every mission to Trainee). */
  skill: Difficulty;
  radio: RadioLine[];
  /** Night: dark sky, the fight is found by sensors. */
  night?: boolean;
}

const enemyDown = (c: LessonContext): boolean => c.d.b.health <= 0 || c.d.b.state.crashed;
const squadronDown = (c: LessonContext): boolean => c.d.result?.winner === 'a';

/** A mission fight: the player's Warden at the origin heading north, the enemy placed relative to it. */
function missionDuel(
  seed: number,
  enemy: { ahead: number; side?: number; alt?: number; heading?: number; jet?: JetId },
  opts: DuelOptions & { alt?: number; playerJet?: JetId; noMissiles?: boolean; noIR?: boolean } = {},
): Duel {
  const alt = opts.alt ?? 4000;
  const me = makeJet(opts.playerJet ?? 'warden', makeState({ y: alt, heading: 0, speed: 250 }));
  const foeState = makeState({ x: enemy.side ?? 600, y: enemy.alt ?? alt + 300, z: -enemy.ahead, heading: enemy.heading ?? Math.PI, speed: 250 });
  const foe = enemy.jet ? makeJet(enemy.jet, foeState) : makeFighter(foeState, RONIN, RONIN_SENSORS);
  if (opts.noMissiles) for (const f of [me, foe]) f.missiles = f.radarMissiles = 0;
  if (opts.noIR) me.missiles = 0;
  return createDuel(seed, me, foe, opts);
}

const OVERWATCH = 'Overwatch';
const LEAD = 'Lantern 2';

export const MISSIONS: Mission[] = [
  {
    id: 'm1-first-watch',
    title: 'First Watch',
    summary: 'Intercept: a lone Ronin is probing the Veil Islands.',
    briefing: 'Spring 2038. The Varn Directorate has been flying closer to the Veil Islands every week. Tonight one of their Ronins crossed the line. Lantern flight: find it and bring it down before it reaches the coast.',
    skill: 'rookie',
    setup: (seed) => missionDuel(seed, { ahead: 26000 }, { dronesA: 2 }),
    steps: [
      { text: 'Find the intruder', how: 'Radar on (V) or let your Wisps scout; get a track', done: (c) => c.d.a.track.quality >= 0.5 },
      { text: 'Shoot it down', how: 'Missiles from range, the gun if it comes to a merge', done: enemyDown },
    ],
    radio: [
      { at: 1, from: OVERWATCH, text: 'Lantern 1, Overwatch. One bandit, bearing north, 26 kilometres. You are cleared to engage.' },
      { step: 1, from: OVERWATCH, text: 'Good track, Lantern. He has not seen you yet.' },
      { at: 90, from: LEAD, text: 'Lantern 1, he is a knife fighter. Do not turn with him if you can help it.' },
    ],
  },
  {
    id: 'm2-quiet-hunter',
    title: 'Quiet Hunter',
    summary: 'Down a Ronin with a radar missile before it gets close.',
    briefing: 'The Directorate sent a better pilot to find out what happened to the first one. Command wants him stopped at range: you are carrying radar missiles and the gun only. Use the launch zone.',
    skill: 'rookie',
    setup: (seed) => missionDuel(seed, { ahead: 34000, side: 900 }, { noIR: true }),
    steps: [
      { text: 'Build a weapons-quality track (WPN)', how: 'Radar on, nose toward him', done: (c) => c.d.a.track.quality >= 0.85 },
      { text: 'Down him with a radar missile', how: 'Fire inside the launch zone, keep the radar on him', done: (c) => enemyDown(c) && c.d.lastDamage.b === 'missile' },
    ],
    failed: (c) => (enemyDown(c) && c.d.lastDamage.b !== 'missile' ? 'He went down, but not to a radar missile.' : null),
    radio: [
      { at: 1, from: OVERWATCH, text: 'Lantern 1, single contact, 34 kilometres, high. Radar missiles and the gun only today.' },
      { step: 1, from: LEAD, text: 'You have him. Wait for the caret to drop into the zone.' },
    ],
  },
  {
    id: 'm3-shepherd',
    title: 'Shepherd',
    summary: 'Escort: bring both Wisps home while the enemy hunts them.',
    briefing: 'Our two Wisps are carrying sensor pods with everything they saw over Directorate waters. A Ronin and its Shrike are coming for them. Lose neither drone.',
    skill: 'rookie',
    setup: (seed) => missionDuel(seed, { ahead: 22000 }, { dronesA: 2, dronesB: 1 }),
    steps: [{ text: 'Shoot down the Ronin; lose no Wisp', how: 'Keep the drones close (8 rejoin) or let them screen you', done: enemyDown }],
    failed: (c) => (c.events.some((e) => e.type === 'drone-down' && e.side === 'a') ? 'A Wisp was lost with its sensor pod.' : null),
    radio: [
      { at: 1, from: OVERWATCH, text: 'Lantern, one Ronin plus a drone, closing. Those pods must come home.' },
      { at: 45, from: LEAD, text: 'Watch the Shrike. It will go for the Wisps, not for you.' },
    ],
  },
  {
    id: 'm4-dark-sensor',
    title: 'Dark Sensor',
    summary: 'Night sensor duel: win without ever switching your radar on.',
    briefing: 'Night patrol near the Directorate radar picket. If you emit, every station on their coast will hear you. Radar stays off: find him with infrared, your eyes and your Wisps.',
    skill: 'veteran',
    night: true,
    radarOff: true,
    setup: (seed) => missionDuel(seed, { ahead: 20000, side: 400 }, { dronesA: 2 }),
    steps: [
      { text: 'Find him without radar', how: 'IRST and the Wisps (6 scout); a track appears on the cockpit map', done: (c) => c.d.a.track.quality >= 0.5 },
      { text: 'Shoot him down, radar off', how: 'IR missiles and the gun', done: enemyDown },
    ],
    failed: (c) => (c.d.a.radarOn ? 'You switched the radar on: the whole coast heard you.' : null),
    radio: [
      { at: 1, from: OVERWATCH, text: 'Lantern 1, emission control. Radar off, I say again, radar off.' },
      { step: 1, from: LEAD, text: 'Infrared has him. Quietly now.' },
    ],
  },
  {
    id: 'm5-knife-range',
    title: 'Knife Range',
    summary: 'Guns only: a merge with the Directorate\'s best dogfighter.',
    briefing: 'A Directorate ace has challenged our flight on the open channel: guns only, head-on. Command accepted. No missiles on either side. Do not try to out-turn a Ronin at low speed.',
    skill: 'veteran',
    setup: (seed) => missionDuel(seed, { ahead: 3500, side: 150, alt: 4000 }, { noMissiles: true }),
    steps: [{ text: 'Win the gunfight', how: 'Keep your speed, take the shot when the pipper is on him', done: enemyDown }],
    radio: [
      { at: 1, from: 'Bandit', text: 'Lantern. Let us see what your machine can do without its missiles.' },
      { at: 20, from: LEAD, text: 'Stay fast, use the vertical. He wins a slow turn.' },
    ],
  },
  {
    id: 'm6-squadron',
    title: 'Squadron',
    summary: 'A Ronin flight with a wingman and a Shrike crosses the line.',
    briefing: 'They are done probing. A full flight is heading for the islands: a leader, his wingman and a Shrike. Down every jet.',
    skill: 'rookie',
    setup: (seed) => missionDuel(seed, { ahead: 28000 }, { dronesA: 2, kind: 'skirmish', jetsB: 1, dronesB: 1 }),
    steps: [{ text: 'Down every enemy jet', how: 'Use your Wisps (4 attack) and the range', done: squadronDown }],
    radio: [
      { at: 1, from: OVERWATCH, text: 'Lantern, three contacts, two fast movers and a drone. Engage.' },
      { at: 60, from: LEAD, text: 'Keep the pressure on, Lantern 1. Their wingman will not quit when the leader goes.' },
    ],
  },
  {
    id: 'm7-jammer',
    title: 'Jammer',
    summary: 'A Harrow is blinding our radars. Close in and kill it.',
    briefing: 'Our radars across the Veil are full of noise: a Directorate Harrow is jamming from the north. Its noise gives away where it is, but your radar will not get a good track from far out. Get close.',
    skill: 'veteran',
    setup: (seed) => missionDuel(seed, { ahead: 30000, jet: 'harrow' }, { dronesA: 2 }),
    steps: [
      { text: 'Close in on the jammer', how: 'Follow the SPIKE and the arrow; IRST sees through the noise', done: (c) => c.d.a.track.quality >= 0.5 },
      { text: 'Shoot the Harrow down', how: 'It is agile: missiles first, guns if you must', done: enemyDown },
    ],
    radio: [
      { at: 1, from: OVERWATCH, text: 'Lantern, I have only a strobe on the jammer. North, maybe 30 kilometres.' },
      { step: 1, from: LEAD, text: 'Burn-through! We have him.' },
    ],
  },
  {
    id: 'm8-sixth-sky',
    title: 'Sixth Sky',
    summary: 'Final battle: the Directorate throws everything at the islands.',
    briefing: 'This is it. Three Directorate jets and their Shrikes are heading for the Veil Islands. Everything we have is in the air. Lantern flight leads.',
    skill: 'veteran',
    setup: (seed) => missionDuel(seed, { ahead: 32000 }, { dronesA: 2, kind: 'skirmish', jetsB: 2, dronesB: 2 }),
    steps: [{ text: 'Down every enemy jet', how: 'Fight smart: range, drones, the launch zone, the notch', done: squadronDown }],
    radio: [
      { at: 1, from: OVERWATCH, text: 'All Lantern elements, this is Overwatch. Multiple groups inbound. Weapons free.' },
      { at: 120, from: LEAD, text: 'Keep going, Lantern 1. The islands are watching.' },
    ],
  },
];

export const missionById = (id: string): Mission | undefined => MISSIONS.find((m) => m.id === id);

/** Missions open in order: the first always, each next one once the one before is done. */
export const missionOpen = (done: readonly string[], index: number): boolean => index === 0 || done.includes(MISSIONS[index - 1]!.id);

/** Radio lines due now: by time, or when the given objective has just become current. Each plays once. */
export function radioDue(m: Mission, t: number, step: number, played: Set<number>): RadioLine[] {
  const out: RadioLine[] = [];
  m.radio.forEach((r, i) => {
    if (played.has(i)) return;
    if ((r.at !== undefined && t >= r.at) || (r.step !== undefined && step >= r.step)) {
      played.add(i);
      out.push(r);
    }
  });
  return out;
}
