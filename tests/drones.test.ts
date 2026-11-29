import { makeState, RONIN, WARDEN } from '../src/flight/model';
import { Bot } from '../src/sim/bot';
import { createDuel, entity, pilotContext, stepDuel, type Duel } from '../src/sim/duel';
import { makeFighter, type Command } from '../src/sim/fighter';
import { RONIN_SENSORS, trackLevel, WARDEN_SENSORS } from '../src/sim/sensors';

const DT = 1 / 30;
const cruise = (extra: Partial<Command> = {}): Command => ({ input: { pitch: 0, roll: 0, throttle: 0.7, assist: 'assisted' }, fire: false, radar: false, ...extra });
const turning = (extra: Partial<Command> = {}): Command => ({ input: { pitch: 0.3, roll: 0.15, throttle: 0.8, assist: 'assisted' }, fire: false, radar: false, ...extra });
const duel = (range: number): Duel =>
  createDuel(1, makeFighter(makeState({ z: range / 2, speed: 250 }), WARDEN, WARDEN_SENSORS), makeFighter(makeState({ x: 300, z: -range / 2, heading: Math.PI, speed: 250 }), RONIN, RONIN_SENSORS), { dronesA: 2 });
const dist = (p: { x: number; y: number; z: number }, q: { x: number; y: number; z: number }) => Math.hypot(p.x - q.x, p.y - q.y, p.z - q.z);

describe('drone wingmen', () => {
  it('start in formation and keep it (rejoin) while the leader turns', () => {
    const d = duel(80000);
    expect(d.drones.map((x) => x.id)).toEqual(['a1', 'a2']);
    let worst = 0;
    for (let i = 0; i < 40 * 30; i++) {
      stepDuel(d, i === 0 ? cruise({ droneOrder: 'rejoin' }) : i < 600 ? cruise() : turning(), cruise(), DT);
      if (i > 300) for (const dr of d.drones) worst = Math.max(worst, dist(dr.f.state, d.a.state));
    }
    expect(worst).toBeLessThan(1500);
  });

  it('share what they see: a scouting drone gives its silent leader a track (datalink)', () => {
    const d = duel(30000);
    // Put the drones 18 km ahead of their leader (12 km from the enemy), as a scout would be.
    for (const dr of d.drones) dr.f.state = makeState({ x: dr.slot === 1 ? 400 : -400, z: d.a.state.z - 18000, speed: 250 });
    let shared = false;
    for (let i = 0; i < 8 * 30; i++) {
      stepDuel(d, cruise({ droneOrder: i === 0 ? 'scout' : undefined, radar: false }), cruise(), DT);
      if (d.a.track.by.datalink && trackLevel(d.a.track) !== 'none') shared = true;
    }
    expect(shared).toBe(true);
    expect(d.a.track.quality).toBeGreaterThan(0.5); // tracked, with the leader's own radar off
  });

  it('attack the leader target when ordered, and hold fire when told to', () => {
    const run = (weaponsFree: boolean) => {
      const d = duel(12000);
      while (!d.result && d.t < 150) stepDuel(d, cruise({ droneOrder: d.t === 0 ? 'attack' : undefined, droneWeaponsFree: weaponsFree, radar: true }), cruise(), DT);
      return d;
    };
    const free = run(true);
    expect(free.result?.winner).toBe('a');
    const hold = run(false);
    expect(hold.result).toBeNull();
    expect(hold.b.health).toBe(100);
    expect(hold.drones.every((dr) => dr.f.ammo === 500 && dr.f.missiles === 2)).toBe(true);
  });

  it('a decoy draws the bot onto itself, and a drone shot down does not end the fight', () => {
    const d = duel(25000);
    const bot = new Bot(3);
    const targets = new Set<string>();
    const downs: string[] = [];
    for (let i = 0; i < 60 * 30 && !d.result; i++) {
      const cb = bot.decide(d.b, entity(d, d.b.targetId) ?? d.a, DT, pilotContext(d, 'b'));
      stepDuel(d, cruise({ droneOrder: i === 0 ? 'decoy' : undefined, droneWeaponsFree: false }), cb, DT);
      targets.add(d.b.targetId);
      for (const e of d.events) if (e.type === 'drone-down') downs.push(e.id);
    }
    expect([...targets].some((t) => t.startsWith('a') && t !== 'a')).toBe(true);
    expect(downs.length).toBeGreaterThan(0);
    expect(d.result).toBeNull(); // the leader is still in the fight
  });

  it('is deterministic with drones', () => {
    const run = () => {
      const d = duel(20000);
      const bot = new Bot(5);
      for (let i = 0; i < 40 * 30 && !d.result; i++) stepDuel(d, cruise({ droneOrder: i === 0 ? 'attack' : undefined, radar: true }), bot.decide(d.b, entity(d, d.b.targetId) ?? d.a, DT, pilotContext(d, 'b')), DT);
      return { a: d.a.state, b: d.b.state, drones: d.drones.map((x) => x.f.state), t: d.t };
    };
    expect(run()).toEqual(run());
  });
});
