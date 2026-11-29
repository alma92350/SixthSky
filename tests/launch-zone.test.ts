import { describe, expect, it } from 'vitest';
import { makeState, step, RONIN, type FlightInput } from '../src/flight/model';
import { datalink, launchMissile, launchZone, MRM, stepMissile } from '../src/sim/missile';
import { positionOf, velocityOf } from '../src/sim/vec';

/** Fires one radar missile (with datalink) at a Ronin `range` m ahead flying `heading`; true on a hit. */
function shot(range: number, heading: number, evade: boolean): boolean {
  const shooter = makeState({ x: 0, y: 6000, z: 0, heading: 0, speed: 250 });
  let tgt = makeState({ x: 0, y: 6000, z: -range, heading, speed: 250 });
  const m = launchMissile(1, 'a', 'b', shooter, 'radar', { pos: positionOf(tgt), vel: velocityOf(tgt) });
  for (let t = 0; t < 60; t += 1 / 60) {
    // Evading: a hard turn away at full throttle, then run.
    const input: FlightInput = evade ? (t < 4 ? { pitch: 1, roll: t < 1.5 ? 1 : 0, throttle: 1, assist: 'assisted' } : { pitch: 0.05, roll: 0, throttle: 1, assist: 'assisted' }) : { pitch: 0, roll: 0, throttle: 0.8, assist: 'assisted' };
    tgt = step(tgt, input, 1 / 60, RONIN);
    if (!m.active) datalink(m, positionOf(tgt), velocityOf(tgt));
    if (stepMissile(m, tgt, 1 / 60)) return true;
    if (m.done) return false;
  }
  return false;
}

const zoneFor = (range: number, heading: number) => {
  const shooter = makeState({ x: 0, y: 6000, z: 0, heading: 0, speed: 250 });
  const tgt = makeState({ x: 0, y: 6000, z: -range, heading, speed: 250 });
  return launchZone(shooter, positionOf(tgt), velocityOf(tgt));
};

describe('radar missile launch zone (the HUD graphic matches the real missile)', () => {
  for (const [name, heading] of [['head-on', Math.PI], ['beam', Math.PI / 2], ['tail', 1e-4]] as const) {
    it(`${name}: a shot at Rmax hits a straight flier, a shot at the no-escape range hits an evader`, () => {
      const z = zoneFor(10000, heading);
      expect(shot(z.rmax, heading, false)).toBe(true);
      expect(shot(z.nez, heading, true)).toBe(true);
      expect(z.nez).toBeLessThan(z.rmax);
    });
  }

  it('reaches furthest head-on and least against a fleeing target, never past the launch limit', () => {
    const head = zoneFor(10000, Math.PI).rmax;
    const beam = zoneFor(10000, Math.PI / 2).rmax;
    const tail = zoneFor(10000, 1e-4).rmax;
    expect(head).toBeGreaterThan(beam);
    expect(beam).toBeGreaterThan(tail);
    expect(head).toBeLessThanOrEqual(MRM.maxRange);
  });

  it('a fleeing target well past Rmax gets away', () => {
    expect(shot(zoneFor(10000, 1e-4).rmax * 1.6, 1e-4, false)).toBe(false);
  });
});
