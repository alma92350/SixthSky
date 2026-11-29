/**
 * A one-versus-one guns fight, run headless with a fixed step. Used by tests and bot-vs-bot balance runs
 * now, and by the Duel mode and the multiplayer host later. Deterministic: same seed, same fight.
 */
import { makeState, step, type Airframe, type FlightState } from '../flight/model';
import { GUN, gunSolution, hitChance } from './gun';
import { isAlive, makeFighter, type Fighter, type Pilot } from './fighter';
import { Rng } from './rng';

export interface DuelSide {
  state: FlightState;
  airframe: Airframe;
  pilot: Pilot;
}

export interface DuelConfig {
  seed: number;
  a: DuelSide;
  b: DuelSide;
  dt?: number; // default 1/60 s
  maxTime?: number; // default 120 s
}

export interface DuelResult {
  winner: 'a' | 'b' | null;
  reason: 'guns' | 'crash' | 'timeout';
  time: number;
  a: Fighter;
  b: Fighter;
  hits: { a: number; b: number }; // rounds that hit, by shooter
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

export function runDuel(cfg: DuelConfig): DuelResult {
  const dt = cfg.dt ?? 1 / 60;
  const maxTime = cfg.maxTime ?? 120;
  const rng = new Rng(cfg.seed ^ 0x5eed);
  const a = makeFighter(cfg.a.state, cfg.a.airframe);
  const b = makeFighter(cfg.b.state, cfg.b.airframe);
  const hits = { a: 0, b: 0 };
  let t = 0;

  while (t < maxTime) {
    // Both pilots decide from the same snapshot, then both jets move: neither side gets to react first.
    const ca = cfg.a.pilot.decide(a, b, dt);
    const cb = cfg.b.pilot.decide(b, a, dt);
    hits.a += fireGun(a, b, ca.fire, dt, rng);
    hits.b += fireGun(b, a, cb.fire, dt, rng);
    a.state = step(a.state, ca.input, dt, a.airframe);
    b.state = step(b.state, cb.input, dt, b.airframe);
    t += dt;

    const aliveA = isAlive(a);
    const aliveB = isAlive(b);
    if (!aliveA || !aliveB) {
      const reason = (aliveA ? b : a).state.crashed ? 'crash' : 'guns';
      const winner = aliveA === aliveB ? null : aliveA ? 'a' : 'b';
      return { winner, reason, time: t, a, b, hits };
    }
  }
  return { winner: null, reason: 'timeout', time: t, a, b, hits };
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
