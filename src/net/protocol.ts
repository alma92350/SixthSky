/**
 * Peer-to-peer Duel protocol (FR-14). Two browsers, no server: the host runs the authoritative simulation
 * (`stepDuel`) and the guest sends its controls and draws what the host sends back.
 *
 *   guest -> host   { t: 'hello', build }            once, on connect (builds must match)
 *   host  -> guest  { t: 'hello', build, ok }
 *   guest -> host   { t: 'cmd', c }                  its controls, about 30 times a second
 *   host  -> guest  { t: 'snap', s }                 the fight as it stands, about 30 times a second
 *   either          { t: 'bye' }                      leaving
 *
 * Pairing needs no server either: the host's WebRTC offer and the guest's answer are exchanged by hand as
 * short text codes (or QR codes). `packCode` / `unpackCode` squeeze a session description into such a code.
 * Pure (no DOM), so it is unit-tested.
 */
import type { Command } from '../sim/fighter';
import type { Duel, DuelEvent, DuelResult } from '../sim/duel';
import type { Fighter } from '../sim/fighter';
import type { Missile } from '../sim/missile';
import type { Flare } from '../sim/flare';

export type NetMessage =
  | { t: 'hello'; build: string; ok?: boolean }
  | { t: 'cmd'; c: Command }
  | { t: 'snap'; s: Snapshot }
  | { t: 'bye' };

/** What the guest needs to draw the fight and its HUD. */
export interface Snapshot {
  t: number;
  a: Fighter;
  b: Fighter;
  missiles: Missile[];
  flares: Flare[];
  events: DuelEvent[];
  result: DuelResult | null;
}

export const snapshotOf = (d: Duel): Snapshot => ({ t: d.t, a: d.a, b: d.b, missiles: d.missiles, flares: d.flares, events: d.events, result: d.result });

/** Writes a snapshot into the guest's local copy of the fight (which it never steps itself). */
export function applySnapshot(d: Duel, s: Snapshot): void {
  d.t = s.t;
  d.a = s.a;
  d.b = s.b;
  d.missiles = s.missiles;
  d.flares = s.flares;
  d.events = s.events;
  d.result = s.result;
}

export const encode = (m: NetMessage): string => JSON.stringify(m);

export function decode(text: string): NetMessage | null {
  try {
    const m = JSON.parse(text) as NetMessage;
    return m && typeof m === 'object' && typeof (m as { t?: unknown }).t === 'string' ? m : null;
  } catch {
    return null;
  }
}

/** A pairing code: 'S6' + base64url of the deflated session description (type + SDP). */
const PREFIX = 'S6';

const toB64Url = (bytes: Uint8Array): string => {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const fromB64Url = (text: string): Uint8Array => {
  const b = atob(text.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((text.length + 3) % 4));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
};

async function pipe(data: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Response(new Blob([data]).stream().pipeThrough(stream));
  return new Uint8Array(await out.arrayBuffer());
}

/** Drops SDP lines a data-channel connection does not need, to keep the code (and its QR) small. */
export function trimSdp(sdp: string): string {
  return sdp
    .split(/\r?\n/)
    .filter((l) => l && !/^a=(extmap|rtcp-fb|fmtp|rtpmap|ssrc|msid|ice-options:google)/.test(l))
    .join('\r\n') + '\r\n';
}

export async function packCode(desc: { type: string; sdp: string }): Promise<string> {
  const raw = new TextEncoder().encode(`${desc.type}\n${trimSdp(desc.sdp)}`);
  const packed = typeof CompressionStream !== 'undefined' ? await pipe(raw, new CompressionStream('deflate-raw')) : raw;
  return PREFIX + (typeof CompressionStream !== 'undefined' ? 'z' : 'r') + toB64Url(packed);
}

export async function unpackCode(code: string): Promise<{ type: 'offer' | 'answer'; sdp: string } | null> {
  try {
    const c = code.replace(/\s+/g, '');
    if (!c.startsWith(PREFIX)) return null;
    const mode = c[PREFIX.length];
    const bytes = fromB64Url(c.slice(PREFIX.length + 1));
    const raw = mode === 'z' ? await pipe(bytes, new DecompressionStream('deflate-raw')) : bytes;
    const text = new TextDecoder().decode(raw);
    const nl = text.indexOf('\n');
    const type = text.slice(0, nl);
    if (type !== 'offer' && type !== 'answer') return null;
    return { type, sdp: text.slice(nl + 1) };
  } catch {
    return null;
  }
}
