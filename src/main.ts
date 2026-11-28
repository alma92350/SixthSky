import './ui/style.css';
import { exportText, importText, SaveStore, shouldRemindExport, type SaveData } from './core/save';
import { requestPersistentStorage } from './core/storage';
import { APP_VERSION } from './core/version';
import { F47_GAME, initialState, isStalled, step, type Assist, type FlightState } from './flight/model';
import { World } from './render/world';
import { createBot } from './sim/bot';
import { fighterAt } from './sim/duel';
import type { Controller } from './sim/types';
import { Hud } from './ui/hud';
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
const controls = new Controls($('stick'), $('stick-knob'), $<HTMLInputElement>('throttle'), $('view'), $('padlock'));

let flight: FlightState = initialState();
const newFoe = (): FlightState => fighterAt(0, 3200, -6000, Math.PI);
let foe: FlightState = newFoe();
let foeBrain: Controller = createBot(1);
let flying = false;
let assist: Assist = 'assisted';
let flightSeconds = 0;
let last = performance.now();
const STEP = 1 / 120; // fixed physics step, independent of frame rate
let acc = 0;

function applySettings(): void {
  controls.invertPitch = save.settings.invertPitch;
  controls.sensitivity = save.settings.sensitivity;
  hud.reducedMotion = save.settings.reducedMotion;
  assist = save.settings.assist;
  $<HTMLSelectElement>('assist').value = assist;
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
  foe = newFoe();
  foeBrain = createBot(save.stats.flights + 1); // seeded: the same flight number gives the same opponent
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
  persist();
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
      flight = step(flight, input, STEP, F47_GAME, assist);
      foe = step(foe, foeBrain(foe, flight, STEP).input, STEP, F47_GAME, 'standard');
      acc -= STEP;
    }
    flightSeconds += dt;
    if (flight.crashed) $('crashed').hidden = false;
  }
  world.update(flight, dt, foe, flying ? controls.look : undefined, flying && controls.padlock);
  hud.update(flight, controls.state.throttle, world.bogeyOnScreen(window.innerWidth, window.innerHeight), {
    stalled: flying && isStalled(flight),
    fpmDropPx: (Math.tan(flight.aoa) / Math.tan((world.camera.fov * Math.PI) / 360)) * (window.innerHeight / 2),
  });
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
$<HTMLSelectElement>('assist').addEventListener('change', (e) => {
  save.settings.assist = (e.target as HTMLSelectElement).value as Assist;
  assist = save.settings.assist;
  persist();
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
