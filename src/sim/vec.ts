/** Minimal 3D vector maths for the simulation (plain objects, no three.js, so it runs anywhere). */
import { bodyBasis, type FlightState } from '../flight/model';

export interface V3 {
  x: number;
  y: number;
  z: number;
}

export const v3 = (x: number, y: number, z: number): V3 => ({ x, y, z });
export const add = (a: V3, b: V3): V3 => v3(a.x + b.x, a.y + b.y, a.z + b.z);
export const sub = (a: V3, b: V3): V3 => v3(a.x - b.x, a.y - b.y, a.z - b.z);
export const scale = (a: V3, k: number): V3 => v3(a.x * k, a.y * k, a.z * k);
export const dot = (a: V3, b: V3): number => a.x * b.x + a.y * b.y + a.z * b.z;
export const len = (a: V3): number => Math.hypot(a.x, a.y, a.z);
export const unit = (a: V3): V3 => scale(a, 1 / (len(a) || 1));
/** Angle between two unit vectors, rad. */
export const angleBetween = (a: V3, b: V3): number => Math.acos(Math.min(1, Math.max(-1, dot(a, b))));

export const positionOf = (s: FlightState): V3 => v3(s.x, s.y, s.z);
export const velocityOf = (s: FlightState): V3 => v3(s.fx * s.speed, s.fy * s.speed, s.fz * s.speed);
export const noseOf = (s: FlightState): V3 => bodyBasis(s).forward;

/** A world direction in the airframe's axes: x right, y up, z forward (along the nose). */
export function toBody(s: FlightState, dir: V3): V3 {
  const b = bodyBasis(s);
  return v3(dot(dir, b.right), dot(dir, b.up), dot(dir, b.forward));
}
