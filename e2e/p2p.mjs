// Peer-to-peer Duel test: two browser windows pair by copying codes, then fly against each other.
// Usage: npm run build && node e2e/p2p.mjs [baseUrl]   (needs: npm i -D playwright)
// Both windows run in one Chromium, so the WebRTC connection uses local addresses (no STUN needed).
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
let server;
let base = process.argv[2];
if (!base) {
  server = spawn('npx', ['vite', 'preview', '--port', '4331', '--strictPort'], { stdio: 'ignore' });
  base = 'http://localhost:4331/';
  await new Promise((r) => setTimeout(r, 2500));
}
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--disable-features=WebRtcHideLocalIpsWithMdns'],
});
let failures = 0;
const check = (ok, msg) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`);
  if (!ok) failures++;
};
const errors = [];
const open = async () => {
  const page = await (await browser.newContext({ viewport: { width: 1000, height: 600 } })).newPage();
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(base);
  return page;
};
const host = await open();
const guest = await open();

await host.click('#open-p2p');
await host.click('#p2p-host');
await host.waitForFunction(() => document.getElementById('p2p-host-code').value.startsWith('S6'), null, { timeout: 15000 });
const invite = await host.inputValue('#p2p-host-code');
check(invite.length > 50 && (await host.locator('#p2p-host-qr').getAttribute('src'))?.startsWith('data:image'), `host shows an invite code (${invite.length} chars) and its QR code`);

await guest.click('#open-p2p');
await guest.click('#p2p-join');
await guest.fill('#p2p-join-code', invite);
await guest.click('#p2p-make-reply');
await guest.waitForFunction(() => document.getElementById('p2p-join-reply').value.startsWith('S6'), null, { timeout: 15000 });
const reply = await guest.inputValue('#p2p-join-reply');
check(reply.length > 50, `guest makes a reply code (${reply.length} chars)`);

await host.fill('#p2p-host-reply', reply);
await host.click('#p2p-connect');
await host.waitForFunction(() => document.body.classList.contains('in-flight'), null, { timeout: 20000 }).catch(() => {});
await guest.waitForFunction(() => document.body.classList.contains('in-flight'), null, { timeout: 20000 }).catch(() => {});
check(await host.evaluate(() => document.body.classList.contains('in-flight')), 'host is flying after connecting');
check(await guest.evaluate(() => document.body.classList.contains('in-flight')), 'guest is flying after connecting');

// The guest flies the Ronin: its controls must reach the host's simulation and come back in snapshots.
await guest.waitForTimeout(1500);
const hdg0 = Number(await guest.locator('#hud-hdg').textContent());
await guest.keyboard.down('KeyD');
await guest.keyboard.down('KeyS');
await guest.waitForTimeout(2500);
await guest.keyboard.up('KeyS');
await guest.keyboard.up('KeyD');
await guest.waitForTimeout(500);
const hdg1 = Number(await guest.locator('#hud-hdg').textContent());
check(hdg0 !== hdg1, `the guest's stick turns its jet (heading ${hdg0} -> ${hdg1})`);
check(Math.abs(hdg0 - 180) < 20 || Math.abs(hdg0 - 180) > 160, `the guest flies the other jet, which started head-on (heading ${hdg0})`);

// Both see a contact on the other (radar on by default, 20 km apart).
await host.waitForTimeout(1000);
check((await host.locator('#hud-sensors').textContent()).match(/TRK|WPN/), `host tracks the guest: ${await host.locator('#hud-sensors').textContent()}`);
check((await guest.locator('#hud-sensors').textContent()).match(/SUSP|TRK|WPN/), `guest senses the host: ${await guest.locator('#hud-sensors').textContent()}`);
await host.screenshot({ path: 'e2e/screenshots/p2p-host.png' }).catch(() => {});
await guest.screenshot({ path: 'e2e/screenshots/p2p-guest.png' }).catch(() => {});

// Leaving ends the fight for both.
await host.click('#pause');
await host.click('#quit');
await guest.waitForFunction(() => !document.body.classList.contains('in-flight'), null, { timeout: 10000 }).catch(() => {});
check(!(await guest.evaluate(() => document.body.classList.contains('in-flight'))), 'when the host leaves, the guest is taken back to the menu');
check(errors.length === 0, `no page errors ${errors.join(' | ')}`);

await browser.close();
server?.kill();
process.exit(failures ? 1 : 0);
