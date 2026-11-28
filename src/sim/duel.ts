import { F47_GAME, initialState, step, trimAoa, type Airframe, type Assist, type FlightState } from '../flight/model';
import { fromAngles, scale, vec, add } from './geom';
import { GUN, gunSolution } from './guns';
import type { Controller } from './types';

export interface Fighter {
  state: FlightState;
  control: Controller;
  af?: Airframe;
  assist?: Assist;
}

export interface FighterStatus {
  state: FlightState;
  hp: number;
  ammo: number; // seconds of fire left
  firing: boolean;
}

export type Side = 'a' | 'b';
export interface DuelResult {
  winner: Side | 'draw';
  reason: 'kill' | 'crash' | 'timeout';
  time: number;
  a: FighterStatus;
  b: FighterStatus;
}

/** A guns-only duel between two controllers. Pure and deterministic; the same class runs in tests and in the game. */
export class DuelSim {
  readonly a: FighterStatus;
  readonly b: FighterStatus;
  time = 0;
  result: DuelResult | null = null;
  private acc = 0;

  constructor(
    private readonly fa: Fighter,
    private readonly fb: Fighter,
    readonly step = 1 / 120,
  ) {
    this.a = { state: fa.state, hp: GUN.hp, ammo: GUN.ammoSeconds, firing: false };
    this.b = { state: fb.state, hp: GUN.hp, ammo: GUN.ammoSeconds, firing: false };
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

    this.a.firing = ca.fire && this.a.ammo > 0 && !this.a.state.crashed;
    this.b.firing = cb.fire && this.b.ammo > 0 && !this.b.state.crashed;
    if (this.a.firing) {
      this.a.ammo -= dt;
      if (gunSolution(this.a.state, this.b.state).hit) this.b.hp -= GUN.dps * dt;
    }
    if (this.b.firing) {
      this.b.ammo -= dt;
      if (gunSolution(this.b.state, this.a.state).hit) this.a.hp -= GUN.dps * dt;
    }

    const aDown = this.a.hp <= 0 || this.a.state.crashed;
    const bDown = this.b.hp <= 0 || this.b.state.crashed;
    if (aDown || bDown) {
      const reason = this.a.state.crashed || this.b.state.crashed ? 'crash' : 'kill';
      this.finish(aDown && bDown ? 'draw' : aDown ? 'b' : 'a', reason);
    } else if (this.time >= maxSeconds) this.finish('draw', 'timeout');
  }

  private finish(winner: DuelResult['winner'], reason: DuelResult['reason']): void {
    this.result = { winner, reason, time: this.time, a: this.a, b: this.b };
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
