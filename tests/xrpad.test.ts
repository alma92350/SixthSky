import { describe, expect, it } from 'vitest';
import { grabDeflection, GRAB, LONG_PRESS_S, nextDroneOrder, prevDroneOrder, XrPadReader, type PadSnapshot, type Quat } from '../src/ui/xrpad';

/** An xr-standard controller: buttons 0 trigger, 1 grip, 3 stick click, 4 A/X, 5 B/Y; axes 2-3 thumbstick. */
const pad = (o: { stick?: [number, number]; pressed?: number[]; q?: Quat } = {}): PadSnapshot => ({
  orientation: o.q ?? null,
  axes: [0, 0, o.stick?.[0] ?? 0, o.stick?.[1] ?? 0],
  buttons: Array.from({ length: 6 }, (_, i) => ({ pressed: !!o.pressed?.includes(i), value: o.pressed?.includes(i) ? 1 : 0 })),
});

describe('VR controllers', () => {
  it('right thumbstick flies the jet: pull back is nose up, right is roll right', () => {
    const r = new XrPadReader().read(pad(), pad({ stick: [1, 1] }));
    expect(r.pitch).toBeCloseTo(1);
    expect(r.roll).toBeCloseTo(1);
  });

  it('small stick wobble is ignored (dead zone)', () => {
    const r = new XrPadReader().read(pad({ stick: [0.1, 0.1] }), pad({ stick: [0.1, -0.1] }));
    expect(r.pitch).toBe(0);
    expect(r.roll).toBe(0);
    expect(r.throttleRate).toBe(0);
  });

  it('left thumbstick forward adds throttle', () => {
    expect(new XrPadReader().read(pad({ stick: [0, -1] }), pad()).throttleRate).toBeCloseTo(1);
  });

  it('triggers are held actions: right gun, left trigger (or right thumbstick click) countermeasures', () => {
    const rd = new XrPadReader();
    const a = rd.read(pad({ pressed: [0] }), pad({ pressed: [0] }));
    expect(a.gun).toBe(true);
    expect(a.flare).toBe(true);
    expect(rd.read(pad(), pad({ pressed: [3] })).flare).toBe(true);
  });

  it('buttons fire once per press, not every frame they are held', () => {
    const rd = new XrPadReader();
    const first = rd.read(pad({ pressed: [4, 5] }), pad({ pressed: [4] }));
    expect(first).toMatchObject({ missile: true, confirm: true, radarToggle: true, nextOrder: true });
    const held = rd.read(pad({ pressed: [4, 5] }), pad({ pressed: [4] }));
    expect(held).toMatchObject({ missile: false, radarToggle: false, nextOrder: false });
    rd.read(pad(), pad());
    expect(rd.read(pad(), pad({ pressed: [4] })).missile).toBe(true);
  });

  it('B: a tap launches a radar missile on release, a long press switches the radar instead', () => {
    const rd = new XrPadReader();
    const dt = 1 / 72;
    expect(rd.read(null, pad({ pressed: [5] }), dt)).toMatchObject({ radarMissile: false, radarToggle: false });
    expect(rd.read(null, pad(), dt)).toMatchObject({ radarMissile: true, back: true, radarToggle: false });
    // Hold past the long press: the radar switches once, at the threshold, and no missile on release.
    const toggles: boolean[] = [];
    for (let t = 0; t < LONG_PRESS_S + 0.3; t += dt) toggles.push(rd.read(null, pad({ pressed: [5] }), dt).radarToggle);
    expect(toggles.filter(Boolean)).toHaveLength(1);
    expect(rd.read(null, pad(), dt)).toMatchObject({ radarMissile: false, radarToggle: false, back: false });
  });

  it('works with one controller missing', () => {
    const r = new XrPadReader().read(null, pad({ pressed: [0] }));
    expect(r.gun).toBe(true);
    expect(r.throttleRate).toBe(0);
  });

  it('Y steps through the drone orders and wraps, both ways', () => {
    expect(nextDroneOrder('attack')).toBe('screen');
    expect(nextDroneOrder('rejoin')).toBe('attack');
    expect(nextDroneOrder('unknown')).toBe('attack');
    expect(prevDroneOrder('screen')).toBe('attack');
    expect(prevDroneOrder('attack')).toBe('rejoin');
  });
});

/** Rotation by `angle` around a unit axis. */
const rot = (ax: number, ay: number, az: number, angle: number): Quat => ({ x: ax * Math.sin(angle / 2), y: ay * Math.sin(angle / 2), z: az * Math.sin(angle / 2), w: Math.cos(angle / 2) });
const ID: Quat = { x: 0, y: 0, z: 0, w: 1 };

describe('grabbing the stick (right grip held, fly by tilting the controller)', () => {
  it('tilting the top back is a pull, forward a push', () => {
    // A positive turn about +x tips the shaft's top toward +z (back, toward the pilot).
    expect(grabDeflection(ID, rot(1, 0, 0, GRAB.fullTilt)).pitch).toBeCloseTo(1, 1);
    expect(grabDeflection(ID, rot(1, 0, 0, -GRAB.fullTilt)).pitch).toBeCloseTo(-1, 1);
  });

  it('tilting the top right is a roll right', () => {
    // A negative turn about +z tips the top toward +x.
    expect(grabDeflection(ID, rot(0, 0, 1, -GRAB.fullTilt / 2)).roll).toBeGreaterThan(0.3);
    expect(grabDeflection(ID, rot(0, 0, 1, GRAB.fullTilt * 2)).roll).toBe(-1);
  });

  it('twisting the wrist around the shaft does nothing, nor does a tiny wobble', () => {
    expect(grabDeflection(ID, rot(0, 1, 0, 1))).toEqual({ pitch: 0, roll: 0 });
    expect(grabDeflection(ID, rot(1, 0, 0, 0.01))).toEqual({ pitch: 0, roll: 0 });
  });

  it('the hand angle at the moment of the grab is centre', () => {
    const start = rot(1, 0, 0, -0.6); // the hand rests tilted forward
    const r = new XrPadReader();
    expect(r.read(null, pad({ pressed: [1], q: start }))).toMatchObject({ grabbing: true, pitch: 0, roll: 0 });
    const back = r.read(null, pad({ pressed: [1], q: rot(1, 0, 0, -0.6 + GRAB.fullTilt) }));
    expect(back.pitch).toBeCloseTo(1, 1);
    // Letting go centres the stick; the thumbstick flies again.
    expect(r.read(null, pad({ q: rot(1, 0, 0, 0.3) }))).toMatchObject({ grabbing: false, pitch: 0 });
  });

  it('while grabbing, the right thumbstick is throttle and flicks select the drone order', () => {
    const r = new XrPadReader();
    const held = (stick: [number, number]) => r.read(null, pad({ pressed: [1], q: ID, stick }));
    const fwd = held([0, -1]);
    expect(fwd.throttleRate).toBeCloseTo(1);
    expect(fwd.pitch).toBe(0); // the thumbstick no longer flies
    expect(held([1, 0]).nextOrder).toBe(true);
    expect(held([1, 0]).nextOrder).toBe(false); // held over: once
    held([0, 0]);
    expect(held([-1, 0]).prevOrder).toBe(true);
  });

  it('no orientation from the headset: the grip does not grab', () => {
    expect(new XrPadReader().read(null, pad({ pressed: [1], stick: [0, 1] }))).toMatchObject({ grabbing: false, pitch: 1 });
  });
});
