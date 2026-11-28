import type { FlightState } from '../flight/model';
import { dot, len, noseDir, norm, position, scale, sub, velocity, vec, type Vec3 } from './geom';

/**
 * Minimal guns model (hit-scan solution, no bullets in flight). Stage 1b item 4 (FR-08) will extend it with
 * ammunition, a pipper and the missile. Gameplay values, not real ballistics.
 */
export const GUN = {
  muzzle: 1000, // m/s relative to the shooter
  range: 1200, // m
  hitRadius: 14, // m
  dps: 55, // damage per second while on target
  ammoSeconds: 14, // seconds of fire in a magazine
  hp: 100,
};

export interface GunSolution {
  hit: boolean;
  miss: number; // m, closest approach of the bullet stream to the target
  range: number; // m
}

/** Bullets inherit the shooter's velocity, so work in the shooter's frame. */
export function gunSolution(shooter: FlightState, target: FlightState): GunSolution {
  const r = sub(position(target), position(shooter));
  const range = len(r);
  const w = sub(sub(velocity(target), velocity(shooter)), scale(noseDir(shooter), GUN.muzzle));
  const ww = dot(w, w);
  const tMax = GUN.range / GUN.muzzle;
  const t = ww < 1e-9 ? 0 : Math.min(tMax, Math.max(0, -dot(r, w) / ww));
  const miss = len(vec(r.x + w.x * t, r.y + w.y * t, r.z + w.z * t));
  return { hit: range <= GUN.range && miss <= GUN.hitRadius, miss, range };
}

/** Direction (world) the nose must point so the bullet stream meets the target: lead computing. */
export function leadDirection(shooter: FlightState, target: FlightState): Vec3 {
  const r = sub(position(target), position(shooter));
  const vr = sub(velocity(target), velocity(shooter));
  let t = len(r) / GUN.muzzle;
  for (let i = 0; i < 3; i++) t = len(vec(r.x + vr.x * t, r.y + vr.y * t, r.z + vr.z * t)) / GUN.muzzle;
  return norm(vec(r.x + vr.x * t, r.y + vr.y * t, r.z + vr.z * t));
}
