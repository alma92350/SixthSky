import { defaultStore, readKey, writeKey, type KeyValueStore } from './storage';

/**
 * Everything the player earns lives in one versioned save.
 * Bump SAVE_VERSION whenever the shape changes, and add a migration below:
 * an old save must always load in a new build (tested in tests/save.test.ts).
 */
export const SAVE_VERSION = 8;
export const SAVE_KEY = 'sixthsky.save';
const EXPORT_TAG = 'sixthsky-save';

export type FlightAssist = 'assisted' | 'standard' | 'manual';
export type Quality = 'low' | 'medium' | 'high';
export type TouchLayout = 'standard' | 'mirrored';
export type HudMode = 'full' | 'combat' | 'minimal';
export type Difficulty = 'trainee' | 'rookie' | 'veteran' | 'ace';
export type Jet = 'warden' | 'monolith' | 'harrow';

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
    sound: boolean;
    gyro: boolean; // tilt the phone to fly (touch screens)
    touchLayout: TouchLayout; // mirrored = stick on the right, buttons on the left
    mouseAim: boolean; // PC: the jet follows the mouse (instructor mode)
    hudMode: HudMode; // declutter level (FR-03)
    difficulty: Difficulty; // how well the AI flies and shoots in the Duel
    jet: Jet; // the hero jet the player flies against the AI (unlocked ones only)
  };
  stats: { flights: number; flightSeconds: number; lastExportAt: string | null; duelsWon: number; duelsLost: number; skirmishesWon: number; skirmishesLost: number };
  /** Academy lessons completed (lesson ids from src/sim/academy.ts). */
  academy: string[];
  /** Campaign missions completed (mission ids from src/sim/campaign.ts). */
  campaign: string[];
}

export function newSave(now: Date = new Date()): SaveData {
  const iso = now.toISOString();
  return {
    version: SAVE_VERSION,
    createdAt: iso,
    updatedAt: iso,
    pilot: { callsign: 'Rookie', level: 1, xp: 0 },
    unlocks: ['warden'],
    settings: { assist: 'assisted', invertPitch: false, sensitivity: 1, quality: 'medium', reducedMotion: false, sound: true, gyro: false, touchLayout: 'standard', mouseAim: false, hudMode: 'full', difficulty: 'rookie', jet: 'warden' },
    stats: { flights: 0, flightSeconds: 0, lastExportAt: null, duelsWon: 0, duelsLost: 0, skirmishesWon: 0, skirmishesLost: 0 },
    academy: [],
    campaign: [],
  };
}

type AnyRecord = Record<string, unknown>;

/** migrations[n] upgrades a save from version n to n + 1. */
const migrations: Record<number, (d: AnyRecord) => void> = {
  // v1 -> v2: Duel results (stage 1b, backlog item 5).
  1: (d) => {
    const stats = (d.stats && typeof d.stats === 'object' ? d.stats : {}) as AnyRecord;
    stats.duelsWon = typeof stats.duelsWon === 'number' ? stats.duelsWon : 0;
    stats.duelsLost = typeof stats.duelsLost === 'number' ? stats.duelsLost : 0;
    d.stats = stats;
  },
  // v2 -> v3: settings screen (sound, gyro aiming, touch layout).
  2: (d) => {
    const settings = (d.settings && typeof d.settings === 'object' ? d.settings : {}) as AnyRecord;
    if (typeof settings.sound !== 'boolean') settings.sound = true;
    if (typeof settings.gyro !== 'boolean') settings.gyro = false;
    if (settings.touchLayout !== 'standard' && settings.touchLayout !== 'mirrored') settings.touchLayout = 'standard';
    d.settings = settings;
  },
  // v3 -> v4: mouse-aim flying, HUD declutter modes, Duel difficulty.
  3: (d) => {
    const settings = (d.settings && typeof d.settings === 'object' ? d.settings : {}) as AnyRecord;
    if (typeof settings.mouseAim !== 'boolean') settings.mouseAim = false;
    if (!['full', 'combat', 'minimal'].includes(settings.hudMode as string)) settings.hudMode = 'full';
    if (!['trainee', 'rookie', 'veteran', 'ace'].includes(settings.difficulty as string)) settings.difficulty = 'rookie';
    d.settings = settings;
  },
  // v4 -> v5: fictional aircraft names only (no real designations): rename unlock ids.
  4: (d) => {
    const renamed: Record<string, string> = { 'f-47': 'warden', 'fa-xx': 'warden-n', 'f/a-xx': 'warden-n', 'j-36': 'monolith', 'j-50': 'ronin', 'su-x': 'harrow' };
    if (Array.isArray(d.unlocks)) d.unlocks = [...new Set(d.unlocks.map((u) => (typeof u === 'string' ? (renamed[u] ?? u) : u)))];
  },
  // v5 -> v6: stage 2: Academy lessons completed, Skirmish results.
  5: (d) => {
    if (!Array.isArray(d.academy)) d.academy = [];
    const stats = (d.stats && typeof d.stats === 'object' ? d.stats : {}) as AnyRecord;
    if (typeof stats.skirmishesWon !== 'number') stats.skirmishesWon = 0;
    if (typeof stats.skirmishesLost !== 'number') stats.skirmishesLost = 0;
    d.stats = stats;
  },
  // v6 -> v7: the player chooses a hero jet (Warden, Monolith, Harrow).
  6: (d) => {
    const settings = (d.settings && typeof d.settings === 'object' ? d.settings : {}) as AnyRecord;
    if (!['warden', 'monolith', 'harrow'].includes(settings.jet as string)) settings.jet = 'warden';
    d.settings = settings;
  },
  // v7 -> v8: campaign missions completed.
  7: (d) => {
    if (!Array.isArray(d.campaign)) d.campaign = [];
  },
};

export type LoadResult = { ok: true; save: SaveData } | { ok: false; reason: 'empty' | 'corrupt' | 'future' | 'not-a-save' };

/** Keeps a value only if it has the right type (or is one of the allowed values); otherwise the default. */
const pickBool = (v: unknown, dflt: boolean): boolean => (typeof v === 'boolean' ? v : dflt);
const pickNum = (v: unknown, dflt: number, lo = -Infinity, hi = Infinity): number => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : dflt);
const pickStr = (v: unknown, dflt: string): string => (typeof v === 'string' && v.length <= 40 ? v : dflt);
const pickOne = <T extends string>(v: unknown, allowed: readonly T[], dflt: T): T => (allowed.includes(v as T) ? (v as T) : dflt);
const rec = (v: unknown): AnyRecord => (v && typeof v === 'object' && !Array.isArray(v) ? (v as AnyRecord) : {});

/**
 * Builds a clean save from whatever was loaded: missing fields get defaults, and fields of the wrong type
 * or with unknown values (a hand-edited or corrupted import) are replaced, so the game never runs on junk.
 */
function normalize(d: AnyRecord): SaveData {
  const base = newSave();
  const p = rec(d.pilot);
  const s = rec(d.settings);
  const st = rec(d.stats);
  return {
    version: SAVE_VERSION,
    createdAt: typeof d.createdAt === 'string' ? d.createdAt : base.createdAt,
    updatedAt: typeof d.updatedAt === 'string' ? d.updatedAt : base.updatedAt,
    pilot: {
      callsign: pickStr(p.callsign, base.pilot.callsign),
      level: Math.floor(pickNum(p.level, base.pilot.level, 1, 999)),
      xp: Math.floor(pickNum(p.xp, base.pilot.xp, 0)),
    },
    unlocks: Array.isArray(d.unlocks) ? (d.unlocks.filter((u) => typeof u === 'string') as string[]) : base.unlocks,
    settings: {
      assist: pickOne(s.assist, ['assisted', 'standard', 'manual'] as const, base.settings.assist),
      invertPitch: pickBool(s.invertPitch, base.settings.invertPitch),
      sensitivity: pickNum(Number(s.sensitivity), base.settings.sensitivity, 0.5, 2),
      quality: pickOne(s.quality, ['low', 'medium', 'high'] as const, base.settings.quality),
      reducedMotion: pickBool(s.reducedMotion, base.settings.reducedMotion),
      sound: pickBool(s.sound, base.settings.sound),
      gyro: pickBool(s.gyro, base.settings.gyro),
      touchLayout: pickOne(s.touchLayout, ['standard', 'mirrored'] as const, base.settings.touchLayout),
      mouseAim: pickBool(s.mouseAim, base.settings.mouseAim),
      hudMode: pickOne(s.hudMode, ['full', 'combat', 'minimal'] as const, base.settings.hudMode),
      difficulty: pickOne(s.difficulty, ['trainee', 'rookie', 'veteran', 'ace'] as const, base.settings.difficulty),
      jet: pickOne(s.jet, ['warden', 'monolith', 'harrow'] as const, base.settings.jet),
    },
    stats: {
      flights: Math.floor(pickNum(st.flights, 0, 0)),
      flightSeconds: Math.floor(pickNum(st.flightSeconds, 0, 0)),
      lastExportAt: typeof st.lastExportAt === 'string' ? st.lastExportAt : null,
      duelsWon: Math.floor(pickNum(st.duelsWon, 0, 0)),
      duelsLost: Math.floor(pickNum(st.duelsLost, 0, 0)),
      skirmishesWon: Math.floor(pickNum(st.skirmishesWon, 0, 0)),
      skirmishesLost: Math.floor(pickNum(st.skirmishesLost, 0, 0)),
    },
    academy: Array.isArray(d.academy) ? [...new Set(d.academy.filter((a): a is string => typeof a === 'string' && a.length <= 40))] : [],
    campaign: Array.isArray(d.campaign) ? [...new Set(d.campaign.filter((a): a is string => typeof a === 'string' && a.length <= 40))] : [],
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

export const BACKUP_KEY = 'sixthsky.save.backup';

/**
 * Never destroys a save it could not read:
 * - a save from a newer build ("future") is left untouched and writes are refused until the player
 *   updates, or explicitly replaces it (import);
 * - a corrupt save is copied to BACKUP_KEY before a fresh one takes its place.
 */
export class SaveStore {
  /** Why the stored save could not be used, or null when it loaded fine (or there was none). */
  problem: 'future' | 'corrupt' | null = null;

  constructor(private readonly store: KeyValueStore | null = defaultStore()) {}

  load(): SaveData {
    const raw = readKey(this.store, SAVE_KEY);
    const r = deserialize(raw);
    if (r.ok) {
      this.problem = null;
      return r.save;
    }
    if (r.reason === 'future') this.problem = 'future';
    else if (r.reason === 'corrupt') {
      this.problem = 'corrupt';
      if (raw) writeKey(this.store, BACKUP_KEY, raw);
    } else this.problem = null;
    return newSave();
  }

  /** Returns false when nothing was written (storage failed, or a newer save is protected). */
  write(s: SaveData, now: Date = new Date()): boolean {
    if (this.problem === 'future') return false;
    s.updatedAt = now.toISOString();
    return writeKey(this.store, SAVE_KEY, serialize(s));
  }

  /** Deliberate replacement (the player imported a save): lifts the protection and writes. */
  replace(s: SaveData, now: Date = new Date()): boolean {
    this.problem = null;
    return this.write(s, now);
  }
}

const DAY_MS = 86_400_000;

/** Remind players to export every two weeks of play, since browsers may clear site data. */
export function shouldRemindExport(s: SaveData, now: Date = new Date()): boolean {
  if (s.stats.flights < 3) return false;
  const last = s.stats.lastExportAt ? Date.parse(s.stats.lastExportAt) : Date.parse(s.createdAt);
  return now.getTime() - last > 14 * DAY_MS;
}
