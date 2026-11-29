/**
 * A one-versus-one fight with guns and missiles, advanced with a fixed step. The same `stepDuel` runs the
 * Duel mode in the browser, headless tests and bot-vs-bot balance runs (and later the multiplayer host).
 * Deterministic: same seed and same commands, same fight.
 */
import { makeState, step, type Airframe, type FlightState } from '../flight/model';
import { isConscious, stepPilot } from '../flight/pilot';
import { GUN, gunSolution, hitChance } from './gun';
import { hasLock, isAlive, makeFighter, type Command, type Fighter, type Pilot, type PilotContext } from './fighter';
import { datalink, isNotching, launchMissile, MISSILE, missilePos, missileVel, MRM, seekerSees, stepMissile, type Missile, type Side } from './missile';
import { Rng } from './rng';
import { len, sub } from './vec';
import { chaffChance, decoyChance, FLARE, releaseFlare, stepFlare, type Flare } from './flare';
import { radarWarning, trackLevel, TRACK, updateTrack, type SensorInputs } from './sensors';

export interface DuelSide {
  state: FlightState;
  airframe: Airframe;
  pilot: Pilot;
  missiles?: number; // default MISSILE.perJet; 0 for a guns-only fight
}

export interface DuelConfig {
  seed: number;
  a: DuelSide;
  b: DuelSide;
  dt?: number; // default 1/60 s
  maxTime?: number; // default 120 s
}

export type DuelEvent =
  | { type: 'gun-hit'; by: Side; hits: number }
  | { type: 'launch'; by: Side }
  | { type: 'missile-hit'; by: Side }
  | { type: 'missile-miss'; by: Side }
  | { type: 'flare'; by: Side }
  | { type: 'decoyed'; by: Side } // `by` is the side whose flare fooled the missile
  | { type: 'kill'; by: Side; how: 'gun' | 'missile' | 'crash' };

export interface DuelResult {
  winner: Side | null;
  reason: 'guns' | 'missile' | 'crash' | 'timeout';
  time: number;
  a: Fighter;
  b: Fighter;
  hits: { a: number; b: number }; // gun rounds that hit, by shooter
}

/** Everything in a fight. Plain data plus the RNG, so it can be stepped anywhere. */
export interface Duel {
  t: number;
  a: Fighter;
  b: Fighter;
  missiles: Missile[];
  flares: Flare[];
  nextMissileId: number;
  rng: Rng;
  hits: { a: number; b: number };
  /** Events of the last step only (for HUD and sound feedback). */
  events: DuelEvent[];
  result: DuelResult | null;
  /** How the last damage was done to each side, to explain a kill. */
  lastDamage: { a: 'gun' | 'missile' | null; b: 'gun' | 'missile' | null };
}

const other = (s: Side): Side => (s === 'a' ? 'b' : 'a');

export function createDuel(seed: number, a: Fighter, b: Fighter): Duel {
  return { t: 0, a, b, missiles: [], flares: [], nextMissileId: 1, rng: new Rng(seed ^ 0x5eed), hits: { a: 0, b: 0 }, events: [], result: null, lastDamage: { a: null, b: null } };
}

/** What one side knows this step: enemy missiles coming at it, and its own still flying. */
export function pilotContext(d: Duel, side: Side): PilotContext {
  const live = d.missiles.filter((m) => !m.done);
  return {
    incoming: live.filter((m) => m.target === side && m.guided).map((m) => ({ pos: missilePos(m), vel: missileVel(m), kind: m.kind })),
    ownMissilesInFlight: live.filter((m) => m.owner === side).length,
    spiked: radarWarning(sensorInputs(d, side)),
  };
}

/** What one side's sensors work with this step. */
export function sensorInputs(d: Duel, side: Side): SensorInputs {
  const me = d[side];
  const enemy = d[other(side)];
  return { me: me.state, mine: me.sensors, myRadarOn: me.radarOn, enemy: enemy.state, enemyProfile: enemy.sensors, enemyRadarOn: enemy.radarOn, enemyThrottle: enemy.throttle };
}

/** Fires one fighter's gun for a step: whole rounds at the gun's rate, each hit rolled on the RNG. */
export function fireGun(shooter: Fighter, target: Fighter, firing: boolean, dt: number, rng: Rng): number {
  if (!firing || shooter.ammo <= 0) {
    shooter.gunPhase = 0;
    return 0;
  }
  shooter.gunPhase += GUN.roundsPerSecond * dt;
  const sol = gunSolution(shooter.state, target.state);
  const p = hitChance(sol.range, sol.error);
  let hits = 0;
  while (shooter.gunPhase >= 1 && shooter.ammo > 0) {
    shooter.gunPhase -= 1;
    shooter.ammo -= 1;
    if (rng.next() < p) {
      hits += 1;
      target.health = Math.max(0, target.health - GUN.damage);
    }
  }
  return hits;
}

/** Seeker tracking and missile launch for one side. */
function weapons(d: Duel, side: Side, cmd: Command, dt: number): void {
  const me = d[side];
  const enemy = d[other(side)];
  me.missileCooldown = Math.max(0, me.missileCooldown - dt);
  me.lockTime = seekerSees(me.state, enemy.state, cmd.cue) ? me.lockTime + dt : 0;
  if (cmd.fireMissile && hasLock(me) && me.missiles > 0 && me.missileCooldown === 0) {
    d.missiles.push(launchMissile(d.nextMissileId++, side, other(side), me.state));
    me.missiles -= 1;
    me.missileCooldown = MISSILE.cooldown;
    d.events.push({ type: 'launch', by: side });
  }
  // Radar missile: needs the radar on and a weapons-quality track; it starts with the shooter's estimate.
  me.mrmCooldown = Math.max(0, me.mrmCooldown - dt);
  if (cmd.fireRadarMissile && me.radarOn && trackLevel(me.track) === 'weapons' && me.radarMissiles > 0 && me.mrmCooldown === 0) {
    const range = len(sub(me.track.pos, { x: me.state.x, y: me.state.y, z: me.state.z }));
    if (range >= MRM.minRange && range <= MRM.maxRange) {
      d.missiles.push(launchMissile(d.nextMissileId++, side, other(side), me.state, 'radar', { pos: me.track.pos, vel: me.track.vel }));
      me.radarMissiles -= 1;
      me.mrmCooldown = MRM.cooldown;
      d.events.push({ type: 'launch', by: side });
    }
  }
  me.flareCooldown = Math.max(0, me.flareCooldown - dt);
  if (cmd.dropFlare && (me.flares > 0 || me.chaff > 0) && me.flareCooldown === 0) {
    if (me.flares > 0) {
      d.flares.push(releaseFlare(me.state));
      me.flares -= 1;
    }
    const chaffOut = me.chaff > 0;
    if (chaffOut) me.chaff -= 1;
    me.flareCooldown = FLARE.cooldown;
    d.events.push({ type: 'flare', by: side });
    // Each enemy missile tracking this jet gets one chance to be fooled: IR by the flare, an active radar
    // seeker by the chaff (much better while the jet is notching).
    for (const m of d.missiles) {
      if (m.done || !m.guided || m.target !== side) continue;
      let p = 0;
      if (m.kind === 'ir') {
        p = decoyChance(m, me.state);
        m.flaresSeen += 1;
      } else if (chaffOut && m.active) {
        p = chaffChance(m, me.state, isNotching(m, me.state));
        m.chaffSeen += 1;
      }
      if (p > 0 && d.rng.next() < p) {
        m.guided = false;
        d.events.push({ type: 'decoyed', by: side });
      }
    }
  }
  const hits = fireGun(me, enemy, cmd.fire, dt, d.rng);
  if (hits > 0) {
    d.hits[side] += hits;
    d.lastDamage[other(side)] = 'gun';
    d.events.push({ type: 'gun-hit', by: side, hits });
  }
}

/** Advances the whole fight by one step. Does nothing once there is a result. */
/** An unconscious pilot (G-LOC) lets go of the stick and the trigger; the throttle stays where it was. */
function limp(f: Fighter, cmd: Command): Command {
  if (isConscious(f.body)) return cmd;
  return { input: { pitch: 0, roll: 0, throttle: cmd.input.throttle, assist: cmd.input.assist }, fire: false };
}

export function stepDuel(d: Duel, cmdA: Command, cmdB: Command, dt: number): void {
  d.events = [];
  if (d.result) return;
  cmdA = limp(d.a, cmdA);
  cmdB = limp(d.b, cmdB);
  if (cmdA.radar !== undefined) d.a.radarOn = cmdA.radar;
  if (cmdB.radar !== undefined) d.b.radarOn = cmdB.radar;
  d.a.throttle = cmdA.input.throttle;
  d.b.throttle = cmdB.input.throttle;
  // Sensors first: each side's track is built from the positions both pilots are acting on.
  d.a.track = updateTrack(d.a.track, sensorInputs(d, 'a'), dt, d.rng);
  d.b.track = updateTrack(d.b.track, sensorInputs(d, 'b'), dt, d.rng);
  // Both sides act on the same snapshot, then everything moves: neither side gets to react first.
  weapons(d, 'a', cmdA, dt);
  weapons(d, 'b', cmdB, dt);
  d.a.state = step(d.a.state, cmdA.input, dt, d.a.airframe);
  d.b.state = step(d.b.state, cmdB.input, dt, d.b.airframe);
  d.a.body = stepPilot(d.a.body, d.a.state.gLoad, dt);
  d.b.body = stepPilot(d.b.body, d.b.state.gLoad, dt);
  for (const m of d.missiles) {
    if (m.done) continue;
    const target = d[m.target];
    if (m.kind === 'radar' && m.guided) {
      const shooter = d[m.owner];
      // Mid-course: datalink updates while the shooter's radar holds him.
      if (!m.active && shooter.radarOn && shooter.health > 0 && shooter.track.quality >= TRACK.tracked) datalink(m, shooter.track.pos, shooter.track.vel);
      // Terminal: the first time the active seeker sees him notching, he may drop out of its Doppler gate.
      if (m.active && !m.notchRolled && isNotching(m, target.state)) {
        m.notchRolled = true;
        if (d.rng.next() < MRM.notchChance) {
          m.guided = false;
          d.events.push({ type: 'decoyed', by: m.target });
        }
      }
    }
    if (stepMissile(m, target.state, dt)) {
      target.health = Math.max(0, target.health - (m.kind === 'radar' ? MRM.damage : MISSILE.damage));
      d.lastDamage[m.target] = 'missile';
      d.events.push({ type: 'missile-hit', by: m.owner });
    } else if (m.done) d.events.push({ type: 'missile-miss', by: m.owner });
  }
  d.missiles = d.missiles.filter((m) => !m.done);
  d.flares = d.flares.filter((f) => stepFlare(f, dt));
  d.t += dt;

  const aliveA = isAlive(d.a);
  const aliveB = isAlive(d.b);
  if (aliveA && aliveB) return;
  const loser: Side = aliveA ? 'b' : 'a';
  const how = d[loser].state.crashed && d[loser].health > 0 ? 'crash' : (d.lastDamage[loser] ?? 'crash');
  const winner: Side | null = aliveA === aliveB ? null : other(loser);
  if (winner) d.events.push({ type: 'kill', by: winner, how });
  d.result = { winner, reason: how === 'gun' ? 'guns' : how, time: d.t, a: d.a, b: d.b, hits: d.hits };
}

/** Runs a whole fight headless with two pilots. */
export function runDuel(cfg: DuelConfig): DuelResult {
  const dt = cfg.dt ?? 1 / 60;
  const maxTime = cfg.maxTime ?? 120;
  const fighter = (s: DuelSide): Fighter => ({ ...makeFighter(s.state, s.airframe), missiles: s.missiles ?? MISSILE.perJet });
  const d = createDuel(cfg.seed, fighter(cfg.a), fighter(cfg.b));
  while (d.t < maxTime) {
    const ca = cfg.a.pilot.decide(d.a, d.b, dt, pilotContext(d, 'a'));
    const cb = cfg.b.pilot.decide(d.b, d.a, dt, pilotContext(d, 'b'));
    stepDuel(d, ca, cb, dt);
    if (d.result) return d.result;
  }
  return { winner: null, reason: 'timeout', time: d.t, a: d.a, b: d.b, hits: d.hits };
}

/** A scripted target: flies straight and level (auto-trimmed) at a fixed throttle. */
export function straightFlier(throttle = 0.7): Pilot {
  return { decide: () => ({ input: { pitch: 0, roll: 0, throttle, assist: 'assisted' }, fire: false }) };
}

/** Standard start positions. Distances are game scale. */
export const DUEL_STARTS = {
  /** Head-on, 6 km apart, slightly offset so they pass instead of colliding. */
  headOn: (): { a: FlightState; b: FlightState } => ({
    a: makeState({ x: -150, y: 3000, z: 3000, heading: 0, speed: 250 }),
    b: makeState({ x: 150, y: 3100, z: -3000, heading: Math.PI, speed: 250 }),
  }),
  /** `a` starts 2.5 km behind and to the side of `b`, both heading north. */
  offsetBehind: (): { a: FlightState; b: FlightState } => ({
    a: makeState({ x: -1200, y: 3000, z: 2500, heading: 0, speed: 260 }),
    b: makeState({ x: 0, y: 3000, z: 0, heading: 0, speed: 230 }),
  }),
};
