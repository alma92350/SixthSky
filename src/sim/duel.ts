/**
 * A one-versus-one fight with guns and missiles (plus drone wingmen on side `a`), advanced with a fixed step. The same `stepDuel` runs the
 * Duel mode in the browser, headless tests and bot-vs-bot balance runs (and later the multiplayer host).
 * Deterministic: same seed and same commands, same fight.
 */
import { makeState, step, type Airframe, type FlightState } from '../flight/model';
import { isConscious, stepPilot } from '../flight/pilot';
import { GUN, gunSolution, hitChance } from './gun';
import { hasLock, isAlive, makeFighter, type Command, type DroneOrder, type Fighter, type Pilot, type PilotContext } from './fighter';
import { datalink, isNotching, launchMissile, MISSILE, missilePos, missileVel, MRM, seekerSees, stepMissile, type Missile, type Side } from './missile';
import { Rng } from './rng';
import { len, sub } from './vec';
import { chaffChance, decoyChance, FLARE, releaseFlare, stepFlare, type Flare } from './flare';
import { DRONE_SENSORS, RONIN_SENSORS, emptyTrack, radarWarning, trackLevel, TRACK, updateTrack, type SensorInputs, type Track } from './sensors';
import { DRONE_AIRFRAME, RONIN } from '../flight/model';
import { droneCommand } from './drone';

export interface DuelSide {
  state: FlightState;
  airframe: Airframe;
  pilot: Pilot;
  missiles?: number; // default MISSILE.perJet; 0 for a guns-only fight
}

export interface DuelConfig {
  seed: number;
  a: DuelSide;
  b: DuelSide;
  dt?: number; // default 1/60 s
  maxTime?: number; // default 120 s
}

export type DuelEvent =
  | { type: 'gun-hit'; by: Side; hits: number }
  | { type: 'launch'; by: Side }
  | { type: 'missile-hit'; by: Side }
  | { type: 'missile-miss'; by: Side }
  | { type: 'flare'; by: Side }
  | { type: 'decoyed'; by: Side } // `by` is the side whose flare fooled the missile
  | { type: 'kill'; by: Side; how: 'gun' | 'missile' | 'crash' }
  | { type: 'drone-down'; id: string; side: Side };

export interface DuelResult {
  winner: Side | null;
  reason: 'guns' | 'missile' | 'crash' | 'timeout';
  time: number;
  a: Fighter;
  b: Fighter;
  hits: { a: number; b: number }; // gun rounds that hit, by shooter
}

/** A drone wingman (FR-07): an unmanned aircraft flying its side's current order. */
export interface Drone {
  id: string; // 'a1', 'a2', ...
  side: Side;
  slot: number; // formation slot: 1 = right wing, 2 = left wing, ...
  f: Fighter;
  /** A manned wingman jet (Skirmish squadrons), not an unmanned drone: same AI, a fighter's airframe and load. */
  jet?: boolean;
}

export interface DroneOrders {
  order: DroneOrder;
  weaponsFree: boolean;
}

/** Everything in a fight. Plain data plus the RNG, so it can be stepped anywhere. */
export interface Duel {
  t: number;
  /** 'duel': ends when either main jet goes down. 'skirmish': ends when the player goes down or every enemy jet does. */
  kind: 'duel' | 'skirmish';
  /** Skirmish: the enemy leader is down but the fight goes on (its kill event was already sent). */
  leaderDown?: boolean;
  a: Fighter;
  b: Fighter;
  drones: Drone[];
  orders: Record<Side, DroneOrders>;
  missiles: Missile[];
  flares: Flare[];
  nextMissileId: number;
  rng: Rng;
  hits: { a: number; b: number };
  /** Events of the last step only (for HUD and sound feedback). */
  events: DuelEvent[];
  result: DuelResult | null;
  /** How the last damage was done to each side, to explain a kill. */
  lastDamage: { a: 'gun' | 'missile' | null; b: 'gun' | 'missile' | null };
}

const other = (s: Side): Side => (s === 'a' ? 'b' : 'a');
/** The team an aircraft id belongs to ('a1' -> 'a'). */
export const teamOf = (id: string): Side => (id.startsWith('a') ? 'a' : 'b');

export interface DuelOptions {
  /** Drone wingmen for side `a` (the player in the Duel). */
  dronesA?: number;
  /** Drone wingmen for side `b` (the enemy's own drones, stage 2). */
  dronesB?: number;
  /** Skirmish: extra enemy fighter jets flying with the enemy leader (the squadron). */
  jetsB?: number;
  /** Skirmish: the wingman jets carry no missiles (Trainee: guns only). */
  jetsGunOnly?: boolean;
  kind?: 'duel' | 'skirmish';
}

export function createDuel(seed: number, a: Fighter, b: Fighter, opts: DuelOptions = {}): Duel {
  a.targetId = 'b';
  b.targetId = 'a';
  const drones: Drone[] = [];
  for (let i = 1; i <= (opts.dronesA ?? 0); i++) drones.push({ id: `a${i}`, side: 'a', slot: i, f: makeDrone(a.state, i, 'b') });
  // Enemy squadron: wingman jets take the first slots, drones the next ones.
  const jetsB = opts.jetsB ?? 0;
  for (let i = 1; i <= jetsB; i++) drones.push({ id: `b${i}`, side: 'b', slot: i, jet: true, f: makeWingmanJet(b.state, i, 'a', !!opts.jetsGunOnly) });
  for (let i = jetsB + 1; i <= jetsB + (opts.dronesB ?? 0); i++) drones.push({ id: `b${i}`, side: 'b', slot: i, f: makeDrone(b.state, i, 'a') });
  return {
    t: 0,
    kind: opts.kind ?? 'duel',
    a,
    b,
    drones,
    orders: { a: { order: 'screen', weaponsFree: true }, b: { order: 'screen', weaponsFree: true } },
    missiles: [],
    flares: [],
    nextMissileId: 1,
    rng: new Rng(seed ^ 0x5eed),
    hits: { a: 0, b: 0 },
    events: [],
    result: null,
    lastDamage: { a: null, b: null },
  };
}

/** A Wisp drone starting in formation beside its leader. */
function makeDrone(leader: FlightState, slot: number, foe: Side): Fighter {
  const side = slot % 2 === 1 ? 1 : -1; // odd slots on the right
  const rank = Math.ceil(slot / 2);
  const right = { x: -leader.fz, z: leader.fx };
  const s = makeState({
    x: leader.x + right.x * 400 * side * rank - leader.fx * 250 * rank,
    y: leader.y,
    z: leader.z + right.z * 400 * side * rank - leader.fz * 250 * rank,
    heading: Math.atan2(leader.fx, -leader.fz),
    speed: leader.speed,
  });
  const f = makeFighter(s, DRONE_AIRFRAME, DRONE_SENSORS);
  f.health = 60;
  f.radarMissiles = 0;
  f.flares = 12;
  f.chaff = 12;
  f.targetId = foe;
  return f;
}

/** A manned wingman jet of the enemy squadron (Skirmish): a Ronin flown by the wingman AI. */
function makeWingmanJet(leader: FlightState, slot: number, foe: Side, gunOnly: boolean): Fighter {
  const drone = makeDrone(leader, slot, foe);
  const f = makeFighter(drone.state, RONIN, RONIN_SENSORS);
  f.targetId = foe;
  f.radarMissiles = 0; // the wingman AI fights with guns and IR missiles
  if (gunOnly) f.missiles = 0;
  return f;
}

/** Any aircraft in the fight by id ('a', 'b', 'a1', ...), or undefined (unknown or shot down). */
export function entity(d: Duel, id: string): Fighter | undefined {
  if (id === 'a') return d.a;
  if (id === 'b') return d.b;
  const dr = d.drones.find((x) => x.id === id);
  return dr && dr.f.health > 0 && !dr.f.state.crashed ? dr.f : undefined;
}

/** Ids of the live enemy aircraft of a team. */
export function enemiesOf(d: Duel, side: Side): string[] {
  const ids: string[] = [other(side)];
  for (const dr of d.drones) if (dr.side !== side && entity(d, dr.id)) ids.push(dr.id);
  return ids;
}

const inputs = (me: Fighter, enemy: Fighter): SensorInputs => ({
  me: me.state,
  mine: me.sensors,
  myRadarOn: me.radarOn,
  enemy: enemy.state,
  enemyProfile: enemy.sensors,
  enemyRadarOn: enemy.radarOn,
  enemyThrottle: enemy.throttle,
});

/** What one side's main jet senses of its current target this step. */
export function sensorInputs(d: Duel, side: Side): SensorInputs {
  const me = d[side];
  return inputs(me, entity(d, me.targetId) ?? d[other(side)]);
}

/** What an aircraft knows this step: enemy missiles coming at it, its team's missiles in flight, radar warning. */
export function pilotContext(d: Duel, id: string): PilotContext {
  const live = d.missiles.filter((m) => !m.done);
  const me = entity(d, id);
  const team = teamOf(id);
  const spiked = !!me && enemiesOf(d, team).some((e) => { const f = entity(d, e); return !!f && radarWarning(inputs(me, f)); });
  return {
    incoming: live.filter((m) => m.target === id && m.guided).map((m) => ({ pos: missilePos(m), vel: missileVel(m), kind: m.kind })),
    ownMissilesInFlight: live.filter((m) => m.owner === team).length,
    spiked,
  };
}

/** Fires one fighter's gun for a step: whole rounds at the gun's rate, each hit rolled on the RNG. */
export function fireGun(shooter: Fighter, target: Fighter, firing: boolean, dt: number, rng: Rng): number {
  if (!firing || shooter.ammo <= 0) {
    shooter.gunPhase = 0;
    return 0;
  }
  shooter.gunPhase += GUN.roundsPerSecond * dt;
  const sol = gunSolution(shooter.state, target.state);
  const p = hitChance(sol.range, sol.error);
  let hits = 0;
  while (shooter.gunPhase >= 1 && shooter.ammo > 0) {
    shooter.gunPhase -= 1;
    shooter.ammo -= 1;
    if (rng.next() < p) {
      hits += 1;
      target.health = Math.max(0, target.health - GUN.damage);
    }
  }
  return hits;
}

/** Seeker tracking, missiles, countermeasures and gun for one aircraft (main jet or drone). */
function weapons(d: Duel, id: string, me: Fighter, cmd: Command, dt: number): void {
  const side = teamOf(id);
  const enemy = entity(d, me.targetId);
  me.missileCooldown = Math.max(0, me.missileCooldown - dt);
  me.lockTime = enemy && seekerSees(me.state, enemy.state, cmd.cue) ? me.lockTime + dt : 0;
  if (enemy && cmd.fireMissile && hasLock(me) && me.missiles > 0 && me.missileCooldown === 0) {
    d.missiles.push(launchMissile(d.nextMissileId++, side, me.targetId, me.state));
    me.missiles -= 1;
    me.missileCooldown = MISSILE.cooldown;
    d.events.push({ type: 'launch', by: side });
  }
  // Radar missile: needs the radar on and a weapons-quality track; it starts with the shooter's estimate.
  me.mrmCooldown = Math.max(0, me.mrmCooldown - dt);
  if (enemy && cmd.fireRadarMissile && me.radarOn && trackLevel(me.track) === 'weapons' && me.radarMissiles > 0 && me.mrmCooldown === 0) {
    const range = len(sub(me.track.pos, { x: me.state.x, y: me.state.y, z: me.state.z }));
    if (range >= MRM.minRange && range <= MRM.maxRange) {
      d.missiles.push(launchMissile(d.nextMissileId++, side, me.targetId, me.state, 'radar', { pos: me.track.pos, vel: me.track.vel }));
      me.radarMissiles -= 1;
      me.mrmCooldown = MRM.cooldown;
      d.events.push({ type: 'launch', by: side });
    }
  }
  me.flareCooldown = Math.max(0, me.flareCooldown - dt);
  if (cmd.dropFlare && (me.flares > 0 || me.chaff > 0) && me.flareCooldown === 0) {
    if (me.flares > 0) {
      d.flares.push(releaseFlare(me.state));
      me.flares -= 1;
    }
    const chaffOut = me.chaff > 0;
    if (chaffOut) me.chaff -= 1;
    me.flareCooldown = FLARE.cooldown;
    d.events.push({ type: 'flare', by: side });
    // Each enemy missile tracking this aircraft gets one chance to be fooled: IR by the flare, an active radar
    // seeker by the chaff (much better while notching).
    for (const m of d.missiles) {
      if (m.done || !m.guided || m.target !== id) continue;
      let p = 0;
      if (m.kind === 'ir') {
        p = decoyChance(m, me.state);
        m.flaresSeen += 1;
      } else if (chaffOut && m.active) {
        p = chaffChance(m, me.state, isNotching(m, me.state));
        m.chaffSeen += 1;
      }
      if (p > 0 && d.rng.next() < p) {
        m.guided = false;
        d.events.push({ type: 'decoyed', by: side });
      }
    }
  }
  if (!enemy) {
    me.gunPhase = 0;
    return;
  }
  const hits = fireGun(me, enemy, cmd.fire, dt, d.rng);
  if (hits > 0) {
    d.hits[side] += hits;
    if (me.targetId === 'a' || me.targetId === 'b') d.lastDamage[me.targetId] = 'gun';
    d.events.push({ type: 'gun-hit', by: side, hits });
  }
}

/** An unconscious pilot (G-LOC) lets go of the stick and the trigger; the throttle stays where it was. */
function limp(f: Fighter, cmd: Command): Command {
  if (isConscious(f.body)) return cmd;
  return { input: { pitch: 0, roll: 0, throttle: cmd.input.throttle, assist: cmd.input.assist }, fire: false };
}

const updateOn = (me: Fighter, enemyId: string, d: Duel, dt: number): Track => {
  const enemy = entity(d, enemyId);
  const prev = me.tracks[enemyId] ?? emptyTrack();
  return enemy ? updateTrack(prev, inputs(me, enemy), dt, d.rng) : { ...prev, quality: Math.max(0, prev.quality - TRACK.decay * dt) };
};

/**
 * The bot's choice of target among the enemy aircraft it knows of: the best-held track, nearer first; it
 * sticks with its current target unless another is clearly better (so it does not flip back and forth).
 */
function chooseTarget(d: Duel, me: Fighter, side: Side): string {
  const pos = me.state;
  const score = (id: string): number => {
    const t = me.tracks[id];
    const f = entity(d, id);
    if (!t || !f || t.quality < TRACK.suspected) return -Infinity;
    const dist = Math.hypot(t.pos.x - pos.x, t.pos.y - pos.y, t.pos.z - pos.z);
    return t.quality * 20000 - dist;
  };
  const ids = enemiesOf(d, side);
  let best = me.targetId;
  let bestScore = entity(d, me.targetId) ? score(me.targetId) + 3000 : -Infinity; // stickiness
  for (const id of ids) {
    const s = score(id);
    if (s > bestScore) {
      best = id;
      bestScore = s;
    }
  }
  return entity(d, best) ? best : other(side);
}

/**
 * Advances the whole fight by one step. Does nothing once there is a result. Drones fly their side's orders
 * (computed here, deterministically); the two main jets fly the commands given.
 */
export function stepDuel(d: Duel, cmdA: Command, cmdB: Command, dt: number): void {
  d.events = [];
  if (d.result) return;
  cmdA = limp(d.a, cmdA);
  cmdB = limp(d.b, cmdB);
  for (const [side, cmd] of [['a', cmdA], ['b', cmdB]] as const) {
    const f = d[side];
    if (cmd.radar !== undefined) f.radarOn = cmd.radar;
    f.throttle = cmd.input.throttle;
    if (cmd.droneOrder) d.orders[side].order = cmd.droneOrder;
    if (cmd.droneWeaponsFree !== undefined) d.orders[side].weaponsFree = cmd.droneWeaponsFree;
  }
  const liveDrones = d.drones.filter((dr) => entity(d, dr.id));
  const droneCmds = liveDrones.map((dr) => droneCommand(d, dr, dt));
  liveDrones.forEach((dr, i) => {
    dr.f.radarOn = droneCmds[i]!.radar ?? dr.f.radarOn;
    dr.f.throttle = droneCmds[i]!.input.throttle;
  });

  // Sensors first: every track is built from the positions everyone is acting on.
  for (const side of ['a', 'b'] as const) {
    const me = d[side];
    for (const id of enemiesOf(d, side)) me.tracks[id] = updateOn(me, id, d, dt);
    if (side === 'b' || d.drones.some((dr) => dr.side !== side)) me.targetId = chooseTarget(d, me, side);
    me.track = me.tracks[me.targetId] ?? emptyTrack();
  }
  // Drones track every enemy and go for their leader's target (or the enemy jet when the leader has none).
  for (const dr of liveDrones) {
    for (const id of enemiesOf(d, dr.side)) dr.f.tracks[id] = updateOn(dr.f, id, d, dt);
    const leaderTarget = d[dr.side].targetId;
    dr.f.targetId = entity(d, leaderTarget) ? leaderTarget : other(dr.side);
    dr.f.track = dr.f.tracks[dr.f.targetId] ?? emptyTrack();
  }
  // Datalink (FR-05): a drone that holds its leader's target better than the leader shares that track.
  for (const dr of liveDrones) {
    const leader = d[dr.side];
    const t = dr.f.tracks[leader.targetId];
    if (t && t.quality * 0.95 > leader.track.quality) {
      leader.track = { ...t, quality: t.quality * 0.95, by: { ...t.by, datalink: true } };
      leader.tracks[leader.targetId] = leader.track;
    }
  }

  // Everyone acts on the same snapshot, then everything moves: nobody gets to react first.
  weapons(d, 'a', d.a, cmdA, dt);
  weapons(d, 'b', d.b, cmdB, dt);
  liveDrones.forEach((dr, i) => weapons(d, dr.id, dr.f, droneCmds[i]!, dt));
  d.a.state = step(d.a.state, cmdA.input, dt, d.a.airframe);
  d.b.state = step(d.b.state, cmdB.input, dt, d.b.airframe);
  liveDrones.forEach((dr, i) => (dr.f.state = step(dr.f.state, droneCmds[i]!.input, dt, dr.f.airframe)));
  d.a.body = stepPilot(d.a.body, d.a.state.gLoad, dt);
  d.b.body = stepPilot(d.b.body, d.b.state.gLoad, dt);
  for (const m of d.missiles) {
    if (m.done) continue;
    const target = entity(d, m.target);
    if (!target) {
      m.guided = false; // its target is gone: it flies on until it falls
      stepMissile(m, d[other(m.owner)].state, dt);
      continue;
    }
    if (m.kind === 'radar' && m.guided) {
      const shooter = d[m.owner];
      // Mid-course: datalink updates while the shooter's radar holds him.
      if (!m.active && shooter.radarOn && shooter.health > 0 && shooter.targetId === m.target && shooter.track.quality >= TRACK.tracked) datalink(m, shooter.track.pos, shooter.track.vel);
      // Terminal: the first time the active seeker sees him notching, he may drop out of its Doppler gate.
      if (m.active && !m.notchRolled && isNotching(m, target.state)) {
        m.notchRolled = true;
        if (d.rng.next() < (m.notchChance ?? MRM.notchChance)) {
          m.guided = false;
          d.events.push({ type: 'decoyed', by: teamOf(m.target) });
        }
      }
    }
    if (stepMissile(m, target.state, dt)) {
      target.health = Math.max(0, target.health - (m.kind === 'radar' ? MRM.damage : MISSILE.damage));
      if (m.target === 'a' || m.target === 'b') d.lastDamage[m.target] = 'missile';
      d.events.push({ type: 'missile-hit', by: m.owner });
    } else if (m.done) d.events.push({ type: 'missile-miss', by: m.owner });
  }
  d.missiles = d.missiles.filter((m) => !m.done);
  d.flares = d.flares.filter((f) => stepFlare(f, dt));
  for (const dr of liveDrones) if (!entity(d, dr.id)) d.events.push({ type: 'drone-down', id: dr.id, side: dr.side });
  d.t += dt;

  const aliveA = isAlive(d.a);
  let aliveB = isAlive(d.b);
  if (d.kind === 'skirmish') {
    // The enemy leader going down is a kill, but the squadron fights on while any of its jets flies.
    if (!aliveB && !d.leaderDown) {
      d.leaderDown = true;
      d.events.push({ type: 'kill', by: 'a', how: d.b.state.crashed && d.b.health > 0 ? 'crash' : (d.lastDamage.b ?? 'crash') });
    }
    aliveB = aliveB || d.drones.some((dr) => dr.side === 'b' && dr.jet && entity(d, dr.id));
  }
  if (aliveA && aliveB) return;
  const loser: Side = aliveA ? 'b' : 'a';
  const how = d[loser].state.crashed && d[loser].health > 0 ? 'crash' : (d.lastDamage[loser] ?? 'crash');
  const winner: Side | null = aliveA === aliveB ? null : other(loser);
  // (In a Skirmish the last enemy jet's kill already showed as drone-down; the leader's as kill.)
  if (winner && !(d.kind === 'skirmish' && winner === 'a')) d.events.push({ type: 'kill', by: winner, how });
  d.result = { winner, reason: how === 'gun' ? 'guns' : how, time: d.t, a: d.a, b: d.b, hits: d.hits };
}

/** Runs a whole fight headless with two pilots (and optional drones for side a). */
export function runDuel(cfg: DuelConfig & DuelOptions): DuelResult {
  const dt = cfg.dt ?? 1 / 60;
  const maxTime = cfg.maxTime ?? 120;
  const fighter = (s: DuelSide): Fighter => ({ ...makeFighter(s.state, s.airframe), missiles: s.missiles ?? MISSILE.perJet });
  const d = createDuel(cfg.seed, fighter(cfg.a), fighter(cfg.b), { dronesA: cfg.dronesA, dronesB: cfg.dronesB });
  while (d.t < maxTime) {
    const ca = cfg.a.pilot.decide(d.a, entity(d, d.a.targetId) ?? d.b, dt, pilotContext(d, 'a'));
    const cb = cfg.b.pilot.decide(d.b, entity(d, d.b.targetId) ?? d.a, dt, pilotContext(d, 'b'));
    stepDuel(d, ca, cb, dt);
    if (d.result) return d.result;
  }
  return { winner: null, reason: 'timeout', time: d.t, a: d.a, b: d.b, hits: d.hits };
}

/** A scripted target: flies straight and level (auto-trimmed) at a fixed throttle. */
export function straightFlier(throttle = 0.7): Pilot {
  return { decide: () => ({ input: { pitch: 0, roll: 0, throttle, assist: 'assisted' }, fire: false }) };
}

/** Standard start positions. Distances are game scale. */
export const DUEL_STARTS = {
  /** Head-on, 6 km apart, slightly offset so they pass instead of colliding. */
  headOn: (): { a: FlightState; b: FlightState } => ({
    a: makeState({ x: -150, y: 3000, z: 3000, heading: 0, speed: 250 }),
    b: makeState({ x: 150, y: 3100, z: -3000, heading: Math.PI, speed: 250 }),
  }),
  /** `a` starts 2.5 km behind and to the side of `b`, both heading north. */
  offsetBehind: (): { a: FlightState; b: FlightState } => ({
    a: makeState({ x: -1200, y: 3000, z: 2500, heading: 0, speed: 260 }),
    b: makeState({ x: 0, y: 3000, z: 0, heading: 0, speed: 230 }),
  }),
};
