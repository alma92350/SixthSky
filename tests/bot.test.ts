import { createBot, SKILL_EASY, SKILL_NORMAL, straightFlier } from '../src/sim/bot';
import { DuelSim, fighterAt, headOn, runDuel, tailChase } from '../src/sim/duel';
import { noseDir } from '../src/sim/geom';
import { LOCK, lockOn, stepLockTime } from '../src/sim/lock';
import { createRng } from '../src/sim/rng';
import type { Controller } from '../src/sim/types';

const ahead = (me: ReturnType<typeof fighterAt>, dist: number, side = 0) => {
  const n = noseDir(me); // the nose sits above the flight path by the AoA
  return fighterAt(me.x + n.x * dist + side, me.y + n.y * dist, me.z + n.z * dist, me.heading);
};

/** Flies dead straight; used to hold a fixed relative geometry. */
const passive: Controller = () => ({ input: { pitch: 0, roll: 0, throttle: 0.6 } });

describe('rng', () => {
  it('is reproducible and differs by seed', () => {
    const a = createRng(5);
    const b = createRng(5);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
    expect(createRng(6)()).not.toBe(createRng(5)());
  });
});

describe('lock rule', () => {
  const me = fighterAt(0, 3000, 0, 0);

  it('locks a target in the cone and the range band, and nothing else', () => {
    expect(lockOn(me, ahead(me, 1500)).locked).toBe(true);
    expect(lockOn(me, ahead(me, LOCK.minRange / 2)).locked).toBe(false); // too close
    expect(lockOn(me, ahead(me, LOCK.range + 300)).locked).toBe(false); // too far
    expect(lockOn(me, ahead(me, 1500, 600)).locked).toBe(false); // outside the cone
    expect(lockOn(me, fighterAt(0, 3000, 1500, 0)).locked).toBe(false); // behind
  });

  it('counts seconds while locked and drains slowly while not', () => {
    let t = 0;
    for (let i = 0; i < 120; i++) t = stepLockTime(t, true, 1 / 60);
    expect(t).toBeCloseTo(2, 6);
    for (let i = 0; i < 120; i++) t = stepLockTime(t, false, 1 / 60);
    expect(t).toBeCloseTo(2 - 2 * LOCK.decay, 6);
    for (let i = 0; i < 6000; i++) t = stepLockTime(t, false, 1 / 60);
    expect(t).toBe(0);
  });
});

describe('validating the attacker\'s win', () => {
  it('the attacker wins when the lock count reaches the target, not a moment before', () => {
    // A holds the nose on a target that flies straight ahead at the same speed: a perfectly steady lock.
    const a = fighterAt(0, 3000, 0, 0);
    const sim = new DuelSim({ state: a, control: passive }, { state: ahead(a, 1200), control: passive });
    sim.advance(LOCK.winSeconds - 0.1, 60);
    expect(sim.result).toBeNull();
    expect(sim.a.lockTime).toBeGreaterThan(LOCK.winSeconds - 0.3);
    sim.advance(0.3, 60);
    expect(sim.result?.winner).toBe('a');
    expect(sim.result?.reason).toBe('lock');
    expect(sim.result?.time).toBeGreaterThanOrEqual(LOCK.winSeconds);
    expect(sim.result?.time).toBeLessThan(LOCK.winSeconds + 0.5);
    expect(sim.result?.a.lockTime).toBeGreaterThanOrEqual(LOCK.winSeconds);
    expect(sim.result?.b.lockTime).toBe(0); // the loser never held a lock
  });

  it('a lock that keeps breaking never wins: the count drains', () => {
    // Target 1200 m ahead but 400 m off the nose line: always outside the cone.
    const a = fighterAt(0, 3000, 0, 0);
    const sim = new DuelSim({ state: a, control: passive }, { state: ahead(a, 1200, 600), control: passive });
    sim.advance(41, 40);
    expect(sim.a.lockTime).toBe(0);
    expect(sim.result?.reason).toBe('timeout');
    expect(sim.result?.winner).toBe('draw');
  });

  it('a quick head-on pass is not a win: the lock lasts only a few seconds and then drains', () => {
    const [a, b] = headOn(6000, 0);
    const sim = new DuelSim({ state: { ...a }, control: passive }, { state: { ...b }, control: passive });
    let peak = 0;
    while (sim.time < 20 && !sim.result) {
      sim.advance(1 / 60, 20);
      peak = Math.max(peak, sim.a.lockTime, sim.b.lockTime);
    }
    expect(peak).toBeGreaterThan(0.5); // they did lock each other for a moment
    expect(peak).toBeLessThan(LOCK.winSeconds);
    expect(sim.a.lockTime).toBeLessThan(1);
  });

  it('hitting the sea ends the duel as a crash and the other pilot wins', () => {
    const a = { ...fighterAt(0, 100, 0, 0), pitch: -1 };
    const [, b] = headOn();
    const sim = new DuelSim({ state: a, control: passive }, { state: b, control: passive });
    while (!sim.result) sim.advance(1 / 60, 30);
    expect(sim.result.reason).toBe('crash');
    expect(sim.result.winner).toBe('b');
  });

  it('records lock on / lock off events when asked', () => {
    const a = fighterAt(0, 3000, 0, 0);
    const sim = new DuelSim({ state: a, control: passive }, { state: ahead(a, 1200), control: passive });
    sim.recordEvents = true;
    sim.advance(1, 60);
    expect(sim.events.some((e) => e.type === 'lock' && e.side === 'a' && e.on)).toBe(true);
  });
});

describe('bot', () => {
  it('wins against a scripted straight flier by holding the lock, from behind', () => {
    const [a, b] = tailChase(1500);
    const r = runDuel({ state: a, control: createBot(1) }, { state: b, control: straightFlier() }, 60);
    expect(r.winner).toBe('a');
    expect(r.reason).toBe('lock');
    expect(r.a.lockTime).toBeGreaterThanOrEqual(LOCK.winSeconds);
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

  it('defends: hunting a bot takes longer than hunting a straight flier', () => {
    const totalTime = (prey: (seed: number) => Controller): number => {
      let total = 0;
      for (let seed = 1; seed <= 6; seed++) {
        const [hunter, p] = tailChase(900);
        const r = runDuel({ state: hunter, control: createBot(seed) }, { state: p, control: prey(seed) }, 40);
        expect(r.reason).not.toBe('crash');
        total += r.winner === 'a' ? r.time : 40;
      }
      return total;
    };
    expect(totalTime((seed) => createBot(seed + 20))).toBeGreaterThan(totalTime(() => straightFlier()) + 10);
  });

  it('a normal hunter builds more lock than an easy hunter against the same defending prey', () => {
    const built = (skill: typeof SKILL_NORMAL): number => {
      let total = 0;
      for (let seed = 1; seed <= 8; seed++) {
        const [hunter, prey] = tailChase(1000);
        const sim = new DuelSim({ state: hunter, control: createBot(seed, skill) }, { state: prey, control: createBot(seed + 20, SKILL_NORMAL) });
        let integral = 0;
        while (!sim.result && sim.time < 25) {
          sim.advance(1 / 30, 25);
          integral += sim.a.lockTime / 30; // lock-seconds accumulated over time, so a faster win scores higher
        }
        total += integral + (sim.result?.winner === 'a' ? (25 - sim.time) * LOCK.winSeconds : 0);
      }
      return total;
    };
    expect(built(SKILL_NORMAL)).toBeGreaterThan(built(SKILL_EASY));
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
