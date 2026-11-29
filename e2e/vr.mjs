// VR mode test without a headset: Meta's WebXR emulator (IWER) stands in for a Quest 2 in Chromium.
// Usage: npm run build && node e2e/vr.mjs [screenshotDir]   (needs: npm i -D playwright iwer)
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const iwer = readFileSync(process.env.IWER_JS ?? require.resolve('iwer/build/iwer.min.js'), 'utf8');

const outDir = process.argv[2] ?? 'e2e/screenshots';
mkdirSync(outDir, { recursive: true });
const server = spawn('npx', ['vite', 'preview', '--port', '4322', '--strictPort'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 2500));

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
let failures = 0;
const check = (ok, msg) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`);
  if (!ok) failures++;
};
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  await ctx.addInitScript(`${iwer}\nwindow.__xrDevice = new IWER.XRDevice(IWER.metaQuest2); window.__xrDevice.installRuntime({ forceInstall: true });`);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('http://localhost:4322/');
  await page.waitForTimeout(500);
  check(await page.locator('#fly-vr').isVisible(), 'menu offers "Duel in VR" when the browser has a headset');
  await page.click('#fly-vr');
  await page.waitForTimeout(1500);
  const stats = () => page.evaluate(() => window.__sixthskyStats());
  let s = await stats();
  check(s.vr && s.flying, 'VR session starts and a duel begins');
  const f0 = s.frameMs;
  await page.waitForTimeout(500);
  check((await stats()).calls > 0, `the scene renders in the headset (${(await stats()).calls} draw calls)`);
  const thr0 = s.throttle;
  const pad = (hand, js) => page.evaluate(`(() => { const c = window.__xrDevice.controllers['${hand}']; ${js} })()`);
  await pad('left', "c.updateAxes('thumbstick', 0, -1)");
  await page.waitForTimeout(800);
  await pad('left', "c.updateAxes('thumbstick', 0, 0)");
  check((await stats()).throttle > thr0 + 0.1, 'left thumbstick forward adds throttle');
  await pad('right', "c.updateAxes('thumbstick', 1, 0)");
  await page.waitForTimeout(200);
  check((await stats()).roll > 0.5, 'right thumbstick rolls right');
  await pad('right', "c.updateAxes('thumbstick', 0, 0)");
  // Grab the stick: hold the right grip and tilt the controller's top back (a pull).
  await pad('right', "c.updateButtonValue('squeeze', 1)");
  await page.waitForTimeout(200);
  await pad('right', "const a = 0.4; c.quaternion.set(Math.sin(a / 2), 0, 0, Math.cos(a / 2))");
  await page.waitForTimeout(300);
  check((await stats()).pitch > 0.5, 'grabbing the stick and tilting it back pulls');
  const thr1 = (await stats()).throttle;
  await pad('right', "c.updateAxes('thumbstick', 0, 1)");
  await page.waitForTimeout(600);
  await pad('right', "c.updateAxes('thumbstick', 0, 0)");
  check((await stats()).throttle < thr1 - 0.1, 'while grabbing, the right thumbstick sets the throttle');
  await pad('right', "c.updateButtonValue('squeeze', 0); c.quaternion.set(0, 0, 0, 1)");
  await page.waitForTimeout(300);
  check(Math.abs((await stats()).pitch) < 0.05, 'letting go centres the stick');
  const radar0 = (await stats()).radarOn;
  await pad('left', "c.updateButtonValue('x-button', 1)");
  await page.waitForTimeout(200);
  await pad('left', "c.updateButtonValue('x-button', 0)");
  await page.waitForTimeout(200);
  check((await stats()).radarOn !== radar0, 'X toggles the radar');
  await pad('right', "c.updateButtonValue('b-button', 1)");
  await page.waitForTimeout(900);
  await pad('right', "c.updateButtonValue('b-button', 0)");
  await page.waitForTimeout(200);
  check((await stats()).radarOn === radar0, 'a long press of B toggles the radar back (one-handed)');
  const ammo0 = (await stats()).ammo;
  await pad('right', "c.updateButtonValue('trigger', 1)");
  await page.waitForTimeout(600);
  await pad('right', "c.updateButtonValue('trigger', 0)");
  check((await stats()).ammo < ammo0, 'right trigger fires the gun');
  await page.screenshot({ path: `${outDir}/vr-forward.png` });
  // Look down at the cockpit display (head pitch down ~50 degrees).
  await page.evaluate(() => {
    const q = [-Math.sin(0.45), 0, 0, Math.cos(0.45)];
    window.__xrDevice.quaternion.set(...q);
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/vr-down.png` });
  await page.evaluate(() => window.__xrDevice.quaternion.set(0, 0, 0, 1));
  await page.evaluate(() => navigator.xr && document.querySelector('canvas') && window.__xrDevice.activeSession?.end());
  await page.waitForTimeout(500);
  check(!(await stats()).vr, 'leaving VR returns to the screen');
  check(errors.length === 0, `no page errors${errors.length ? `: ${errors.join(' | ')}` : ''}`);
  void f0;
} finally {
  await browser.close();
  server.kill();
}
console.log(failures ? `${failures} check(s) failed` : 'all VR checks passed');
process.exit(failures ? 1 : 0);
