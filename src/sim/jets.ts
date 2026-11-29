/**
 * The hero jets the player can fly (stage 2, PRD "Hero fighters"). Each is a sidegrade, not an upgrade:
 *   warden    sees first, two Wisps, balanced load
 *   monolith  the longest radar, four radar missiles and three Wisps (its back-seater runs them), poor turner
 *   harrow    agile brawler: four IR missiles, more countermeasures, jams enemy radar while its own is on,
 *             but the easiest to see
 * All numbers are gameplay values. Names are invented (src/content/aircraft.ts).
 */
import { HARROW, MONOLITH, WARDEN, type Airframe, type FlightState } from '../flight/model';
import { makeFighter, type Fighter } from './fighter';
import { HARROW_SENSORS, MONOLITH_SENSORS, WARDEN_SENSORS, type SensorProfile } from './sensors';

export type JetId = 'warden' | 'monolith' | 'harrow';

export interface JetSpec {
  airframe: Airframe;
  sensors: SensorProfile;
  load: { ammo: number; missiles: number; radarMissiles: number; flares: number; chaff: number };
  drones: number;
}

export const JETS: Record<JetId, JetSpec> = {
  warden: { airframe: WARDEN, sensors: WARDEN_SENSORS, load: { ammo: 500, missiles: 2, radarMissiles: 2, flares: 24, chaff: 24 }, drones: 2 },
  monolith: { airframe: MONOLITH, sensors: MONOLITH_SENSORS, load: { ammo: 300, missiles: 2, radarMissiles: 4, flares: 24, chaff: 24 }, drones: 3 },
  harrow: { airframe: HARROW, sensors: HARROW_SENSORS, load: { ammo: 500, missiles: 4, radarMissiles: 2, flares: 32, chaff: 32 }, drones: 2 },
};

export const JET_IDS = Object.keys(JETS) as JetId[];

/** A fighter of this type at `state`, with its own load. */
export function makeJet(id: JetId, state: FlightState): Fighter {
  const spec = JETS[id];
  const f = makeFighter(state, spec.airframe, spec.sensors);
  Object.assign(f, spec.load);
  return f;
}
