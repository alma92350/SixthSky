import { describe, expect, it } from 'vitest';
import { pathAttitude, type FlightInput } from '../src/flight/model';
import { LESSONS, LessonRun, lessonById, type Lesson } from '../src/sim/academy';
import { steerNose } from '../src/sim/bot';
import { stepDuel, type Duel, type DuelEvent } from '../src/sim/duel';
import type { Command } from '../src/sim/fighter';
import { gunSolution } from '../src/sim/gun';
import { launchZone, missilePos } from '../src/sim/missile';
import { positionOf, sub, unit, v3, type V3 } from '../src/sim/vec';

const DT = 1 / 60;

/**
 * Flies a lesson with a scripted player: `player(d, run)` gives the controls each step (and whether the
 * padlock is held). Returns the run once complete, failed, or out of time.
 */
function fly(lesson: Lesson, player: (d: Duel, run: LessonRun) => { cmd: Command; padlock?: boolean }, maxS = 180): { run: LessonRun; d: Duel } {
  const d = lesson.setup(7);
  if (lesson.radarOff) d.a.radarOn = false;
  const run = new LessonRun(lesson);
  while (d.t < maxS && !run.complete && !run.failure) {
    const { cmd, padlock } = player(d, run);
    stepDuel(d, cmd, lesson.enemy!(d), DT);
    const events: DuelEvent[] = [...d.events];
    lesson.script?.(d);
    run.check({ d, padlock: !!padlock, events });
    if (d.result && !run.complete) break;
  }
  return { run, d };
}

const steer = (d: Duel, dir: V3, throttle = 0.8): FlightInput => ({ ...steerNose(d.a.state, d.a.airframe, dir, 0, 'standard'), throttle, assist: 'standard' });
const toward = (d: Duel, p: V3): V3 => unit(sub(p, positionOf(d.a.state)));

describe('Academy', () => {
  it('has five lessons with unique ids, each with steps', () => {
    expect(LESSONS.map((l) => l.id)).toEqual(['flight', 'guns', 'bvr', 'defense', 'drones']);
    for (const l of LESSONS) expect(l.steps.length).toBeGreaterThan(1);
    expect(lessonById('guns')?.title).toBe('Padlock and guns');
  });

  it('flight basics can be completed: climb, turn east, pull 5 G, level off', () => {
    const { run } = fly(lessonById('flight')!, (d, r) => {
      const s = d.a.state;
      if (r.step === 0) return { cmd: { input: steer(d, v3(0, 0.6, -0.8), 1), fire: false } };
      if (r.step === 1) return { cmd: { input: steer(d, v3(1, 0, 0), 0.8), fire: false } };
      if (r.step === 2) {
        const bank = pathAttitude(s).roll;
        return { cmd: { input: { pitch: Math.abs(bank) > 1.1 ? 1 : 0.2, roll: Math.abs(bank) < 1.2 ? 1 : 0, throttle: 1, assist: 'standard' }, fire: false } };
      }
      return { cmd: { input: steer(d, v3(Math.sin(pathAttitude(s).heading), 0, -Math.cos(pathAttitude(s).heading)), 0.7), fire: false } };
    });
    expect(run.failure).toBeNull();
    expect(run.complete).toBe(true);
  });

  it('padlock and guns can be completed', () => {
    const { run } = fly(lessonById('guns')!, (d) => {
      const sol = gunSolution(d.a.state, d.b.state);
      return { cmd: { input: steer(d, sol.leadDir, sol.range > 500 ? 0.9 : 0.4), fire: sol.range < 900 && sol.error < 0.03 }, padlock: true };
    });
    expect(run.complete).toBe(true);
  });

  it('beyond visual range can be completed: radar on, WPN track, shoot inside the zone, hit', () => {
    const { run } = fly(lessonById('bvr')!, (d) => {
      const z = launchZone(d.a.state, d.a.track.pos, d.a.track.vel);
      const ready = d.a.track.quality >= 0.85 && z.range < z.rmax * 0.8;
      return { cmd: { input: steer(d, toward(d, d.b.state), 0.8), fire: false, radar: true, fireRadarMissile: ready && d.t > 2 } };
    });
    expect(run.failure).toBeNull();
    expect(run.complete).toBe(true);
  });

  it('missile defence can be completed by notching and dropping chaff', () => {
    const { run } = fly(lessonById('defense')!, (d) => {
      const m = d.missiles.find((x) => x.owner === 'b');
      if (!m) return { cmd: { input: steer(d, v3(0, 0, -1), 0.8), fire: false } };
      const toM = unit(sub(missilePos(m), positionOf(d.a.state)));
      const beam = unit(v3(-toM.z, 0, toM.x));
      return { cmd: { input: steer(d, beam, 0.9), fire: false, dropFlare: true } };
    });
    expect(run.failure).toBeNull();
    expect(run.complete).toBe(true);
  });

  it('missile defence fails when you ignore the missile', () => {
    const { run } = fly(lessonById('defense')!, (d) => ({ cmd: { input: steer(d, v3(0, 0, -1), 0.8), fire: false } }));
    expect(run.complete).toBe(false);
    expect(run.failure).toMatch(/hit you/);
  });

  it('drone command can be completed: scout, datalink track, attack, kill', () => {
    const { run } = fly(lessonById('drones')!, (d, r) => {
      const order = r.step === 0 ? 'scout' : r.step === 2 ? 'attack' : undefined;
      // The player flies on toward the enemy area with the radar off.
      return { cmd: { input: steer(d, v3(0.02, 0, -1), 0.8), fire: false, radar: false, droneOrder: order } };
    }, 240);
    expect(run.complete).toBe(true);
  });

  it('a lesson only advances in order', () => {
    const run = new LessonRun(lessonById('guns')!);
    const d = lessonById('guns')!.setup(1);
    d.b.health = 0; // the last step is true, but the first is not
    run.check({ d, padlock: false, events: [] });
    expect(run.step).toBe(0);
  });
});
