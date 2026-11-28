import './ui/style.css';
import { exportText, importText, SaveStore, shouldRemindExport, type SaveData } from './core/save';
import { requestPersistentStorage } from './core/storage';
import { APP_VERSION } from './core/version';
import { restBody, stepBody, viewOf, type GBody } from './flight/gtol';
import { initialState, isStalled, type Assist, type FlightState } from './flight/model';
import { Effects } from './render/effects';
import { World } from './render/world';
import { createBot, SKILL_EASY, SKILL_NORMAL } from './sim/bot';
import { DuelSim, fighterAt, type DuelResult } from './sim/duel';
import { noseDir, position, scale, velocity } from './sim/geom';
import { GUN, leadDirection } from './sim/guns';
import type { Controller } from './sim/types';
import { Breath } from './ui/audio';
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
const controls = new Controls($('stick'), $('stick-knob'), $<HTMLInputElement>('throttle'), $('view'), $('padlock'), $('fire'));
const effects = new Effects(world.scene);
const breath = new Breath();
let body: GBody = restBody();

let flight: FlightState = initialState();
const newFoe = (): FlightState => fighterAt(0, 3200, -6000, Math.PI);
let foe: FlightState = newFoe();
let sim: DuelSim | null = null;
let resultShown = false;
let flying = false;
let assist: Assist = 'assisted';
let flightSeconds = 0;
let last = performance.now();
const DUEL_LIMIT = 180; // s: a duel with no winner is a draw
const tracerAcc = { a: 0, b: 0 };
let smokeAcc = 0;
const playerControl: Controller = () => ({ input: controls.state, fire: controls.fire });

function applySettings(): void {
  const st = save.settings;
  controls.invertPitch = st.invertPitch;
  controls.sensitivity = st.sensitivity;
  hud.reducedMotion = st.reducedMotion;
  assist = st.assist;
  world.setQuality(st.quality);
  $<HTMLSelectElement>('assist').value = assist;
  $<HTMLInputElement>('set-sens').value = String(st.sensitivity);
  $('set-sens-out').textContent = st.sensitivity.toFixed(1);
  $<HTMLInputElement>('set-invert').checked = st.invertPitch;
  $<HTMLSelectElement>('set-quality').value = st.quality;
  $<HTMLInputElement>('set-motion').checked = st.reducedMotion;
  resize();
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
  save.pilot.xp += Math.floor(flightSeconds / 10) + (sim?.result?.winner === 'a' ? 40 : 0);
  save.pilot.level = 1 + Math.floor(save.pilot.xp / 100);
  persist();
  breath.stop();
  sim = null;
  effects.clear();
  $('result').hidden = true;
  document.body.classList.remove('in-flight');
  renderMenu();
}

function startFlight(): void {
  const skill = { ...($<HTMLSelectElement>('skill').value === 'normal' ? SKILL_NORMAL : SKILL_EASY), missileMin: Infinity }; // guns only for now
  sim = new DuelSim(
    { state: initialState(), control: playerControl, assist },
    { state: newFoe(), control: createBot(save.stats.flights + 1, skill) }, // seeded: the same flight number gives the same opponent
  );
  sim.recordEvents = true;
  flight = sim.a.state;
  foe = sim.b.state;
  effects.clear();
  resultShown = false;
  body = restBody();
  if ($<HTMLInputElement>('set-sound').checked) breath.start();
  flightSeconds = 0;
  flying = true;
  last = performance.now();
  $('result').hidden = true;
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

function showResult(r: DuelResult): void {
  const won = r.winner === 'a';
  $('result-title').textContent = r.winner === 'draw' ? 'DRAW' : won ? 'VICTORY' : 'DEFEATED';
  const you = r.a.state.crashed ? 'You hit the water.' : '';
  const them = r.b.state.crashed ? 'The bogey hit the water.' : '';
  $('result-detail').textContent =
    r.reason === 'timeout' ? 'Time ran out with no winner.' : r.reason === 'crash' ? `${you} ${them}`.trim() : won ? 'Bogey shot down.' : 'You were shot down.';
  $('result').hidden = false;
}

/** Turn what the simulation did this frame into flashes, tracers and smoke. */
function playEffects(s: DuelSim, dt: number): void {
  for (const e of s.events.splice(0)) {
    if (e.type === 'gunhit') effects.spark(e.pos);
    else if (e.type === 'down') effects.explosion(e.pos);
  }
  for (const side of ['a', 'b'] as const) {
    const me = side === 'a' ? s.a : s.b;
    if (!me.firing) continue;
    tracerAcc[side] += dt * 45;
    while (tracerAcc[side] >= 1) {
      tracerAcc[side] -= 1;
      const dir = noseDir(me.state);
      effects.tracer(
        { x: me.state.x + dir.x * 14, y: me.state.y + dir.y * 14, z: me.state.z + dir.z * 14 },
        dir,
        velocity(me.state),
      );
    }
  }
  smokeAcc += dt;
  if (smokeAcc > 0.06) {
    smokeAcc = 0;
    if (s.b.hp < 60) effects.smoke(position(s.b.state));
    if (s.a.hp < 60) effects.smoke(position(s.a.state));
  }
}

function frame(now: number): void {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  let hpMe = 100;
  let hpFoe = 100;
  let ammo: number = GUN.ammoSeconds;
  let pipper: { x: number; y: number; inRange: boolean } | null = null;
  if (flying && sim) {
    controls.update(dt);
    sim.advance(dt, DUEL_LIMIT);
    flight = sim.a.state;
    foe = sim.b.state;
    if (!sim.result) flightSeconds += dt;
    body = stepBody(body, flight.gLoad, dt);
    breath.update(flight.gLoad, body.stress, dt);
    playEffects(sim, dt);
    if (sim.result && !resultShown) {
      resultShown = true;
      showResult(sim.result);
    }
    hpMe = sim.a.hp;
    hpFoe = sim.b.hp;
    ammo = sim.a.ammo;
    // The pipper shows where to put the nose so the bullet stream meets the bogey.
    const lead = leadDirection(flight, foe);
    const range = Math.hypot(foe.x - flight.x, foe.y - flight.y, foe.z - flight.z);
    const p = scale(lead, range);
    const sp = !sim.result && range < 3000 ? world.project(flight.x + p.x, flight.y + p.y, flight.z + p.z, window.innerWidth, window.innerHeight) : null;
    if (sp) pipper = { ...sp, inRange: range < GUN.range };
  }
  effects.update(dt);
  world.update(flight, dt, foe, flying ? controls.look : undefined, flying && controls.padlock);
  hud.update(flight, controls.state.throttle, world.bogeyOnScreen(window.innerWidth, window.innerHeight), {
    stalled: flying && isStalled(flight),
    fpmDropPx: (Math.tan(flight.aoa) / Math.tan((world.camera.fov * Math.PI) / 360)) * (window.innerHeight / 2),
    hpMe,
    hpFoe,
    ammo,
    pipper,
    gView: viewOf(flying ? body : restBody()),
  });
  world.render();
  requestAnimationFrame(frame);
}

// Wiring
$('fly').addEventListener('click', startFlight);
$('pause').addEventListener('click', endFlight);
$('rematch').addEventListener('click', () => {
  endFlight();
  startFlight();
});
$('to-menu').addEventListener('click', endFlight);
const onSetting = (id: string, ev: string, apply: (el: HTMLInputElement & HTMLSelectElement) => void): void => {
  $<HTMLInputElement & HTMLSelectElement>(id).addEventListener(ev, (e) => {
    apply(e.target as HTMLInputElement & HTMLSelectElement);
    persist();
    applySettings();
  });
};
onSetting('set-sens', 'input', (el) => (save.settings.sensitivity = Math.min(2, Math.max(0.5, Number(el.value)))));
onSetting('set-invert', 'change', (el) => (save.settings.invertPitch = el.checked));
onSetting('set-quality', 'change', (el) => (save.settings.quality = el.value as typeof save.settings.quality));
onSetting('set-motion', 'change', (el) => (save.settings.reducedMotion = el.checked));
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
  if (e.code === 'KeyM') breath.muted = !breath.muted;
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
