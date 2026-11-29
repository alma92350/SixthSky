import { describe, expect, it } from 'vitest';
import { nextDroneOrder, XrPadReader, type PadSnapshot } from '../src/ui/xrpad';

/** An xr-standard controller: buttons 0 trigger, 1 grip, 3 stick click, 4 A/X, 5 B/Y; axes 2-3 thumbstick. */
const pad = (o: { stick?: [number, number]; pressed?: number[] } = {}): PadSnapshot => ({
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

  it('triggers are held actions: right gun, left (or right grip) countermeasures', () => {
    const rd = new XrPadReader();
    const a = rd.read(pad({ pressed: [0] }), pad({ pressed: [0] }));
    expect(a.gun).toBe(true);
    expect(a.flare).toBe(true);
    expect(rd.read(pad(), pad({ pressed: [1] })).flare).toBe(true);
  });

  it('buttons fire once per press, not every frame they are held', () => {
    const rd = new XrPadReader();
    const first = rd.read(pad({ pressed: [4, 5] }), pad({ pressed: [4, 5] }));
    expect(first).toMatchObject({ missile: true, radarMissile: true, confirm: true, back: true, radarToggle: true, nextOrder: true });
    const held = rd.read(pad({ pressed: [4, 5] }), pad({ pressed: [4, 5] }));
    expect(held).toMatchObject({ missile: false, radarMissile: false, radarToggle: false, nextOrder: false });
    rd.read(pad(), pad());
    expect(rd.read(pad(), pad({ pressed: [4] })).missile).toBe(true);
  });

  it('works with one controller missing', () => {
    const r = new XrPadReader().read(null, pad({ pressed: [0] }));
    expect(r.gun).toBe(true);
    expect(r.throttleRate).toBe(0);
  });

  it('Y steps through the drone orders and wraps', () => {
    expect(nextDroneOrder('attack')).toBe('screen');
    expect(nextDroneOrder('rejoin')).toBe('attack');
    expect(nextDroneOrder('unknown')).toBe('attack');
  });
});
