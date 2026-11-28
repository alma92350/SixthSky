import { deserialize, exportText, importText, newSave, SAVE_KEY, SAVE_VERSION, SaveStore, serialize, shouldRemindExport } from '../src/core/save';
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

  it('clamps out-of-range settings', () => {
    const r = deserialize(JSON.stringify({ version: 1, settings: { sensitivity: 99 } }));
    expect(r.ok && r.save.settings.sensitivity).toBe(2);
  });

  it('exports and imports a tagged file, and refuses other JSON', () => {
    const s = newSave();
    s.unlocks.push('j-50');
    const r = importText(exportText(s));
    expect(r.ok && r.save.unlocks).toContain('j-50');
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

  it('reminds to export after two weeks of play', () => {
    const s = newSave(new Date('2027-01-01T00:00:00Z'));
    s.stats.flights = 5;
    expect(shouldRemindExport(s, new Date('2027-01-10T00:00:00Z'))).toBe(false);
    expect(shouldRemindExport(s, new Date('2027-01-20T00:00:00Z'))).toBe(true);
    s.stats.lastExportAt = '2027-01-19T00:00:00Z';
    expect(shouldRemindExport(s, new Date('2027-01-20T00:00:00Z'))).toBe(false);
  });
});
