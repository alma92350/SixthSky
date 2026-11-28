import { createBot, SKILL_EASY, straightFlier } from '../src/sim/bot';
import { fighterAt, headOn, runDuel, tailChase } from '../src/sim/duel';
import { GUN, gunSolution, leadDirection } from '../src/sim/guns';
import { dot, noseDir, norm, position, sub } from '../src/sim/geom';
import { createRng } from '../src/sim/rng';
import type { Controller } from '../src/sim/types';

describe('rng', () => {
  it('is reproducible and differs by seed', () => {
    const a = createRng(5);
    const b = createRng(5);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
    expect(createRng(6)()).not.toBe(createRng(5)());
  });
});

describe('guns', () => {
  const ahead = (me: ReturnType<typeof fighterAt>, dist: number, side = 0) => {
    const n = noseDir(me); // the gun points along the nose, which sits above the flight path by the AoA
    return fighterAt(me.x + n.x * dist + side, me.y + n.y * dist, me.z + n.z * dist, me.heading);
  };

  it('hits a target on the nose in range and misses one off to the side or out of range', () => {
    const me = fighterAt(0, 3000, 0, 0);
    expect(gunSolution(me, ahead(me, 800)).hit).toBe(true);
    expect(gunSolution(me, ahead(me, 800, 200)).hit).toBe(false);
    expect(gunSolution(me, ahead(me, GUN.range + 300)).hit).toBe(false);
  });

  it('lead direction aims ahead of a crossing target, not at it', () => {
    const me = fighterAt(0, 3000, 0, 0);
    const crossing = fighterAt(-400, 3000, -700, Math.PI / 2); // crossing left to right
    const lead = leadDirection(me, crossing);
    const los = norm(sub(position(crossing), position(me)));
    expect(dot(lead, los)).toBeLessThan(0.9999); // leads him
    expect(lead.x).toBeGreaterThan(los.x); // toward where he is going (east)
  });
});

describe('bot', () => {
  it('wins a guns-only duel against a scripted straight flier', () => {
    const [a, b] = tailChase(1500);
    const r = runDuel({ state: a, control: createBot(1) }, { state: b, control: straightFlier() }, 60);
    expect(r.winner).toBe('a');
    expect(r.reason).toBe('kill');
    expect(r.a.hp).toBeGreaterThan(50);
    expect(r.time).toBeLessThan(40);
  });

  it('also wins from a head-on merge against the straight flier', () => {
    const [a, b] = headOn(8000, 300);
    const r = runDuel({ state: a, control: createBot(2) }, { state: b, control: straightFlier() }, 90);
    expect(r.winner).toBe('a');
  });

  it('is reproducible: same seeds, same duel, bit for bit', () => {
    const run = () => {
      const [a, b] = headOn(6000, 500);
      return runDuel({ state: a, control: createBot(7) }, { state: b, control: createBot(8) }, 60);
    };
    expect(run()).toEqual(run());
  });

  it('seeds change the fight', () => {
    const run = (seed: number) => {
      const [a, b] = headOn(6000, 500);
      return runDuel({ state: a, control: createBot(seed) }, { state: b, control: createBot(99) }, 40);
    };
    const finals = [1, 2, 3, 4, 5].map((s) => run(s).a.state.x.toFixed(3));
    expect(new Set(finals).size).toBeGreaterThan(1);
  });

  it('never flies into the sea in bot-vs-bot duels', () => {
    for (let seed = 1; seed <= 12; seed++) {
      const [a, b] = headOn(5000 + seed * 300, 200 + seed * 40);
      const r = runDuel({ state: a, control: createBot(seed) }, { state: b, control: createBot(seed + 100, SKILL_EASY) }, 90);
      expect(r.reason, `seed ${seed}`).not.toBe('crash');
    }
  });

  it('defends: a bot on the hunted side survives much longer than a straight flier', () => {
    const killTime = (prey: () => Controller): number => {
      const [hunter, p] = tailChase(900);
      const r = runDuel({ state: hunter, control: createBot(4) }, { state: p, control: prey() }, 40);
      expect(r.reason).not.toBe('crash');
      return r.winner === 'a' ? r.time : 40;
    };
    const straight = killTime(() => straightFlier());
    const defender = killTime(() => createBot(3));
    expect(defender).toBeGreaterThan(straight + 5);
  });

  it('survives 40 seeded random starts without hitting the sea', () => {
    const rand = createRng(2024);
    for (let i = 0; i < 40; i++) {
      const a = fighterAt((rand() - 0.5) * 6000, 1500 + rand() * 6000, (rand() - 0.5) * 6000, rand() * Math.PI * 2, 150 + rand() * 300);
      const b = fighterAt((rand() - 0.5) * 6000, 1500 + rand() * 6000, (rand() - 0.5) * 6000, rand() * Math.PI * 2, 150 + rand() * 300);
      const r = runDuel({ state: a, control: createBot(i) }, { state: b, control: createBot(i + 500) }, 80);
      expect(r.reason, `start ${i}`).not.toBe('crash');
    }
  });
});
