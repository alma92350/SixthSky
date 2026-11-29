/**
 * The pilot's head, separate from the airframe (FR-01, FR-02).
 * Angles are relative to the airframe: yaw positive to the right, pitch positive up.
 * The cockpit is fixed to the airframe, so turning the head never changes the flight path.
 *
 * Padlock view: the head swings toward a threat at a limited rate and stops at the neck limits.
 * Free look: the player offsets the head by hand; it springs back to centre when released.
 *
 * Pure and deterministic (no DOM, no randomness): it runs the same in the browser, in tests and on a host.
 */
import { bodyBasis, type FlightState } from './model';

export interface HeadState {
  yaw: number; // rad, right positive
  pitch: number; // rad, up positive
}

export interface HeadLimits {
  yaw: number; // rad, symmetric left and right
  pitchUp: number;
  pitchDown: number;
}

/** A pilot can turn the head and shoulders well past the canopy bow, but not look straight behind. */
export const PILOT_NECK: HeadLimits = { yaw: 2.2, pitchUp: 1.0, pitchDown: 0.85 };

export const PADLOCK_GAIN = 8; // 1/s: how hard the head chases the target
export const PADLOCK_MAX_RATE = 6; // rad/s: head swing speed limit
export const RECENTER_GAIN = 3; // 1/s: spring back to centre after free look

export const centeredHead = (): HeadState => ({ yaw: 0, pitch: 0 });

interface V3 {
  x: number;
  y: number;
  z: number;
}

const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));

/** Expresses a world-space direction in the airframe's own axes (x right, y up, z forward). */
export function directionInBody(s: FlightState, dir: V3): V3 {
  const b = bodyBasis(s);
  return {
    x: dir.x * b.right.x + dir.y * b.right.y + dir.z * b.right.z,
    y: dir.x * b.up.x + dir.y * b.up.y + dir.z * b.up.z,
    z: dir.x * b.forward.x + dir.y * b.forward.y + dir.z * b.forward.z,
  };
}

/** Head angles that would point the eye along a direction given in airframe axes. */
export function anglesToward(local: V3): HeadState {
  return { yaw: Math.atan2(local.x, local.z), pitch: Math.atan2(local.y, Math.hypot(local.x, local.z)) };
}

/** World-space direction the pilot is looking along. */
export function lookDirection(s: FlightState, h: HeadState): V3 {
  const b = bodyBasis(s);
  const cp = Math.cos(h.pitch);
  const f = cp * Math.cos(h.yaw);
  const r = cp * Math.sin(h.yaw);
  const u = Math.sin(h.pitch);
  return {
    x: b.forward.x * f + b.right.x * r + b.up.x * u,
    y: b.forward.y * f + b.right.y * r + b.up.y * u,
    z: b.forward.z * f + b.right.z * r + b.up.z * u,
  };
}

export interface HeadCommand {
  /** Head angles toward the padlocked target, or null when padlock is off. */
  padlock: HeadState | null;
  /** Free-look movement requested this frame (rad). */
  look: { yaw: number; pitch: number };
  /** True while the player is actively looking around (a drag or stick held), so the head must not spring back. */
  looking: boolean;
}

export interface HeadUpdate {
  head: HeadState;
  /** With padlock on: false when the target is beyond what the neck can reach (e.g. behind the jet). */
  padlockInLimits: boolean;
}

const withinLimits = (h: HeadState, lim: HeadLimits): boolean => Math.abs(h.yaw) <= lim.yaw && h.pitch <= lim.pitchUp && h.pitch >= -lim.pitchDown;
const clampHead = (h: HeadState, lim: HeadLimits): HeadState => ({ yaw: clamp(h.yaw, -lim.yaw, lim.yaw), pitch: clamp(h.pitch, -lim.pitchDown, lim.pitchUp) });

export function updateHead(h: HeadState, c: HeadCommand, dt: number, lim: HeadLimits = PILOT_NECK): HeadUpdate {
  if (c.padlock) {
    const goal = clampHead(c.padlock, lim);
    const maxStep = PADLOCK_MAX_RATE * dt;
    const chase = (cur: number, to: number): number => cur + clamp((to - cur) * Math.min(1, PADLOCK_GAIN * dt), -maxStep, maxStep);
    return { head: { yaw: chase(h.yaw, goal.yaw), pitch: chase(h.pitch, goal.pitch) }, padlockInLimits: withinLimits(c.padlock, lim) };
  }
  if (c.looking || c.look.yaw !== 0 || c.look.pitch !== 0) {
    return { head: clampHead({ yaw: h.yaw + c.look.yaw, pitch: h.pitch + c.look.pitch }, lim), padlockInLimits: true };
  }
  const k = Math.min(1, RECENTER_GAIN * dt);
  return { head: { yaw: h.yaw - h.yaw * k, pitch: h.pitch - h.pitch * k }, padlockInLimits: true };
}
