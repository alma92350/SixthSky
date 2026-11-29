/**
 * Flight model v2: a deterministic point-mass with full attitude, angle of attack and stall.
 *
 * The state holds the velocity direction `f` (flight path) and the lift direction `u` (perpendicular to f,
 * out of the top of the jet). Rolling spins `u` around `f`; the stick commands a load factor n along `u`,
 * which bends the path:   dV/dt direction = (n·g·u + g_perp) / speed.
 * The airframe's nose sits `alpha` radians from the path toward `u`: that is what the pilot's eye sees,
 * while the flight-path marker shows where the jet is actually going.
 * Because attitude is vectors, not Euler angles, the jet can fly loops, vertical climbs and inverted flight.
 *
 * Assist levels (FR-13):
 *  - assisted: auto-trim (neutral stick holds the flight path in a bank) + angle-of-attack limiter, cannot stall
 *  - standard: neutral stick = 1 G, angle-of-attack limiter, the pilot trims the path himself
 *  - manual:   no limiter; pulling past the stall angle loses lift, drops the nose and bleeds energy.
 *              Airframes with thrust vectoring keep control and can point the nose at very high angles.
 *
 * Pure functions only, so the same code runs in a Web Worker, in tests and (later) on the multiplayer host.
 * All numbers are gameplay values, not real aircraft performance.
 */

export const G = 9.81;

export type AssistLevel = 'assisted' | 'standard' | 'manual';

export interface FlightInput {
  pitch: number; // -1 (push) .. 1 (pull)
  roll: number; // -1 (left) .. 1 (right)
  throttle: number; // 0 .. 1 (1 = full afterburner)
  assist?: AssistLevel; // default 'standard'
}

export interface FlightState {
  x: number; // east, m
  y: number; // altitude, m
  z: number; // south, m (three.js convention: -z is north)
  fx: number; // unit vector along the flight path (velocity direction)
  fy: number;
  fz: number;
  ux: number; // unit lift vector: perpendicular to the path, out of the jet's top
  uy: number;
  uz: number;
  speed: number; // m/s true airspeed
  alpha: number; // angle of attack, rad: nose above the path (+) or below it (-)
  gLoad: number; // load factor n felt by the pilot
  stalled: boolean; // |alpha| beyond the stall angle
  crashed: boolean;
}

export interface Airframe {
  maxRollRate: number; // rad/s
  maxG: number; // structural positive G limit
  minG: number; // structural negative G limit
  cornerSpeed: number; // m/s: at this speed, full lift (at the stall angle) gives maxG
  minSpeed: number; // m/s
  maxSpeed: number; // m/s
  thrustAccel: number; // m/s^2 at full throttle
  parasiteDrag: number; // per (m/s)^2
  inducedDrag: number; // m/s^2 per G^2
  alphaStall: number; // rad: angle of attack where lift peaks
  alphaProtect: number; // fraction of alphaStall the limiter allows (assisted and standard)
  alphaMax: number; // rad: largest angle of attack reachable in manual mode
  thrustVectoring: number; // 0 (none) .. 1 (full): keeps nose control and adds lift beyond the stall
}

export const WARDEN: Airframe = {
  maxRollRate: 3.0,
  maxG: 9,
  minG: -3,
  cornerSpeed: 230,
  minSpeed: 60,
  maxSpeed: 650,
  thrustAccel: 24,
  parasiteDrag: 0.00009,
  inducedDrag: 0.09,
  alphaStall: 0.44, // about 25 degrees
  alphaProtect: 0.9,
  alphaMax: 0.62,
  thrustVectoring: 0,
};

/** The agile "knife fighter": thrust vectoring and a lower corner speed. */
export const RONIN: Airframe = {
  ...WARDEN,
  maxRollRate: 3.4,
  cornerSpeed: 205,
  thrustAccel: 26,
  alphaMax: 1.45, // about 83 degrees
  thrustVectoring: 1,
};

// ---- small vector helpers (plain numbers, no allocation-heavy classes) ----
interface V3 {
  x: number;
  y: number;
  z: number;
}
const v3 = (x: number, y: number, z: number): V3 => ({ x, y, z });
const dot = (a: V3, b: V3): number => a.x * b.x + a.y * b.y + a.z * b.z;
const cross = (a: V3, b: V3): V3 => v3(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
const scale = (a: V3, k: number): V3 => v3(a.x * k, a.y * k, a.z * k);
const add = (a: V3, b: V3): V3 => v3(a.x + b.x, a.y + b.y, a.z + b.z);
const sub = (a: V3, b: V3): V3 => v3(a.x - b.x, a.y - b.y, a.z - b.z);
const len = (a: V3): number => Math.hypot(a.x, a.y, a.z);
const unit = (a: V3): V3 => scale(a, 1 / (len(a) || 1));

const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
const TAU = Math.PI * 2;
const wrap0to2pi = (a: number): number => ((a % TAU) + TAU) % TAU;

const pathOf = (s: FlightState): V3 => v3(s.fx, s.fy, s.fz);
const liftOf = (s: FlightState): V3 => v3(s.ux, s.uy, s.uz);

/** Rotates `u` around the unit axis `k` by `angle` (Rodrigues). */
function rotateAround(u: V3, k: V3, angle: number): V3 {
  const c = Math.cos(angle);
  const sn = Math.sin(angle);
  return add(add(scale(u, c), scale(cross(k, u), sn)), scale(k, dot(k, u) * (1 - c)));
}

/** Lift available at full-lift angle of attack: grows with speed squared. */
/** The loyal-wingman drone: no pilot to protect, a little less agile and powerful than a fighter. */
/** The heavy two-seat "mothership": fast and long-legged, but slow to roll and poor in a turning fight. */
export const MONOLITH: Airframe = {
  ...WARDEN,
  maxRollRate: 2.2,
  maxG: 7,
  cornerSpeed: 255,
  maxSpeed: 680,
  thrustAccel: 23,
  parasiteDrag: 0.000085,
  inducedDrag: 0.12,
};

/** The "brawler": thrust vectoring, quick roll, the lowest corner speed. */
export const HARROW: Airframe = {
  ...WARDEN,
  maxRollRate: 3.5,
  cornerSpeed: 200,
  thrustAccel: 27,
  alphaMax: 1.3,
  thrustVectoring: 0.85,
};

export const DRONE_AIRFRAME: Airframe = {
  ...WARDEN,
  maxRollRate: 2.6,
  maxG: 8,
  thrustAccel: 22,
};

export function aeroG(speed: number, af: Airframe = WARDEN): number {
  return Math.max(1e-3, af.maxG * (speed / af.cornerSpeed) ** 2);
}

/** Angle of attack that holds 1 G at this speed (used to start a flight already trimmed). */
export function trimAlpha(speed: number, af: Airframe = WARDEN): number {
  return clamp((af.alphaStall * 1) / aeroG(speed, af), 0, af.alphaStall);
}

/** Builds a state from familiar angles: heading (0 = north, clockwise), flight-path angle and bank. */
export function makeState(o: Partial<{ x: number; y: number; z: number; heading: number; pitch: number; roll: number; speed: number; alpha: number; throttle: number }> = {}): FlightState {
  const heading = o.heading ?? 0;
  const pitch = o.pitch ?? 0;
  const roll = o.roll ?? 0;
  const speed = o.speed ?? 250;
  const f = v3(Math.sin(heading) * Math.cos(pitch), Math.sin(pitch), -Math.cos(heading) * Math.cos(pitch));
  const level = v3(-Math.sin(pitch) * Math.sin(heading), Math.cos(pitch), Math.sin(pitch) * Math.cos(heading));
  const right = cross(f, level);
  const u = add(scale(level, Math.cos(roll)), scale(right, Math.sin(roll)));
  return {
    x: o.x ?? 0,
    y: o.y ?? 3000,
    z: o.z ?? 0,
    fx: f.x,
    fy: f.y,
    fz: f.z,
    ux: u.x,
    uy: u.y,
    uz: u.z,
    speed,
    alpha: o.alpha ?? trimAlpha(speed),
    gLoad: 1,
    stalled: false,
    crashed: false,
  };
}

export function initialState(): FlightState {
  return makeState();
}

export interface Attitude {
  heading: number; // rad, 0 = north, clockwise positive
  pitch: number; // rad, nose above the horizon positive
  roll: number; // rad, right wing down positive
}

function attitudeOf(f: V3, u: V3): Attitude {
  const heading = wrap0to2pi(Math.atan2(f.x, -f.z));
  const pitch = Math.asin(clamp(f.y, -1, 1));
  const level = sub(v3(0, 1, 0), scale(f, f.y));
  if (len(level) < 1e-6) return { heading, pitch, roll: 0 };
  const l = unit(level);
  const roll = Math.atan2(dot(u, cross(f, l)), dot(u, l));
  return { heading, pitch, roll };
}

/** Directions of the airframe itself (what the pilot's eye sees): the nose is `alpha` off the flight path. */
export function bodyBasis(s: FlightState): { forward: V3; up: V3; right: V3 } {
  const f = pathOf(s);
  const u = liftOf(s);
  const c = Math.cos(s.alpha);
  const sn = Math.sin(s.alpha);
  return { forward: add(scale(f, c), scale(u, sn)), up: sub(scale(u, c), scale(f, sn)), right: cross(f, u) };
}

/** Euler angles of the airframe, for the HUD and tests. */
export function attitude(s: FlightState): Attitude {
  const b = bodyBasis(s);
  return attitudeOf(b.forward, b.up);
}

/** Euler angles of the flight path (velocity vector): heading, climb angle and bank of the lift vector. */
export function pathAttitude(s: FlightState): Attitude {
  return attitudeOf(pathOf(s), liftOf(s));
}

/** G available at this speed at the stall angle, clamped to [1, maxG]. */
export function availableG(speed: number, af: Airframe = WARDEN): number {
  return clamp(aeroG(speed, af), 1, af.maxG);
}

/**
 * Load factor the stick asks for. Neutral stick holds `trim` (1 G); full pull asks for `limit`;
 * full push asks for the negative G limit.
 */
export function commandedG(pitchInput: number, speed: number, af: Airframe = WARDEN, trim = 1, limit = availableG(speed, af)): number {
  const p = clamp(pitchInput, -1, 1);
  return p >= 0 ? trim + p * (Math.max(limit, trim) - trim) : trim + p * (trim - af.minG);
}

/** Auto-trim for the assisted level: the load factor that keeps the flight-path climb angle while banked. */
function autoTrim(f: V3, u: V3): number {
  const cosGamma = Math.sqrt(Math.max(0, 1 - f.y * f.y));
  if (cosGamma < 0.05) return 0; // vertical: gravity bends nothing, so hold with no lift
  const cosPhi = u.y / cosGamma; // bank angle of the lift vector
  const w = clamp(cosPhi / 0.5, 0, 1);
  const blend = w * w * (3 - 2 * w); // beyond about 60 degrees of bank the assist fades out
  return blend * (cosGamma / Math.max(cosPhi, 0.5)) + (1 - blend) * 1;
}

const ALPHA_LAG = 0.12; // s: how fast the nose follows the stick
const STALL_NOSE_DROP = 10; // 1/s: pitching moment pushing alpha back below the stall angle
const STALL_LIFT_WIDTH = 0.35; // lift falls to its floor within this fraction of alphaStall past the stall
const STALL_LIFT_FLOOR = 0.3;
const STALL_DRAG = 20; // m/s^2 of extra drag at one full alphaStall past the stall

export function step(s: FlightState, input: FlightInput, dt: number, af: Airframe = WARDEN): FlightState {
  if (s.crashed) return s;
  const assist = input.assist ?? 'standard';
  const limited = assist !== 'manual';
  const tv = af.thrustVectoring;
  const aS = af.alphaStall;
  const throttle = clamp(input.throttle, 0, 1);
  const v = s.speed;
  let f = pathOf(s);
  let u = liftOf(s);

  // Roll: spin the lift vector around the path. Control fades when stalled, unless thrust vectoring holds it.
  const excessIn = Math.max(0, Math.abs(s.alpha) - aS);
  const rollAuthority = 1 - 0.6 * (1 - tv) * Math.min(1, excessIn / (0.3 * aS));
  u = rotateAround(u, f, clamp(input.roll, -1, 1) * af.maxRollRate * rollAuthority * dt);

  // Stick -> load factor -> angle of attack the jet is asked to fly.
  const trim = assist === 'assisted' ? autoTrim(f, u) : 1;
  const gAero = aeroG(v, af);
  const gLimit = limited ? Math.min(af.maxG, gAero * af.alphaProtect) : af.maxG;
  const nCmd = commandedG(input.pitch, v, af, trim, gLimit);
  const alphaCap = limited ? aS * af.alphaProtect : af.alphaMax;
  const alphaReq = clamp((aS * nCmd) / gAero, -alphaCap, alphaCap);

  // The nose follows with a short lag; past the stall angle it is pushed back down (none with thrust vectoring).
  const excess = Math.max(0, Math.abs(s.alpha) - aS);
  const nosePush = (1 - tv) * STALL_NOSE_DROP * excess * Math.sign(s.alpha);
  const alpha = clamp(s.alpha + ((alphaReq - s.alpha) / ALPHA_LAG - nosePush) * dt, -af.alphaMax, af.alphaMax);

  // Lift from the angle of attack (collapsing past the stall), plus a vectored-thrust share at high angles.
  const aAbs = Math.abs(alpha);
  const over = Math.max(0, aAbs - aS);
  const liftShare = over === 0 ? aAbs / aS : Math.max(STALL_LIFT_FLOOR, 1 - over / (STALL_LIFT_WIDTH * aS));
  const nAero = gAero * liftShare * Math.sign(alpha);
  const nVector = (tv * af.thrustAccel * throttle * Math.sin(alpha)) / G;
  const n = clamp(nAero + nVector, af.minG, af.maxG);

  // Bend the path: lift along u plus the part of gravity perpendicular to the path.
  const gPerp = v3(G * f.y * f.x, -G + G * f.y * f.y, G * f.y * f.z);
  const accel = add(scale(u, n * G), gPerp);
  const fNew = unit(add(f, scale(accel, dt / v)));
  // Carry the lift vector along with the path (smallest rotation from the old path to the new one).
  const axis = cross(f, fNew);
  const sinT = len(axis);
  if (sinT > 1e-12) u = rotateAround(u, scale(axis, 1 / sinT), Math.asin(Math.min(1, sinT)));
  f = fNew;
  u = unit(sub(u, scale(f, dot(u, f)))); // keep (f, u) orthonormal

  // Energy: thrust minus drag minus climbing.
  const drag = af.parasiteDrag * v * v + af.inducedDrag * n * n + STALL_DRAG * (over / aS);
  const speed = clamp(v + (throttle * af.thrustAccel * Math.cos(alpha) - drag - G * f.y) * dt, af.minSpeed, af.maxSpeed);

  const y = s.y + f.y * speed * dt;
  return {
    x: s.x + f.x * speed * dt,
    y: Math.max(0, y),
    z: s.z + f.z * speed * dt,
    fx: f.x,
    fy: f.y,
    fz: f.z,
    ux: u.x,
    uy: u.y,
    uz: u.z,
    speed,
    alpha,
    gLoad: n,
    stalled: aAbs > aS,
    crashed: y <= 0,
  };
}
