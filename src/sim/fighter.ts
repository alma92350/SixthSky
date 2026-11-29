import type { Airframe, FlightInput, FlightState } from '../flight/model';
import { GUN } from './gun';

/** One jet in a fight: its flight state plus what the fight needs (health, ammunition). */
export interface Fighter {
  state: FlightState;
  airframe: Airframe;
  health: number; // 0..100
  ammo: number; // rounds
  gunPhase: number; // fractional round accumulator, so the fire rate is exact at any step size
}

export function makeFighter(state: FlightState, airframe: Airframe): Fighter {
  return { state, airframe, health: 100, ammo: GUN.ammo, gunPhase: 0 };
}

export const isAlive = (f: Fighter): boolean => f.health > 0 && !f.state.crashed;

/** What a pilot (human or bot) does this step. */
export interface Command {
  input: FlightInput;
  fire: boolean;
}

/** Anything that flies a fighter: the AI bot, a scripted test pilot, or (later) a remote player. */
export interface Pilot {
  decide(self: Fighter, enemy: Fighter, dt: number): Command;
}
