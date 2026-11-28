/**
 * Flight model v2: a deterministic point-mass driven by load factor (G) and bank angle, with angle of attack.
 * The stick commands G; angle of attack (AoA) is the state that produces it, rate-limited, through a lift
 * curve that peaks at `aoaMax` and falls away past it (stall). Three assist levels (FR-13):
 *   assisted: AoA limited below the stall, auto-trim holds the flight path in a bank, auto-throttle
 *             floor near stall speed. It cannot stall.
 *   standard: AoA limited at the peak of the curve; below stall speed the jet mushes and the nose drops.
 *   manual:   no limiter. Demanding more AoA than the airframe can use is a deep stall: lift collapses,
 *             drag climbs and the jet drops a wing (departure). Thrust vectoring keeps authority.
 * v1 summary, still true:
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
  aoa: number; // angle of attack, rad: nose attitude = pitch + aoa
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
  aoaMax: number; // AoA at peak lift, rad
  aoaRate: number; // max AoA change, rad/s
  thrustVector: number; // 0..1: share of full-throttle pitch authority kept past the stall
  stallDrag: number; // m/s^2 per rad past aoaMax (at corner speed)
  departure: number; // rad/s of uncommanded roll per aoaMax of excess AoA, manual mode, no vectoring
}

export type Assist = 'assisted' | 'standard' | 'manual';

export const F47_GAME: Airframe = {
  maxRollRate: 3.0,
  maxG: 9,
  minG: -3,
  cornerSpeed: 230,
  minSpeed: 25,
  maxSpeed: 650,
  thrustAccel: 24,
  parasiteDrag: 0.00009,
  inducedDrag: 0.09,
  aoaMax: 0.4,
  aoaRate: 3,
  thrustVector: 0,
  stallDrag: 40,
  departure: 2.5,
};

/** Agile tailless jet with vectored thrust (gameplay values). */
export const J50_GAME: Airframe = { ...F47_GAME, maxRollRate: 3.4, cornerSpeed: 210, thrustAccel: 22, thrustVector: 0.8 };

/** G the wing makes at peak lift (CL = 1): grows with speed squared. May be below 1 when slow. */
export function liftableG(speed: number, af: Airframe = F47_GAME): number {
  return af.maxG * (speed / af.cornerSpeed) ** 2;
}

/** AoA flying 1 G straight and level at this speed. */
export function trimAoa(speed: number, af: Airframe = F47_GAME): number {
  return af.aoaMax / liftableG(speed, af);
}

export function initialState(): FlightState {
  return { x: 0, y: 3000, z: 0, heading: 0, pitch: 0, roll: 0, speed: 250, aoa: trimAoa(250), gLoad: 1, crashed: false };
}

const AOA_ABS_MAX = 1.2; // hard stop for AoA in any mode, rad
const POST_STALL_SPAN = 0.5; // rad past aoaMax over which lift falls to its floor
const POST_STALL_FLOOR = 0.4;

/** Lift coefficient relative to its peak: linear to aoaMax, then falling to a floor. */
export function liftCurve(aoa: number, af: Airframe = F47_GAME): number {
  if (aoa <= af.aoaMax) return aoa / af.aoaMax;
  return 1 - (1 - POST_STALL_FLOOR) * Math.min(1, (aoa - af.aoaMax) / POST_STALL_SPAN);
}

/** True when the wing is stalled: past peak lift, or at the limit with less than 1 G of lift. */
export function isStalled(s: FlightState, af: Airframe = F47_GAME): boolean {
  return s.aoa > af.aoaMax * 1.02 || (s.aoa >= af.aoaMax * 0.95 && s.gLoad < 1);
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

export function step(s: FlightState, input: FlightInput, dt: number, af: Airframe = F47_GAME, assist: Assist = 'standard'): FlightState {
  if (s.crashed) return s;
  const v = s.speed;
  const pitchIn = clamp(input.pitch, -1, 1);
  let throttle = clamp(input.throttle, 0, 1);
  const cosPitch = Math.cos(s.pitch);

  // 1. What the pilot (or the assist) asks for, as load factor, then as the AoA that makes it.
  const lift = liftableG(v, af);
  let nCmd: number;
  let aoaCap = af.aoaMax;
  if (assist === 'manual') {
    nCmd = pitchIn >= 0 ? 1 + pitchIn * (af.maxG - 1) : 1 + pitchIn * (1 - af.minG);
    aoaCap = AOA_ABS_MAX;
  } else if (assist === 'assisted') {
    aoaCap = af.aoaMax * 0.9;
    const trim = clamp(cosPitch / Math.max(0.2, Math.cos(s.roll)), 0.3, 4); // holds the flight path in a bank
    const room = Math.max(trim, availableG(v, af));
    nCmd = pitchIn >= 0 ? trim + pitchIn * (room - trim) : trim + pitchIn * (trim - af.minG);
    if (v < 1.25 * af.cornerSpeed * Math.sqrt(1 / (0.9 * af.maxG))) throttle = 1; // stall protection
  } else {
    nCmd = commandedG(pitchIn, v, af);
  }
  const aoaWanted = clamp((af.aoaMax * nCmd) / lift, -af.aoaMax / 3, aoaCap);
  const maxStep = af.aoaRate * dt;
  const aoa = s.aoa + clamp(aoaWanted - s.aoa, -maxStep, maxStep);

  // 2. Lift at that AoA, plus vectored thrust once the wing has run out of lift.
  const vectored = af.thrustVector * throttle * clamp(aoa / af.aoaMax, 0, 1.5) * 2;
  const n = lift * liftCurve(aoa, af) + vectored;

  // 3. Departure: past the stall in manual mode the jet drops a wing, less so with vectoring.
  const excess = Math.max(0, aoa - af.aoaMax * 1.15) / af.aoaMax;
  const wingDrop = assist === 'manual' ? af.departure * excess * (1 - af.thrustVector) * (s.roll >= 0 ? 1 : -1) : 0;
  const roll = wrapPi(s.roll + (clamp(input.roll, -1, 1) * af.maxRollRate + wingDrop) * dt);

  const cosG = Math.max(0.05, cosPitch);
  const pitch = clamp(s.pitch + (G / v) * (n * Math.cos(roll) - Math.cos(s.pitch)) * dt, -1.5, 1.5);
  const heading = wrap0to2pi(s.heading + (G / v) * ((n * Math.sin(roll)) / cosG) * dt);

  const thrust = throttle * af.thrustAccel;
  const stallDrag = af.stallDrag * (Math.max(0, aoa - af.aoaMax) / 0.3) * (v / af.cornerSpeed) ** 2;
  const drag = af.parasiteDrag * v * v + af.inducedDrag * n * n + stallDrag;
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
    aoa,
    gLoad: n,
    crashed: y <= 0,
  };
}
