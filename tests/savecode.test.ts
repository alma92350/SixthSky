import { describe, expect, it } from 'vitest';
import { newSave, SAVE_VERSION } from '../src/core/save';
import { codeFromText, codeToSave, saveLink, saveToCode } from '../src/core/savecode';

const busy = () => {
  const s = newSave(new Date('2026-11-29T10:00:00Z'));
  s.pilot = { callsign: 'Kestrel', level: 7, xp: 655 };
  s.academy = ['flight', 'guns', 'bvr', 'defense', 'drones'];
  s.unlocks = ['warden', 'monolith', 'harrow'];
  s.settings.jet = 'harrow';
  s.stats = { flights: 140, flightSeconds: 36000, lastExportAt: '2026-11-28T09:00:00Z', duelsWon: 51, duelsLost: 40, skirmishesWon: 6, skirmishesLost: 4 };
  return s;
};

describe('save transfer by code / QR (FR-24)', () => {
  it('round-trips a save exactly', async () => {
    const s = busy();
    const r = await codeToSave(await saveToCode(s));
    expect(r.ok && r.save).toEqual(s);
  });

  it('is short enough for a phone camera to read as a QR code', async () => {
    const link = saveLink('https://example.github.io/SixthSky/', await saveToCode(busy()));
    expect(link.length).toBeLessThan(900);
  });

  it('puts the code in the link fragment and reads it back from a link, a hash or a bare code', async () => {
    const code = await saveToCode(busy());
    const link = saveLink('https://example.github.io/SixthSky/?x=1#old', code);
    expect(link.startsWith('https://example.github.io/SixthSky/?x=1#save=SX')).toBe(true);
    expect(codeFromText(link)).toBe(code);
    expect(codeFromText(`#save=${code}`)).toBe(code);
    expect(codeFromText(`  ${code}\n`)).toBe(code);
    expect(codeFromText('hello')).toBeNull();
  });

  it('rejects damaged or foreign codes, and a save from a newer build', async () => {
    expect(await codeToSave('SXzAAAA')).toEqual({ ok: false, reason: 'not-a-save' });
    expect(await codeToSave('S6zabc')).toEqual({ ok: false, reason: 'not-a-save' });
    const future = await saveToCode({ ...busy(), version: SAVE_VERSION + 1 });
    expect(await codeToSave(future)).toEqual({ ok: false, reason: 'future' });
  });
});
