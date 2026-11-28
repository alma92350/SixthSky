import { G, type FlightState } from '../flight/model';
import { add, dot, len, noseDir, norm, position, scale, sub, vec, velocity, type Vec3 } from './geom';
import type { Side } from './types';

/**
 * Short-range IR missile (FR-08, minimal): off-boresight seeker, rocket burn then coast, proportional navigation
 * with a G limit that falls with speed, proximity fuze. Gameplay values, not real performance.
 */
export const IR_MISSILE = {
  lockCone: 0.5, // rad: seeker acquires a target this far off its axis (the nose, or the pilot's head)
  minRange: 250, // m
  maxRange: 6000, // m for a launch to be allowed
  gimbal: 1.0, // rad: the seeker loses a target further off the missile's own axis than this
  boostAccel: 150, // m/s^2 along the velocity during the burn
  burn: 5, // s
  maxSpeed: 750,
  drag: 0.00012, // m/s^2 per (m/s)^2 after the burn
  maxG: 35, // lateral G at refSpeed and above
  refSpeed: 500,
  nav: 4, // proportional navigation constant
  fuze: 16, // m
  arm: 0.5, // s before the fuze works
  life: 16, // s
  damage: 70,
  launchKick: 40, // m/s along the nose, on top of the shooter's velocity
  count: 2,
  cooldown: 1.5, // s between launches
};

export type MissileStatus = 'flying' | 'lost' | 'hit' | 'expired';

export interface Missile {
  id: number;
  owner: Side;
  target: Side;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  age: number;
  status: MissileStatus;
}

export interface Lock {
  locked: boolean;
  range: number;
  angle: number; // rad between the seeker axis and the target
}

/** Can the seeker see the target? `axis` defaults to the nose; the player's helmet slaves it to the head. */
export function seekerLock(shooter: FlightState, target: FlightState, axis: Vec3 = noseDir(shooter)): Lock {
  const r = sub(position(target), position(shooter));
  const range = len(r);
  const angle = Math.acos(Math.max(-1, Math.min(1, dot(norm(axis), norm(r)))));
  // Never from the rear hemisphere of the jet: the airframe blocks the view.
  const behind = dot(norm(r), noseDir(shooter)) < -0.3;
  const locked = !behind && angle <= IR_MISSILE.lockCone && range >= IR_MISSILE.minRange && range <= IR_MISSILE.maxRange;
  return { locked, range, angle };
}

export function launchMissile(id: number, owner: Side, target: Side, shooter: FlightState): Missile {
  const v = add(velocity(shooter), scale(noseDir(shooter), IR_MISSILE.launchKick));
  return { id, owner, target, x: shooter.x, y: shooter.y - 1.5, z: shooter.z, vx: v.x, vy: v.y, vz: v.z, age: 0, status: 'flying' };
}

export const missilePos = (m: Missile): Vec3 => vec(m.x, m.y, m.z);
export const missileVel = (m: Missile): Vec3 => vec(m.vx, m.vy, m.vz);

/** Moves one missile by dt against a target (assumed to fly straight during the step). Returns the new missile. */
export function stepMissile(m: Missile, target: FlightState, dt: number): Missile {
  if (m.status === 'hit' || m.status === 'expired') return m;
  const P = IR_MISSILE;
  const mp = missilePos(m);
  const vm = missileVel(m);
  const speed = len(vm);
  const vhat = speed > 1e-6 ? scale(vm, 1 / speed) : vec(0, 0, -1);
  const tp = position(target);
  const tv = velocity(target);
  const r = sub(tp, mp);
  const range = len(r);

  let status = m.status;
  if (status === 'flying' && Math.acos(Math.max(-1, Math.min(1, dot(vhat, norm(r))))) > P.gimbal) status = 'lost';

  // Guidance: a = N (Omega x v), limited by the lateral G the airflow allows at this speed.
  let acc = vec(0, -G, 0);
  if (status === 'flying' && range > 1) {
    const vrel = sub(tv, vm);
    const rxv = vec(r.y * vrel.z - r.z * vrel.y, r.z * vrel.x - r.x * vrel.z, r.x * vrel.y - r.y * vrel.x);
    const omega = scale(rxv, 1 / (range * range));
    let a = scale(vec(omega.y * vm.z - omega.z * vm.y, omega.z * vm.x - omega.x * vm.z, omega.x * vm.y - omega.y * vm.x), P.nav);
    const cap = P.maxG * G * Math.min(1, (speed / P.refSpeed) ** 2);
    const al = len(a);
    if (al > cap) a = scale(a, cap / al);
    acc = add(acc, a);
  }
  const thrust = m.age < P.burn ? P.boostAccel : 0;
  acc = add(acc, scale(vhat, thrust - P.drag * speed * speed));

  let nv = add(vm, scale(acc, dt));
  const ns = len(nv);
  if (ns > P.maxSpeed) nv = scale(nv, P.maxSpeed / ns);
  const np = add(mp, scale(nv, dt));
  const age = m.age + dt;

  // Proximity fuze: closest approach during the step, with the target moving in a straight line.
  const r1 = sub(add(tp, scale(tv, dt)), np);
  const d = sub(r1, r);
  const dd = dot(d, d);
  const u = dd < 1e-9 ? 1 : Math.max(0, Math.min(1, -dot(r, d) / dd));
  const closest = len(add(r, scale(d, u)));
  if (age >= P.arm && closest <= P.fuze) status = 'hit';
  else if (age >= P.life || np.y <= 0) status = 'expired';

  return { ...m, x: np.x, y: np.y, z: np.z, vx: nv.x, vy: nv.y, vz: nv.z, age, status };
}
