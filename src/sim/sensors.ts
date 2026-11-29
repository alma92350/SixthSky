/**
 * Sensors and stealth (FR-05). Detection is gradual, not on/off: each jet builds a track on the other from
 * several sensors, and the track's quality decides what it can do.
 *
 *   quality < 0.2   nothing (or a memory of where it was)
 *   0.2 – 0.5       SUSPECTED: a fuzzy zone (position known to within a large error)
 *   0.5 – 0.85      TRACKED: a target box
 *   0.85 +          WEAPONS QUALITY: good enough to guide a radar missile
 *
 * Sensors:
 *   radar        active, forward cone; range grows with the target's radar signature (RCS) to the 1/4 power,
 *                and RCS depends on aspect (stealth jets are smallest nose-on). Using it lights you up.
 *   IRST         passive infrared search and track, forward cone; range grows with the target's heat
 *                (afterburner, a hot tailpipe seen from behind).
 *   eyes / DAS   anything within a few kilometres, all around (distributed aperture cameras in the helmet).
 *   passive RF   picks up the enemy's radar when it is on and pointed your way: a bearing, not a range,
 *                so it never gets past "suspected" on its own. Also drives the radar-warning ("SPIKE") cue.
 *
 * Pure and deterministic: position errors come from the duel's seeded RNG. All numbers are gameplay values.
 */
import type { FlightState } from '../flight/model';
import type { Rng } from './rng';
import { add, angleBetween, len, noseOf, positionOf, scale, sub, unit, v3, velocityOf, type V3 } from './vec';

export interface SensorProfile {
  rcsFront: number; // m^2 (gameplay) seen nose-on
  rcsSide: number;
  rcsRear: number;
  radarRange: number; // m at which the radar detects a 1 m^2 target
  radarCone: number; // rad, half-angle
  irstRange: number; // m against a cruising jet seen from the side
  irstCone: number; // rad, half-angle
  /** Noise jamming while its radar is on (0..1): cuts enemy radar detection range against it by this fraction. */
  jamming?: number;
}

/** The Warden: stealthiest, best sensors ("sees first"). */
export const WARDEN_SENSORS: SensorProfile = { rcsFront: 0.01, rcsSide: 0.05, rcsRear: 0.03, radarRange: 60000, radarCone: 1.05, irstRange: 18000, irstCone: 1.2 };
/** The Ronin: stealthy, weaker sensors, wins close in. */
export const RONIN_SENSORS: SensorProfile = { rcsFront: 0.02, rcsSide: 0.1, rcsRear: 0.05, radarRange: 40000, radarCone: 1.05, irstRange: 12000, irstCone: 1.2 };

/** The Monolith: a big, fairly stealthy airframe carrying the longest-ranged radar and IRST. */
export const MONOLITH_SENSORS: SensorProfile = { rcsFront: 0.015, rcsSide: 0.08, rcsRear: 0.04, radarRange: 72000, radarCone: 1.05, irstRange: 21000, irstCone: 1.2 };
/** The Harrow: the least stealthy, ordinary sensors, and strong noise jamming while its radar is on. */
export const HARROW_SENSORS: SensorProfile = { rcsFront: 0.05, rcsSide: 0.2, rcsRear: 0.1, radarRange: 45000, radarCone: 1.05, irstRange: 14000, irstCone: 1.2, jamming: 0.4 };

/** The Wisp drone: small and fairly stealthy, a modest radar. */
export const DRONE_SENSORS: SensorProfile = { rcsFront: 0.03, rcsSide: 0.08, rcsRear: 0.05, radarRange: 35000, radarCone: 1.05, irstRange: 10000, irstCone: 1.2 };

export const TRACK = { suspected: 0.2, tracked: 0.5, weapons: 0.85, visualRange: 5000, decay: 0.12, passiveCap: 0.45, irstCap: 0.9 };

export interface Track {
  quality: number; // 0..1
  /** Estimated position and velocity of the enemy (with an error that shrinks as quality grows). */
  pos: V3;
  vel: V3;
  /** Error offset applied to the true position, refreshed about once a second. */
  err: V3;
  errAge: number;
  /** Which sensors contributed this step (for the HUD and tests). */
  by: { radar: boolean; irst: boolean; visual: boolean; passive: boolean; datalink?: boolean };
}

export const emptyTrack = (): Track => ({ quality: 0, pos: v3(0, 0, 0), vel: v3(0, 0, 0), err: v3(0, 0, 0), errAge: 99, by: { radar: false, irst: false, visual: false, passive: false } });

/** Radar signature of `target` as seen from `viewerPos`: smallest nose-on, largest from the side. */
export function rcsSeen(target: FlightState, profile: SensorProfile, viewerPos: V3): number {
  const toViewer = unit(sub(viewerPos, positionOf(target)));
  const c = toViewer.x * target.fx + toViewer.y * target.fy + toViewer.z * target.fz; // 1 = viewer ahead (nose-on)
  if (c >= 0) return profile.rcsFront * c + profile.rcsSide * (1 - c);
  return profile.rcsRear * -c + profile.rcsSide * (1 + c);
}

/** Heat of `target` as seen from `viewerPos` (1 = cruising, side view). */
export function heatSeen(target: FlightState, throttle: number, viewerPos: V3): number {
  const toViewer = unit(sub(viewerPos, positionOf(target)));
  const c = toViewer.x * target.fx + toViewer.y * target.fy + toViewer.z * target.fz;
  const aspect = c > 0 ? 1 - 0.4 * c : 1 - 0.5 * c; // nose-on 0.6, tail 1.5
  return aspect * (throttle > 0.95 ? 2 : 1);
}

export const radarDetectRange = (viewer: SensorProfile, rcs: number): number => viewer.radarRange * Math.pow(Math.max(rcs, 1e-6), 0.25);

export interface SensorInputs {
  me: FlightState;
  mine: SensorProfile;
  myRadarOn: boolean;
  enemy: FlightState;
  enemyProfile: SensorProfile;
  enemyRadarOn: boolean;
  enemyThrottle: number;
}

/** True when the enemy's radar is on and pointed close enough at me to notice (radar warning, "SPIKE"). */
export function radarWarning(i: SensorInputs): boolean {
  if (!i.enemyRadarOn) return false;
  const rel = sub(positionOf(i.me), positionOf(i.enemy));
  const range = len(rel);
  // An emitter is heard much further out than it can see a stealthy jet.
  return range < i.enemyProfile.radarRange * 1.5 && angleBetween(noseOf(i.enemy), unit(rel)) < i.enemyProfile.radarCone;
}

/** Advances one jet's track on the other by one step. */
export function updateTrack(t: Track, i: SensorInputs, dt: number, rng: Rng): Track {
  const myPos = positionOf(i.me);
  const rel = sub(positionOf(i.enemy), myPos);
  const range = len(rel);
  const dir = unit(rel);
  const offNose = angleBetween(noseOf(i.me), dir);
  // How far inside a sensor's range the target is, as a 0..1 strength (0 at the edge).
  const strength = (detect: number) => Math.max(0, Math.min(1, (detect - range) / (0.3 * detect)));

  // A jamming enemy (radar on) shrinks my radar's reach against it; its emissions still give it away (passive RF).
  const jam = i.enemyRadarOn ? (i.enemyProfile.jamming ?? 0) : 0;
  const radarStr = i.myRadarOn && offNose < i.mine.radarCone ? strength(radarDetectRange(i.mine, rcsSeen(i.enemy, i.enemyProfile, myPos)) * (1 - jam)) : 0;
  const irstStr = offNose < i.mine.irstCone ? strength(i.mine.irstRange * heatSeen(i.enemy, i.enemyThrottle, myPos)) : 0;
  const visualStr = range < TRACK.visualRange ? 1 : 0;
  // Passive RF: I hear the enemy's radar when it is on and pointed my way.
  const hearsRadar = radarWarning(i);

  let q = t.quality;
  const gain = 0.6 * radarStr + 0.45 * irstStr + 2 * visualStr + (hearsRadar ? 0.3 : 0);
  if (gain > 0) {
    const cap = visualStr || radarStr > 0 ? 1 : irstStr > 0 ? TRACK.irstCap : TRACK.passiveCap;
    q = q < cap ? Math.min(cap, q + gain * dt) : Math.max(cap, q - TRACK.decay * dt);
  } else q = Math.max(0, q - TRACK.decay * dt);

  // The estimate: true position plus an error that shrinks with quality. Passive-only knows the bearing
  // but not the range, so its error lies along the line of sight.
  let err = t.err;
  let errAge = t.errAge + dt;
  if (errAge >= 1) {
    errAge = 0;
    const e = range * 0.25 * (1 - q) * (1 - q);
    if (radarStr === 0 && irstStr === 0 && !visualStr && hearsRadar) err = scale(dir, (rng.next() - 0.5) * range * 0.6);
    else err = v3((rng.next() - 0.5) * 2 * e, (rng.next() - 0.5) * 0.5 * e, (rng.next() - 0.5) * 2 * e);
  }
  const sees = gain > 0;
  return {
    quality: q,
    pos: sees ? add(positionOf(i.enemy), err) : t.pos, // no sensor: keep the last estimate (memory)
    vel: sees && q >= TRACK.tracked ? velocityOf(i.enemy) : sees ? v3(0, 0, 0) : t.vel,
    err,
    errAge,
    by: { radar: radarStr > 0, irst: irstStr > 0, visual: visualStr > 0, passive: hearsRadar },
  };
}

export type TrackLevel = 'none' | 'suspected' | 'tracked' | 'weapons';
export const trackLevel = (t: Track): TrackLevel =>
  t.quality >= TRACK.weapons ? 'weapons' : t.quality >= TRACK.tracked ? 'tracked' : t.quality >= TRACK.suspected ? 'suspected' : 'none';

/** Radius (m) of the uncertainty zone drawn for a suspected contact. */
export const trackErrorRadius = (t: Track, range: number): number => Math.max(50, range * 0.25 * (1 - t.quality) * (1 - t.quality));

/** A perfect, weapons-quality track on `enemy` (tests, and scripted training scenarios). */
export function perfectTrack(enemy: FlightState): Track {
  return { quality: 1, pos: positionOf(enemy), vel: velocityOf(enemy), err: v3(0, 0, 0), errAge: 0, by: { radar: true, irst: true, visual: true, passive: false } };
}
