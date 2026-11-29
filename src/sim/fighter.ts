import type { Airframe, FlightInput, FlightState } from '../flight/model';
import { freshPilot, type PilotBody } from '../flight/pilot';
import { GUN } from './gun';
import { FLARE } from './flare';
import { MISSILE } from './missile';
import { emptyTrack, WARDEN_SENSORS, type SensorProfile, type Track } from './sensors';
import type { V3 } from './vec';

/** One jet in a fight: its flight state plus what the fight needs (health, weapons, seeker). */
export interface Fighter {
  state: FlightState;
  airframe: Airframe;
  health: number; // 0..100
  ammo: number; // gun rounds
  gunPhase: number; // fractional round accumulator, so the fire rate is exact at any step size
  missiles: number;
  missileCooldown: number; // s until the next launch is allowed
  lockTime: number; // s the seeker has continuously tracked the enemy
  flares: number;
  flareCooldown: number; // s until the next release
  body: PilotBody; // the pilot under G: strain, fatigue, G-LOC
  sensors: SensorProfile; // radar signature and sensor ranges (FR-05)
  radarOn: boolean;
  track: Track; // what this jet knows about the enemy
  throttle: number; // last throttle, for the heat it shows to infrared sensors
}

export function makeFighter(state: FlightState, airframe: Airframe, sensors: SensorProfile = WARDEN_SENSORS): Fighter {
  return {
    state,
    airframe,
    health: 100,
    ammo: GUN.ammo,
    gunPhase: 0,
    missiles: MISSILE.perJet,
    missileCooldown: 0,
    lockTime: 0,
    flares: FLARE.perJet,
    flareCooldown: 0,
    body: freshPilot(),
    sensors,
    radarOn: true,
    track: emptyTrack(),
    throttle: 0.6,
  };
}

export const isAlive = (f: Fighter): boolean => f.health > 0 && !f.state.crashed;
export const hasLock = (f: Fighter): boolean => f.lockTime >= MISSILE.lockTime;

/** What a pilot (human or bot) does this step. */
export interface Command {
  input: FlightInput;
  fire: boolean; // gun trigger held
  fireMissile?: boolean; // launch one missile (only works with a lock, ammunition and no cooldown)
  dropFlare?: boolean; // release a flare (rate-limited)
  radar?: boolean; // radar on (true) or off (false); absent = leave as it is
  cue?: V3; // where the helmet points the missile seeker (world unit vector); defaults to the nose
}

/** What a pilot knows about the fight beyond the two jets. */
export interface PilotContext {
  /** Enemy missiles in flight toward this pilot. */
  incoming: { pos: V3; vel: V3 }[];
  /** This pilot's own missiles still in flight. */
  ownMissilesInFlight: number;
  /** The enemy's radar is pointed at this jet (radar warning). */
  spiked?: boolean;
}

export const NO_CONTEXT: PilotContext = { incoming: [], ownMissilesInFlight: 0 };

/** Anything that flies a fighter: the AI bot, a scripted test pilot, or (later) a remote player. */
export interface Pilot {
  decide(self: Fighter, enemy: Fighter, dt: number, ctx?: PilotContext): Command;
}
