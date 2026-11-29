/**
 * AI pilot for the Duel. It flies with the same flight model and the same stick/throttle inputs as a
 * player, so it can never do anything a player cannot.
 *
 * Every `reaction` seconds it picks a mode from the geometry:
 *  - recover: low and descending: roll wings level and pull out
 *  - evade:   an enemy missile is coming: turn hard to put it on the beam (it must turn hardest then)
 *  - defend:  the enemy's nose is on us from behind: break turn into him at full power
 *  - pursue:  far away: point at him (pure pursuit)
 *  - lag:     close and closing fast with a big angle off: aim behind him to avoid an overshoot
 *  - lead:    in gun range: point the nose where he will be when the bullets arrive, and fire
 * With a missile lock in range (and none of its own already flying) it launches one.
 * Then every step it steers toward that mode's aim point: roll to put the aim point in the lift plane,
 * pull with a feed-forward of the G needed to follow it plus a correction on the remaining angle.
 *
 * Deterministic: all randomness (aim noise, reaction jitter) comes from its own seeded Rng, and all state
 * is in `memory`, plain data that can be snapshotted.
 */
import { aeroG, G, type Airframe, type AssistLevel, type FlightState } from '../flight/model';
import { BODY } from '../flight/pilot';
import { GUN, gunSolution } from './gun';
import { MRM } from './missile';
import { hasLock, NO_CONTEXT, type Command, type Fighter, type Pilot, type PilotContext } from './fighter';
import { Rng } from './rng';
import { trackLevel } from './sensors';
import { add, angleBetween, len, noseOf, positionOf, scale, sub, toBody, unit, v3, velocityOf, type V3 } from './vec';

export type BotMode = 'pursue' | 'lead' | 'lag' | 'defend' | 'recover' | 'evade';

export interface BotSkill {
  reaction: number; // s between mode decisions
  aimNoise: number; // rad: random error added to the aim point
  fireCone: number; // rad: fires when the gun error is below this
  pullGain: number; // stick per rad of remaining angle
  assist: AssistLevel;
  missiles?: boolean; // may launch missiles (default true)
  flares?: boolean; // uses flares against missiles (default true)
  maxPull?: number; // stick cap outside pull-outs: lower = gentler turns, easier to stay behind (default 1)
}

export const BOT_VETERAN: BotSkill = { reaction: 0.35, aimNoise: 0.003, fireCone: 0.03, pullGain: 3, assist: 'standard' };
export const BOT_ROOKIE: BotSkill = { reaction: 0.8, aimNoise: 0.012, fireCone: 0.05, pullGain: 2, assist: 'assisted', maxPull: 0.8 };
/** For learning: gun only, gentle turns, slow to react, poor aim. */
export const BOT_TRAINEE: BotSkill = { reaction: 1.4, aimNoise: 0.045, fireCone: 0.06, pullGain: 1.5, assist: 'assisted', missiles: false, flares: false, maxPull: 0.5 };
export const BOT_ACE: BotSkill = { reaction: 0.2, aimNoise: 0.0015, fireCone: 0.025, pullGain: 3.5, assist: 'standard' };

export type Difficulty = 'trainee' | 'rookie' | 'veteran' | 'ace';
/** Duel difficulty only changes how well the AI flies and shoots, never the jets or the physics. */
export const BOT_SKILLS: Record<Difficulty, BotSkill> = { trainee: BOT_TRAINEE, rookie: BOT_ROOKIE, veteran: BOT_VETERAN, ace: BOT_ACE };

export interface BotMemory {
  mode: BotMode;
  nextDecision: number; // s until the next mode decision
  noise: V3; // current aim offset (unit-sphere tangent), refreshed with each decision
  lastAimDir: V3 | null; // to measure how fast the aim point moves across the sky
  rngState: number;
}

const RECOVER_FLOOR = 650; // m: predicted altitude that triggers a pull-out
const RECOVER_LOOKAHEAD = 6; // s
const GUN_ZONE = 1800; // m: inside this, try for a gun solution

const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));

export class Bot implements Pilot {
  readonly memory: BotMemory;
  private readonly rng: Rng;

  constructor(
    seed: number,
    readonly skill: BotSkill = BOT_VETERAN,
  ) {
    this.rng = new Rng(seed);
    this.memory = { mode: 'pursue', nextDecision: 0, noise: v3(0, 0, 0), lastAimDir: null, rngState: this.rng.state };
  }

  decide(self: Fighter, enemy: Fighter, dt: number, ctx: PilotContext = NO_CONTEXT): Command {
    const s = self.state;
    const m = this.memory;
    // The bot only knows what its sensors tell it (FR-05): it acts on its track, not on the truth.
    const track = self.track;
    const level = trackLevel(track);
    if (level === 'none') return this.search(self, ctx);
    const e = perceived(enemy.state, track);

    m.nextDecision -= dt;
    if (m.nextDecision <= 0) {
      m.mode = chooseMode(s, e, m.mode, ctx.incoming);
      // A vague contact is only good for closing in on; manoeuvring against him needs a proper track.
      if (level === 'suspected' && m.mode !== 'recover' && m.mode !== 'evade') m.mode = 'pursue';
      m.nextDecision = this.skill.reaction * this.rng.range(0.8, 1.2);
      const a = this.rng.range(0, Math.PI * 2);
      const r = this.skill.aimNoise * this.rng.next();
      m.noise = v3(Math.cos(a) * r, Math.sin(a) * r, 0);
    }

    const aim = aimPoint(m.mode, s, e, ctx.incoming);
    const toAim = unit(sub(aim, positionOf(s)));
    // Noise nudges the aim direction sideways/up in the airframe's frame.
    const local = toBody(s, toAim);
    const noisy = unit(v3(local.x + m.noise.x, local.y + m.noise.y, local.z));

    // How fast the aim point sweeps across the sky: the turn rate we need to follow it.
    const losRate = m.lastAimDir ? angleBetween(m.lastAimDir, toAim) / dt : 0;
    m.lastAimDir = toAim;

    // Evading: steer normally while running, break (full pull) only in the last second.
    const steerMode: BotMode = m.mode === 'evade' ? (evadePlan(s, ctx.incoming)?.breakNow ? 'evade' : 'pursue') : m.mode;
    const input = steer(s, self.airframe, noisy, losRate, this.skill, steerMode);
    // Manage G like a pilot: ease off before the tunnel closes (a blacked-out pilot is a free kill).
    // Pulling out above the sea is the exception: it pulls right up to the edge of blackout.
    if (m.mode !== 'recover') input.pitch = Math.min(input.pitch, this.skill.maxPull ?? 1);
    const edge = m.mode === 'recover' ? 0.93 : 0.8;
    if (self.body.strain > edge) input.pitch = Math.min(input.pitch, 0.3);
    else if (self.body.strain > edge - 0.2 && m.mode !== 'recover') input.pitch = Math.min(input.pitch, 0.55);
    const sol = gunSolution(s, e);
    // Power: when chasing, close fast from far away and slow the closure near gun range, so it neither
    // falls behind nor flies past him.
    if (m.mode === 'lead' || m.mode === 'pursue') {
      const closure = -dotRel(sub(positionOf(e), positionOf(s)), sub(velocityOf(e), velocityOf(s))) / (sol.range || 1);
      const wanted = clamp((sol.range - 450) * 0.12, -20, 200);
      input.throttle = clamp(0.6 + (wanted - closure) * 0.03, 0, 1);
    }
    const fire = m.mode === 'lead' && self.ammo > 0 && sol.range < GUN.range && sol.error < this.skill.fireCone;
    // One missile at a time, from a sensible range, while attacking, and only from behind his wing line:
    // until flares exist (FR-09) a head-on shot would leave a player no way out.
    const behindHim = dotRel(velocityOf(e), sub(positionOf(s), positionOf(e))) < 0;
    const fireMissile = (this.skill.missiles ?? true) && (m.mode === 'lead' || m.mode === 'pursue') && behindHim && hasLock(self) && self.missiles > 0 && ctx.ownMissilesInFlight === 0 && sol.range > 900 && sol.range < 3600;
    // Flares while a missile is closing in (the duel rate-limits releases).
    const threat = ctx.incoming.length > 0 && m.mode === 'evade' && (this.skill.flares ?? true);
    const dropFlare = threat && ctx.incoming.some((mm) => len(sub(mm.pos, positionOf(s))) < (mm.kind === 'radar' ? 6000 : 3000));
    // Radar missile beyond visual range: a weapons-quality radar track, in range, one at a time.
    const fireRadarMissile =
      (this.skill.missiles ?? true) &&
      (m.mode === 'pursue' || m.mode === 'lead') &&
      self.radarOn &&
      level === 'weapons' &&
      self.radarMissiles > 0 &&
      ctx.ownMissilesInFlight === 0 &&
      sol.range > 4000 &&
      sol.range < MRM.maxRange * 0.7;
    m.rngState = this.rng.state;
    // Radar on while it still needs it; silent once it holds him with a weapons-quality track up close.
    // ...but keeps it on while one of its radar missiles still needs datalink updates.
    const radar = ctx.ownMissilesInFlight > 0 || !(level === 'weapons' && sol.range < 8000 && (track.by.irst || track.by.visual));
    return { input, fire: fire && level !== 'suspected', fireMissile: fireMissile && level !== 'suspected', fireRadarMissile, dropFlare, radar };
  }

  /**
   * No contact: fly toward where he was last seen (or keep going straight, which brings two jets that
   * started head-on toward each other), radar on, weapons safe. Missile defence and pull-outs still apply.
   */
  private search(self: Fighter, ctx: PilotContext): Command {
    const s = self.state;
    const m = this.memory;
    const seen = len(self.track.pos) > 0;
    const evade = evadePlan(s, ctx.incoming);
    let mode: BotMode = evade ? 'evade' : 'pursue';
    if (chooseMode(s, s, m.mode) === 'recover') mode = 'recover';
    m.mode = mode;
    const h = unit(v3(s.fx, 0, s.fz));
    const goal = mode === 'recover' ? aimPoint('recover', s, s) : evade ? evade.aim : seen ? self.track.pos : add(positionOf(s), scale(h, 20000));
    const toGoal = unit(sub(goal, positionOf(s)));
    const input = steer(s, self.airframe, toBody(s, toGoal), 0, this.skill, mode === 'evade' && evade?.breakNow ? 'evade' : mode);
    input.throttle = mode === 'recover' ? input.throttle : 0.85;
    if (mode !== 'recover') input.pitch = Math.min(input.pitch, this.skill.maxPull ?? 1);
    if (self.body.strain > (mode === 'recover' ? 0.93 : 0.8)) input.pitch = Math.min(input.pitch, 0.3);
    const dropFlare = !!evade && (this.skill.flares ?? true);
    return { input, fire: false, fireMissile: false, dropFlare, radar: true };
  }
}

/** The enemy as this bot believes him to be: at the track's estimated position, moving as tracked. */
function perceived(truth: FlightState, track: Fighter['track']): FlightState {
  // Without a velocity estimate (a vague contact), treat him as standing still at the estimate.
  return { ...truth, x: track.pos.x, y: track.pos.y, z: track.pos.z, speed: Math.max(1, len(track.vel)) };
}

/** Picks what to do from the geometry alone. */
export function chooseMode(s: FlightState, e: FlightState, previous: BotMode = 'pursue', incoming: PilotContext['incoming'] = []): BotMode {
  const predictedAlt = s.y + s.fy * s.speed * RECOVER_LOOKAHEAD;
  if (s.y < RECOVER_FLOOR * 0.6 || predictedAlt < RECOVER_FLOOR || s.y < pullOutHeight(s) + RECOVER_FLOOR) return 'recover';
  // Once pulling out, keep at it until actually climbing away from the water.
  if (previous === 'recover' && (s.fy < 0.1 || s.y < RECOVER_FLOOR)) return 'recover';
  if (nearestThreat(s, incoming)) return 'evade';

  const rel = sub(positionOf(e), positionOf(s));
  const range = len(rel);
  const toEnemy = unit(rel);
  const myOff = angleBetween(noseOf(s), toEnemy); // how far my nose is from him
  const hisOff = angleBetween(noseOf(e), scale(toEnemy, -1)); // how far his nose is from me
  if (hisOff < 0.5 && range < 2500 && myOff > 1.2) return 'defend';

  if (range > GUN_ZONE * 1.5) return 'pursue';
  const closure = -dotRel(rel, sub(velocityOf(e), velocityOf(s))) / (range || 1);
  if (range < 1500 && closure > 120 && myOff > 0.45) return 'lag';
  return range < GUN_ZONE ? 'lead' : 'pursue';
}

/**
 * Height lost pulling out of the current dive at a G the pilot can sustain without blacking out
 * (circle radius V^2 / (g (n - 1)) times 1 - cos of the dive angle), with a margin for the speed gained.
 */
export function pullOutHeight(s: FlightState): number {
  if (s.fy >= 0) return 0;
  const radius = (s.speed * s.speed) / (G * (BODY.tolerance - 1));
  return 1.3 * radius * (1 - Math.sqrt(1 - s.fy * s.fy));
}

const dotRel = (a: V3, b: V3): number => a.x * b.x + a.y * b.y + a.z * b.z;

const EVADE_RANGE = 5000; // m: react to IR missiles closer than this
const EVADE_RANGE_RADAR = 12000; // m: radar missiles are seen (radar warning) and fought from further out
const BREAK_TIME = 1.3; // s to impact: switch from running to a last-ditch break

function nearestThreat(s: FlightState, incoming: PilotContext['incoming']): PilotContext['incoming'][number] | null {
  let best: PilotContext['incoming'][number] | null = null;
  let bestD = Infinity;
  for (const m of incoming) {
    const dist = len(sub(m.pos, positionOf(s)));
    if (dist < (m.kind === 'radar' ? EVADE_RANGE_RADAR : EVADE_RANGE) && dist < bestD) {
      bestD = dist;
      best = m;
    }
  }
  return best;
}

/**
 * Missile defence. Until the last moment: run, nose slightly low on full power, so the missile burns its
 * energy. About a second before impact: break hard across its path (put it on the beam), where it has to
 * turn hardest and is most likely to overshoot. Breaking earlier only gives it time to correct.
 */
export function evadePlan(s: FlightState, incoming: PilotContext['incoming']): { aim: V3; breakNow: boolean } | null {
  const threat = nearestThreat(s, incoming);
  if (!threat) return null;
  const me = positionOf(s);
  const rel = sub(threat.pos, me);
  const dist = len(rel);
  const closure = -((rel.x * (threat.vel.x - s.fx * s.speed) + rel.y * (threat.vel.y - s.fy * s.speed) + rel.z * (threat.vel.z - s.fz * s.speed)) / (dist || 1));
  const los = unit(rel);
  // Radar missile: notch it. Fly at 90 degrees to its line of sight, level and slightly down, so its Doppler
  // seeker sees no closing speed (and drop chaff while doing it, see decide()).
  if (threat.kind === 'radar') {
    let beam = unit(v3(-los.z, 0, los.x));
    if (beam.x * s.fx + beam.z * s.fz < 0) beam = scale(beam, -1);
    return { aim: add(me, add(scale(beam, 1000), v3(0, -40, 0))), breakNow: false };
  }
  if (dist / Math.max(50, closure) > BREAK_TIME) return { aim: add(me, add(scale(unit(v3(-los.x, 0, -los.z)), 1000), v3(0, -60, 0))), breakNow: false };
  let side = unit(v3(-los.z, 0, los.x));
  if (side.x * s.fx + side.z * s.fz < 0) side = scale(side, -1);
  return { aim: add(me, add(scale(side, 1000), v3(0, -120, 0))), breakNow: true };
}

function aimPoint(mode: BotMode, s: FlightState, e: FlightState, incoming: PilotContext['incoming'] = []): V3 {
  const me = positionOf(s);
  const him = positionOf(e);
  switch (mode) {
    case 'evade':
      return evadePlan(s, incoming)?.aim ?? him;
    case 'recover': {
      // Wings level and nose above the horizon, keeping the current heading.
      const h = unit(v3(s.fx, 0, s.fz));
      return add(me, add(scale(h, 1000), v3(0, 700, 0)));
    }
    case 'lag':
      return sub(him, scale(velocityOf(e), 1.5));
    case 'lead': {
      const sol = gunSolution(s, e);
      return add(me, scale(sol.leadDir, sol.range));
    }
    default:
      return him; // pursue and defend both turn toward him
  }
}

/**
 * Mouse-aim "instructor" for players (PRD, PC controls): stick that flies the nose toward a world
 * direction, with the same steering the bot uses. `losRate` is how fast the aim direction moves (rad/s).
 */
export function steerNose(s: FlightState, af: Airframe, aimWorld: V3, losRate: number, assist: AssistLevel): { pitch: number; roll: number } {
  const local = toBody(s, unit(aimWorld));
  const input = steer(s, af, local, losRate, { reaction: 0, aimNoise: 0, fireCone: 0, pullGain: 3, assist }, 'pursue');
  return { pitch: input.pitch, roll: input.roll };
}

/** Stick and throttle that bring the nose onto `dir` (unit vector in airframe axes). */
function steer(s: FlightState, af: Airframe, dir: V3, losRate: number, skill: BotSkill, mode: BotMode): Command['input'] {
  // Roll so the aim point sits "above" the canopy, in the lift plane. A small upward bias avoids
  // flipping inverted to push when the aim point is just below the nose: pulling is stronger than pushing.
  const rollErr = Math.atan2(dir.x, dir.y + 0.08);
  const roll = clamp(rollErr * 1.1, -1, 1);

  // Angle still to go in the lift plane, and the G needed to keep up with the moving aim point.
  const offPlane = Math.atan2(Math.hypot(dir.x, dir.y) * Math.max(0, Math.cos(rollErr)), dir.z);
  const nNeeded = (s.speed * losRate) / G + s.uy;
  const gLimit = Math.min(af.maxG, aeroG(s.speed, af) * af.alphaProtect);
  const feedForward = nNeeded >= 1 ? (nNeeded - 1) / Math.max(0.1, gLimit - 1) : (nNeeded - 1) / (1 - af.minG);
  let pitch = clamp(feedForward + skill.pullGain * offPlane, -0.6, 1);
  const breaking = mode === 'defend' || mode === 'evade';
  if (breaking || (mode === 'recover' && Math.abs(rollErr) < 0.6)) pitch = 1;
  // While still rolling toward the aim point, ease off the pull (except when breaking).
  if (!breaking && Math.abs(rollErr) > 1.2) pitch = Math.min(pitch, 0.3);

  // Pulling out of a dive: power back, so the jet does not gain speed and widen the pull-out.
  const throttle = mode === 'recover' && s.fy < -0.2 ? 0.2 : 1;
  return { pitch, roll, throttle, assist: skill.assist };
}
