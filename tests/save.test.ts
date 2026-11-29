import { BACKUP_KEY, deserialize, exportText, importText, newSave, SAVE_KEY, SAVE_VERSION, SaveStore, serialize, shouldRemindExport } from '../src/core/save';
import type { KeyValueStore } from '../src/core/storage';

class MemoryStore implements KeyValueStore {
  data = new Map<string, string>();
  getItem(k: string) {
    return this.data.get(k) ?? null;
  }
  setItem(k: string, v: string) {
    this.data.set(k, v);
  }
  removeItem(k: string) {
    this.data.delete(k);
  }
}

describe('saves', () => {
  it('round-trips through serialize / deserialize', () => {
    const s = newSave(new Date('2027-01-01T00:00:00Z'));
    s.pilot.level = 7;
    const r = deserialize(serialize(s));
    expect(r.ok && r.save).toEqual(s);
  });

  it('rejects empty, corrupt and future saves', () => {
    expect(deserialize(null)).toEqual({ ok: false, reason: 'empty' });
    expect(deserialize('{nope')).toEqual({ ok: false, reason: 'corrupt' });
    expect(deserialize('[1,2]')).toEqual({ ok: false, reason: 'corrupt' });
    expect(deserialize(JSON.stringify({ version: SAVE_VERSION + 1 }))).toEqual({ ok: false, reason: 'future' });
  });

  it('upgrades an unversioned save and fills missing fields', () => {
    const r = deserialize(JSON.stringify({ pilot: { callsign: 'Viper' } }));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.save.version).toBe(SAVE_VERSION);
    expect(r.save.pilot.callsign).toBe('Viper');
    expect(r.save.pilot.level).toBe(1);
    expect(r.save.settings.assist).toBe('assisted');
  });

  it('migrates a v1 save to v2, keeping its data and adding Duel results', () => {
    const v1 = { version: 1, createdAt: '2026-11-28T00:00:00.000Z', pilot: { callsign: 'Viper', level: 3, xp: 250 }, stats: { flights: 12, flightSeconds: 900, lastExportAt: null } };
    const r = deserialize(JSON.stringify(v1));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.save.version).toBe(SAVE_VERSION);
    expect(r.save.pilot).toEqual({ callsign: 'Viper', level: 3, xp: 250 });
    expect(r.save.stats).toEqual({ flights: 12, flightSeconds: 900, lastExportAt: null, duelsWon: 0, duelsLost: 0, skirmishesWon: 0, skirmishesLost: 0 });
  });

  it('migrates a v2 save to v3, adding the new settings with safe defaults', () => {
    const v2 = { version: 2, settings: { assist: 'manual', invertPitch: true, sensitivity: 1.4, quality: 'high', reducedMotion: true }, stats: { flights: 3, duelsWon: 2, duelsLost: 1 } };
    const r = deserialize(JSON.stringify(v2));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.save.version).toBe(SAVE_VERSION);
    expect(r.save.settings).toEqual({ assist: 'manual', invertPitch: true, sensitivity: 1.4, quality: 'high', reducedMotion: true, sound: true, gyro: false, touchLayout: 'standard', mouseAim: false, hudMode: 'full', difficulty: 'rookie', jet: 'warden' });
    expect(r.save.stats.duelsWon).toBe(2);
  });

  it('migrates a v3 save to v4, keeping its settings and adding mouse aim and HUD mode', () => {
    const v3 = { version: 3, settings: { assist: 'standard', sound: false, gyro: true, touchLayout: 'mirrored' } };
    const r = deserialize(JSON.stringify(v3));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.save.version).toBe(SAVE_VERSION);
    expect(r.save.settings).toMatchObject({ assist: 'standard', sound: false, gyro: true, touchLayout: 'mirrored', mouseAim: false, hudMode: 'full', difficulty: 'rookie', jet: 'warden' });
  });

  it('migrates a v7 save to v8, keeping everything and starting the campaign from the beginning', () => {
    const v7 = { version: 7, pilot: { callsign: 'Kestrel', level: 6, xp: 540 }, academy: ['flight', 'guns'], settings: { jet: 'harrow' } };
    const r = deserialize(JSON.stringify(v7));
    if (!r.ok) throw new Error('should load');
    expect(r.save.version).toBe(SAVE_VERSION);
    expect(r.save.settings.jet).toBe('harrow');
    expect(r.save.academy).toEqual(['flight', 'guns']);
    expect(r.save.campaign).toEqual([]);
  });

  it('migrates a v6 save to v7, flying the Warden until another jet is chosen', () => {
    const v6 = { version: 6, settings: { difficulty: 'ace', sound: false }, academy: ['flight'], stats: { skirmishesWon: 2 } };
    const r = deserialize(JSON.stringify(v6));
    if (!r.ok) throw new Error('should load');
    expect(r.save.version).toBe(SAVE_VERSION);
    expect(r.save.settings).toMatchObject({ difficulty: 'ace', sound: false, jet: 'warden' });
    expect(r.save.academy).toEqual(['flight']);
    expect(r.save.stats.skirmishesWon).toBe(2);
  });

  it('rejects an unknown jet in a save', () => {
    const r = deserialize(JSON.stringify({ version: 7, settings: { jet: 'something-real' } }));
    if (!r.ok) throw new Error('should load');
    expect(r.save.settings.jet).toBe('warden');
  });

  it('migrates a v5 save to v6, keeping its data and adding Academy progress and Skirmish results', () => {
    const v5 = { version: 5, pilot: { callsign: 'Kestrel', level: 4, xp: 320 }, unlocks: ['warden'], stats: { flights: 9, duelsWon: 4, duelsLost: 2 } };
    const r = deserialize(JSON.stringify(v5));
    if (!r.ok) throw new Error('should load');
    expect(r.save.version).toBe(SAVE_VERSION);
    expect(r.save.pilot.callsign).toBe('Kestrel');
    expect(r.save.stats).toMatchObject({ flights: 9, duelsWon: 4, duelsLost: 2, skirmishesWon: 0, skirmishesLost: 0 });
    expect(r.save.academy).toEqual([]);
  });

  it('keeps only valid Academy lesson ids', () => {
    const r = deserialize(JSON.stringify({ version: 6, academy: ['flight', 'flight', 42, 'guns'] }));
    if (!r.ok) throw new Error('should load');
    expect(r.save.academy).toEqual(['flight', 'guns']);
  });

  it('migrates a v4 save to v5, renaming real aircraft designations to the fictional names', () => {
    const v4 = { version: 4, unlocks: ['f-47', 'j-50', 'su-x', 'warden'] };
    const r = deserialize(JSON.stringify(v4));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.save.version).toBe(SAVE_VERSION);
    expect(r.save.unlocks).toEqual(['warden', 'ronin', 'harrow']);
  });

  it('replaces junk values from a hand-edited import with defaults', () => {
    const junk = { version: 3, pilot: { callsign: 42, level: 'x', xp: -5 }, settings: { assist: 'foo', invertPitch: 'yes', quality: 'ultra', touchLayout: 'sideways', gyro: 1 }, stats: { flights: 'many', duelsWon: Infinity } };
    const r = deserialize(JSON.stringify(junk));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.save.pilot).toEqual({ callsign: 'Rookie', level: 1, xp: 0 });
    expect(r.save.settings.assist).toBe('assisted');
    expect(r.save.settings.invertPitch).toBe(false);
    expect(r.save.settings.quality).toBe('medium');
    expect(r.save.settings.touchLayout).toBe('standard');
    expect(r.save.settings.gyro).toBe(false);
    expect(r.save.stats.flights).toBe(0);
    expect(r.save.stats.duelsWon).toBe(0);
  });

  it('clamps out-of-range settings', () => {
    const r = deserialize(JSON.stringify({ version: 1, settings: { sensitivity: 99 } }));
    expect(r.ok && r.save.settings.sensitivity).toBe(2);
  });

  it('exports and imports a tagged file, and refuses other JSON', () => {
    const s = newSave();
    s.unlocks.push('ronin');
    const r = importText(exportText(s));
    expect(r.ok && r.save.unlocks).toContain('ronin');
    expect(importText(JSON.stringify({ hello: 1 }))).toEqual({ ok: false, reason: 'not-a-save' });
    expect(importText('not json')).toEqual({ ok: false, reason: 'corrupt' });
  });

  it('persists through the store and survives a broken store', () => {
    const mem = new MemoryStore();
    const store = new SaveStore(mem);
    const s = store.load();
    s.stats.flights = 4;
    expect(store.write(s)).toBe(true);
    expect(mem.data.has(SAVE_KEY)).toBe(true);
    expect(new SaveStore(mem).load().stats.flights).toBe(4);

    const broken: KeyValueStore = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('quota');
      },
      removeItem: () => {},
    };
    const b = new SaveStore(broken);
    expect(b.load().version).toBe(SAVE_VERSION);
    expect(b.write(b.load())).toBe(false);
  });

  it('never overwrites a save from a newer build', () => {
    const mem = new MemoryStore();
    const future = JSON.stringify({ version: SAVE_VERSION + 1, pilot: { callsign: 'Ace' } });
    mem.setItem(SAVE_KEY, future);
    const store = new SaveStore(mem);
    const s = store.load();
    expect(store.problem).toBe('future');
    expect(store.write(s)).toBe(false);
    expect(mem.getItem(SAVE_KEY)).toBe(future);
    // An explicit import replaces it and lifts the protection.
    expect(store.replace(s)).toBe(true);
    expect(store.problem).toBeNull();
    expect(mem.getItem(SAVE_KEY)).not.toBe(future);
  });

  it('backs up a corrupt save before starting fresh', () => {
    const mem = new MemoryStore();
    mem.setItem(SAVE_KEY, '{broken');
    const store = new SaveStore(mem);
    expect(store.load().version).toBe(SAVE_VERSION);
    expect(store.problem).toBe('corrupt');
    expect(mem.getItem(BACKUP_KEY)).toBe('{broken');
    expect(store.write(store.load())).toBe(true);
  });

  it('reminds to export after two weeks of play', () => {
    const s = newSave(new Date('2027-01-01T00:00:00Z'));
    s.stats.flights = 5;
    expect(shouldRemindExport(s, new Date('2027-01-10T00:00:00Z'))).toBe(false);
    expect(shouldRemindExport(s, new Date('2027-01-20T00:00:00Z'))).toBe(true);
    s.stats.lastExportAt = '2027-01-19T00:00:00Z';
    expect(shouldRemindExport(s, new Date('2027-01-20T00:00:00Z'))).toBe(false);
  });
});
