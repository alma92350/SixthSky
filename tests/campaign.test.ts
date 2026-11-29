import { describe, expect, it } from 'vitest';
import { LessonRun } from '../src/sim/academy';
import { Bot, BOT_SKILLS } from '../src/sim/bot';
import { missionById, missionOpen, MISSIONS, radioDue, type Mission } from '../src/sim/campaign';
import { entity, pilotContext, stepDuel, type DuelEvent } from '../src/sim/duel';
import { HARROW_SENSORS } from '../src/sim/sensors';

const DT = 1 / 60;

/** Flies a mission with an AI pilot in the player's seat; returns how it ended. */
function flyWithBot(m: Mission, playerSkill: keyof typeof BOT_SKILLS, seed = 3, maxS = 400) {
  const d = m.setup(seed);
  if (m.radarOff) d.a.radarOn = false;
  const me = new Bot(seed + 11, BOT_SKILLS[playerSkill]);
  const foe = new Bot(seed, BOT_SKILLS[m.skill]);
  const run = new LessonRun(m);
  while (d.t < maxS && !run.complete && !run.failure) {
    const cmd = me.decide(d.a, entity(d, d.a.targetId) ?? d.b, DT, pilotContext(d, 'a'));
    if (m.radarOff) cmd.radar = false;
    stepDuel(d, cmd, foe.decide(d.b, entity(d, d.b.targetId) ?? d.a, DT, pilotContext(d, 'b')), DT);
    const events: DuelEvent[] = [...d.events];
    run.check({ d, padlock: false, events });
    if (d.result && !run.complete) break;
  }
  return { run, d };
}

describe('campaign: Lantern arc', () => {
  it('has eight missions with briefings, objectives and radio', () => {
    expect(MISSIONS).toHaveLength(8);
    expect(new Set(MISSIONS.map((m) => m.id)).size).toBe(8);
    for (const m of MISSIONS) {
      expect(m.briefing.length).toBeGreaterThan(40);
      expect(m.steps.length).toBeGreaterThan(0);
      expect(m.radio.length).toBeGreaterThan(0);
      expect(m.enemy).toBeUndefined(); // the real AI flies the enemy
    }
  });

  it('opens missions in order', () => {
    expect(missionOpen([], 0)).toBe(true);
    expect(missionOpen([], 1)).toBe(false);
    expect(missionOpen([MISSIONS[0]!.id], 1)).toBe(true);
    expect(missionOpen([MISSIONS[0]!.id], 2)).toBe(false);
  });

  it('plays each radio line once, by time or by objective', () => {
    const m = missionById('m1-first-watch')!;
    const played = new Set<number>();
    expect(radioDue(m, 0, 0, played)).toHaveLength(0);
    expect(radioDue(m, 1, 0, played).map((r) => r.from)).toEqual(['Overwatch']);
    expect(radioDue(m, 2, 0, played)).toHaveLength(0);
    expect(radioDue(m, 3, 1, played)).toHaveLength(1); // reaching objective 2
    expect(radioDue(m, 3, 1, played)).toHaveLength(0);
  });

  it('sets each mission up as briefed', () => {
    const quiet = missionById('m2-quiet-hunter')!.setup(1);
    expect(quiet.a.missiles).toBe(0);
    expect(quiet.a.radarMissiles).toBeGreaterThan(0);
    const knife = missionById('m5-knife-range')!.setup(1);
    expect([knife.a.missiles, knife.a.radarMissiles, knife.b.missiles, knife.b.radarMissiles]).toEqual([0, 0, 0, 0]);
    expect(missionById('m7-jammer')!.setup(1).b.sensors).toBe(HARROW_SENSORS);
    const finale = missionById('m8-sixth-sky')!.setup(1);
    expect(finale.kind).toBe('skirmish');
    expect(finale.drones.filter((x) => x.side === 'b' && x.jet)).toHaveLength(2);
    expect(missionById('m4-dark-sensor')!.night).toBe(true);
  });

  it('fails the night mission when the radar comes on, and the escort when a Wisp is lost', () => {
    const night = new LessonRun(missionById('m4-dark-sensor')!);
    const d = missionById('m4-dark-sensor')!.setup(1);
    d.a.radarOn = true;
    night.check({ d, padlock: false, events: [] });
    expect(night.failure).toMatch(/radar/);
    const escort = new LessonRun(missionById('m3-shepherd')!);
    escort.check({ d: missionById('m3-shepherd')!.setup(1), padlock: false, events: [{ type: 'drone-down', id: 'a1', side: 'a' }] });
    expect(escort.failure).toMatch(/Wisp/);
  });

  it('a gun kill does not count in Quiet Hunter (radar missile required)', () => {
    const m = missionById('m2-quiet-hunter')!;
    const run = new LessonRun(m);
    const d = m.setup(1);
    run.step = 1; // track built
    d.b.health = 0;
    d.lastDamage.b = 'gun';
    run.check({ d, padlock: false, events: [] });
    expect(run.complete).toBe(false);
    expect(run.failure).toMatch(/radar missile/);
  });

  for (const id of ['m1-first-watch', 'm5-knife-range', 'm6-squadron']) {
    it(`${id} can be won by a skilled pilot`, () => {
      const results = [1, 2, 3, 4, 5].map((seed) => flyWithBot(missionById(id)!, 'ace', seed).run.complete);
      expect(results.filter(Boolean).length).toBeGreaterThanOrEqual(2);
    });
  }
});
