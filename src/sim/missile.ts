import type { FlightState } from '../flight/model';
import { G } from '../flight/model';
import { add, dot, len, noseDir, norm, position, scale, sub, velocity, vec, type Vec3 } from './geom';

/**
 * The short-range heat-seeker of the Duel mode: a game projectile with invented numbers. It flies a simple
 * lead-pursuit course, has a limited turn rate and fuel, and loses its target if it swings out of its seeker cone.
 */
export const MISSILE = {
  count: 4, // per jet, per duel
  boostTime: 3, // s of rocket burn
  boostAccel: 110, // m/s^2
  maxSpeed: 750, // m/s
  coastDrag: 25, // m/s^2 once the motor is out
  minSpeed: 150, // m/s: slower than this it is spent
  life: 16, // s
  maxG: 22, // turn limit
  lockCone: 0.35, // rad: target must be this close to the nose to get a lock
  trackCone: 0.9, // rad: the seeker keeps the target this far off the missile's own axis
  minRange: 500, // m
  maxRange: 8000, // m
  fuze: 28, // m: proximity fuze
  damage: 60, // hp (a jet has 100)
  cooldown: 1.5, // s between launches
};

export type Side = 'a' | 'b';

export interface Missile {
  id: number;
  owner: Side;
  pos: Vec3;
  vel: Vec3;
  age: number;
  tracking: boolean;
  alive: boolean;
}

export interface Lock {
  locked: boolean;
  range: number;
  angle: number; // rad off the nose
}

/** A lock needs the target in front, inside the seeker cone and the launch range band. */
export function lockOn(shooter: FlightState, target: FlightState): Lock {
  const r = sub(position(target), position(shooter));
  const range = len(r);
  const angle = Math.acos(Math.max(-1, Math.min(1, dot(noseDir(shooter), norm(r)))));
  return { locked: angle <= MISSILE.lockCone && range >= MISSILE.minRange && range <= MISSILE.maxRange, range, angle };
}

export function launchMissile(id: number, owner: Side, shooter: FlightState): Missile {
  const dir = noseDir(shooter);
  return { id, owner, pos: add(position(shooter), scale(dir, 8)), vel: scale(dir, shooter.speed), age: 0, tracking: true, alive: true };
}

export interface MissileStep {
  missile: Missile;
  hit: boolean;
}

export function stepMissile(m: Missile, target: FlightState, dt: number): MissileStep {
  if (!m.alive) return { missile: m, hit: false };
  const age = m.age + dt;
  let speed = len(m.vel);
  speed = age < MISSILE.boostTime ? Math.min(MISSILE.maxSpeed, speed + MISSILE.boostAccel * dt) : speed - MISSILE.coastDrag * dt;
  let dir = norm(m.vel);

  const tpos = position(target);
  const tvel = velocity(target);
  const r = sub(tpos, m.pos);
  let tracking = m.tracking;
  if (tracking && Math.acos(Math.max(-1, Math.min(1, dot(dir, norm(r))))) > MISSILE.trackCone) tracking = false; // lost it
  if (tracking) {
    const t = len(r) / Math.max(speed, 1);
    const aim = norm(add(r, scale(tvel, t)));
    const angle = Math.acos(Math.max(-1, Math.min(1, dot(dir, aim))));
    const maxTurn = ((MISSILE.maxG * G) / Math.max(speed, 1)) * dt;
    const k = angle < 1e-6 ? 0 : Math.min(1, maxTurn / angle);
    dir = norm(add(dir, scale(sub(aim, dir), k)));
  }
  const vel = scale(dir, speed);

  // Proximity fuze: closest approach during this step.
  const rv = sub(vel, tvel);
  const rp = sub(m.pos, tpos);
  const vv = dot(rv, rv);
  const tc = vv < 1e-9 ? 0 : Math.max(0, Math.min(dt, -dot(rp, rv) / vv));
  const miss = len(vec(rp.x + rv.x * tc, rp.y + rv.y * tc, rp.z + rv.z * tc));
  const pos = add(m.pos, scale(vel, dt));
  const hit = miss <= MISSILE.fuze;
  const alive = !hit && age < MISSILE.life && !(age > MISSILE.boostTime && speed < MISSILE.minSpeed) && pos.y > 0;
  return { missile: { ...m, pos, vel, age, tracking, alive }, hit };
}
