/**
 * Short-range infrared missile (FR-08, minimal). Helmet-cued: the seeker can be slaved to where the pilot
 * looks, within an off-boresight limit, and needs a short continuous lock before launch.
 * In flight it boosts, then coasts and slows with drag; it steers by proportional navigation and is
 * limited in G, so a hard break at the right moment, or a long chase that drains its energy, defeats it.
 * All numbers are gameplay values (game-scale distances), not real weapon data.
 */
import { G, type FlightState } from '../flight/model';
import { add, angleBetween, len, noseOf, positionOf, scale, sub, unit, v3, velocityOf, type V3 } from './vec';

export const MISSILE = {
  perJet: 2,
  minRange: 300, // m: closer than this the seeker cannot lock (and the fuze would not arm)
  maxRange: 4500, // m: lock and launch range
  lockCone: 0.35, // rad: target must be this close to the cue (helmet look or nose)
  offBoresight: 1.05, // rad: and no further than this from the nose
  lockTime: 0.8, // s of continuous track before the lock tone
  cooldown: 1.5, // s between launches
  launchKick: 40, // m/s added along the nose at launch
  boostTime: 2.5, // s
  boostAccel: 250, // m/s^2
  drag: 0.00014, // per (m/s)^2
  turnDrag: 0.006, // extra deceleration per m/s^2 of manoeuvre
  navGain: 4,
  maxG: 25,
  seekerGimbal: 1.0, // rad: lost if the target falls further than this off the missile's flight path
  fuze: 15, // m: proximity fuze radius
  maxTime: 12, // s
  minSpeed: 280, // m/s after the boost: below this it falls away
  damage: 70, // a hit cripples; a second hit or the gun finishes the job
};

export type Side = 'a' | 'b';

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
  guided: boolean;
  done: boolean;
  flaresSeen: number; // flares already offered to this seeker (each later one fools it less)
}

export const missilePos = (m: Missile): V3 => v3(m.x, m.y, m.z);
export const missileVel = (m: Missile): V3 => v3(m.vx, m.vy, m.vz);

/**
 * True when the seeker can see the target this step: in range, close to the cue direction
 * (where the pilot looks, or the nose), and within the off-boresight limit.
 */
export function seekerSees(shooter: FlightState, target: FlightState, cue?: V3): boolean {
  const rel = sub(positionOf(target), positionOf(shooter));
  const range = len(rel);
  if (range < MISSILE.minRange || range > MISSILE.maxRange) return false;
  const dir = unit(rel);
  const nose = noseOf(shooter);
  if (angleBetween(nose, dir) > MISSILE.offBoresight) return false;
  return angleBetween(cue ?? nose, dir) < MISSILE.lockCone;
}

export function launchMissile(id: number, owner: Side, target: Side, shooter: FlightState): Missile {
  const nose = noseOf(shooter);
  const v = add(velocityOf(shooter), scale(nose, MISSILE.launchKick));
  // Start a little ahead and below the jet so it clears the airframe.
  const p = add(positionOf(shooter), add(scale(nose, 8), v3(0, -2, 0)));
  return { id, owner, target, x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, age: 0, guided: true, done: false, flaresSeen: 0 };
}

const cross = (a: V3, b: V3): V3 => v3(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);

/** Moves a missile one step toward its target. Returns whether it hit (proximity fuze) during the step. */
export function stepMissile(m: Missile, target: FlightState, dt: number): boolean {
  if (m.done) return false;
  const pos = missilePos(m);
  let vel = missileVel(m);
  const tPos = positionOf(target);
  const tVel = velocityOf(target);
  const r = sub(tPos, pos);
  const d = len(r) || 1;
  const speed = len(vel) || 1;
  const dir = scale(vel, 1 / speed);

  if (m.guided && angleBetween(dir, scale(r, 1 / d)) > MISSILE.seekerGimbal) m.guided = false;

  // Proportional navigation: turn at N times the line-of-sight rate, limited in G.
  let accel = v3(0, 0, 0);
  if (m.guided && !target.crashed) {
    const omega = scale(cross(r, sub(tVel, vel)), 1 / (d * d));
    accel = scale(cross(omega, vel), MISSILE.navGain);
    const a = len(accel);
    const aMax = MISSILE.maxG * G;
    if (a > aMax) accel = scale(accel, aMax / a);
  }
  const thrust = m.age < MISSILE.boostTime ? MISSILE.boostAccel : 0;
  const drag = MISSILE.drag * speed * speed + MISSILE.turnDrag * len(accel);
  vel = add(vel, scale(add(add(accel, scale(dir, thrust - drag)), v3(0, -G, 0)), dt));

  // Proximity fuze: closest approach during this step, with both moving in straight lines.
  const rel0 = sub(pos, tPos);
  const relV = sub(vel, tVel);
  const vv = relV.x * relV.x + relV.y * relV.y + relV.z * relV.z;
  const s = vv > 0 ? Math.min(dt, Math.max(0, -(rel0.x * relV.x + rel0.y * relV.y + rel0.z * relV.z) / vv)) : 0;
  const closest = len(add(rel0, scale(relV, s)));
  const armed = m.age > 0.4;

  m.x += vel.x * dt;
  m.y += vel.y * dt;
  m.z += vel.z * dt;
  m.vx = vel.x;
  m.vy = vel.y;
  m.vz = vel.z;
  m.age += dt;

  if (armed && closest < MISSILE.fuze && !target.crashed) {
    m.done = true;
    return true;
  }
  if (m.age > MISSILE.maxTime || m.y <= 0 || (m.age > MISSILE.boostTime && len(vel) < MISSILE.minSpeed)) m.done = true;
  return false;
}
