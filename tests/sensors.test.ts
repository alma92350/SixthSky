import { makeState, RONIN, WARDEN, type FlightInput } from '../src/flight/model';
import { Bot } from '../src/sim/bot';
import { createDuel, pilotContext, stepDuel } from '../src/sim/duel';
import { makeFighter, type Command } from '../src/sim/fighter';
import { Rng } from '../src/sim/rng';
import { emptyTrack, rcsSeen, RONIN_SENSORS, trackLevel, updateTrack, WARDEN_SENSORS } from '../src/sim/sensors';

const cruise = (radar: boolean, throttle = 0.7): Command => ({ input: { pitch: 0, roll: 0, throttle, assist: 'assisted' } as FlightInput, fire: false, radar });

/** Warden (a) flies north from z = +range/2, Ronin (b) flies south from z = -range/2: head-on. */
const headOn = (range: number) =>
  createDuel(1, makeFighter(makeState({ z: range / 2, speed: 250 }), WARDEN, WARDEN_SENSORS), makeFighter(makeState({ x: 100, z: -range / 2, heading: Math.PI, speed: 250 }), RONIN, RONIN_SENSORS));

describe('radar signature', () => {
  it('is smallest nose-on and largest from the side', () => {
    const jet = makeState({ alpha: 0 }); // flying north (-z)
    const ahead = rcsSeen(jet, WARDEN_SENSORS, { x: 0, y: 3000, z: -10000 });
    const side = rcsSeen(jet, WARDEN_SENSORS, { x: 10000, y: 3000, z: 0 });
    const behind = rcsSeen(jet, WARDEN_SENSORS, { x: 0, y: 3000, z: 10000 });
    expect(ahead).toBeCloseTo(WARDEN_SENSORS.rcsFront, 6);
    expect(side).toBeCloseTo(WARDEN_SENSORS.rcsSide, 6);
    expect(behind).toBeCloseTo(WARDEN_SENSORS.rcsRear, 6);
    expect(ahead).toBeLessThan(behind);
  });
});

describe('detection', () => {
  it('the Warden sees the Ronin first in a head-on approach with both radars on', () => {
    const d = headOn(40000);
    let wardenAt = -1;
    let roninAt = -1;
    while (d.t < 60 && (wardenAt < 0 || roninAt < 0)) {
      stepDuel(d, cruise(true), cruise(true), 1 / 30);
      if (wardenAt < 0 && trackLevel(d.a.track) !== 'none' && d.a.track.quality >= 0.5) wardenAt = d.t;
      if (roninAt < 0 && d.b.track.quality >= 0.5) roninAt = d.t;
    }
    expect(wardenAt).toBeGreaterThan(0);
    expect(roninAt).toBeGreaterThan(wardenAt + 5); // several seconds of advantage
  });

  it('with radars off and engines cruising, neither sees the other at 15 km', () => {
    const d = headOn(15000);
    for (let i = 0; i < 30; i++) stepDuel(d, cruise(false), cruise(false), 1 / 30);
    expect(trackLevel(d.a.track)).toBe('none');
    expect(trackLevel(d.b.track)).toBe('none');
  });

  it('a radar that is on gives itself away: the other side is warned and gets a vague bearing, no more', () => {
    const d = headOn(30000);
    for (let i = 0; i < 90; i++) stepDuel(d, cruise(true), cruise(false), 1 / 30);
    expect(pilotContext(d, 'b').spiked).toBe(true);
    expect(trackLevel(d.b.track)).toBe('suspected'); // heard, not seen
    expect(pilotContext(d, 'a').spiked).toBe(false); // the Ronin's radar is off
  });

  it('eyes (and the helmet cameras) catch a jet close by from any direction', () => {
    const d = createDuel(1, makeFighter(makeState({ speed: 250 }), WARDEN), makeFighter(makeState({ z: 3000, speed: 250 }), RONIN, RONIN_SENSORS));
    for (let i = 0; i < 30; i++) stepDuel(d, cruise(false), cruise(false), 1 / 30);
    expect(d.a.track.quality).toBeGreaterThan(0.85); // 3 km behind, radar off: still seen
  });

  it('afterburner makes a jet show up on infrared much further out', () => {
    const run = (throttle: number) => {
      const d = headOn(14000);
      for (let i = 0; i < 60; i++) stepDuel(d, cruise(false), cruise(false, throttle), 1 / 30);
      return d.a.track.quality;
    };
    expect(run(0.7)).toBe(0);
    expect(run(1)).toBeGreaterThan(0.5);
  });

  it('a lost track fades, but keeps the last estimate as a memory', () => {
    const rng = new Rng(1);
    const me = makeState();
    const enemy = makeState({ z: -3000 });
    let t = emptyTrack();
    for (let i = 0; i < 30; i++) t = updateTrack(t, { me, mine: WARDEN_SENSORS, myRadarOn: false, enemy, enemyProfile: RONIN_SENSORS, enemyRadarOn: false, enemyThrottle: 0.7 }, 1 / 30, rng);
    const seenAt = t.pos;
    const gone = makeState({ z: 40000 }); // far behind, out of every sensor
    for (let i = 0; i < 300; i++) t = updateTrack(t, { me, mine: WARDEN_SENSORS, myRadarOn: true, enemy: gone, enemyProfile: RONIN_SENSORS, enemyRadarOn: false, enemyThrottle: 0.7 }, 1 / 30, rng);
    expect(t.quality).toBe(0);
    expect(t.pos).toEqual(seenAt);
  });

  it('is deterministic', () => {
    const run = () => {
      const d = headOn(30000);
      for (let i = 0; i < 600; i++) stepDuel(d, cruise(true), cruise(true), 1 / 30);
      return d.a.track;
    };
    expect(run()).toEqual(run());
  });
});

describe('the bot without a contact', () => {
  it('searches with radar on and never fires blind', () => {
    const d = headOn(60000);
    const bot = new Bot(1);
    for (let i = 0; i < 30 * 5; i++) {
      const cmd = bot.decide(d.b, d.a, 1 / 30, pilotContext(d, 'b'));
      expect(cmd.fire).toBe(false);
      expect(cmd.fireMissile).toBe(false);
      expect(cmd.radar).toBe(true);
      stepDuel(d, cruise(false), cmd, 1 / 30);
    }
    expect(trackLevel(d.b.track)).toBe('none'); // the Warden is silent and far: not found yet
  });
});
