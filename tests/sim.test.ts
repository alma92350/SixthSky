import { WARDEN, RONIN, makeState, step } from '../src/flight/model';
import { Bot, BOT_ROOKIE, BOT_SKILLS, chooseMode, steerNose } from '../src/sim/bot';
import { createDuel, DUEL_STARTS, fireGun, pilotContext, runDuel, stepDuel, straightFlier } from '../src/sim/duel';
import { hasLock, makeFighter, type Pilot } from '../src/sim/fighter';
import { launchMissile, MISSILE, seekerSees, stepMissile } from '../src/sim/missile';
import { decoyChance, FLARE } from '../src/sim/flare';
import { perfectTrack } from '../src/sim/sensors';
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
      const shooter = makeFighter(makeState(), WARDEN);
      const target = makeFighter(makeState({ z: -20000 }), WARDEN); // far out of range: no hits
      for (let t = 0; t < 1 - 1e-9; t += dt) fireGun(shooter, target, true, dt, new Rng(1));
      expect(GUN.ammo - shooter.ammo).toBeGreaterThanOrEqual(GUN.roundsPerSecond - 1);
      expect(GUN.ammo - shooter.ammo).toBeLessThanOrEqual(GUN.roundsPerSecond);
    }
    const empty = makeFighter(makeState(), WARDEN);
    empty.ammo = 0;
    expect(fireGun(empty, makeFighter(makeState({ z: -300 }), WARDEN), true, 1, new Rng(1))).toBe(0);
  });
});

describe('bot decisions', () => {
  it('breaks when an enemy sits on its tail with the nose on it', () => {
    const me = makeState({ heading: 0 });
    const enemy = makeState({ z: 800, heading: 0 }); // 800 m behind, pointing at me
    expect(chooseMode(me, enemy)).toBe('defend');
    const bot = new Bot(1);
    const self = makeFighter(me, WARDEN);
    self.track = perfectTrack(enemy); // it has seen him
    const cmd = bot.decide(self, makeFighter(enemy, WARDEN), 1 / 60);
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
      const r = runDuel({ seed, maxTime: 90, a: { state: st.a, airframe: WARDEN, pilot: new Bot(seed), missiles: 0 }, b: { state: st.b, airframe: WARDEN, pilot: straightFlier() } });
      expect(r.winner).toBe('a');
      expect(r.reason).toBe('guns');
      expect(r.b.health).toBe(0);
    }
  });

  it('a rookie bot also wins, given time', () => {
    const st = DUEL_STARTS.offsetBehind();
    const r = runDuel({ seed: 9, maxTime: 120, a: { state: st.a, airframe: WARDEN, pilot: new Bot(9, BOT_ROOKIE) }, b: { state: st.b, airframe: WARDEN, pilot: straightFlier() } });
    expect(r.winner).toBe('a');
  });

  it('a bot-vs-bot fight replays exactly from its seeds', () => {
    const fight = (seed: number) => {
      const st = DUEL_STARTS.headOn();
      return runDuel({ seed, maxTime: 60, a: { state: st.a, airframe: WARDEN, pilot: new Bot(seed * 7) }, b: { state: st.b, airframe: RONIN, pilot: new Bot(seed * 13) } });
    };
    expect(fight(3)).toEqual(fight(3));
    expect(fight(3).a.state).not.toEqual(fight(4).a.state);
  });

  it('bots do not fly into the sea during long fights', () => {
    for (const seed of [1, 2, 3, 4, 5, 6]) {
      const st = DUEL_STARTS.headOn();
      const r = runDuel({ seed, maxTime: 150, a: { state: st.a, airframe: WARDEN, pilot: new Bot(seed * 7) }, b: { state: st.b, airframe: RONIN, pilot: new Bot(seed * 13) } });
      expect(r.reason).not.toBe('crash');
    }
  });
});

describe('missile', () => {
  const shooterAt = (z: number) => makeState({ z, speed: 260, alpha: 0 });

  it('sees a target near the nose or near where the helmet looks, within the off-boresight limit and range', () => {
    const me = makeState({ alpha: 0 });
    expect(seekerSees(me, makeState({ z: -2000 }))).toBe(true); // dead ahead
    const off50 = makeState({ x: 2000 * Math.sin(0.87), z: -2000 * Math.cos(0.87) }); // 50 degrees right
    expect(seekerSees(me, off50)).toBe(false); // outside the nose cone
    expect(seekerSees(me, off50, { x: Math.sin(0.87), y: 0, z: -Math.cos(0.87) })).toBe(true); // helmet-cued
    const off80 = makeState({ x: 2000 * Math.sin(1.4), z: -2000 * Math.cos(1.4) });
    expect(seekerSees(me, off80, { x: Math.sin(1.4), y: 0, z: -Math.cos(1.4) })).toBe(false); // beyond the seeker's gimbal
    expect(seekerSees(me, makeState({ z: -100 }))).toBe(false); // too close
    expect(seekerSees(me, makeState({ z: -6000 }))).toBe(false); // too far
  });

  it('needs a held lock before it launches, then counts down missiles and cools down', () => {
    const d = createDuel(1, makeFighter(shooterAt(2000), WARDEN), makeFighter(makeState({ speed: 240 }), WARDEN));
    const fly = { pitch: 0, roll: 0, throttle: 0.7, assist: 'assisted' as const };
    stepDuel(d, { input: fly, fire: false, fireMissile: true }, { input: fly, fire: false }, 1 / 60);
    expect(d.missiles.length).toBe(0); // no lock yet
    for (let i = 0; i < 60; i++) stepDuel(d, { input: fly, fire: false }, { input: fly, fire: false }, 1 / 60);
    expect(hasLock(d.a)).toBe(true);
    stepDuel(d, { input: fly, fire: false, fireMissile: true }, { input: fly, fire: false }, 1 / 60);
    expect(d.missiles.length).toBe(1);
    expect(d.a.missiles).toBe(MISSILE.perJet - 1);
    stepDuel(d, { input: fly, fire: false, fireMissile: true }, { input: fly, fire: false }, 1 / 60);
    expect(d.missiles.length).toBe(1); // cooling down
  });

  it('hits a straight flier from 2 km behind, and a hit cripples rather than kills', () => {
    let target = makeState({ speed: 230 });
    const m = launchMissile(1, 'a', 'b', shooterAt(2000));
    let hit = false;
    for (let t = 0; t < 12 && !m.done; t += 1 / 120) {
      target = step(target, { pitch: 0, roll: 0, throttle: 0.7, assist: 'assisted' }, 1 / 120);
      hit = stepMissile(m, target, 1 / 120) || hit;
    }
    expect(hit).toBe(true);
    expect(MISSILE.damage).toBeLessThan(100);
  });

  it('runs out of energy chasing a target that runs from long range', () => {
    let target = makeState({ speed: 400 });
    const m = launchMissile(1, 'a', 'b', shooterAt(4400));
    let hit = false;
    for (let t = 0; t < 15 && !m.done; t += 1 / 120) {
      target = step(target, { pitch: 0, roll: 0, throttle: 1, assist: 'assisted' }, 1 / 120);
      hit = stepMissile(m, target, 1 / 120) || hit;
    }
    expect(hit).toBe(false);
    expect(m.done).toBe(true);
  });

  it('a bot defeats a 3 km rear shot by running instead of turning', () => {
    const shooter: Pilot = { decide: (self) => ({ input: { pitch: 0, roll: 0, throttle: 0.8, assist: 'assisted' }, fire: false, fireMissile: hasLock(self) }) };
    for (const seed of [1, 2, 3]) {
      const r = runDuel({ seed, maxTime: 25, a: { state: shooterAt(3000), airframe: WARDEN, pilot: shooter, missiles: 1 }, b: { state: makeState({ speed: 240 }), airframe: WARDEN, pilot: new Bot(seed) } });
      expect(r.b.health).toBe(100);
      expect(r.a.missiles).toBe(0); // it was fired
    }
  });

  it('the bot does not take head-on missile shots', () => {
    const bot = new Bot(1);
    const me = makeFighter(makeState({ z: 3000 }), WARDEN);
    const headOn = makeFighter(makeState({ heading: Math.PI }), WARDEN); // coming at me
    me.lockTime = 5; // pretend it already has a lock
    me.track = perfectTrack(headOn.state);
    expect(bot.decide(me, headOn, 1 / 60).fireMissile).toBe(false);
    const runningAway = makeFighter(makeState({ heading: 0 }), WARDEN);
    expect(new Bot(1).decide({ ...me, track: perfectTrack(runningAway.state) }, runningAway, 1 / 60).fireMissile).toBe(true);
  });
});

describe('duel loop', () => {
  it('ends with a winner, a reason and a kill event', () => {
    const st = DUEL_STARTS.offsetBehind();
    const d = createDuel(4, makeFighter(st.a, WARDEN), makeFighter(st.b, WARDEN));
    const bot = new Bot(4);
    const target = straightFlier();
    const kills: string[] = [];
    while (!d.result && d.t < 90) {
      stepDuel(d, bot.decide(d.a, d.b, 1 / 60, pilotContext(d, 'a')), target.decide(d.b, d.a, 1 / 60), 1 / 60);
      for (const e of d.events) if (e.type === 'kill') kills.push(`${e.by}:${e.how}`);
    }
    expect(d.result?.winner).toBe('a');
    expect(['guns', 'missile']).toContain(d.result?.reason);
    expect(kills).toEqual([`a:${d.result?.reason === 'guns' ? 'gun' : 'missile'}`]);
    // Nothing moves once there is a result.
    const frozen = d.b.state;
    stepDuel(d, { input: { pitch: 1, roll: 0, throttle: 1 }, fire: true }, { input: { pitch: 1, roll: 0, throttle: 1 }, fire: true }, 1 / 60);
    expect(d.b.state).toBe(frozen);
  });

  it('a crash ends the duel and the other side wins', () => {
    const d = createDuel(1, makeFighter(makeState({ y: 60, pitch: -0.5 }), WARDEN), makeFighter(makeState({ z: -5000 }), WARDEN));
    const dive = { input: { pitch: 0, roll: 0, throttle: 1 }, fire: false };
    const cruise = { input: { pitch: 0, roll: 0, throttle: 0.6, assist: 'assisted' as const }, fire: false };
    while (!d.result && d.t < 10) stepDuel(d, dive, cruise, 1 / 60);
    expect(d.result).toMatchObject({ winner: 'b', reason: 'crash' });
  });
});

describe('mouse-aim instructor', () => {
  const fly = (aim: { x: number; y: number; z: number }, seconds: number) => {
    let s = makeState({ speed: 250 });
    for (let i = 0; i < seconds * 120; i++) {
      const st = steerNose(s, WARDEN, aim, 0, 'assisted');
      s = step(s, { ...st, throttle: 0.8, assist: 'assisted' }, 1 / 120);
    }
    return s;
  };

  it('holds course when the aim is straight ahead', () => {
    const s = fly({ x: 0, y: 0, z: -1 }, 5);
    expect(Math.abs(s.y - 3000)).toBeLessThan(30);
    expect(Math.abs(s.fx)).toBeLessThan(0.05);
  });

  it('turns the jet to a point 90 degrees to the right within a few seconds, without losing much height', () => {
    const s = fly({ x: 1, y: 0, z: 0 }, 8);
    expect(s.fx).toBeGreaterThan(0.95); // now flying east
    expect(Math.abs(s.y - 3000)).toBeLessThan(400);
  });

  it('climbs toward a point above the nose', () => {
    const s = fly({ x: 0, y: 0.5, z: -0.87 }, 4);
    expect(s.fy).toBeGreaterThan(0.35);
  });
});

describe('duel difficulty', () => {
  const fight = (seed: number, a: typeof BOT_SKILLS.ace, b: typeof BOT_SKILLS.ace) => {
    const st = DUEL_STARTS.headOn();
    return runDuel({ seed, maxTime: 150, a: { state: st.a, airframe: WARDEN, pilot: new Bot(seed * 7, a) }, b: { state: st.b, airframe: WARDEN, pilot: new Bot(seed * 13, b) } });
  };

  it('a trainee bot never fires missiles', () => {
    for (const seed of [1, 2, 3, 4]) expect(fight(seed, BOT_SKILLS.trainee, BOT_SKILLS.trainee).a.missiles).toBe(MISSILE.perJet);
  });

  it('harder levels beat easier ones', () => {
    let aceWins = 0;
    let traineeWins = 0;
    for (let seed = 1; seed <= 10; seed++) {
      const r = fight(seed, BOT_SKILLS.ace, BOT_SKILLS.trainee);
      if (r.winner === 'a') aceWins++;
      if (r.winner === 'b') traineeWins++;
    }
    // Draws (timeouts) happen; what matters is the ordering.
    expect(aceWins).toBeGreaterThanOrEqual(5);
    expect(traineeWins).toBeLessThanOrEqual(1);
  });

  it('the trainee turns gently, so it is easier to stay behind', () => {
    const st = DUEL_STARTS.offsetBehind();
    let maxG = 0;
    const d = createDuel(1, makeFighter(st.b, WARDEN), makeFighter(st.a, WARDEN)); // bot (a) is ahead, being chased
    const bot = new Bot(1, BOT_SKILLS.trainee);
    const chaser = straightFlier(0.9);
    while (d.t < 30 && !d.result) {
      stepDuel(d, bot.decide(d.a, d.b, 1 / 60, pilotContext(d, 'a')), chaser.decide(d.b, d.a, 1 / 60), 1 / 60);
      if (bot.memory.mode !== 'recover') maxG = Math.max(maxG, d.a.state.gLoad);
    }
    expect(maxG).toBeLessThan(6);
  });
});

describe('flares', () => {
  const shooter: Pilot = { decide: (self) => ({ input: { pitch: 0, roll: 0, throttle: 0.8, assist: 'assisted' }, fire: false, fireMissile: hasLock(self) }) };
  const target = (flares: boolean): Pilot => ({
    decide: (_s, _e, _dt, ctx) => ({ input: { pitch: 0, roll: 0, throttle: 0.7, assist: 'assisted' }, fire: false, dropFlare: flares && (ctx?.incoming.length ?? 0) > 0 }),
  });
  const shot = (seed: number, flares: boolean) =>
    runDuel({ seed, maxTime: 20, a: { state: makeState({ z: 2000, speed: 260 }), airframe: WARDEN, pilot: shooter, missiles: 1 }, b: { state: makeState({ speed: 230 }), airframe: WARDEN, pilot: target(flares) } });

  it('release one at a time, cost one each, and burn out', () => {
    const d = createDuel(1, makeFighter(makeState(), WARDEN), makeFighter(makeState({ z: -5000 }), WARDEN));
    const fly = { pitch: 0, roll: 0, throttle: 0.7, assist: 'assisted' as const };
    for (let i = 0; i < 6; i++) stepDuel(d, { input: fly, fire: false, dropFlare: true }, { input: fly, fire: false }, 1 / 60);
    expect(d.a.flares).toBe(FLARE.perJet - 1); // cooldown: only one in 0.1 s
    expect(d.flares.length).toBe(1);
    for (let i = 0; i < 60 * (FLARE.burnTime + 0.5); i++) stepDuel(d, { input: fly, fire: false }, { input: fly, fire: false }, 1 / 60);
    expect(d.flares.length).toBe(0);
  });

  it('can pull a missile off the jet, but not every time', () => {
    let hitsWithout = 0;
    let hitsWith = 0;
    for (let seed = 1; seed <= 20; seed++) {
      if (shot(seed, false).b.health < 100) hitsWithout++;
      if (shot(seed, true).b.health < 100) hitsWith++;
    }
    expect(hitsWithout).toBe(20);
    expect(hitsWith).toBeGreaterThan(2); // flares are not a force field
    expect(hitsWith).toBeLessThan(17);
  });

  it('each further flare fools the same seeker less', () => {
    const m = launchMissile(1, 'a', 'b', makeState({ z: 2000, alpha: 0 }));
    const jet = makeState({ alpha: 0 });
    const first = decoyChance(m, jet);
    m.flaresSeen = 3;
    expect(decoyChance(m, jet)).toBeCloseTo(first / 8, 9);
  });

  it('a bot under missile attack drops flares (except the trainee)', () => {
    const missileAt = (bot: Bot) => {
      const d = createDuel(2, makeFighter(makeState({ z: 2500, speed: 260 }), WARDEN), makeFighter(makeState({ speed: 240 }), WARDEN));
      for (let i = 0; i < 60 * 10 && !d.result; i++) stepDuel(d, shooter.decide(d.a, d.b, 1 / 60), bot.decide(d.b, d.a, 1 / 60, pilotContext(d, 'b')), 1 / 60);
      return FLARE.perJet - d.b.flares;
    };
    expect(missileAt(new Bot(1))).toBeGreaterThan(0);
    expect(missileAt(new Bot(1, BOT_SKILLS.trainee))).toBe(0);
  });
});
