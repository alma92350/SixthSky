/**
 * Tilt-to-fly for phones (backlog item 7, PRD: "gyro tilt to aim"). Opt-in from the settings screen.
 *
 * It reads the gravity direction from `devicemotion` and compares it with the direction captured when the
 * flight starts (the pilot's neutral grip), so it works however the phone is held. Only rotations relative
 * to that neutral matter, which also makes it immune to iOS and Android reporting gravity with opposite
 * signs (the cross product of two flipped vectors is unchanged).
 *  - steering-wheel rotation (about the screen's normal) = roll
 *  - tilting the top edge toward you (about the screen's horizontal axis) = pull
 * iOS asks the user for motion-sensor permission, which must be requested from a tap.
 */

export interface Vec {
  x: number;
  y: number;
  z: number;
}

const unit = (v: Vec): Vec => {
  const l = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / l, y: v.y / l, z: v.z / l };
};
const cross = (a: Vec, b: Vec): Vec => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x });
const dot = (a: Vec, b: Vec): number => a.x * b.x + a.y * b.y + a.z * b.z;
const clamp1 = (v: number): number => Math.max(-1, Math.min(1, v));

export const GYRO = { maxRoll: 0.6, maxPitch: 0.45, deadzone: 0.04 }; // rad of tilt for full stick

/**
 * Stick deflection from the current gravity reading `g` and the neutral reading `g0` (device axes, any sign
 * convention), given the screen orientation angle in degrees (0, 90, 180, 270).
 */
export function tiltToStick(g0: Vec, g: Vec, screenAngleDeg: number): { roll: number; pitch: number } {
  const a = (screenAngleDeg * Math.PI) / 180;
  const screenRight: Vec = { x: Math.cos(a), y: -Math.sin(a), z: 0 }; // the screen's x axis in device axes
  const normal: Vec = { x: 0, y: 0, z: 1 }; // out of the screen, toward the pilot
  const c = cross(unit(g0), unit(g));
  const rollAngle = Math.asin(clamp1(dot(c, normal))); // clockwise turn of the phone = right roll
  const pitchAngle = -Math.asin(clamp1(dot(c, screenRight))); // top edge toward the pilot = pull
  const shape = (angle: number, max: number): number => {
    const v = clamp1(angle / max);
    return Math.abs(v) < GYRO.deadzone ? 0 : v;
  };
  return { roll: shape(rollAngle, GYRO.maxRoll), pitch: shape(pitchAngle, GYRO.maxPitch) };
}

/** Listens to the motion sensor and turns tilt into stick input. */
export class GyroInput {
  private g: Vec | null = null;
  private g0: Vec | null = null;
  private listening = false;
  enabled = false;

  /** Must be called from a tap on iOS (permission prompt). Resolves to whether motion data is available. */
  async requestPermission(): Promise<boolean> {
    try {
      const DM = (window as unknown as { DeviceMotionEvent?: { requestPermission?: () => Promise<string> } }).DeviceMotionEvent;
      if (DM?.requestPermission) return (await DM.requestPermission()) === 'granted';
      return typeof window.DeviceMotionEvent !== 'undefined';
    } catch {
      return false;
    }
  }

  listen(): void {
    if (this.listening) return;
    this.listening = true;
    window.addEventListener('devicemotion', (e) => {
      const a = e.accelerationIncludingGravity;
      if (a && a.x !== null && a.y !== null && a.z !== null) this.g = { x: a.x, y: a.y, z: a.z };
    });
  }

  /** Takes the current grip as neutral (called when a flight starts). */
  recenter(): void {
    this.g0 = this.g;
  }

  /** Stick from tilt, or null when gyro is off or no sensor data has arrived. */
  read(): { roll: number; pitch: number } | null {
    if (!this.enabled || !this.g) return null;
    if (!this.g0) this.g0 = this.g;
    const angle = screen.orientation?.angle ?? (window as unknown as { orientation?: number }).orientation ?? 0;
    return tiltToStick(this.g0, this.g, ((angle % 360) + 360) % 360);
  }
}
