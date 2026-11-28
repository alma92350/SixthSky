import { aimAt, clampHead, NECK, stepHead } from '../src/flight/head';

describe('head', () => {
  it('faces straight ahead for a target dead ahead', () => {
    const h = aimAt({ x: 0, y: 0, z: -100 });
    expect(h.yaw).toBeCloseTo(0, 6);
    expect(h.pitch).toBeCloseTo(0, 6);
  });

  it('looks left (yaw > 0) and up (pitch > 0) for a target up-left', () => {
    const h = aimAt({ x: -100, y: 50, z: -100 });
    expect(h.yaw).toBeGreaterThan(0);
    expect(h.pitch).toBeGreaterThan(0);
  });

  it('looks right for a target on the right wing', () => {
    expect(aimAt({ x: 100, y: 0, z: 0 }).yaw).toBeCloseTo(-Math.PI / 2, 6);
  });

  it('clamps to neck limits for a target dead behind and far below', () => {
    const h = aimAt({ x: 1, y: -500, z: 100 });
    expect(Math.abs(h.yaw)).toBeLessThanOrEqual(NECK.yaw);
    expect(h.pitch).toBeCloseTo(-NECK.pitchDown, 6);
  });

  it('clamps arbitrary input', () => {
    const h = clampHead({ yaw: 9, pitch: -9 });
    expect(h).toEqual({ yaw: NECK.yaw, pitch: -NECK.pitchDown });
  });

  it('converges to the goal and is frame-rate independent', () => {
    const goal = { yaw: 1, pitch: 0.3 };
    let a = { yaw: 0, pitch: 0 };
    let b = { yaw: 0, pitch: 0 };
    for (let i = 0; i < 60; i++) a = stepHead(a, goal, 1 / 60);
    for (let i = 0; i < 120; i++) b = stepHead(b, goal, 1 / 120);
    expect(a.yaw).toBeCloseTo(b.yaw, 6);
    expect(a.yaw).toBeGreaterThan(0.99);
  });
});
