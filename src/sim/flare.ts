/**
 * Flares (FR-09): hot decoys against infrared missiles. Each release puts out a flare that falls and
 * burns for a few seconds. When a flare goes out while an enemy IR missile is tracking the jet, the
 * missile's seeker may switch to the flare and lose the jet: one roll per missile per flare, on the duel's
 * seeded RNG, so a fight still replays exactly. A flare works best against a missile that is still far
 * away and looking at the jet from the side; one fired up the tailpipe from close in is hard to fool.
 * Seekers learn: each further flare against the same missile works half as often, so a well-timed
 * burst matters and holding the button down does not make you immune.
 * Chaff (against radar missiles) waits for radar missiles. All numbers are gameplay values.
 */
import type { FlightState } from '../flight/model';
import { angleBetween, len, positionOf, sub, unit, velocityOf, type V3 } from './vec';
import { missilePos, missileVel, type Missile } from './missile';

export const FLARE = {
  perJet: 24,
  cooldown: 0.4, // s between releases
  burnTime: 3, // s a flare stays hot (and visible)
  baseDecoy: 0.25, // chance for the first flare to pull a tracking missile off
  farBonus: 0.1, // extra chance while the missile is more than 1.5 km out
  rejection: 0.5, // each further flare offered to the same seeker fools it half as often
  beamBonus: 0.15, // extra chance when the missile sees the jet from the side
  ejectSpeed: 25, // m/s, sideways and down, relative to the jet
};

export interface Flare {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  age: number;
}

/** A new flare, ejected down and back from the jet. */
export function releaseFlare(s: FlightState): Flare {
  const v = velocityOf(s);
  return { x: s.x, y: s.y - 2, z: s.z, vx: v.x * 0.6, vy: v.y * 0.6 - FLARE.ejectSpeed, vz: v.z * 0.6, age: 0 };
}

/** Moves a flare: drag slows it fast, gravity pulls it down. Returns false once it has burnt out. */
export function stepFlare(f: Flare, dt: number): boolean {
  const k = Math.exp(-1.5 * dt);
  f.vx *= k;
  f.vz *= k;
  f.vy = f.vy * k - 9.81 * dt;
  f.x += f.vx * dt;
  f.y += f.vy * dt;
  f.z += f.vz * dt;
  f.age += dt;
  return f.age < FLARE.burnTime && f.y > 0;
}

/** Chance that one flare pulls this missile off the jet. */
export function decoyChance(m: Missile, target: FlightState): number {
  const toJet = sub(positionOf(target), missilePos(m));
  const dist = len(toJet);
  // Aspect: 0 when the missile is right behind the jet, 1 when it comes from the side (beam) or front.
  const fromBehind = angleBetween(unit(velocityOf(target)), unit(toJet));
  const beam = Math.min(1, fromBehind / (Math.PI / 2));
  let p = FLARE.baseDecoy + FLARE.beamBonus * beam + (dist > 1500 ? FLARE.farBonus : 0);
  // Missiles already flying away from the jet are not fooled any more than they already are.
  if (angleBetween(unit(missileVel(m)), unit(toJet)) > Math.PI / 2) p = 0;
  return Math.min(0.75, p) * FLARE.rejection ** m.flaresSeen;
}

export const flarePos = (f: Flare): V3 => ({ x: f.x, y: f.y, z: f.z });

/**
 * Chaff (FR-09), released together with each flare: a cloud of foil that can steal an ACTIVE radar seeker.
 * On its own it rarely works; while the jet is notching (flying across the seeker's line of sight) the seeker
 * already struggles to tell the jet from the clutter, and chaff often finishes the job.
 * Like flares, each further bundle against the same seeker works half as often.
 */
export const CHAFF = { perJet: 24, base: 0.05, notchBonus: 0.2, rejection: 0.5 };

export function chaffChance(m: Missile, target: FlightState, notching: boolean): number {
  if (m.kind !== 'radar' || !m.active) return 0;
  return (CHAFF.base + (notching ? CHAFF.notchBonus : 0)) * CHAFF.rejection ** m.chaffSeen;
}
