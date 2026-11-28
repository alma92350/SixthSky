import type { FlightInput, FlightState } from '../flight/model';

export interface Control {
  input: FlightInput;
}

/**
 * Anything that flies a jet: a bot, a scripted flier, the player's inputs, later a replay or a network peer.
 * Called every physics step with its own state and the opponent's. May keep internal state, but only from its
 * seed and its inputs.
 */
export type Controller = (me: FlightState, foe: FlightState, dt: number) => Control;
