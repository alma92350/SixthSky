import type { FlightState } from '../flight/model';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export const vec = (x: number, y: number, z: number): Vec3 => ({ x, y, z });
export const add = (a: Vec3, b: Vec3): Vec3 => vec(a.x + b.x, a.y + b.y, a.z + b.z);
export const sub = (a: Vec3, b: Vec3): Vec3 => vec(a.x - b.x, a.y - b.y, a.z - b.z);
export const scale = (a: Vec3, k: number): Vec3 => vec(a.x * k, a.y * k, a.z * k);
export const dot = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z;
export const len = (a: Vec3): number => Math.hypot(a.x, a.y, a.z);
export const norm = (a: Vec3): Vec3 => {
  const l = len(a);
  return l < 1e-9 ? vec(0, 0, -1) : scale(a, 1 / l);
};

export const position = (s: FlightState): Vec3 => vec(s.x, s.y, s.z);

/** Direction from heading (0 = north = -z, clockwise) and elevation. */
export function fromAngles(heading: number, elevation: number): Vec3 {
  const c = Math.cos(elevation);
  return vec(c * Math.sin(heading), Math.sin(elevation), -c * Math.cos(heading));
}

/** Velocity vector, m/s. */
export function velocity(s: FlightState): Vec3 {
  return scale(fromAngles(s.heading, s.pitch), s.speed);
}

/** Where the nose (and so the lock cone) points: the flight path raised by the angle of attack. */
export function noseDir(s: FlightState): Vec3 {
  return fromAngles(s.heading, s.pitch + s.aoa);
}
