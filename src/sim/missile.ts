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

/**
 * Medium-range radar missile (FR-08, stage 1c): the main weapon beyond visual range. Launch needs the
 * shooter's radar on and a weapons-quality track. Mid-course it flies toward the shooter's track, updated by
 * datalink while the shooter keeps the radar on (inertial toward the last update otherwise); in the last few
 * kilometres its own active seeker takes over. Defences: notching (flying at 90 degrees to it, where its
 * Doppler seeker loses the target in the clutter) and chaff, which works best while notching.
 */
export const MRM = {
  perJet: 2,
  minRange: 1500, // m
  maxRange: 25000, // m: head-on launch range against a non-manoeuvring target (game scale)
  cooldown: 2,
  launchKick: 40,
  boostTime: 4,
  boostAccel: 220,
  drag: 0.00004,
  turnDrag: 0.004,
  navGain: 4,
  maxG: 30,
  seekerGimbal: 1.0,
  seekerRange: 7000, // m: the active seeker switches on this close to the predicted target
  fuze: 18,
  maxTime: 45,
  minSpeed: 250,
  damage: 70,
  notchRadial: 60, // m/s: below this closing speed (target flying across the seeker's line of sight), it may lose lock
  notchChance: 0.3, // one roll per missile, the first time its active seeker sees the target notching
};

/**
 * Radar missile launch zone against a target (stage 2 HUD graphic). Calibrated by flying the real missile
 * (tests/launch-zone.test.ts): `rmax` is the furthest shot that hits a target that keeps flying straight,
 * `nez` (no-escape zone) the furthest that still hits one turning away at full throttle. Both grow with the
 * target's speed toward the shooter (head-on shots reach much further than shots at a fleeing jet) and with
 * the shooter's own speed (the missile starts with it). Kept a little short of the measured edge.
 */
export function launchZone(shooter: FlightState, targetPos: V3, targetVel: V3): { rmax: number; nez: number; range: number } {
  const rel = sub(targetPos, positionOf(shooter));
  const range = len(rel);
  const los = range > 1 ? scale(rel, 1 / range) : noseOf(shooter);
  const closing = -(targetVel.x * los.x + targetVel.y * los.y + targetVel.z * los.z); // + when he comes at me
  const own = (shooter.speed - 250) * 20;
  const rmaxRaw = 16000 + closing * (closing > 0 ? 110 : 24) + own;
  const rmax = Math.max(MRM.minRange, Math.min(MRM.maxRange, rmaxRaw * 0.95));
  const nez = Math.max(MRM.minRange, Math.min(rmax * 0.85, (10000 + Math.max(0, closing) * 34 + own) * 0.85));
  return { rmax, nez, range };
}

export type Side = 'a' | 'b';
export type MissileKind = 'ir' | 'radar';

export interface Missile {
  id: number;
  kind: MissileKind;
  active: boolean; // radar missile: own seeker on (always true for IR)
  chaffSeen: number; // chaff bundles already offered to the radar seeker
  notchRolled: boolean; // radar missile: the notch has had its one chance against this seeker
  /** Training missiles (Academy) are easier to notch than MRM.notchChance. */
  notchChance?: number;
  /** Radar missile: the last guidance point received by datalink (flown to inertially when updates stop). */
  gx: number;
  gy: number;
  gz: number;
  gvx: number;
  gvy: number;
  gvz: number;
  owner: Side; // the team that fired it
  target: string; // the aircraft it was fired at: 'a', 'b' or a drone id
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

export function launchMissile(id: number, owner: Side, target: string, shooter: FlightState, kind: MissileKind = 'ir', aim?: { pos: V3; vel: V3 }): Missile {
  const nose = noseOf(shooter);
  const v = add(velocityOf(shooter), scale(nose, (kind === 'ir' ? MISSILE : MRM).launchKick));
  // Start a little ahead and below the jet so it clears the airframe.
  const p = add(positionOf(shooter), add(scale(nose, 8), v3(0, -2, 0)));
  const g = aim ?? { pos: add(p, scale(nose, 10000)), vel: v3(0, 0, 0) };
  return {
    id,
    kind,
    active: kind === 'ir',
    chaffSeen: 0,
    notchRolled: false,
    gx: g.pos.x,
    gy: g.pos.y,
    gz: g.pos.z,
    gvx: g.vel.x,
    gvy: g.vel.y,
    gvz: g.vel.z,
    owner,
    target,
    x: p.x,
    y: p.y,
    z: p.z,
    vx: v.x,
    vy: v.y,
    vz: v.z,
    age: 0,
    guided: true,
    done: false,
    flaresSeen: 0,
  };
}

/** Radar missile: a fresh datalink update of where the target is (from the shooter's track). */
export function datalink(m: Missile, pos: V3, vel: V3): void {
  m.gx = pos.x;
  m.gy = pos.y;
  m.gz = pos.z;
  m.gvx = vel.x;
  m.gvy = vel.y;
  m.gvz = vel.z;
}

/** Radar missile: true when the target flies across the seeker's line of sight (a notch). */
export function isNotching(m: Missile, target: FlightState): boolean {
  const los = unit(sub(positionOf(target), missilePos(m)));
  const radial = Math.abs(los.x * target.fx + los.y * target.fy + los.z * target.fz) * target.speed;
  return radial < MRM.notchRadial;
}

const cross = (a: V3, b: V3): V3 => v3(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);

/**
 * Moves a missile one step. It steers toward its seeker's target (IR, or an active radar seeker) or, for a
 * radar missile still in mid-course, toward its last datalink point. The fuze always works on the real jet.
 * Returns whether it hit (proximity fuze) during the step.
 */
export function stepMissile(m: Missile, target: FlightState, dt: number): boolean {
  if (m.done) return false;
  const P = m.kind === 'radar' ? MRM : MISSILE;
  const pos = missilePos(m);
  let vel = missileVel(m);
  const tPos = positionOf(target);
  const tVel = velocityOf(target);
  // Mid-course radar missile: fly to where the datalink says he will be (the point moves with his velocity).
  if (m.kind === 'radar' && !m.active) {
    m.gx += m.gvx * dt;
    m.gy += m.gvy * dt;
    m.gz += m.gvz * dt;
    if (len(sub(v3(m.gx, m.gy, m.gz), pos)) < MRM.seekerRange) m.active = true;
  }
  const steerPos = m.active ? tPos : v3(m.gx, m.gy, m.gz);
  const steerVel = m.active ? tVel : v3(m.gvx, m.gvy, m.gvz);
  const r = sub(steerPos, pos);
  const d = len(r) || 1;
  const speed = len(vel) || 1;
  const dir = scale(vel, 1 / speed);

  if (m.guided && m.active && angleBetween(dir, scale(r, 1 / d)) > P.seekerGimbal) m.guided = false;

  // Proportional navigation: turn at N times the line-of-sight rate, limited in G.
  let accel = v3(0, 0, 0);
  if (m.guided && !target.crashed) {
    const omega = scale(cross(r, sub(steerVel, vel)), 1 / (d * d));
    accel = scale(cross(omega, vel), P.navGain);
    const a = len(accel);
    const aMax = P.maxG * G;
    if (a > aMax) accel = scale(accel, aMax / a);
  }
  const thrust = m.age < P.boostTime ? P.boostAccel : 0;
  const drag = P.drag * speed * speed + P.turnDrag * len(accel);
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

  if (armed && closest < P.fuze && !target.crashed) {
    m.done = true;
    return true;
  }
  if (m.age > P.maxTime || m.y <= 0 || (m.age > P.boostTime && len(vel) < P.minSpeed)) m.done = true;
  return false;
}
