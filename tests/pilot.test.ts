import { BODY, freshPilot, isConscious, stepPilot, toleranceOf, visionOf, type PilotBody } from '../src/flight/pilot';
import { F47_GAME, makeState } from '../src/flight/model';
import { createDuel, stepDuel } from '../src/sim/duel';
import { makeFighter } from '../src/sim/fighter';

const DT = 1 / 120;
const hold = (b: PilotBody, g: number, seconds: number): PilotBody => {
  let x = b;
  for (let i = 0; i < Math.round(seconds / DT); i++) x = stepPilot(x, g, DT);
  return x;
};

describe('pilot body under G', () => {
  it('feels nothing at 1 G or at the tolerance limit', () => {
    expect(hold(freshPilot(), 1, 60).strain).toBe(0);
    expect(hold(freshPilot(), BODY.tolerance, 60).strain).toBe(0);
  });

  it('greys out, then tunnels, before blacking out at 9 G', () => {
    let b = freshPilot();
    let greyAt = -1;
    let tunnelAt = -1;
    let glocAt = -1;
    for (let t = 0; t < 10 && glocAt < 0; t += DT) {
      b = stepPilot(b, 9, DT);
      const v = visionOf(b);
      if (greyAt < 0 && v.grey > 0) greyAt = t;
      if (tunnelAt < 0 && v.tunnel > 0) tunnelAt = t;
      if (glocAt < 0 && !isConscious(b)) glocAt = t;
    }
    expect(greyAt).toBeGreaterThan(0);
    expect(tunnelAt).toBeGreaterThan(greyAt);
    expect(glocAt).toBeGreaterThan(tunnelAt);
    expect(glocAt).toBeGreaterThan(3); // a few seconds of warning
    expect(glocAt).toBeLessThan(5);
  });

  it('warns of G-LOC risk before it happens', () => {
    let b = freshPilot();
    let warned = false;
    while (isConscious(b)) {
      b = stepPilot(b, 9, DT);
      if (isConscious(b) && visionOf(b).warning) warned = true;
    }
    expect(warned).toBe(true);
  });

  it('a short hard pull is survivable: 7 G for 4 s only greys the picture', () => {
    const b = hold(freshPilot(), 7, 4);
    expect(isConscious(b)).toBe(true);
    expect(visionOf(b).grey).toBeGreaterThan(0);
    expect(visionOf(b).black).toBe(0);
  });

  it('G-LOC lasts a few seconds, then vision fades back in and strain is lower', () => {
    let b = freshPilot();
    while (isConscious(b)) b = stepPilot(b, 9, DT);
    expect(visionOf(b).black).toBe(1);
    b = hold(b, 1, BODY.glocTime - 0.1);
    expect(isConscious(b)).toBe(false);
    b = hold(b, 1, 0.2);
    expect(isConscious(b)).toBe(true);
    expect(visionOf(b).black).toBeGreaterThan(0.5); // still fading back in
    expect(b.strain).toBeLessThanOrEqual(BODY.strainAfterGloc);
    b = hold(b, 1, BODY.recoveryTime);
    expect(visionOf(b).black).toBe(0);
  });

  it('recovers when the pilot unloads', () => {
    const strained = hold(freshPilot(), 8, 3);
    expect(strained.strain).toBeGreaterThan(0.3);
    expect(hold(strained, 1, 6).strain).toBe(0);
  });

  it('reds out under sustained negative G, and it clears', () => {
    const b = hold(freshPilot(), -3, 4);
    expect(visionOf(b).red).toBeGreaterThan(0.5);
    expect(visionOf(hold(b, 1, 3)).red).toBe(0);
  });

  it('long fights at high G build fatigue, which lowers tolerance', () => {
    let b = freshPilot();
    for (let i = 0; i < 20; i++) b = hold(hold(b, 8, 2), 2, 4); // repeated hard turns
    expect(b.fatigue).toBeGreaterThan(0.05);
    expect(toleranceOf(b)).toBeLessThan(BODY.tolerance);
  });

  it('is deterministic', () => {
    expect(hold(freshPilot(), 8.3, 5)).toEqual(hold(freshPilot(), 8.3, 5));
  });
});

describe('G-LOC in the fight', () => {
  it('an unconscious pilot lets go: the jet stops pulling and the gun stops', () => {
    const d = createDuel(1, makeFighter(makeState({ speed: 400 }), F47_GAME), makeFighter(makeState({ z: -8000 }), F47_GAME));
    const pull = { input: { pitch: 1, roll: 0, throttle: 1, assist: 'standard' as const }, fire: true };
    const cruise = { input: { pitch: 0, roll: 0, throttle: 0.6, assist: 'assisted' as const }, fire: false };
    while (isConscious(d.a.body) && d.t < 15) stepDuel(d, pull, cruise, 1 / 60);
    expect(isConscious(d.a.body)).toBe(false);
    const ammo = d.a.ammo;
    for (let i = 0; i < 60; i++) stepDuel(d, pull, cruise, 1 / 60);
    expect(d.a.state.gLoad).toBeLessThan(2); // stick went limp
    expect(d.a.ammo).toBe(ammo); // no firing while unconscious
  });
});
