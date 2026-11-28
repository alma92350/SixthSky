import type { FlightInput, FlightState } from '../flight/model';
import type { Vec3 } from './geom';

export interface Control {
  input: FlightInput;
  fire: boolean; // gun trigger, held
  missile?: boolean; // launch request; the duel decides whether a lock and a round are available
}

/** The nearest enemy missile that is homing on this jet, as seen by its pilot. */
export interface Threat {
  range: number; // m
  closing: number; // m/s
  tti: number; // s to impact if nothing changes (Infinity when opening)
  dir: Vec3; // unit vector from the jet to the missile
}

export interface Context {
  incoming: Threat | null;
}

/**
 * Anything that flies a jet: a bot, a scripted flier, the player's inputs, later a replay or a network peer.
 * Called every physics step with its own state and the opponent's. May keep internal state, but only from its
 * seed and its inputs.
 */
export type Controller = (me: FlightState, foe: FlightState, dt: number, ctx?: Context) => Control;
