import type { FlightInput, FlightState } from '../flight/model';
import type { Vec3 } from './geom';
import type { Missile } from './missile';

export type Side = 'a' | 'b';

export interface Control {
  input: FlightInput;
  fire: boolean; // gun trigger, held
  missile?: boolean; // missile button, held; one launch per press
  seeker?: Vec3; // where the missile seeker looks (the pilot's head); defaults to the nose
}

export interface ControlContext {
  /** Nearest live missile fired at this jet, if any: the cue for missile defence. */
  incoming: Missile | null;
}

/**
 * Anything that flies a jet: a bot, a scripted flier, the player, later a replay or a network peer. Called every
 * physics step with its own state and the opponent's. May keep internal state, but only from its seed and inputs.
 */
export type Controller = (me: FlightState, foe: FlightState, dt: number, ctx: ControlContext) => Control;
