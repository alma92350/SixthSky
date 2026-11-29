/**
 * The tactical situation display on the cockpit's large screen: a top-down picture centred on the pilot's
 * jet, heading up. Pure maths (no DOM), so it is unit-tested; `src/render/cockpit.ts` draws it.
 */
import type { FlightState } from '../flight/model';

export type SymbolKind = 'enemy' | 'drone' | 'missile-in' | 'missile-out';

export interface SituationItem {
  kind: SymbolKind;
  pos: { x: number; y: number; z: number };
  /** Enemy track quality level, which sets the symbol (vague contacts are drawn as a ring). */
  level?: 'suspected' | 'tracked' | 'weapons';
}

export interface DisplaySymbol {
  kind: SymbolKind;
  level?: SituationItem['level'];
  x: number; // -1..1, right of the jet positive
  y: number; // -1..1, ahead of the jet positive
  clipped: boolean; // beyond the display range: drawn on the edge
}

/** Places items on a heading-up display of radius `rangeM` metres. */
export function situationPicture(me: FlightState, items: readonly SituationItem[], rangeM: number): DisplaySymbol[] {
  // Heading-up axes from the flight path, flattened: ahead and right in the horizontal plane.
  const fl = Math.hypot(me.fx, me.fz) || 1;
  const ax = me.fx / fl;
  const az = me.fz / fl;
  return items.map((it) => {
    const dx = it.pos.x - me.x;
    const dz = it.pos.z - me.z;
    const ahead = dx * ax + dz * az;
    const right = dx * -az + dz * ax;
    let x = right / rangeM;
    let y = ahead / rangeM;
    const r = Math.hypot(x, y);
    const clipped = r > 1;
    if (clipped) {
      x /= r;
      y /= r;
    }
    return { kind: it.kind, level: it.level, x, y, clipped };
  });
}
