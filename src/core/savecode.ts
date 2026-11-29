/**
 * Moving progress to another device without a server (FR-24): the whole save as a short code, shown as a
 * QR code of a link to the game. The code rides in the link's #fragment, which browsers never send to a
 * server, so opening the link loads the game from GitHub Pages and the save stays on the two devices.
 * Importing goes through the same migrations and checks as any other load (`deserialize`).
 */
import { packText, unpackText } from './codec';
import { deserialize, serialize, type LoadResult, type SaveData } from './save';

const PREFIX = 'SX';
const HASH_KEY = 'save=';

export const saveToCode = (s: SaveData): Promise<string> => packText(PREFIX, serialize(s));

export async function codeToSave(code: string): Promise<LoadResult> {
  const text = await unpackText(PREFIX, code);
  return text === null ? { ok: false, reason: 'not-a-save' } : deserialize(text);
}

/** The link to put in the QR code: the game's own address with the code in the fragment. */
export const saveLink = (gameUrl: string, code: string): string => `${gameUrl.split('#')[0]}#${HASH_KEY}${code}`;

/** The save code in a page's location hash ("#save=SX..."), or null. Also accepts a whole pasted link. */
export function codeFromText(text: string): string | null {
  const t = text.trim();
  const at = t.indexOf(`#${HASH_KEY}`);
  const code = at >= 0 ? t.slice(at + HASH_KEY.length + 1) : t;
  return code.startsWith(PREFIX) ? code : null;
}
