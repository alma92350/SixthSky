/**
 * VR controllers (FR-16, VR mode): turns the two hand controllers of a WebXR headset into game controls.
 * Pure: it reads plain snapshots of the controllers' buttons, sticks and orientation (the `xr-standard`
 * layout every headset browser uses), so it is tested without a headset.
 *
 * Right hand (the stick):
 *   thumbstick = pitch and roll, trigger = gun, A = IR missile, B tap = radar missile (on release),
 *   B long press = radar on/off (owner request: one-handed play), thumbstick click (hold) =
 *   flares and chaff.
 *   Grab the stick: hold the grip and tilt the controller to fly (a real stick: top forward pushes, top
 *   right rolls right; the angle at the moment you grab is centre, letting go centres it). While grabbing,
 *   the thumbstick is free: forward / back = throttle, flick left / right = previous / next drone order.
 *   So the whole fight can be flown with the right hand alone (owner idea, 2026-11-29).
 * Left hand (the throttle): thumbstick forward / back = throttle, trigger = flares and chaff, X = radar on/off,
 *   Y = next drone order, thumbstick click = drone weapons free / hold.
 * After a fight, A flies again and B leaves to the menu.
 */

export interface Quat {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly w: number;
}

export interface PadSnapshot {
  readonly axes: readonly number[];
  readonly buttons: readonly { readonly pressed: boolean; readonly value: number }[];
  /** The controller's orientation in the cockpit (the VR reference space), when the headset tracks it. */
  readonly orientation?: Quat | null;
}

export interface XrControls {
  pitch: number; // -1..1, positive = pull (nose up), like the other inputs
  roll: number; // -1..1, positive = right
  throttleRate: number; // -1..1, throttle change per second (scaled by the caller)
  gun: boolean;
  flare: boolean;
  missile: boolean; // once per press
  radarMissile: boolean; // once per tap of B (when B is released before a long press)
  radarToggle: boolean; // once per press of left X, or once per long press of right B
  nextOrder: boolean; // once per press
  prevOrder: boolean; // once per flick
  weaponsToggle: boolean; // once per press
  /** True while the right grip holds the stick (flying by tilting the controller). */
  grabbing: boolean;
  /** Right A, once per press (also launches the IR missile in flight). */
  confirm: boolean;
  /** Right B, once per press (also launches the radar missile in flight). */
  back: boolean;
}

// xr-standard button indices.
const TRIGGER = 0;
const GRIP = 1;
const STICK_CLICK = 3;
const A_X = 4;
const B_Y = 5;
// xr-standard axes: 2 and 3 are the thumbstick (0 and 1 are the touchpad on older controllers).
const STICK_X = 2;
const STICK_Y = 3;
const DEADZONE = 0.15;
/** Grabbed stick: tilt (rad) for full deflection, and the small wobble ignored around centre. */
export const GRAB = { fullTilt: (25 * Math.PI) / 180, deadzone: 0.06 };
/** Holding B this long (s) switches the radar instead of launching a radar missile. */
export const LONG_PRESS_S = 0.5;
const FLICK_ON = 0.7;
const FLICK_OFF = 0.3;

const dz = (v: number, d = DEADZONE): number => (Math.abs(v) < d ? 0 : (v - Math.sign(v) * d) / (1 - d));
const down = (p: PadSnapshot | null, i: number): boolean => !!p?.buttons[i]?.pressed;
const axis = (p: PadSnapshot | null, i: number): number => dz(p?.axes[i] ?? 0);
const clamp1 = (v: number): number => Math.max(-1, Math.min(1, v));

/** Rotates v by unit quaternion q. */
function rotate(q: Quat, v: { x: number; y: number; z: number }): { x: number; y: number; z: number } {
  // t = 2 (q.xyz x v); v' = v + w t + q.xyz x t
  const tx = 2 * (q.y * v.z - q.z * v.y);
  const ty = 2 * (q.z * v.x - q.x * v.z);
  const tz = 2 * (q.x * v.y - q.y * v.x);
  return { x: v.x + q.w * tx + (q.y * tz - q.z * ty), y: v.y + q.w * ty + (q.z * tx - q.x * tz), z: v.z + q.w * tz + (q.x * ty - q.y * tx) };
}

/** a * b (apply b, then a). */
function mul(a: Quat, b: Quat): Quat {
  return {
    w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
    x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
    y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
    z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
  };
}

const conj = (q: Quat): Quat => ({ x: -q.x, y: -q.y, z: -q.z, w: q.w });

/**
 * Stick deflection from how far the hand has tilted since it grabbed the stick. The stick's shaft is the
 * cockpit's up axis at the moment of the grab; its tip leaning back (+z, toward the pilot) is a pull, leaning
 * right (+x) is a roll right. Turning the wrist around the shaft (yaw) does nothing.
 */
export function grabDeflection(atGrab: Quat, now: Quat): { pitch: number; roll: number } {
  const tip = rotate(mul(now, conj(atGrab)), { x: 0, y: 1, z: 0 });
  const full = Math.sin(GRAB.fullTilt);
  return { pitch: dz(clamp1(tip.z / full), GRAB.deadzone), roll: dz(clamp1(tip.x / full), GRAB.deadzone) };
}

/** Reads both controllers once per frame; remembers the last frame's buttons to report each press once. */
export class XrPadReader {
  private was = new Set<string>();
  private grabAt: Quat | null = null;
  private bHeld = 0; // s that right B has been held (0 when up)
  private bLongDone = false;
  private flick = 0; // -1 / +1 while the thumbstick is held over to a side, 0 once back near centre

  /** `dt` (s) since the last read times the long press on B. */
  read(left: PadSnapshot | null, right: PadSnapshot | null, dt = 0): XrControls {
    const now = new Set<string>();
    const press = (key: string, held: boolean): boolean => {
      if (held) now.add(key);
      return held && !this.was.has(key);
    };
    // Grab: the right grip holds the stick; its angle at the moment of the grab is centre.
    const grip = down(right, GRIP);
    const pose = right?.orientation ?? null;
    if (!grip) this.grabAt = null;
    else if (!this.grabAt && pose) this.grabAt = pose;
    const grabbing = grip && !!this.grabAt;
    const tilt = grabbing && pose && this.grabAt ? grabDeflection(this.grabAt, pose) : { pitch: 0, roll: 0 };

    // While grabbing, the right thumbstick is throttle and a left / right selector.
    const rx = right?.axes[STICK_X] ?? 0;
    let nextFlick = false;
    let prevFlick = false;
    if (!grabbing) this.flick = Math.abs(rx) > FLICK_OFF ? Math.sign(rx) : 0; // a stick already held over does not count
    else if (this.flick === 0 && Math.abs(rx) > FLICK_ON) {
      this.flick = Math.sign(rx);
      nextFlick = rx > 0;
      prevFlick = rx < 0;
    } else if (Math.abs(rx) < FLICK_OFF) this.flick = 0;

    // Right B: a tap launches a radar missile when released; held for LONG_PRESS_S it switches the radar.
    let bTap = false;
    let bLong = false;
    if (down(right, B_Y)) {
      this.bHeld += Math.max(dt, 1e-6);
      if (!this.bLongDone && this.bHeld >= LONG_PRESS_S) bLong = this.bLongDone = true;
    } else {
      bTap = this.bHeld > 0 && !this.bLongDone;
      this.bHeld = 0;
      this.bLongDone = false;
    }

    const out: XrControls = {
      pitch: grabbing ? tilt.pitch : axis(right, STICK_Y), // thumbstick: pull back (toward you, +y) = nose up
      roll: grabbing ? tilt.roll : axis(right, STICK_X),
      // Push forward = more throttle (0 - x: no negative zero); both hands add up.
      throttleRate: clamp1(0 - axis(left, STICK_Y) - (grabbing ? axis(right, STICK_Y) : 0)),
      gun: down(right, TRIGGER),
      flare: down(left, TRIGGER) || down(right, STICK_CLICK),
      missile: press('rA', down(right, A_X)),
      radarMissile: bTap,
      radarToggle: press('lX', down(left, A_X)) || bLong,
      nextOrder: press('lY', down(left, B_Y)) || nextFlick,
      prevOrder: prevFlick,
      weaponsToggle: press('lStick', down(left, STICK_CLICK)),
      grabbing,
      confirm: false,
      back: false,
    };
    out.confirm = out.missile;
    out.back = out.radarMissile;
    this.was = now;
    return out;
  }
}

const ORDER_CYCLE = ['attack', 'screen', 'scout', 'decoy', 'rejoin'] as const;
export type DroneOrderName = (typeof ORDER_CYCLE)[number];

/** The drone order after `current` (Y on the left controller steps through them). */
export const nextDroneOrder = (current: string): DroneOrderName => ORDER_CYCLE[(ORDER_CYCLE.indexOf(current as DroneOrderName) + 1) % ORDER_CYCLE.length]!;

/** The drone order before `current` (flick the right thumbstick left while grabbing the stick). */
export const prevDroneOrder = (current: string): DroneOrderName => {
  const i = ORDER_CYCLE.indexOf(current as DroneOrderName);
  return ORDER_CYCLE[(Math.max(0, i) + ORDER_CYCLE.length - 1) % ORDER_CYCLE.length]!;
};
