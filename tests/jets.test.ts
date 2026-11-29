import { describe, expect, it } from 'vitest';
import { makeState, pathAttitude, step } from '../src/flight/model';
import { jetUnlocked } from '../src/core/progress';
import { newSave } from '../src/core/save';
import { JETS, makeJet } from '../src/sim/jets';
import { Rng } from '../src/sim/rng';
import { emptyTrack, radarDetectRange, RONIN_SENSORS, updateTrack, type SensorProfile } from '../src/sim/sensors';

/** Heading change (rad) in a 3 s full-stick turn from 160 m/s: the low-speed knife fight, where corner speed decides. */
function turned(id: keyof typeof JETS): number {
  let s = makeState({ y: 4000, speed: 160 });
  const af = JETS[id].airframe;
  let total = 0;
  let last = pathAttitude(s).heading;
  for (let t = 0; t < 3; t += 1 / 60) {
    const bank = pathAttitude(s).roll;
    s = step(s, { pitch: 1, roll: Math.max(-1, Math.min(1, (1.4 - bank) * 3)), throttle: 1, assist: 'standard' }, 1 / 60, af);
    const h = pathAttitude(s).heading;
    total += Math.abs(((h - last + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
    last = h;
  }
  return total;
}

describe('hero jets', () => {
  it('each carries its own load and drones', () => {
    const m = makeJet('monolith', makeState());
    expect(m.radarMissiles).toBe(4);
    expect(m.ammo).toBe(300);
    expect(JETS.monolith.drones).toBe(3);
    const h = makeJet('harrow', makeState());
    expect(h.missiles).toBe(4);
    expect(h.flares).toBe(32);
    expect(makeJet('warden', makeState()).radarMissiles).toBe(2);
  });

  it('low-speed turning fight: the Harrow out-turns the Warden, which out-turns the Monolith', () => {
    const [w, m, h] = [turned('warden'), turned('monolith'), turned('harrow')];
    expect(h).toBeGreaterThan(w);
    expect(w).toBeGreaterThan(m * 1.1);
  });

  it('the Monolith radar reaches furthest', () => {
    const vs = (p: SensorProfile) => radarDetectRange(p, 0.02);
    expect(vs(JETS.monolith.sensors)).toBeGreaterThan(vs(JETS.warden.sensors));
    expect(vs(JETS.warden.sensors)).toBeGreaterThan(vs(JETS.harrow.sensors));
  });

  it('a Harrow with its radar on jams: an enemy radar builds a worse track on it', () => {
    const me = makeState({ y: 5000, speed: 250 });
    const harrow = makeState({ y: 5000, z: -15000, heading: Math.PI, speed: 250 });
    const run = (jamming: boolean) => {
      let t = emptyTrack();
      const rng = new Rng(1);
      for (let i = 0; i < 60 * 4; i++)
        t = updateTrack(t, { me, mine: RONIN_SENSORS, myRadarOn: true, enemy: harrow, enemyProfile: JETS.harrow.sensors, enemyRadarOn: jamming, enemyThrottle: 0.7 }, 1 / 60, rng);
      return t;
    };
    const quiet = run(false);
    const jamming = run(true);
    expect(quiet.by.radar).toBe(true);
    expect(jamming.by.radar).toBe(false); // out of the jammed radar's reach
    expect(jamming.by.passive).toBe(true); // but its emissions give it away
  });

  it('unlocks: Monolith by the Academy or level 3, Harrow by a Skirmish win or level 5', () => {
    const s = newSave();
    expect(jetUnlocked(s, 'warden')).toBe(true);
    expect(jetUnlocked(s, 'monolith')).toBe(false);
    expect(jetUnlocked(s, 'harrow')).toBe(false);
    expect(jetUnlocked({ ...s, academy: ['flight', 'guns', 'bvr', 'defense', 'drones'] }, 'monolith')).toBe(true);
    expect(jetUnlocked({ ...s, pilot: { ...s.pilot, level: 3 } }, 'monolith')).toBe(true);
    expect(jetUnlocked({ ...s, stats: { ...s.stats, skirmishesWon: 1 } }, 'harrow')).toBe(true);
    expect(jetUnlocked({ ...s, pilot: { ...s.pilot, level: 5 } }, 'harrow')).toBe(true);
  });
});
