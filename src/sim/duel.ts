import { F47_GAME, initialState, step, trimAoa, type Airframe, type Assist, type FlightState } from '../flight/model';
import { add, fromAngles, position, scale, vec, type Vec3 } from './geom';
import { LOCK, lockOn, stepLockTime, type Lock } from './lock';
import type { Controller } from './types';

export interface Fighter {
  state: FlightState;
  control: Controller;
  af?: Airframe;
  assist?: Assist;
}

export type Side = 'a' | 'b';

export interface FighterStatus {
  state: FlightState;
  lock: Lock; // what this pilot's lock sees right now
  lockTime: number; // seconds of lock this pilot has accumulated on the opponent
}

export interface DuelResult {
  winner: Side | 'draw';
  reason: 'lock' | 'crash' | 'timeout';
  time: number;
  a: FighterStatus;
  b: FighterStatus;
}

/** Things worth a tone, a flash or a message. Only recorded when `recordEvents` is on. */
export type DuelEvent = { type: 'lock'; side: Side; on: boolean; pos: Vec3 } | { type: 'end'; winner: Side | 'draw' };

/**
 * The lock-and-hold Duel between two controllers. Pure and deterministic; the same class runs in tests,
 * in the game and (later) on a multiplayer host.
 */
export class DuelSim {
  readonly a: FighterStatus;
  readonly b: FighterStatus;
  time = 0;
  result: DuelResult | null = null;
  recordEvents = false;
  events: DuelEvent[] = [];
  private acc = 0;

  constructor(
    private readonly fa: Fighter,
    private readonly fb: Fighter,
    readonly step = 1 / 120,
  ) {
    const fresh = (state: FlightState): FighterStatus => ({ state, lock: { locked: false, range: 0, angle: 0 }, lockTime: 0 });
    this.a = fresh(fa.state);
    this.b = fresh(fb.state);
  }

  /** Advance by a frame time; runs as many fixed physics steps as fit. */
  advance(dt: number, maxSeconds = Infinity): void {
    this.acc += dt;
    while (this.acc >= this.step && !this.result) {
      this.tick(this.step, maxSeconds);
      this.acc -= this.step;
    }
  }

  private tick(dt: number, maxSeconds: number): void {
    const ca = this.fa.control(this.a.state, this.b.state, dt);
    const cb = this.fb.control(this.b.state, this.a.state, dt);
    this.a.state = step(this.a.state, ca.input, dt, this.fa.af ?? F47_GAME, this.fa.assist ?? 'standard');
    this.b.state = step(this.b.state, cb.input, dt, this.fb.af ?? F47_GAME, this.fb.assist ?? 'standard');
    this.time += dt;

    this.track('a', this.a, lockOn(this.a.state, this.b.state), dt);
    this.track('b', this.b, lockOn(this.b.state, this.a.state), dt);

    const aDown = this.a.state.crashed;
    const bDown = this.b.state.crashed;
    const aWin = this.a.lockTime >= LOCK.winSeconds;
    const bWin = this.b.lockTime >= LOCK.winSeconds;
    if (aDown || bDown) this.finish(aDown && bDown ? 'draw' : aDown ? 'b' : 'a', 'crash');
    else if (aWin || bWin) this.finish(aWin && bWin ? 'draw' : aWin ? 'a' : 'b', 'lock');
    else if (this.time >= maxSeconds) this.finish('draw', 'timeout');
  }

  private track(side: Side, me: FighterStatus, lock: Lock, dt: number): void {
    if (lock.locked !== me.lock.locked) this.emit({ type: 'lock', side, on: lock.locked, pos: position(me.state) });
    me.lock = lock;
    me.lockTime = stepLockTime(me.lockTime, lock.locked, dt);
  }

  private emit(e: DuelEvent): void {
    if (this.recordEvents) this.events.push(e);
  }

  private finish(winner: DuelResult['winner'], reason: DuelResult['reason']): void {
    this.result = { winner, reason, time: this.time, a: this.a, b: this.b };
    this.emit({ type: 'end', winner });
  }
}

/** Run a duel to its end (or the time limit) at the fixed physics step. */
export function runDuel(a: Fighter, b: Fighter, maxSeconds = 120): DuelResult {
  const sim = new DuelSim(a, b);
  while (!sim.result) sim.advance(1 / 60, maxSeconds);
  return sim.result;
}

/** A level fighter at a position, heading and speed (m/s), trimmed for 1 G. */
export function fighterAt(x: number, y: number, z: number, heading: number, speed = 250): FlightState {
  return { ...initialState(), x, y, z, heading, speed, aoa: trimAoa(speed) };
}

/** Two fighters flying at each other, `separation` metres apart, lined up `offset` metres to the side. */
export function headOn(separation = 8000, offset = 400): [FlightState, FlightState] {
  return [fighterAt(-offset / 2, 3000, separation / 2, 0), fighterAt(offset / 2, 3200, -separation / 2, Math.PI)];
}

/** `hunter` starts `range` metres behind `prey`, same heading, both level. */
export function tailChase(range = 1500, heading = 0): [FlightState, FlightState] {
  const back = scale(fromAngles(heading, 0), -range);
  const p = add(vec(0, 3000, 0), back);
  return [fighterAt(p.x, 3000, p.z, heading), fighterAt(0, 3000, 0, heading)];
}
