import { availableG, F47_GAME, G, type Airframe, type FlightInput, type FlightState } from '../flight/model';
import { dot, fromAngles, len, norm, position, sub, type Vec3 } from './geom';
import { gunSolution, leadDirection, GUN } from './guns';
import { lockOn } from './missile';
import { createRng } from './rng';
import type { Context, Control, Controller } from './types';

export interface BotSkill {
  think: number; // s between decisions (the bot holds its last output in between)
  reaction: number; // s before it reacts to being attacked
  threatRange: number; // m: attacker closer than this triggers a break
  threatCone: number; // rad: attacker's nose within this angle of me
  turnTime: number; // s the bot allows itself to bring the nose onto the aim point
  aimNoise: number; // rad of wobble in its gun aim (bigger = worse shot)
  lockHold: number; // s a lock must be held before it fires a missile
  missileMin: number; // m
  missileMax: number; // m
  defends: boolean; // beams and turns against incoming missiles
}

export const SKILL_NORMAL: BotSkill = { think: 1 / 30, reaction: 0.5, threatRange: 2200, threatCone: 0.4, turnTime: 0.9, aimNoise: 0.011, lockHold: 0.6, missileMin: 1500, missileMax: 6500, defends: true };
export const SKILL_EASY: BotSkill = { think: 1 / 10, reaction: 1.4, threatRange: 1500, threatCone: 0.25, turnTime: 1.6, aimNoise: 0.045, lockHold: 1.6, missileMin: 2500, missileMax: 5000, defends: false };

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
 * Behaviour: lead-pursuit with a gun solution; breaks into an attacker; recovers from low altitude;
 * keeps its energy up.
 */
export function createBot(seed: number, skill: BotSkill = SKILL_NORMAL, af: Airframe = F47_GAME): Controller {
  const rand = createRng(seed);
  // Each bot has a slightly different temperament, fixed by its seed.
  const turnTime = skill.turnTime * (0.85 + 0.3 * rand());
  const preferredRange = 450 + rand() * 350;
  let clock = 0;
  let nextThink = 0;
  let held: Control = { input: { pitch: 0, roll: 0, throttle: 0.6 }, fire: false };
  let breakUntil = -1;
  let breakDir = 1;
  let threatSince = -1;
  let lockedFor = 0;
  let jitter = { x: 0, y: 0, z: 0 };

  const decide = (me: FlightState, foe: FlightState, ctx: Context | undefined, dt: number): Control => {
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
      return { input: { pitch: upright ? 1 : 0.2, roll: clamp(err * 3, -1, 1), throttle: 1 }, fire: false };
    }

    // Missile defence: turn to put the missile on the beam and pull, with the throttle wide open.
    const inc = ctx?.incoming;
    if (skill.defends && inc && inc.tti < 7 && inc.range < 5000) {
      const up: Vec3 = { x: 0, y: 1, z: 0 };
      const side = norm({ x: inc.dir.y * up.z - inc.dir.z * up.y, y: inc.dir.z * up.x - inc.dir.x * up.z, z: inc.dir.x * up.y - inc.dir.y * up.x });
      const pick = dot(side, fromAngles(me.heading, 0)) >= 0 ? 1 : -1;
      const beam = norm({ x: side.x * pick, y: 0.12, z: side.z * pick });
      const s = steer(me, beam, af, 0.4);
      return { input: { pitch: s.pitch, roll: s.roll, throttle: 1 }, fire: false };
    }

    // Threat: his nose is on me, he is close, and my nose is not on him.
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
      return { input: { pitch: Math.abs(err) < 0.5 ? 1 : 0.1, roll: clamp(err * 3, -1, 1), throttle: 1 }, fire: false };
    }

    // Pursuit: aim the nose at the lead point (bullets meet him), so aim the velocity vector a little lower by the AoA.
    const lead = leadDirection(me, foe);
    const az = Math.atan2(lead.x, -lead.z);
    const el = Math.asin(clamp(lead.y, -1, 1)) - me.aoa;
    jitter = {
      x: jitter.x * 0.9 + (rand() - 0.5) * skill.aimNoise * 0.6,
      y: jitter.y * 0.9 + (rand() - 0.5) * skill.aimNoise * 0.6,
      z: jitter.z * 0.9 + (rand() - 0.5) * skill.aimNoise * 0.6,
    };
    let aim = norm({ x: fromAngles(az, el).x + jitter.x, y: fromAngles(az, el).y + jitter.y, z: fromAngles(az, el).z + jitter.z });
    if (me.y < 900 && aim.y < 0) aim = norm({ x: aim.x, y: 0.05, z: aim.z }); // do not chase him into the sea
    const s = steer(me, aim, af, turnTime);

    // Close to the preferred gun range, but never let energy fall below 80% of corner speed.
    const chase = clamp(0.5 + (range - preferredRange) / 600, 0.25, 1);
    const energy = me.speed < af.cornerSpeed * 0.8 ? 1 : 0;
    const closing = range < 500 && myAngle > 0.6 ? 0.4 : Math.max(chase, energy); // overshooting: ease off
    const sol = gunSolution(me, foe);
    const fire = sol.range < GUN.range && sol.miss < GUN.hitRadius * 1.6;
    const lock = lockOn(me, foe);
    lockedFor = lock.locked ? lockedFor + dt : 0;
    const missile = lockedFor >= skill.lockHold && lock.range >= skill.missileMin && lock.range <= skill.missileMax;
    return { input: { pitch: s.pitch, roll: s.roll, throttle: closing }, fire, missile };
  };

  return (me, foe, dt, ctx) => {
    clock += dt;
    if (clock >= nextThink) {
      held = decide(me, foe, ctx, skill.think);
      nextThink = clock + skill.think;
    }
    return held;
  };
}

/** A target that flies straight and level; useful for tests and for a first, forgiving opponent. */
export function straightFlier(throttle = 0.5): Controller {
  const control: Control = { input: { pitch: 0, roll: 0, throttle }, fire: false };
  return () => control;
}
