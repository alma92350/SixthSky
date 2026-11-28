import type { FlightState } from '../flight/model';
import { add, dot, len, noseDir, norm, position, scale, sub, velocity, type Vec3 } from './geom';

/**
 * The Duel rule: keep the other jet inside your lock cone, in range, and the seconds add up. First pilot to
 * accumulate `winSeconds` of lock wins. Break the lock and your count drains slowly. No projectiles, no damage:
 * it is a game of position and energy. Gameplay values.
 */
export const LOCK = {
  cone: 0.17, // rad (about 10 degrees) off the nose
  range: 2500, // m
  minRange: 100, // m: too close to hold a lock
  winSeconds: 6, // cumulative seconds of lock needed to win
  decay: 0.5, // seconds of count lost per second without a lock
};

export interface Lock {
  locked: boolean;
  range: number;
  angle: number; // rad off the nose
}

export function lockOn(me: FlightState, foe: FlightState): Lock {
  const r = sub(position(foe), position(me));
  const range = len(r);
  const angle = Math.acos(Math.max(-1, Math.min(1, dot(noseDir(me), norm(r)))));
  return { locked: angle <= LOCK.cone && range >= LOCK.minRange && range <= LOCK.range, range, angle };
}

/** The new lock count after one step: grows while locked, drains while not. */
export function stepLockTime(seconds: number, locked: boolean, dt: number): number {
  return locked ? seconds + dt : Math.max(0, seconds - LOCK.decay * dt);
}

/** Where to point to put the foe in the cone: the foe's position with a short lead. */
export function aimDirection(me: FlightState, foe: FlightState): Vec3 {
  const lead = add(position(foe), scale(velocity(foe), 0.5));
  return norm(sub(lead, position(me)));
}
