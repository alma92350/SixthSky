import { availableG, F47_GAME, G, type Airframe, type FlightInput, type FlightState } from '../flight/model';
import { dot, fromAngles, len, norm, position, sub, type Vec3 } from './geom';
import { aimDirection, LOCK } from './lock';
import { createRng } from './rng';
import type { Control, Controller } from './types';

export interface BotSkill {
  think: number; // s between decisions (the bot holds its last output in between)
  reaction: number; // s before it reacts to being locked
  threatRange: number; // m: opponent closer than this and pointing at the bot triggers a break
  threatCone: number; // rad: opponent's nose within this angle of the bot
  turnTime: number; // s the bot allows itself to bring the nose onto the aim point
  aimNoise: number; // rad of wobble in its aim (bigger = loses the lock more often)
}

export const SKILL_NORMAL: BotSkill = { think: 1 / 30, reaction: 0.5, threatRange: 2200, threatCone: 0.4, turnTime: 0.9, aimNoise: 0.02 };
export const SKILL_EASY: BotSkill = { think: 1 / 10, reaction: 1.4, threatRange: 1500, threatCone: 0.25, turnTime: 1.6, aimNoise: 0.1 };

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));
const wrapPi = (a: number): number => Math.atan2(Math.sin(a), Math.cos(a));

/**
 * Turns "point the velocity vector along d" into stick commands, the way a pilot does it: find the lift
 * the turn needs (including the lift that just holds the jet up), bank so lift points that way, then pull.
 */
export function steer(me: FlightState, d: Vec3, af: Airframe, turnTime: number): FlightInput & { err: number } {
  const cg = Math.cos(me.pitch);
  const sg = Math.sin(me.pitch);
  const f = fromAngles(me.heading, me.pitch);
  const r0: Vec3 = { x: Math.cos(me.heading), y: 0, z: Math.sin(me.heading) };
  const u0: Vec3 = { x: -sg * Math.sin(me.heading), y: cg, z: sg * Math.cos(me.heading) };
  const dr = dot(d, r0);
  const du = dot(d, u0);
  const theta = Math.acos(clamp(dot(d, f), -1, 1));
  const perp = Math.hypot(dr, du);
  const aPerp = (me.speed * theta) / turnTime / G; // lift (in G) the turn itself needs
  const nu = (aPerp * (perp > 1e-6 ? du / perp : 0)) + cg;
  const nr = aPerp * (perp > 1e-6 ? dr / perp : 0);
  const phiWanted = Math.atan2(nr, nu);
  const nWanted = Math.hypot(nu, nr);
  const err = wrapPi(phiWanted - me.roll);
  const n = Math.max(0.4, nWanted * Math.max(0, Math.cos(err))); // unload while still rolling into the turn
  const avail = availableG(me.speed, af);
  const pitch = n >= 1 ? (avail > 1 ? (n - 1) / (avail - 1) : 0) : (n - 1) / (1 - af.minG);
  return { pitch: clamp(pitch, -1, 1), roll: clamp(err * 3, -1, 1), throttle: 0.6, err };
}

/**
 * A duelling bot. Same flight model, same inputs as the player; randomness only from `seed`.
 * Behaviour: lead-pursuit to hold the opponent in its lock cone; breaks away when the opponent has it in
 * theirs; recovers from low altitude; keeps its energy up.
 */
export function createBot(seed: number, skill: BotSkill = SKILL_NORMAL, af: Airframe = F47_GAME): Controller {
  const rand = createRng(seed);
  // Each bot has a slightly different temperament, fixed by its seed.
  const turnTime = skill.turnTime * (0.85 + 0.3 * rand());
  const preferredRange = 700 + rand() * 500;
  let clock = 0;
  let nextThink = 0;
  let held: Control = { input: { pitch: 0, roll: 0, throttle: 0.6 } };
  let breakUntil = -1;
  let breakDir = 1;
  let threatSince = -1;
  let jitter = { x: 0, y: 0, z: 0 };

  const decide = (me: FlightState, foe: FlightState): Control => {
    const toFoe = sub(position(foe), position(me));
    const range = len(toFoe);
    const los = norm(toFoe);
    const myNose = fromAngles(me.heading, me.pitch + me.aoa);
    const foeNose = fromAngles(foe.heading, foe.pitch + foe.aoa);

    // Ground avoidance beats everything. Altitude a full-G pull-out from this dive needs, plus a second to roll upright.
    const pullRadius = (me.speed * me.speed) / (G * Math.max(1, availableG(me.speed, af) * 0.8 - 1));
    const needed = 300 + (me.pitch < 0 ? pullRadius * (1 - Math.cos(me.pitch)) + me.speed * -Math.sin(me.pitch) : 0);
    if (me.y < needed) {
      const err = wrapPi(0 - me.roll);
      const upright = Math.abs(err) < 1.0;
      return { input: { pitch: upright ? 1 : 0.2, roll: clamp(err * 3, -1, 1), throttle: 1 } };
    }

    // Threat: his nose is on me (inside his lock cone, close), and my nose is not on him.
    const attackerAngle = Math.acos(clamp(dot(foeNose, norm(sub(position(me), position(foe)))), -1, 1));
    const myAngle = Math.acos(clamp(dot(myNose, los), -1, 1));
    const threatened = range < skill.threatRange && attackerAngle < skill.threatCone && myAngle > 1.1;
    if (threatened) {
      if (threatSince < 0) threatSince = clock;
    } else threatSince = -1;

    if (clock >= breakUntil && threatened && clock - threatSince >= skill.reaction) {
      breakUntil = clock + 1.4 + rand() * 1.4;
      const right = dot(toFoe, { x: Math.cos(me.heading), y: 0, z: Math.sin(me.heading) }) >= 0;
      breakDir = (right ? 1 : -1) * (rand() < 0.25 ? -1 : 1); // usually into the attacker, sometimes a jink
    }
    if (clock < breakUntil) {
      const bank = breakDir * 1.35;
      const err = wrapPi(bank - me.roll);
      return { input: { pitch: Math.abs(err) < 0.5 ? 1 : 0.1, roll: clamp(err * 3, -1, 1), throttle: 1 } };
    }

    // Pursuit: put the nose on the foe. The velocity vector sits below the nose by the AoA, so aim it a little lower.
    const lead = aimDirection(me, foe);
    const az = Math.atan2(lead.x, -lead.z);
    const el = Math.asin(clamp(lead.y, -1, 1)) - me.aoa;
    jitter = {
      x: jitter.x * 0.9 + (rand() - 0.5) * skill.aimNoise * 0.6,
      y: jitter.y * 0.9 + (rand() - 0.5) * skill.aimNoise * 0.6,
      z: jitter.z * 0.9 + (rand() - 0.5) * skill.aimNoise * 0.6,
    };
    const base = fromAngles(az, el);
    let aim = norm({ x: base.x + jitter.x, y: base.y + jitter.y, z: base.z + jitter.z });
    if (me.y < 900 && aim.y < 0) aim = norm({ x: aim.x, y: 0.05, z: aim.z }); // do not chase him into the sea
    const s = steer(me, aim, af, turnTime);

    // Hold a range well inside lock range, but never let energy fall below 80% of corner speed.
    const chase = clamp(0.5 + (range - preferredRange) / 600, 0.25, 1);
    const energy = me.speed < af.cornerSpeed * 0.8 ? 1 : 0;
    const closing = range < LOCK.minRange * 4 && myAngle > 0.6 ? 0.4 : Math.max(chase, energy); // overshooting: ease off
    return { input: { pitch: s.pitch, roll: s.roll, throttle: closing } };
  };

  return (me, foe, dt) => {
    clock += dt;
    if (clock >= nextThink) {
      held = decide(me, foe);
      nextThink = clock + skill.think;
    }
    return held;
  };
}

/** A target that flies straight and level; useful for tests and for a first, forgiving opponent. */
export function straightFlier(throttle = 0.5): Controller {
  const control: Control = { input: { pitch: 0, roll: 0, throttle } };
  return () => control;
}
