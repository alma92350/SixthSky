import { makeState, RONIN, WARDEN } from '../src/flight/model';
import { Bot, BOT_SKILLS } from '../src/sim/bot';
import { createDuel, runDuel, stepDuel } from '../src/sim/duel';
import { makeFighter, type Command, type Pilot } from '../src/sim/fighter';
import { CHAFF, chaffChance } from '../src/sim/flare';
import { launchMissile, MRM } from '../src/sim/missile';
import { RONIN_SENSORS, trackLevel, WARDEN_SENSORS } from '../src/sim/sensors';

const cruise = (radar: boolean, extra: Partial<Command> = {}): Command => ({ input: { pitch: 0, roll: 0, throttle: 0.8, assist: 'assisted' }, fire: false, radar, ...extra });
/** Scripted shooter: radar on, fires a radar missile as soon as it holds a weapons-quality track. */
const shooter: Pilot = { decide: (self) => cruise(true, { fireRadarMissile: trackLevel(self.track) === 'weapons' }) };
const straight: Pilot = { decide: () => cruise(false) };

const shot = (seed: number, target: Pilot, range = 18000) =>
  runDuel({
    seed,
    maxTime: 50,
    a: { state: makeState({ z: range / 2, speed: 260 }), airframe: WARDEN, pilot: shooter, missiles: 0 },
    b: { state: makeState({ z: -range / 2, heading: Math.PI, speed: 240 }), airframe: RONIN, pilot: target, missiles: 0 },
  });

describe('radar missile (MRM)', () => {
  it('will not launch without the radar on and a weapons-quality track', () => {
    const d = createDuel(1, makeFighter(makeState({ z: 9000 }), WARDEN, WARDEN_SENSORS), makeFighter(makeState({ z: -9000, heading: Math.PI }), RONIN, RONIN_SENSORS));
    stepDuel(d, cruise(true, { fireRadarMissile: true }), cruise(false), 1 / 30);
    expect(d.missiles.length).toBe(0); // no track yet
    for (let i = 0; i < 90; i++) stepDuel(d, cruise(false), cruise(false), 1 / 30);
    stepDuel(d, cruise(false, { fireRadarMissile: true }), cruise(false), 1 / 30);
    expect(d.missiles.length).toBe(0); // radar off: no track to launch on
    for (let i = 0; i < 90; i++) stepDuel(d, cruise(true), cruise(false), 1 / 30);
    expect(trackLevel(d.a.track)).toBe('weapons');
    stepDuel(d, cruise(true, { fireRadarMissile: true }), cruise(false), 1 / 30);
    expect(d.missiles.map((m) => m.kind)).toEqual(['radar']);
    expect(d.a.radarMissiles).toBe(MRM.perJet - 1);
  });

  it('hits a jet that flies straight on, from well beyond visual range', () => {
    for (const seed of [1, 2, 3]) expect(shot(seed, straight, 22000).b.health).toBeLessThan(100);
  });

  it('flies mid-course on datalink, then switches its own seeker on near the target', () => {
    const d = createDuel(2, makeFighter(makeState({ z: 9000, speed: 260 }), WARDEN, WARDEN_SENSORS), makeFighter(makeState({ z: -9000, heading: Math.PI, speed: 240 }), RONIN, RONIN_SENSORS));
    let sawMidcourse = false;
    let sawActive = false;
    while (d.t < 40 && !d.result) {
      stepDuel(d, shooter.decide(d.a, d.b, 1 / 30), cruise(false), 1 / 30);
      for (const m of d.missiles) {
        if (!m.active) sawMidcourse = true;
        else sawActive = true;
      }
    }
    expect(sawMidcourse).toBe(true);
    expect(sawActive).toBe(true);
  });

  it('notching and chaff defeat some shots; a bot without countermeasures is hit more often', () => {
    let withDefence = 0;
    let noChaff = 0;
    let straightHits = 0;
    for (let seed = 1; seed <= 16; seed++) {
      if (shot(seed, new Bot(seed)).b.health < 100) withDefence++;
      if (shot(seed, new Bot(seed, { ...BOT_SKILLS.veteran, flares: false })).b.health < 100) noChaff++;
      if (shot(seed, straight).b.health < 100) straightHits++;
    }
    expect(straightHits).toBe(16);
    expect(noChaff).toBeGreaterThan(withDefence);
    expect(withDefence).toBeGreaterThan(2); // defences help, they are not a shield
    expect(withDefence).toBeLessThan(15);
  });

  it('chaff only fools an active radar seeker, and works far better while notching', () => {
    const m = launchMissile(1, 'a', 'b', makeState({ z: 9000 }), 'radar');
    const jet = makeState();
    expect(chaffChance(m, jet, true)).toBe(0); // still mid-course: nothing to fool
    m.active = true;
    expect(chaffChance(m, jet, true)).toBeCloseTo(CHAFF.base + CHAFF.notchBonus, 9);
    expect(chaffChance(m, jet, false)).toBeCloseTo(CHAFF.base, 9);
    const ir = launchMissile(2, 'a', 'b', makeState({ z: 2000 }), 'ir');
    expect(chaffChance(ir, jet, true)).toBe(0);
  });

  it('the bot takes radar-missile shots beyond visual range', () => {
    const d = createDuel(3, makeFighter(makeState({ z: 8000, speed: 250 }), WARDEN, WARDEN_SENSORS), makeFighter(makeState({ z: -8000, heading: Math.PI, speed: 250 }), RONIN, RONIN_SENSORS));
    const bot = new Bot(3);
    let fired = false;
    while (d.t < 30 && !fired) {
      const cmd = bot.decide(d.b, d.a, 1 / 30, { incoming: [], ownMissilesInFlight: d.missiles.filter((m) => m.owner === 'b').length });
      stepDuel(d, cruise(true), cmd, 1 / 30);
      fired = d.missiles.some((m) => m.owner === 'b' && m.kind === 'radar');
    }
    expect(fired).toBe(true);
  });
});
