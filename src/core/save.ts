import { defaultStore, readKey, writeKey, type KeyValueStore } from './storage';

/**
 * Everything the player earns lives in one versioned save.
 * Bump SAVE_VERSION whenever the shape changes, and add a migration below:
 * an old save must always load in a new build (tested in tests/save.test.ts).
 */
export const SAVE_VERSION = 1;
export const SAVE_KEY = 'sixthsky.save';
const EXPORT_TAG = 'sixthsky-save';

export type FlightAssist = 'assisted' | 'standard' | 'manual';
export type Quality = 'low' | 'medium' | 'high';

export interface SaveData {
  version: number;
  createdAt: string;
  updatedAt: string;
  pilot: { callsign: string; level: number; xp: number };
  unlocks: string[];
  settings: {
    assist: FlightAssist;
    invertPitch: boolean;
    sensitivity: number; // 0.5..2
    quality: Quality;
    reducedMotion: boolean;
  };
  stats: { flights: number; flightSeconds: number; lastExportAt: string | null };
}

export function newSave(now: Date = new Date()): SaveData {
  const iso = now.toISOString();
  return {
    version: SAVE_VERSION,
    createdAt: iso,
    updatedAt: iso,
    pilot: { callsign: 'Rookie', level: 1, xp: 0 },
    unlocks: ['f-47'],
    settings: { assist: 'assisted', invertPitch: false, sensitivity: 1, quality: 'medium', reducedMotion: false },
    stats: { flights: 0, flightSeconds: 0, lastExportAt: null },
  };
}

type AnyRecord = Record<string, unknown>;

/** migrations[n] upgrades a save from version n to n + 1. None yet: v1 is the first format. */
const migrations: Record<number, (d: AnyRecord) => void> = {};

export type LoadResult = { ok: true; save: SaveData } | { ok: false; reason: 'empty' | 'corrupt' | 'future' | 'not-a-save' };

/** Fills any missing field from a fresh save, so a partial or hand-edited save still loads. */
function normalize(d: AnyRecord): SaveData {
  const base = newSave();
  const pilot = { ...base.pilot, ...(d.pilot as AnyRecord | undefined) } as SaveData['pilot'];
  const settings = { ...base.settings, ...(d.settings as AnyRecord | undefined) } as SaveData['settings'];
  const stats = { ...base.stats, ...(d.stats as AnyRecord | undefined) } as SaveData['stats'];
  return {
    version: SAVE_VERSION,
    createdAt: typeof d.createdAt === 'string' ? d.createdAt : base.createdAt,
    updatedAt: typeof d.updatedAt === 'string' ? d.updatedAt : base.updatedAt,
    pilot,
    unlocks: Array.isArray(d.unlocks) ? (d.unlocks.filter((u) => typeof u === 'string') as string[]) : base.unlocks,
    settings: { ...settings, sensitivity: Math.min(2, Math.max(0.5, Number(settings.sensitivity) || 1)) },
    stats,
  };
}

export function serialize(s: SaveData): string {
  return JSON.stringify(s);
}

export function deserialize(text: string | null): LoadResult {
  if (!text) return { ok: false, reason: 'empty' };
  let d: unknown;
  try {
    d = JSON.parse(text);
  } catch {
    return { ok: false, reason: 'corrupt' };
  }
  if (!d || typeof d !== 'object' || Array.isArray(d)) return { ok: false, reason: 'corrupt' };
  const rec = d as AnyRecord;
  let v = typeof rec.version === 'number' ? rec.version : 0;
  if (v > SAVE_VERSION) return { ok: false, reason: 'future' };
  while (v < SAVE_VERSION) {
    const m = migrations[v];
    if (m) m(rec);
    v += 1;
    rec.version = v;
  }
  return { ok: true, save: normalize(rec) };
}

/** The exported file wraps the save with a tag so a random JSON file is not mistaken for one. */
export function exportText(s: SaveData, now: Date = new Date()): string {
  return JSON.stringify({ tag: EXPORT_TAG, exportedAt: now.toISOString(), save: s }, null, 2);
}

export function importText(text: string): LoadResult {
  let d: unknown;
  try {
    d = JSON.parse(text);
  } catch {
    return { ok: false, reason: 'corrupt' };
  }
  const rec = d as AnyRecord | null;
  if (!rec || rec.tag !== EXPORT_TAG || typeof rec.save !== 'object') return { ok: false, reason: 'not-a-save' };
  return deserialize(JSON.stringify(rec.save));
}

export class SaveStore {
  constructor(private readonly store: KeyValueStore | null = defaultStore()) {}

  load(): SaveData {
    const r = deserialize(readKey(this.store, SAVE_KEY));
    return r.ok ? r.save : newSave();
  }

  write(s: SaveData, now: Date = new Date()): boolean {
    s.updatedAt = now.toISOString();
    return writeKey(this.store, SAVE_KEY, serialize(s));
  }
}

const DAY_MS = 86_400_000;

/** Remind players to export every two weeks of play, since browsers may clear site data. */
export function shouldRemindExport(s: SaveData, now: Date = new Date()): boolean {
  if (s.stats.flights < 3) return false;
  const last = s.stats.lastExportAt ? Date.parse(s.stats.lastExportAt) : Date.parse(s.createdAt);
  return now.getTime() - last > 14 * DAY_MS;
}
