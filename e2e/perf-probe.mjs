// Performance probe: flies the built game for a while in Chromium and reports frame times and render cost.
// Usage: npm run build && node e2e/perf-probe.mjs [baseUrl] [seconds]   (needs: npm i -D playwright)
// In a headless container the GPU is emulated (SwiftShader), so frame times are only useful for comparing
// builds on the same machine; draw calls and triangles are exact. Real numbers need real phones.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');
const seconds = Number(process.argv[3] ?? 10);
let server;
let base = process.argv[2];
if (!base) {
  server = spawn('npx', ['vite', 'preview', '--port', '4330', '--strictPort'], { stdio: 'ignore' });
  base = 'http://localhost:4330/';
  await new Promise((r) => setTimeout(r, 2500));
}
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
let failures = 0;
for (const [name, opts] of [
  ['desktop', { viewport: { width: 1280, height: 720 } }],
  ['phone', { ...devices['Pixel 7'], viewport: { width: 915, height: 412 } }],
]) {
  const page = await (await browser.newContext(opts)).newPage();
  await page.goto(base);
  await page.click('#fly');
  await page.waitForTimeout(1000);
  const samples = [];
  const stats = [];
  const end = Date.now() + seconds * 1000;
  while (Date.now() < end) {
    await page.waitForTimeout(250);
    const s = await page.evaluate(() => window.__sixthskyStats?.());
    if (s) {
      samples.push(s.frameMs);
      stats.push(s);
    }
  }
  samples.sort((a, b) => a - b);
  const median = samples[Math.floor(samples.length / 2)];
  const p95 = samples[Math.floor(samples.length * 0.95)];
  const maxCalls = Math.max(...stats.map((s) => s.calls));
  const maxTris = Math.max(...stats.map((s) => s.triangles));
  const ratio = stats.at(-1)?.pixelRatio;
  const scale = stats.at(-1)?.renderScale;
  console.log(`${name}: median frame ${median?.toFixed(1)} ms, p95 ${p95?.toFixed(1)} ms, draw calls ${maxCalls}, triangles ${maxTris}, pixel ratio ${ratio} (dynamic scale ${scale})`);
  if (maxCalls > 60) {
    console.log(`FAIL ${name}: ${maxCalls} draw calls (budget 60)`);
    failures++;
  }
}
await browser.close();
server?.kill();
process.exit(failures ? 1 : 0);
