/**
 * Pilot's head relative to the airframe (FR-02). Pure maths, no DOM or three.js.
 * Angles are radians in the airframe frame: yaw > 0 looks left, pitch > 0 looks up.
 */
export interface Head {
  yaw: number;
  pitch: number;
}

/** Neck limits: wide to the sides (looking over the shoulder), tighter up and down. */
export const NECK = { yaw: 2.3, pitchUp: 1.0, pitchDown: 0.55 };

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));

export function clampHead(h: Head): Head {
  return { yaw: clamp(h.yaw, -NECK.yaw, NECK.yaw), pitch: clamp(h.pitch, -NECK.pitchDown, NECK.pitchUp) };
}

/**
 * Direction to a target given in airframe coordinates (x right, y up, z backward, like three.js),
 * as the head angles that would face it, clamped to the neck limits.
 */
export function aimAt(local: { x: number; y: number; z: number }): Head {
  return clampHead({ yaw: Math.atan2(-local.x, -local.z), pitch: Math.atan2(local.y, Math.hypot(local.x, local.z)) });
}

/** Moves the head toward a goal with exponential smoothing; frame-rate independent. */
export function stepHead(h: Head, goal: Head, dt: number, rate = 9): Head {
  const k = 1 - Math.exp(-rate * dt);
  return { yaw: h.yaw + (goal.yaw - h.yaw) * k, pitch: h.pitch + (goal.pitch - h.pitch) * k };
}
