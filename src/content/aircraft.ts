/**
 * Names of the jets as the player sees them. All names are invented for the game: no real aircraft
 * names, designations or manufacturer names are used anywhere in the game (owner decision, 2026-11-29),
 * and the shapes stay generic. Change a name here and every screen follows.
 */
export const AIRCRAFT = {
  warden: { name: 'Warden', role: 'Long-range "quarterback": sees first, leads its drones' },
  wardenN: { name: 'Warden-N', role: 'Carrier variant of the Warden' },
  monolith: { name: 'Monolith', role: 'Heavy two-seat "mothership": big missile load, weak in a turning fight' },
  ronin: { name: 'Ronin', role: 'Agile "knife fighter" with thrust vectoring' },
  harrow: { name: 'Harrow', role: '"Brawler": heavy jamming, forces the merge' },
  wisp: { name: 'Wisp', role: 'Loyal-wingman drone: flies your orders, shares what it sees' },
  shrike: { name: 'Shrike', role: "The Ronin's wingman drone: fast, fragile, comes for you when the Ronin is threatened" },
} as const;

export type AircraftId = keyof typeof AIRCRAFT;

/** The Duel: the player flies the Warden against an AI-flown Ronin. */
export const PLAYER_JET = AIRCRAFT.warden.name;
export const ENEMY_JET = AIRCRAFT.ronin.name;
export const DRONE_NAME = AIRCRAFT.wisp.name;
export const ENEMY_DRONE_NAME = AIRCRAFT.shrike.name;
