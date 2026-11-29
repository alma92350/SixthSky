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
  // Gun: holding the trigger spends rounds (F on desktop, the FIRE button on phones).
  const ammoOf = async () => Number((await page.locator('#hud-weapons').textContent()).match(/GUN (\d+)/)[1]);
  const before = await ammoOf();
  if (name === 'desktop') {
    await page.keyboard.down('KeyF');
    await page.waitForTimeout(400);
    await page.keyboard.up('KeyF');
  } else {
    const fb = await page.locator('#fire').boundingBox();
    await page.mouse.move(fb.x + fb.width / 2, fb.y + fb.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(400);
    await page.mouse.up();
  }
  await page.waitForTimeout(100);
  check((await ammoOf()) < before, `${name}: holding the trigger fires the gun (${before} -> ${await ammoOf()})`);

  // Radar missile: with the radar on, a weapons-quality track arrives, then T / MRM launches one.
  await page.waitForFunction(() => document.getElementById('hud-sensors')?.textContent?.includes('WPN'), null, { timeout: 15000 }).catch(() => {});
  const mrmOf = async () => Number((await page.locator('#hud-weapons').textContent()).match(/MRM (\d+)/)[1]);
  const mrmBefore = await mrmOf();
  if (name === 'desktop') await page.keyboard.press('KeyT');
  else await page.tap('#mrm');
  await page.waitForTimeout(300);
  check((await mrmOf()) === mrmBefore - 1, `${name}: radar missile launches with a weapons-quality track (${mrmBefore} -> ${await mrmOf()})`);
  if (name === 'phone') await page.screenshot({ path: `${outDir}/${name}-buttons.png` });

  // Drone orders: key 6 (desktop) or ORD -> SCOUT (phone) changes the wingmen line.
  check((await page.locator('#hud-wingmen').textContent()).includes('×2'), `${name}: two drone wingmen fly with you`);
  if (name === 'desktop') await page.keyboard.press('Digit6');
  else {
    await page.tap('#orders');
    await page.tap('#order-bar [data-order=scout]');
  }
  await page.waitForTimeout(200);
  check((await page.locator('#hud-wingmen').textContent()).includes('SCOUT'), `${name}: drones take the scout order`);

  // Flares: holding C (desktop) or FLR (phone) releases them, rate-limited.
  const flaresOf = async () => Number((await page.locator('#hud-weapons').textContent()).match(/FLR (\d+)/)[1]);
  const flaresBefore = await flaresOf();
  if (name === 'desktop') {
    await page.keyboard.down('KeyC');
    await page.waitForTimeout(900);
    await page.keyboard.up('KeyC');
  } else {
    const fl = await page.locator('#flare').boundingBox();
    await page.mouse.move(fl.x + fl.width / 2, fl.y + fl.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(900);
    await page.mouse.up();
  }
  await page.waitForTimeout(100);
  const flaresAfter = await flaresOf();
  check(flaresAfter < flaresBefore && flaresAfter >= flaresBefore - 4, `${name}: holding flares releases a few (${flaresBefore} -> ${flaresAfter})`);

  // Pause freezes the fight (the altitude readout stops changing); resume continues.
  await page.click('#pause');
  check(await page.locator('#paused').isVisible(), `${name}: pause panel shows`);
  // Altitude, speed and target range together: in level flight one of them alone can sit still.
  const readout = async () => [await page.locator('#hud-alt').textContent(), await page.locator('#hud-speed').textContent(), await page.locator('#hud-box').getAttribute('data-dist')].join(' ');
  const altA = await readout();
  await page.waitForTimeout(600);
  const altB = await readout();
  check(altA === altB, `${name}: nothing moves while paused (${altA} / ${altB})`);
  await page.click('#resume');
  await page.waitForTimeout(1200);
  const altC = await readout();
  check(altC !== altB, `${name}: the fight continues after resume (${altB} -> ${altC})`);

  await page.click('#pause');
  await page.click('#quit');
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('sixthsky.save') ?? '{}'));
  check(saved?.stats?.flights === 1, `${name}: flight banked into the save`);

  // Settings: changes apply and are saved (save v3).
  await page.click('#open-settings');
  await page.selectOption('select[name=assist]', 'manual');
  await page.selectOption('select[name=difficulty]', 'trainee');
  if (name === 'phone') await page.selectOption('select[name=touchLayout]', 'mirrored');
  await page.click('#close-settings');
  const set = await page.evaluate(() => JSON.parse(localStorage.getItem('sixthsky.save') ?? '{}'));
  check(set?.version === 8 && set?.settings?.assist === 'manual' && set?.settings?.difficulty === 'trainee', `${name}: settings are saved`);
  check((await page.locator('#fly').textContent()) === 'Duel · Trainee · Warden', `${name}: the Duel button shows the difficulty and the jet`);
  if (name === 'phone') {
    check(set?.settings?.touchLayout === 'mirrored', `${name}: left-handed layout saved`);
    await page.click('#fly');
    await page.waitForTimeout(300);
    const stick = await page.locator('#stick').boundingBox();
    const fire = await page.locator('#fire').boundingBox();
    check(stick.x > 300 && fire.x < 300, `${name}: mirrored layout puts the stick right and FIRE left`);
    await page.screenshot({ path: `${outDir}/${name}-mirrored.png` });
    await page.click('#pause');
    await page.click('#quit');
  }

  // Desktop only: helmet display modes, mouse aim, and the off-screen threat arrow.
  if (name === 'desktop') {
    await page.click('#fly');
    await page.waitForTimeout(300);
    await page.keyboard.press('KeyH');
    await page.keyboard.press('KeyH');
    check((await page.evaluate(() => document.body.classList.contains('hud-minimal'))) && (await page.locator('#hud-hdg').isHidden()), `${name}: H cycles the helmet display to minimal`);
    await page.keyboard.press('KeyH');
    check(await page.locator('#hud-hdg').isVisible(), `${name}: and back to full`);
    await page.click('#pause');
    await page.click('#quit');

    await page.click('#open-settings');
    await page.check('input[name=mouseAim]');
    await page.click('#close-settings');
    await page.click('#fly');
    await page.mouse.move(640, 360);
    for (let i = 1; i <= 20; i++) await page.mouse.move(640 + i * 20, 360);
    check(await page.locator('#hud-aim').isVisible(), `${name}: mouse aim shows the aim point`);
    await page.waitForTimeout(5000);
    const hdg = Number(await page.locator('#hud-hdg').textContent());
    check(hdg > 30 && hdg < 180, `${name}: moving the mouse right turns the jet right (heading ${hdg})`);
    await page.waitForTimeout(6000); // the Ronin passes and ends up out of view
    check(await page.locator('#hud-arrow').isVisible() || (await page.locator('#hud-box').isVisible()), `${name}: the threat is always marked (box or edge arrow)`);
    await page.screenshot({ path: `${outDir}/${name}-mouseaim.png` });
    await page.click('#pause');
    await page.click('#quit');
    await page.click('#open-settings');
    await page.uncheck('input[name=mouseAim]');
    await page.click('#close-settings');
  }

  // Duel loop: fly into the sea, see the result screen, go back to the menu; the loss is saved.
  if (name === 'desktop') {
    await page.click('#fly');
    await page.keyboard.down('KeyW');
    await page.keyboard.down('ShiftLeft');
    await page.locator('#result').waitFor({ state: 'visible', timeout: 60000 });
    await page.keyboard.up('KeyW');
    await page.keyboard.up('ShiftLeft');
    const title = await page.locator('#result-title').textContent();
    check(title === 'CRASHED' || title === 'SHOT DOWN', `${name}: result screen after the fight ends (${title})`);
    await page.screenshot({ path: `${outDir}/${name}-result.png` });
    await page.click('#to-menu');
    check(await page.locator('#fly').isVisible(), `${name}: back to the menu from the result screen`);
    const after = await page.evaluate(() => JSON.parse(localStorage.getItem('sixthsky.save') ?? '{}'));
    check(after?.stats?.duelsLost === 1 && after?.version === 8, `${name}: the lost duel is saved`);
  }
  check(errors.length === 0, `${name}: no page errors ${errors.join(' | ')}`);
  await ctx.close();
}

// Skirmish (stage 2): the squadron mode starts, the HUD counts enemy jets, and nothing throws.
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(base);
  check((await page.locator('#skirmish').textContent()).includes('jets'), 'skirmish: menu offers a Skirmish with its squadron size');
  await page.click('#skirmish');
  await page.waitForTimeout(2500);
  check(/JETS LEFT/.test(await page.locator('#hud-sensors').textContent()), 'skirmish: HUD counts the enemy jets left');
  check(errors.length === 0, `skirmish: no page errors ${errors.join(' | ')}`);
  // Hero jets: Settings lists all three; a new pilot has only the Warden open.
  await page.goto(base);
  await page.click('#open-settings');
  check((await page.locator('#jet-select option').count()) === 3, 'jets: Settings lists three jets');
  check((await page.locator('#jet-select option:disabled').count()) === 2, 'jets: Monolith and Harrow start locked');
  await page.click('#close-settings');
  // Campaign: eight missions, only the first open; its briefing, objective and radio show.
  await page.goto(base);
  await page.click('#open-campaign');
  check((await page.locator('#campaign-list .lesson').count()) === 8, 'campaign: eight missions listed');
  check((await page.locator('#campaign-list .lesson:disabled').count()) === 7, 'campaign: only the first mission is open');
  await page.locator('#campaign-list .lesson').first().click();
  check((await page.locator('#campaign-brief-text').textContent()).includes('Veil Islands'), 'campaign: the briefing shows');
  await page.click('#campaign-fly');
  await page.waitForTimeout(1800);
  check(/1\/2: Find the intruder/.test(await page.locator('#lesson-step').textContent()), 'campaign: the first objective shows on the HUD');
  check(/Overwatch:/.test(await page.locator('#radio').textContent()) && (await page.locator('#radio').isVisible()), 'campaign: radio chatter shows');
  await page.screenshot({ path: `${outDir}/campaign-mission.png` });
  // Academy: the lesson list opens, a lesson starts and its first step shows at the top of the screen.
  await page.goto(base);
  await page.click('#open-academy');
  check((await page.locator('#academy-list .lesson').count()) === 5, 'academy: five lessons listed');
  await page.locator('#academy-list .lesson').first().click();
  await page.waitForTimeout(1200);
  check(/1\/4: Climb/.test(await page.locator('#lesson-step').textContent()), 'academy: the first step shows on the HUD');
  await page.screenshot({ path: `${outDir}/academy-lesson.png` });
  check(errors.length === 0, `academy: no page errors ${errors.join(' | ')}`);
  await ctx.close();
}

// Save transfer (FR-24): device 1 shows its progress as a QR link; device 2 opens the link and loads it.
{
  const one = await browser.newContext();
  await one.addInitScript(() => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem('sixthsky.save', JSON.stringify({ version: 7, pilot: { callsign: 'Kestrel', level: 4, xp: 330 }, academy: ['flight'] }));
    }
  });
  const p1 = await one.newPage();
  await p1.goto(base);
  await p1.click('#open-transfer');
  await p1.waitForTimeout(400);
  const link = await p1.locator('#transfer-code').inputValue();
  check(/#save=SX/.test(link) && (await p1.locator('#transfer-qr').getAttribute('src'))?.startsWith('data:image'), 'transfer: shows a QR code and a link with the save');
  const two = await browser.newContext();
  const p2 = await two.newPage();
  const errors = [];
  p2.on('pageerror', (e) => errors.push(String(e)));
  let asked = '';
  p2.on('dialog', (d) => {
    asked = d.message();
    void d.accept();
  });
  await p2.goto(link.replace(/^https?:\/\/[^/]+\/?/, base));
  await p2.waitForTimeout(1200);
  const got = await p2.evaluate(() => JSON.parse(localStorage.getItem('sixthsky.save') ?? '{}'));
  check(/Kestrel, level 4/.test(asked) && got?.pilot?.callsign === 'Kestrel' && got?.academy?.[0] === 'flight', 'transfer: opening the link on another device loads the progress');
  check(!(await p2.evaluate(() => location.hash)), 'transfer: the code is cleared from the address bar');
  check(errors.length === 0, `transfer: no page errors ${errors.join(' | ')}`);
  await one.close();
  await two.close();
}

await browser.close();
server?.kill();
process.exit(failures ? 1 : 0);
