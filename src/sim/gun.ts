/**
 * Minimal gun model (enough for a guns-only duel; the full weapon set is FR-08, backlog item 5).
 * Bullets leave the nose at a fixed speed and carry the shooter's velocity, so the shooter must point
 * at where the target will be (lead). Hits are rolled with the seeded RNG from the aiming error.
 * All numbers are gameplay values.
 */
import type { FlightState } from '../flight/model';
import { add, angleBetween, len, noseOf, positionOf, scale, sub, unit, velocityOf, type V3 } from './vec';

export const GUN = {
  range: 1200, // m: beyond this, no hits
  bulletSpeed: 1000, // m/s relative to the shooter
  roundsPerSecond: 50,
  damage: 4, // per hit; jets have 100 health
  ammo: 500,
  dispersion: 0.004, // rad: spread of the burst
  targetRadius: 7, // m: how big the target looks to a bullet
};

export interface GunSolution {
  range: number;
  /** Unit vector from the shooter to the point the nose must cover. */
  leadDir: V3;
  /** Angle between the shooter's nose and the lead direction, rad. */
  error: number;
  /** Seconds a round takes to reach the target. */
  timeOfFlight: number;
}

export function gunSolution(shooter: FlightState, target: FlightState): GunSolution {
  const rel = sub(positionOf(target), positionOf(shooter));
  const range = len(rel);
  const timeOfFlight = range / GUN.bulletSpeed;
  // The bullet keeps the shooter's velocity, so only the relative velocity needs leading.
  const relVel = sub(velocityOf(target), velocityOf(shooter));
  const leadDir = unit(add(rel, scale(relVel, timeOfFlight)));
  return { range, leadDir, error: angleBetween(noseOf(shooter), leadDir), timeOfFlight };
}

/** Chance that one round hits, from range and aiming error. */
export function hitChance(range: number, error: number): number {
  if (range > GUN.range || range < 1) return 0;
  const cone = GUN.dispersion + Math.atan(GUN.targetRadius / range);
  if (error > 3 * cone) return 0;
  return Math.exp(-((error / cone) ** 2));
}

/**
 * Where the target must sit on the screen for the bullets to hit: the lead-computing pipper.
 * Bullets hit when the nose covers the lead point, so the target has to appear offset from the nose by
 * (target direction - lead direction). Returns a world unit vector from the shooter's eye.
 */
export function pipperDirection(shooter: FlightState, target: FlightState): V3 {
  const sol = gunSolution(shooter, target);
  const toTarget = unit(sub(positionOf(target), positionOf(shooter)));
  return unit(add(noseOf(shooter), sub(toTarget, sol.leadDir)));
}
