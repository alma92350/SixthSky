/**
 * VR controllers (FR-16, VR mode): turns the two hand controllers of a WebXR headset into game controls.
 * Pure: it reads plain snapshots of the controllers' buttons and sticks (the `xr-standard` layout every
 * headset browser uses), so it is tested without a headset.
 *
 * Right hand (the stick): thumbstick = pitch and roll, trigger = gun, A = IR missile, B = radar missile,
 *   grip = flares and chaff.
 * Left hand (the throttle): thumbstick forward / back = throttle, trigger = flares and chaff, X = radar on/off,
 *   Y = next drone order, thumbstick click = drone weapons free / hold.
 * After a fight, A flies again and B leaves to the menu.
 */

export interface PadSnapshot {
  readonly axes: readonly number[];
  readonly buttons: readonly { readonly pressed: boolean; readonly value: number }[];
}

export interface XrControls {
  pitch: number; // -1..1, positive = pull (nose up), like the other inputs
  roll: number; // -1..1, positive = right
  throttleRate: number; // -1..1, throttle change per second (scaled by the caller)
  gun: boolean;
  flare: boolean;
  missile: boolean; // once per press
  radarMissile: boolean; // once per press
  radarToggle: boolean; // once per press
  nextOrder: boolean; // once per press
  weaponsToggle: boolean; // once per press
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

const dz = (v: number): number => (Math.abs(v) < DEADZONE ? 0 : (v - Math.sign(v) * DEADZONE) / (1 - DEADZONE));
const down = (p: PadSnapshot | null, i: number): boolean => !!p?.buttons[i]?.pressed;
const axis = (p: PadSnapshot | null, i: number): number => dz(p?.axes[i] ?? 0);

/** Reads both controllers once per frame; remembers the last frame's buttons to report each press once. */
export class XrPadReader {
  private was = new Set<string>();

  read(left: PadSnapshot | null, right: PadSnapshot | null): XrControls {
    const now = new Set<string>();
    const press = (key: string, held: boolean): boolean => {
      if (held) now.add(key);
      return held && !this.was.has(key);
    };
    const out: XrControls = {
      pitch: axis(right, STICK_Y), // pull the stick back (toward you, +y) = nose up
      roll: axis(right, STICK_X),
      throttleRate: 0 - axis(left, STICK_Y), // push forward = more throttle (0 - x: no negative zero)
      gun: down(right, TRIGGER),
      flare: down(left, TRIGGER) || down(right, GRIP),
      missile: press('rA', down(right, A_X)),
      radarMissile: press('rB', down(right, B_Y)),
      radarToggle: press('lX', down(left, A_X)),
      nextOrder: press('lY', down(left, B_Y)),
      weaponsToggle: press('lStick', down(left, STICK_CLICK)),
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
