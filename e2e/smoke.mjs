// End-to-end smoke test: drives the built game in Chromium on desktop and a phone profile.
// Usage: npm run build && node e2e/smoke.mjs [baseUrl] [screenshotDir]   (needs: npm i -D playwright)
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const outDir = process.argv[3] ?? 'e2e/screenshots';
mkdirSync(outDir, { recursive: true });

let server;
let base = process.argv[2];
if (!base) {
  server = spawn('npx', ['vite', 'preview', '--port', '4320', '--strictPort'], { stdio: 'ignore' });
  base = 'http://localhost:4320/';
  await new Promise((r) => setTimeout(r, 2500));
}

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
let failures = 0;
const check = (ok, msg) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`);
  if (!ok) failures++;
};

for (const [name, ctxOpts] of [
  ['desktop', { viewport: { width: 1280, height: 720 } }],
  ['phone', { ...devices['Pixel 7'], viewport: { width: 915, height: 412 } }],
]) {
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(base);
  check(await page.locator('#fly').isVisible(), `${name}: menu shows Fly`);
  await page.screenshot({ path: `${outDir}/${name}-menu.png` });
  await page.click('#fly');
  if (name === 'desktop') {
    await page.keyboard.down('KeyS');
    await page.keyboard.down('KeyD');
    await page.waitForTimeout(1500);
    await page.keyboard.up('KeyD');
    await page.keyboard.up('KeyS');
  } else await page.waitForTimeout(1500);
  await page.screenshot({ path: `${outDir}/${name}-flight.png` });
  check(await page.locator('#hud').isVisible(), `${name}: HUD visible in flight`);

  // Padlock (FR-02): the label shows while held (Space on desktop, the LOCK button on phones) and clears on release.
  const lock = page.locator('#hud-padlock');
  check(await lock.isHidden(), `${name}: padlock label hidden by default`);
  if (name === 'desktop') await page.keyboard.down('Space');
  else await page.tap('#padlock');
  await page.waitForTimeout(700);
  check(await lock.isVisible(), `${name}: padlock label shows while locked`);
  await page.screenshot({ path: `${outDir}/${name}-padlock.png` });
  if (name === 'desktop') await page.keyboard.up('Space');
  else await page.tap('#padlock');
  await page.waitForTimeout(300);
  check(await lock.isHidden(), `${name}: padlock label clears on release`);

  // Free look: dragging on the free part of the screen must not crash anything and the page keeps running.
  const box = await page.locator('#look').boundingBox();
  const sx = box.x + box.width * 0.75;
  const sy = box.y + box.height * 0.4;
  if (name === 'desktop') {
    await page.mouse.move(sx, sy);
    await page.mouse.down();
    await page.mouse.move(sx + 120, sy - 40, { steps: 8 });
    await page.screenshot({ path: `${outDir}/${name}-freelook.png` });
    await page.mouse.up();
  }
  await page.click('#pause');
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('sixthsky.save') ?? '{}'));
  check(saved?.stats?.flights === 1, `${name}: flight banked into the save`);
  check(errors.length === 0, `${name}: no page errors ${errors.join(' | ')}`);
  await ctx.close();
}

await browser.close();
server?.kill();
process.exit(failures ? 1 : 0);
