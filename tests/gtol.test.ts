import { G_ONSET, restBody, stepBody, viewOf, type GBody } from '../src/flight/gtol';

const hold = (b: GBody, g: number, seconds: number, dt = 1 / 60): GBody => {
  let s = b;
  for (let t = 0; t < seconds; t += dt) s = stepBody(s, g, dt);
  return s;
};

describe('G tolerance', () => {
  it('is untouched at and below the onset', () => {
    expect(hold(restBody(), G_ONSET, 30).stress).toBe(0);
    expect(viewOf(hold(restBody(), 3, 30))).toEqual({ grey: 0, black: 0, red: 0 });
  });

  it('greys then blacks out under sustained 9 G in about two seconds', () => {
    const early = hold(restBody(), 9, 1.0);
    expect(viewOf(early).grey).toBeGreaterThan(0.3);
    expect(early.blackout).toBe(false);
    expect(hold(restBody(), 9, 2.3).blackout).toBe(true);
  });

  it('a lower G takes longer', () => {
    expect(hold(restBody(), 7, 2.5).blackout).toBe(false);
    expect(hold(restBody(), 7, 5).blackout).toBe(true);
  });

  it('recovers after easing off, and stays dark until stress drops below the recovery level', () => {
    const out = hold(restBody(), 9, 3);
    expect(out.blackout).toBe(true);
    const a = hold(out, 1, 0.5);
    expect(a.blackout).toBe(true); // still dark
    const later = hold(out, 1, 4);
    expect(later.blackout).toBe(false);
    expect(later.stress).toBeLessThan(0.1);
  });

  it('builds red-out under negative G and clears it', () => {
    const r = hold(restBody(), -3, 1.5);
    expect(viewOf(r).red).toBeGreaterThan(0.8);
    expect(viewOf(hold(r, 1, 2.5)).red).toBe(0);
  });

  it('is frame-rate independent enough', () => {
    const a = hold(restBody(), 8, 1.5, 1 / 30);
    const b = hold(restBody(), 8, 1.5, 1 / 120);
    expect(Math.abs(a.stress - b.stress)).toBeLessThan(0.02);
  });
});
