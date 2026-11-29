import { F47_GAME, J50_GAME, makeState } from '../src/flight/model';
import { Bot, BOT_ROOKIE, chooseMode } from '../src/sim/bot';
import { DUEL_STARTS, fireGun, runDuel, straightFlier } from '../src/sim/duel';
import { makeFighter } from '../src/sim/fighter';
import { GUN, gunSolution, hitChance } from '../src/sim/gun';
import { Rng } from '../src/sim/rng';

describe('seeded RNG', () => {
  it('repeats exactly from a seed, differs between seeds, stays in [0, 1)', () => {
    const a = new Rng(42);
    const b = new Rng(42);
    const c = new Rng(43);
    const sa = Array.from({ length: 1000 }, () => a.next());
    const sb = Array.from({ length: 1000 }, () => b.next());
    const sc = Array.from({ length: 1000 }, () => c.next());
    expect(sa).toEqual(sb);
    expect(sa).not.toEqual(sc);
    expect(Math.min(...sa)).toBeGreaterThanOrEqual(0);
    expect(Math.max(...sa)).toBeLessThan(1);
  });

  it('can be restored from its state', () => {
    const a = new Rng(7);
    a.next();
    const copy = new Rng(0);
    copy.state = a.state;
    expect(copy.next()).toBe(a.next());
  });
});

describe('gun', () => {
  it('needs no lead on a target dead ahead flying the same way at the same speed', () => {
    const shooter = makeState({ alpha: 0, speed: 250 });
    const target = makeState({ z: -500, alpha: 0, speed: 250 });
    const sol = gunSolution(shooter, target);
    expect(sol.range).toBeCloseTo(500, 6);
    expect(sol.error).toBeLessThan(1e-9);
  });

  it('leads a crossing target', () => {
    const shooter = makeState({ alpha: 0 });
    const crossing = makeState({ z: -600, heading: Math.PI / 2, alpha: 0, speed: 250 }); // flying east, ahead
    const sol = gunSolution(shooter, crossing);
    expect(sol.leadDir.x).toBeGreaterThan(0.1); // aim ahead of it, to the east
    expect(sol.error).toBeGreaterThan(0.1);
  });

  it('hits often when aimed, rarely when off, never out of range', () => {
    expect(hitChance(400, 0)).toBeCloseTo(1, 6);
    expect(hitChance(400, 0.01)).toBeLessThan(hitChance(400, 0.002));
    expect(hitChance(400, 0.2)).toBe(0);
    expect(hitChance(GUN.range + 1, 0)).toBe(0);
  });

  it('fires at the exact rate whatever the step size, and stops when empty', () => {
    for (const dt of [1 / 60, 1 / 120, 1 / 33]) {
      const shooter = makeFighter(makeState(), F47_GAME);
      const target = makeFighter(makeState({ z: -20000 }), F47_GAME); // far out of range: no hits
      for (let t = 0; t < 1 - 1e-9; t += dt) fireGun(shooter, target, true, dt, new Rng(1));
      expect(GUN.ammo - shooter.ammo).toBeGreaterThanOrEqual(GUN.roundsPerSecond - 1);
      expect(GUN.ammo - shooter.ammo).toBeLessThanOrEqual(GUN.roundsPerSecond);
    }
    const empty = makeFighter(makeState(), F47_GAME);
    empty.ammo = 0;
    expect(fireGun(empty, makeFighter(makeState({ z: -300 }), F47_GAME), true, 1, new Rng(1))).toBe(0);
  });
});

describe('bot decisions', () => {
  it('breaks when an enemy sits on its tail with the nose on it', () => {
    const me = makeState({ heading: 0 });
    const enemy = makeState({ z: 800, heading: 0 }); // 800 m behind, pointing at me
    expect(chooseMode(me, enemy)).toBe('defend');
    const bot = new Bot(1);
    const cmd = bot.decide(makeFighter(me, F47_GAME), makeFighter(enemy, F47_GAME), 1 / 60);
    expect(cmd.input.pitch).toBe(1);
    expect(cmd.input.throttle).toBe(1);
    expect(cmd.fire).toBe(false);
  });

  it('pulls out when low and diving', () => {
    const me = makeState({ y: 900, pitch: -0.4 });
    expect(chooseMode(me, makeState({ z: -3000 }))).toBe('recover');
  });

  it('chases from far away and goes for the guns up close', () => {
    expect(chooseMode(makeState(), makeState({ z: -6000 }))).toBe('pursue');
    expect(chooseMode(makeState(), makeState({ z: -700 }))).toBe('lead');
  });
});

describe('duel', () => {
  it('a bot wins a guns-only duel against a scripted straight flier, from several seeds', () => {
    for (const seed of [1, 2, 3, 4, 5]) {
      const st = DUEL_STARTS.offsetBehind();
      const r = runDuel({ seed, maxTime: 90, a: { state: st.a, airframe: F47_GAME, pilot: new Bot(seed) }, b: { state: st.b, airframe: F47_GAME, pilot: straightFlier() } });
      expect(r.winner).toBe('a');
      expect(r.reason).toBe('guns');
      expect(r.b.health).toBe(0);
    }
  });

  it('a rookie bot also wins, given time', () => {
    const st = DUEL_STARTS.offsetBehind();
    const r = runDuel({ seed: 9, maxTime: 120, a: { state: st.a, airframe: F47_GAME, pilot: new Bot(9, BOT_ROOKIE) }, b: { state: st.b, airframe: F47_GAME, pilot: straightFlier() } });
    expect(r.winner).toBe('a');
  });

  it('a bot-vs-bot fight replays exactly from its seeds', () => {
    const fight = (seed: number) => {
      const st = DUEL_STARTS.headOn();
      return runDuel({ seed, maxTime: 60, a: { state: st.a, airframe: F47_GAME, pilot: new Bot(seed * 7) }, b: { state: st.b, airframe: J50_GAME, pilot: new Bot(seed * 13) } });
    };
    expect(fight(3)).toEqual(fight(3));
    expect(fight(3).a.state).not.toEqual(fight(4).a.state);
  });

  it('bots do not fly into the sea during long fights', () => {
    for (const seed of [1, 2, 3, 4, 5, 6]) {
      const st = DUEL_STARTS.headOn();
      const r = runDuel({ seed, maxTime: 150, a: { state: st.a, airframe: F47_GAME, pilot: new Bot(seed * 7) }, b: { state: st.b, airframe: J50_GAME, pilot: new Bot(seed * 13) } });
      expect(r.reason).not.toBe('crash');
    }
  });
});
