/**
 * Drone wingmen (FR-07): what a Wisp does for each order. Stateless and deterministic: the command is worked
 * out from the fight as it stands, so it runs inside `stepDuel` exactly the same in the browser, in tests and
 * on a multiplayer host.
 *
 *   rejoin  fly in formation off the leader's wing
 *   screen  stay between the leader and the threat; engage if he comes within 8 km of the leader
 *   scout   fly 12 km ahead of the leader with radar on, sharing what it sees (datalink)
 *   decoy   fly at the enemy with radar on and afterburner: big, loud, the nearest target
 *   attack  engage the leader's target: close in, gun and IR missiles
 *
 * Drones go for their leader's current target (an enemy jet or drone). Weapons hold stops all firing. Drones share the sim's flight model and steering with the bot.
 */
import { pathAttitude, type FlightState } from '../flight/model';
import { pullOutHeight, steerNose } from './bot';
import type { Command } from './fighter';
import { hasLock } from './fighter';
import { GUN, gunSolution } from './gun';
import { entity, pilotContext, type Drone, type Duel } from './duel';
import { TRACK } from './sensors';
import { add, len, positionOf, scale, sub, toBody, unit, v3, type V3 } from './vec';

const ENGAGE_NEAR_LEADER = 8000; // m: screen turns into a fight inside this
const SCOUT_AHEAD = 12000; // m

/** Where the drone believes its target is: its own track, or its leader's (datalink), or nowhere. */
function enemyEstimate(d: Duel, dr: Drone): { pos: V3; vel: V3 } | null {
  const id = dr.f.targetId;
  const own = dr.f.tracks[id];
  const leader = d[dr.side].tracks[id];
  const best = own && (!leader || own.quality >= leader.quality) ? own : leader;
  return best && best.quality >= TRACK.suspected ? { pos: best.pos, vel: best.vel } : null;
}

/** Stick and throttle to fly toward a point. */
function flyTo(dr: Drone, goal: V3, throttle: number): Command['input'] {
  const s = dr.f.state;
  const dir = unit(sub(goal, positionOf(s)));
  const local = toBody(s, dir);
  // Nearly dead ahead: level the wings and nudge the nose, instead of rocking from bank to bank.
  if (local.z > 0.997) {
    const bank = pathAttitude(s).roll;
    return { pitch: Math.max(-0.3, Math.min(0.3, local.y * 15)), roll: Math.max(-1, Math.min(1, -bank * 1.5 + local.x * 10)), throttle, assist: 'assisted' };
  }
  const st = steerNose(s, dr.f.airframe, dir, 0, 'standard');
  return { pitch: st.pitch, roll: st.roll, throttle, assist: 'standard' };
}

/** Pull out of a dive before it is too late (drones have no pilot to black out, but they can hit the sea). */
function recovering(s: FlightState): boolean {
  return s.y < 400 || s.y < pullOutHeight(s) + 500 || s.y + s.fy * s.speed * 6 < 500;
}

export function droneCommand(d: Duel, dr: Drone, _dt: number): Command {
  const s = dr.f.state;
  const leader = d[dr.side].state;
  const orders = d.orders[dr.side];
  const enemy = enemyEstimate(d, dr);
  const me = positionOf(s);
  const lead = positionOf(leader);
  const hdg = unit(v3(leader.fx, 0, leader.fz));
  const right = v3(-hdg.z, 0, hdg.x);

  if (recovering(s)) {
    const h = unit(v3(s.fx, 0, s.fz));
    return { input: flyTo(dr, add(me, add(scale(h, 1000), v3(0, 800, 0))), 1), fire: false, radar: true };
  }

  // Missile coming: release countermeasures and turn across its path (the beam), unless about to hit the sea.
  const incoming = pilotContext(d, dr.id).incoming;
  if (incoming.length > 0) {
    const m = incoming[0]!;
    const toMissile = unit(sub(m.pos, me));
    if (len(sub(m.pos, me)) < 8000) {
      const beam = unit(v3(-toMissile.z, 0, toMissile.x));
      const h = v3(s.fx, 0, s.fz);
      const side = beam.x * h.x + beam.z * h.z >= 0 ? 1 : -1; // the beam side closest to where it is heading
      return { input: flyTo(dr, add(me, scale(beam, 3000 * side)), 1), fire: false, dropFlare: true, radar: true };
    }
  }

  let order = orders.order;
  // Wingman jets (Skirmish squadrons) are fighter pilots: they go for the enemy as soon as they know where he
  // is. Anyone whose leader is down fights on.
  const leaderDown = d[dr.side].health <= 0 || d[dr.side].state.crashed;
  if ((dr.jet || leaderDown) && enemy && orders.weaponsFree) order = 'attack';
  // A screen that sees the threat close to its leader turns into an attack (if allowed to shoot).
  if (order === 'screen' && enemy && len(sub(enemy.pos, lead)) < ENGAGE_NEAR_LEADER && orders.weaponsFree) order = 'attack';

  switch (order) {
    case 'attack': {
      if (!enemy) break; // nothing to attack yet: hold formation (below)
      const range = len(sub(enemy.pos, me));
      const truth = (entity(d, dr.f.targetId) ?? d[dr.side === 'a' ? 'b' : 'a']).state;
      const sol = gunSolution(s, truth);
      const aim = range < 1800 && dr.f.track.quality >= TRACK.tracked ? add(me, scale(sol.leadDir, sol.range)) : enemy.pos;
      const throttle = range < 700 ? 0.5 : 1;
      const input = flyTo(dr, aim, throttle);
      const free = orders.weaponsFree && dr.f.track.quality >= TRACK.tracked;
      return {
        input,
        fire: free && sol.range < GUN.range && sol.error < 0.035,
        fireMissile: free && hasLock(dr.f) && dr.f.missiles > 0 && range > 900 && range < 3600,
        dropFlare: false,
        radar: true,
      };
    }
    case 'scout': {
      const toward = unit(v3((enemy ? sub(enemy.pos, lead) : hdg).x, 0, (enemy ? sub(enemy.pos, lead) : hdg).z));
      // At least 12 km out; a scout already further ahead keeps going rather than turning back.
      const ahead = (me.x - lead.x) * toward.x + (me.z - lead.z) * toward.z;
      const goal = add(lead, add(scale(toward, Math.min(25000, Math.max(SCOUT_AHEAD, ahead + 2000))), v3(0, 300, 0)));
      return { input: flyTo(dr, goal, len(sub(goal, me)) > 2000 ? 1 : 0.7), fire: false, radar: true };
    }
    case 'decoy': {
      const goal = enemy ? enemy.pos : add(lead, scale(hdg, 20000));
      // Loud on purpose: radar on, afterburner (a big infrared and radar signature to pull the enemy away).
      return { input: flyTo(dr, goal, 1), fire: false, radar: true };
    }
    case 'screen': {
      if (!enemy) break;
      const toward = unit(sub(enemy.pos, lead));
      const side = dr.slot % 2 === 1 ? 1 : -1;
      const goal = add(lead, add(scale(toward, 2500), scale(v3(-toward.z, 0, toward.x), 700 * side)));
      return { input: flyTo(dr, goal, len(sub(goal, me)) > 1500 ? 1 : 0.75), fire: false, radar: true };
    }
    case 'rejoin':
      break;
  }

  // Formation: off the leader's wing, a little behind; throttle keeps the slot.
  const side = dr.slot % 2 === 1 ? 1 : -1;
  const rank = Math.ceil(dr.slot / 2);
  const slot = add(lead, add(scale(right, 400 * side * rank), scale(hdg, -250 * rank)));
  // Aim a little ahead of the slot so the drone flies alongside instead of at it.
  const goal = add(slot, scale(hdg, 800));
  const behind = (slot.x - me.x) * hdg.x + (slot.z - me.z) * hdg.z; // + when the drone is behind its slot
  const throttle = Math.max(0.3, Math.min(1, 0.7 + behind / 600 + (leader.speed - s.speed) / 80));
  return { input: flyTo(dr, goal, throttle), fire: false, radar: false };
}
