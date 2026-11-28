/**
 * First flight model: a deterministic point-mass driven by load factor (G) and bank angle.
 * The pilot commands G with the stick and banks to aim that lift, as in a real fighter:
 *   flight-path rate  dγ/dt = g/V · (n·cos φ − cos γ)
 *   heading rate      dψ/dt = g/V · (n·sin φ / cos γ)
 * Pure functions only, so the same code runs in a Web Worker, in tests and (later) on the multiplayer host.
 * All numbers are gameplay values, not real aircraft performance.
 */

export const G = 9.81;

export interface FlightInput {
  pitch: number; // -1 (push) .. 1 (pull)
  roll: number; // -1 (left) .. 1 (right)
  throttle: number; // 0 .. 1 (1 = full afterburner)
}

export interface FlightState {
  x: number; // east, m
  y: number; // altitude, m
  z: number; // south, m (three.js convention: -z is north)
  heading: number; // ψ, rad, 0 = north, clockwise positive
  pitch: number; // γ, flight-path angle, rad
  roll: number; // φ, bank angle, rad, right wing down positive
  speed: number; // m/s true airspeed
  gLoad: number; // load factor n felt by the pilot
  crashed: boolean;
}

export interface Airframe {
  maxRollRate: number; // rad/s
  maxG: number; // positive G limit
  minG: number; // negative G limit
  cornerSpeed: number; // m/s: below this, available G falls with speed squared
  minSpeed: number; // m/s
  maxSpeed: number; // m/s
  thrustAccel: number; // m/s^2 at full throttle
  parasiteDrag: number; // per (m/s)^2
  inducedDrag: number; // m/s^2 per G^2
}

export const F47_GAME: Airframe = {
  maxRollRate: 3.0,
  maxG: 9,
  minG: -3,
  cornerSpeed: 230,
  minSpeed: 60,
  maxSpeed: 650,
  thrustAccel: 24,
  parasiteDrag: 0.00009,
  inducedDrag: 0.09,
};

export function initialState(): FlightState {
  return { x: 0, y: 3000, z: 0, heading: 0, pitch: 0, roll: 0, speed: 250, gLoad: 1, crashed: false };
}

const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
const TAU = Math.PI * 2;
const wrap0to2pi = (a: number): number => ((a % TAU) + TAU) % TAU;
const wrapPi = (a: number): number => Math.atan2(Math.sin(a), Math.cos(a));

/** G available at this speed: lift grows with speed squared until the structural limit. */
export function availableG(speed: number, af: Airframe = F47_GAME): number {
  return clamp(af.maxG * (speed / af.cornerSpeed) ** 2, 1, af.maxG);
}

/** Neutral stick holds 1 G; full pull asks for all the G the speed allows. */
export function commandedG(pitchInput: number, speed: number, af: Airframe = F47_GAME): number {
  const p = clamp(pitchInput, -1, 1);
  return p >= 0 ? 1 + p * (availableG(speed, af) - 1) : 1 + p * (1 - af.minG);
}

export function step(s: FlightState, input: FlightInput, dt: number, af: Airframe = F47_GAME): FlightState {
  if (s.crashed) return s;
  const roll = wrapPi(s.roll + clamp(input.roll, -1, 1) * af.maxRollRate * dt);
  const n = commandedG(input.pitch, s.speed, af);
  const v = s.speed;
  const cosG = Math.max(0.05, Math.cos(s.pitch));

  const pitch = clamp(s.pitch + (G / v) * (n * Math.cos(roll) - Math.cos(s.pitch)) * dt, -1.5, 1.5);
  const heading = wrap0to2pi(s.heading + (G / v) * ((n * Math.sin(roll)) / cosG) * dt);

  const thrust = clamp(input.throttle, 0, 1) * af.thrustAccel;
  const drag = af.parasiteDrag * v * v + af.inducedDrag * n * n;
  const speed = clamp(v + (thrust - drag - G * Math.sin(pitch)) * dt, af.minSpeed, af.maxSpeed);

  const horiz = speed * Math.cos(pitch) * dt;
  const y = s.y + speed * Math.sin(pitch) * dt;
  return {
    x: s.x + horiz * Math.sin(heading),
    y: Math.max(0, y),
    z: s.z - horiz * Math.cos(heading),
    heading,
    pitch,
    roll,
    speed,
    gLoad: n,
    crashed: y <= 0,
  };
}
