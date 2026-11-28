import { F47_GAME, initialState, step, trimAoa, type Airframe, type Assist, type FlightState } from '../flight/model';
import { add, dot, fromAngles, len, norm, position, scale, sub, vec, velocity, type Vec3 } from './geom';
import { GUN, gunSolution } from './guns';
import { launchMissile, lockOn, MISSILE, stepMissile, type Lock, type Missile, type Side } from './missile';
import type { Context, Controller, Threat } from './types';

export interface Fighter {
  state: FlightState;
  control: Controller;
  af?: Airframe;
  assist?: Assist;
}

export interface FighterStatus {
  state: FlightState;
  hp: number;
  ammo: number; // seconds of gun fire left
  missiles: number;
  cooldown: number; // s until the next missile may launch
  firing: boolean;
  lock: Lock; // what the seeker sees right now
}

export type { Side };

/** Things worth a flash, a sound or a message. Only recorded when `recordEvents` is on. */
export type DuelEvent =
  | { type: 'launch'; side: Side; pos: Vec3 }
  | { type: 'gunhit'; side: Side; pos: Vec3 } // side = who was hit
  | { type: 'missilehit'; side: Side; pos: Vec3 }
  | { type: 'down'; side: Side; pos: Vec3; crashed: boolean };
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
  missiles: Missile[] = [];
  recordEvents = false;
  events: DuelEvent[] = [];
  private nextMissileId = 1;
  private lastSpark = { a: -1, b: -1 };
  private acc = 0;

  constructor(
    private readonly fa: Fighter,
    private readonly fb: Fighter,
    readonly step = 1 / 120,
  ) {
    const fresh = (state: FlightState): FighterStatus => ({
      state,
      hp: GUN.hp,
      ammo: GUN.ammoSeconds,
      missiles: MISSILE.count,
      cooldown: 0,
      firing: false,
      lock: { locked: false, range: 0, angle: 0 },
    });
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
    const ca = this.fa.control(this.a.state, this.b.state, dt, this.context('a'));
    const cb = this.fb.control(this.b.state, this.a.state, dt, this.context('b'));
    this.a.state = step(this.a.state, ca.input, dt, this.fa.af ?? F47_GAME, this.fa.assist ?? 'standard');
    this.b.state = step(this.b.state, cb.input, dt, this.fb.af ?? F47_GAME, this.fb.assist ?? 'standard');
    this.time += dt;

    this.shoot('a', ca.fire, dt);
    this.shoot('b', cb.fire, dt);
    this.a.lock = lockOn(this.a.state, this.b.state);
    this.b.lock = lockOn(this.b.state, this.a.state);
    this.launch('a', ca.missile ?? false, dt);
    this.launch('b', cb.missile ?? false, dt);
    this.flyMissiles(dt);

    const aDown = this.a.hp <= 0 || this.a.state.crashed;
    const bDown = this.b.hp <= 0 || this.b.state.crashed;
    if (aDown || bDown) {
      if (aDown) this.emit({ type: 'down', side: 'a', pos: position(this.a.state), crashed: this.a.state.crashed });
      if (bDown) this.emit({ type: 'down', side: 'b', pos: position(this.b.state), crashed: this.b.state.crashed });
      const reason = this.a.state.crashed || this.b.state.crashed ? 'crash' : 'kill';
      this.finish(aDown && bDown ? 'draw' : aDown ? 'b' : 'a', reason);
    } else if (this.time >= maxSeconds) this.finish('draw', 'timeout');
  }

  private me(side: Side): FighterStatus {
    return side === 'a' ? this.a : this.b;
  }
  private foe(side: Side): FighterStatus {
    return side === 'a' ? this.b : this.a;
  }

  private shoot(side: Side, trigger: boolean, dt: number): void {
    const me = this.me(side);
    const foe = this.foe(side);
    me.firing = trigger && me.ammo > 0 && !me.state.crashed;
    if (!me.firing) return;
    me.ammo -= dt;
    if (gunSolution(me.state, foe.state).hit) {
      foe.hp -= GUN.dps * dt;
      const other: Side = side === 'a' ? 'b' : 'a';
      if (this.time - this.lastSpark[other] > 0.08) {
        this.lastSpark[other] = this.time;
        this.emit({ type: 'gunhit', side: other, pos: position(foe.state) });
      }
    }
  }

  private launch(side: Side, wanted: boolean, dt: number): void {
    const me = this.me(side);
    me.cooldown = Math.max(0, me.cooldown - dt);
    if (!wanted || me.cooldown > 0 || me.missiles <= 0 || !me.lock.locked || me.state.crashed) return;
    me.missiles -= 1;
    me.cooldown = MISSILE.cooldown;
    this.missiles.push(launchMissile(this.nextMissileId++, side, me.state));
    this.emit({ type: 'launch', side, pos: position(me.state) });
  }

  private flyMissiles(dt: number): void {
    for (const m of this.missiles) {
      const targetSide: Side = m.owner === 'a' ? 'b' : 'a';
      const target = this.me(targetSide);
      const r = stepMissile(m, target.state, dt);
      this.missiles[this.missiles.indexOf(m)] = r.missile;
      if (r.hit) {
        target.hp -= MISSILE.damage;
        this.emit({ type: 'missilehit', side: targetSide, pos: r.missile.pos });
      }
    }
    this.missiles = this.missiles.filter((m) => m.alive);
  }

  /** What a pilot sees of the missiles coming at it. */
  private context(side: Side): Context {
    const me = this.me(side);
    const mePos = position(me.state);
    const meVel = velocity(me.state);
    let best: Threat | null = null;
    for (const m of this.missiles) {
      if (m.owner === side || !m.tracking) continue;
      const r = sub(m.pos, mePos);
      const range = len(r);
      const dir = norm(r);
      const closing = -dot(r, sub(m.vel, meVel)) / Math.max(range, 1);
      const tti = closing > 1 ? range / closing : Infinity;
      if (!best || range < best.range) best = { range, closing, tti, dir };
    }
    return { incoming: best };
  }

  private emit(e: DuelEvent): void {
    if (this.recordEvents) this.events.push(e);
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
