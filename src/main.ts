import './ui/style.css';
import { exportText, importText, SaveStore, shouldRemindExport, type FlightAssist, type SaveData } from './core/save';
import { requestPersistentStorage } from './core/storage';
import { APP_VERSION } from './core/version';
import { anglesToward, centeredHead, directionInBody, updateHead } from './flight/head';
import { F47_GAME, initialState, J50_GAME, makeState, pathAttitude, step, type FlightState } from './flight/model';
import { Bot } from './sim/bot';
import { makeFighter, type Fighter } from './sim/fighter';
import { World } from './render/world';
import { Hud, type PadlockStatus } from './ui/hud';
import { Controls } from './ui/input';
import { canPromptInstall, isIOS, isStandalone, onInstallAvailabilityChange, promptInstall, watchInstallPrompt } from './ui/install';
import { watchForUpdates } from './ui/updater';

const $ = <T extends HTMLElement = HTMLElement>(id: string): T => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`#${id} missing`);
  return el as T;
};

const saves = new SaveStore();
let save: SaveData = saves.load();

const world = new World($<HTMLCanvasElement>('view'));
const hud = new Hud();
const padlockBtn = $('padlock');
const controls = new Controls($('stick'), $('stick-knob'), $<HTMLInputElement>('throttle'), $('look'), $('padlock'));

let flight: FlightState = initialState();
let head = centeredHead();
const bogeyDir = { x: 0, y: 0, z: -1 };

// The bogey is an AI-flown J-50 that hunts the player. Weapons are held until the player has a gun (backlog item 5).
const player: Fighter = makeFighter(flight, F47_GAME);
let enemy: Fighter = makeFighter(spawnEnemy(flight), J50_GAME);
let ai = new Bot(1);

/** Puts the enemy 7 km ahead of the player, coming head-on, so the fight starts with a merge. */
function spawnEnemy(p: FlightState): FlightState {
  const h = pathAttitude(p).heading;
  return makeState({ x: p.x + Math.sin(h) * 7000 + 300, y: Math.max(2000, p.y + 300), z: p.z - Math.cos(h) * 7000, heading: h + Math.PI, speed: 250 });
}
let flying = false;
let flightSeconds = 0;
let last = performance.now();
const ASSIST_KEYS: Record<string, FlightAssist | undefined> = { Digit1: 'assisted', Digit2: 'standard', Digit3: 'manual' };
const STEP = 1 / 120; // fixed physics step, independent of frame rate
let acc = 0;

function applySettings(): void {
  controls.invertPitch = save.settings.invertPitch;
  controls.sensitivity = save.settings.sensitivity;
  hud.reducedMotion = save.settings.reducedMotion;
  controls.state.assist = save.settings.assist;
}

function resize(): void {
  world.resize(window.innerWidth, window.innerHeight);
}

function persist(): void {
  saves.write(save);
}

/** Ends a flight: banks the flight time and XP into the save. */
function endFlight(): void {
  if (!flying) return;
  flying = false;
  save.stats.flights += 1;
  save.stats.flightSeconds += Math.round(flightSeconds);
  save.pilot.xp += Math.floor(flightSeconds / 10);
  save.pilot.level = 1 + Math.floor(save.pilot.xp / 100);
  persist();
  document.body.classList.remove('in-flight');
  renderMenu();
}

function startFlight(): void {
  flight = initialState();
  player.state = flight;
  enemy = makeFighter(spawnEnemy(flight), J50_GAME);
  ai = new Bot(save.stats.flights + 1); // a different (but reproducible) fight each flight
  head = centeredHead();
  controls.resetView();
  flightSeconds = 0;
  flying = true;
  acc = 0;
  last = performance.now();
  $('crashed').hidden = true;
  document.body.classList.add('in-flight');
  void requestPersistentStorage();
  if (isTouch()) void document.documentElement.requestFullscreen?.().catch(() => {});
}

function isTouch(): boolean {
  return matchMedia('(pointer: coarse)').matches;
}

function renderMenu(): void {
  $('pilot').textContent = `${save.pilot.callsign} · level ${save.pilot.level} · ${save.stats.flights} flights`;
  $('version').textContent = `v${APP_VERSION}`;
  $('install').hidden = isStandalone() || !canPromptInstall();
  $('install-ios').hidden = isStandalone() || !isIOS();
  $('reminder').hidden = !shouldRemindExport(save);
  $('save-warning').hidden = saves.problem !== 'future';
}

function downloadSave(): void {
  const blob = new Blob([exportText(save)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `sixthsky-save-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  save.stats.lastExportAt = new Date().toISOString();
  persist();
  renderMenu();
}

async function importSave(file: File): Promise<void> {
  const r = importText(await file.text());
  if (!r.ok) {
    alert(r.reason === 'future' ? 'This save comes from a newer version. Update the game first.' : 'This file is not a Sixth Sky save.');
    return;
  }
  if (!confirm(`Replace your progress with this save (${r.save.pilot.callsign}, level ${r.save.pilot.level})?`)) return;
  save = r.save;
  saves.replace(save);
  applySettings();
  renderMenu();
}

function frame(now: number): void {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (flying) {
    const input = controls.update(dt);
    acc += dt;
    while (acc >= STEP) {
      flight = step(flight, input, STEP);
      player.state = flight;
      const cmd = ai.decide(enemy, player, STEP); // cmd.fire is ignored: weapons hold for now
      enemy.state = step(enemy.state, cmd.input, STEP, enemy.airframe);
      if (enemy.state.crashed) enemy = makeFighter(spawnEnemy(flight), J50_GAME);
      acc -= STEP;
    }
    flightSeconds += dt;
    if (flight.crashed) $('crashed').hidden = false;
  }
  world.update(flight);
  world.setBogey(enemy.state);

  // The head is separate from the airframe: padlock chases the bogey, free look offsets it by hand.
  const padlockOn = controls.padlock && flying;
  const toBogey = padlockOn ? anglesToward(directionInBody(flight, world.bogeyDirection(bogeyDir))) : null;
  const moved = updateHead(head, { padlock: toBogey, look: controls.takeLook(), looking: controls.looking }, dt);
  head = moved.head;
  world.setHead(head);
  const padlockStatus: PadlockStatus = !padlockOn ? 'off' : moved.padlockInLimits ? 'locked' : 'out';
  padlockBtn.classList.toggle('on', controls.padlockLatched);

  hud.update(
    flight,
    controls.state.throttle,
    world.bogeyOnScreen(window.innerWidth, window.innerHeight),
    save.settings.assist,
    world.pathOnScreen(window.innerWidth, window.innerHeight),
    padlockStatus,
  );
  world.render();
  requestAnimationFrame(frame);
}

// Wiring
$('fly').addEventListener('click', startFlight);
$('pause').addEventListener('click', endFlight);
$('crashed').addEventListener('click', () => {
  endFlight();
  startFlight();
});
$('install').addEventListener('click', () => void promptInstall().then(renderMenu));
$('export').addEventListener('click', downloadSave);
$('import').addEventListener('click', () => $<HTMLInputElement>('import-file').click());
$<HTMLInputElement>('import-file').addEventListener('change', (e) => {
  const f = (e.target as HTMLInputElement).files?.[0];
  if (f) void importSave(f);
  (e.target as HTMLInputElement).value = '';
});
window.addEventListener('keydown', (e) => {
  if (e.code === 'Escape' && flying) endFlight();
  if (e.code === 'Enter' && !flying) startFlight();
  // Flight assist level (FR-13) until the settings screen exists: 1 assisted, 2 standard, 3 manual.
  const assist = ASSIST_KEYS[e.code];
  if (assist && flying) {
    save.settings.assist = assist;
    applySettings();
    persist();
  }
});
window.addEventListener('resize', resize);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    if (flying) endFlight();
    else persist();
  }
});
window.addEventListener('pagehide', persist);

watchInstallPrompt();
onInstallAvailabilityChange(renderMenu);
if (import.meta.env.PROD) watchForUpdates({ isFlying: () => flying, beforeReload: persist });
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      /* offline support is a bonus */
    });
  });
}

applySettings();
resize();
renderMenu();
requestAnimationFrame(frame);
