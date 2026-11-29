import { tiltToStick, type Vec } from '../src/ui/gyro';

/** Rotates v about a unit axis k by angle (Rodrigues). */
const rot = (v: Vec, k: Vec, a: number): Vec => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  const d = v.x * k.x + v.y * k.y + v.z * k.z;
  const cr = { x: k.y * v.z - k.z * v.y, y: k.z * v.x - k.x * v.z, z: k.x * v.y - k.y * v.x };
  return { x: v.x * c + cr.x * s + k.x * d * (1 - c), y: v.y * c + cr.y * s + k.y * d * (1 - c), z: v.z * c + cr.z * s + k.z * d * (1 - c) };
};
const neg = (v: Vec): Vec => ({ x: -v.x, y: -v.y, z: -v.z });

/**
 * Builds the gravity reading (Android convention: points up, opposite to gravity) after the device turns by
 * `angle` about `axis` (device axes). A world-fixed vector seen from a device rotated by +a moves by -a.
 */
const after = (g0: Vec, axis: Vec, angle: number): Vec => rot(g0, axis, -angle);

describe('tilt to stick', () => {
  // Phone in landscape (screen angle 90: top edge to the left), held upright and tipped back 30 degrees.
  // Screen up is device +x, screen right is device -y, out of the screen is device +z.
  const screenUp = { x: 1, y: 0, z: 0 };
  const screenRight = { x: 0, y: -1, z: 0 };
  const normal = { x: 0, y: 0, z: 1 };
  const g0 = rot(screenUp, screenRight, -0.5); // "up" leans toward the back of the phone

  it('is neutral at the captured grip', () => {
    expect(tiltToStick(g0, g0, 90)).toEqual({ roll: 0, pitch: 0 });
  });

  it('turning the phone clockwise like a wheel rolls right, anticlockwise rolls left', () => {
    expect(tiltToStick(g0, after(g0, normal, -0.3), 90).roll).toBeGreaterThan(0.3); // clockwise seen from the pilot
    expect(tiltToStick(g0, after(g0, normal, 0.3), 90).roll).toBeLessThan(-0.3);
  });

  it('tilting the top edge toward the pilot pulls, away pushes', () => {
    expect(tiltToStick(g0, after(g0, screenRight, 0.2), 90).pitch).toBeGreaterThan(0.2); // top comes toward the pilot
    expect(tiltToStick(g0, after(g0, screenRight, -0.2), 90).pitch).toBeLessThan(-0.2);
  });

  it('gives the same answer with iOS-style (flipped) gravity readings', () => {
    const tilted = after(after(g0, normal, -0.25), screenRight, 0.15);
    const android = tiltToStick(g0, tilted, 90);
    const ios = tiltToStick(neg(g0), neg(tilted), 90);
    expect(ios.roll).toBeCloseTo(android.roll, 9);
    expect(ios.pitch).toBeCloseTo(android.pitch, 9);
  });

  it('works in the other landscape orientation too', () => {
    // Screen angle 270: screen right is device +y.
    const right270 = { x: 0, y: 1, z: 0 };
    const up270 = { x: -1, y: 0, z: 0 };
    const n0 = rot(up270, right270, -0.5);
    expect(tiltToStick(n0, after(n0, right270, 0.2), 270).pitch).toBeGreaterThan(0.2);
    expect(tiltToStick(n0, after(n0, normal, -0.3), 270).roll).toBeGreaterThan(0.3);
  });

  it('ignores tiny tremors and saturates at full deflection', () => {
    expect(tiltToStick(g0, after(g0, normal, -0.01), 90).roll).toBe(0);
    expect(tiltToStick(g0, after(g0, normal, -1.2), 90).roll).toBe(1);
  });
});
