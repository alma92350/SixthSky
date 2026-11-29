import './ui/style.css';
import { exportText, importText, SaveStore, shouldRemindExport, type FlightAssist, type SaveData } from './core/save';
import { requestPersistentStorage } from './core/storage';
import { APP_VERSION } from './core/version';
import { anglesToward, centeredHead, directionInBody, lookDirection, updateHead } from './flight/head';
import { isConscious, visionOf } from './flight/pilot';
import { F47_GAME, initialState, J50_GAME, makeState, pathAttitude, step, type FlightState } from './flight/model';
import { Bot } from './sim/bot';
import { createDuel, pilotContext, stepDuel, type Duel } from './sim/duel';
import { hasLock, isAlive, makeFighter, type Command } from './sim/fighter';
import { GUN, pipperDirection } from './sim/gun';
import { World } from './render/world';
import { Hud, type PadlockStatus } from './ui/hud';
import { Controls } from './ui/input';
import { CockpitAudio } from './ui/audio';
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
const audio = new CockpitAudio();
let shakeTime = 0;
const controls = new Controls($('stick'), $('stick-knob'), $<HTMLInputElement>('throttle'), $('look'), $('padlock'), $('fire'), $('missile'));

let head = centeredHead();
const bogeyDir = { x: 0, y: 0, z: -1 };

// Duel: the player (side a, F-47) against an AI-flown J-50 (side b). Both run through the same stepDuel
// as the headless tests, so what the tests prove is what the game plays.
let duel: Duel = newDuel(1);
let ai = new Bot(1);
let resultShownIn = -1; // s until the result screen appears after a kill (-1: not pending)

function newDuel(seed: number): Duel {
  const start = initialState();
  return createDuel(seed, makeFighter(start, F47_GAME), makeFighter(spawnEnemy(start), J50_GAME));
}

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

/** Banks the flight time and XP into the save; a won duel adds a bonus. */
function bankFlight(outcome: 'won' | 'lost' | 'none'): void {
  save.stats.flights += 1;
  save.stats.flightSeconds += Math.round(flightSeconds);
  save.pilot.xp += Math.floor(flightSeconds / 10) + (outcome === 'won' ? 50 : 0);
  save.pilot.level = 1 + Math.floor(save.pilot.xp / 100);
  if (outcome === 'won') save.stats.duelsWon += 1;
  if (outcome === 'lost') save.stats.duelsLost += 1;
  persist();
}

/** Leaves the cockpit for the menu. A duel abandoned mid-fight counts as a flight, not a win or a loss. */
function endFlight(): void {
  if (flying) bankFlight('none');
  flying = false;
  resultShownIn = -1;
  $('result').hidden = true;
  document.body.classList.remove('in-flight');
  renderMenu();
}

/** The duel is over: bank it and show what happened. */
function showResult(): void {
  const r = duel.result;
  if (!r) return;
  flying = false;
  const won = r.winner === 'a';
  const lost = r.winner === 'b' || (r.winner === null && r.reason !== 'timeout');
  bankFlight(won ? 'won' : lost ? 'lost' : 'none');
  const secs = Math.round(r.time);
  const weapon = r.reason === 'missile' ? 'with a missile' : 'with the gun';
  let title: string;
  let detail: string;
  if (won) {
    title = 'VICTORY';
    detail = r.reason === 'crash' ? `The J-50 flew into the sea after ${secs} s.` : `J-50 destroyed ${weapon} in ${secs} s.`;
  } else if (r.winner === 'b') {
    title = r.reason === 'crash' ? 'CRASHED' : 'SHOT DOWN';
    detail = r.reason === 'crash' ? `You flew into the sea after ${secs} s.` : `The J-50 got you ${weapon} after ${secs} s.`;
  } else {
    title = 'DRAW';
    detail = `Both jets went down after ${secs} s.`;
  }
  $('result-title').textContent = title;
  $('result-detail').textContent = `${detail} Record: ${save.stats.duelsWon} won, ${save.stats.duelsLost} lost.`;
  $('result').className = won ? 'win' : 'loss';
  $('result').hidden = false;
}

function startFlight(): void {
  audio.start(); // always from a click or key press, as browsers require
  const seed = save.stats.flights + 1; // a different (but reproducible) fight each time
  duel = newDuel(seed);
  ai = new Bot(seed);
  resultShownIn = -1;
  $('result').hidden = true;
  world.setBogeyVisible(true);
  head = centeredHead();
  controls.resetView();
  flightSeconds = 0;
  flying = true;
  acc = 0;
  last = performance.now();
  document.body.classList.add('in-flight');
  void requestPersistentStorage();
  if (isTouch()) void document.documentElement.requestFullscreen?.().catch(() => {});
}

function isTouch(): boolean {
  return matchMedia('(pointer: coarse)').matches;
}

function renderMenu(): void {
  $('pilot').textContent = `${save.pilot.callsign} · level ${save.pilot.level} · ${save.stats.flights} flights · duels ${save.stats.duelsWon}–${save.stats.duelsLost}`;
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
  let scoredHit = false;
  let tookHit = false;
  if (flying) {
    const input = controls.update(dt);
    // The missile seeker follows the helmet when the pilot looks away from the nose (off-boresight shots).
    const cue = Math.abs(head.yaw) + Math.abs(head.pitch) > 0.05 ? lookDirection(duel.a.state, head) : undefined;
    const player: Command = { input, fire: controls.gun, fireMissile: controls.takeMissile(), cue };
    acc += dt;
    while (acc >= STEP) {
      const bot = ai.decide(duel.b, duel.a, STEP, pilotContext(duel, 'b'));
      stepDuel(duel, player, bot, STEP);
      // After the kill the fight is frozen; a surviving player keeps flying until the result screen.
      if (duel.result && isAlive(duel.a)) duel.a.state = step(duel.a.state, input, STEP, duel.a.airframe);
      player.fireMissile = false; // one launch per press
      for (const e of duel.events) {
        if (e.type === 'gun-hit' || e.type === 'missile-hit') {
          if (e.by === 'a') scoredHit = true;
          else tookHit = true;
        }
        if (e.type === 'kill') {
          const dead = e.by === 'a' ? duel.b : duel.a;
          world.explode(dead.state);
          if (e.by === 'a') world.setBogeyVisible(false);
        }
      }
      acc -= STEP;
    }
    flightSeconds += dt;
    if (duel.result && resultShownIn < 0) resultShownIn = 1.5; // let the fireball play first
  }
  if (resultShownIn >= 0) {
    resultShownIn -= dt;
    if (resultShownIn < 0 && flying) showResult();
  }

  const flight = duel.a.state;
  world.update(flight);
  world.setBogey(duel.b.state);
  world.setMissiles(duel.missiles);
  world.tickEffects(dt);

  // The head is separate from the airframe: padlock chases the bogey, free look offsets it by hand.
  const padlockOn = controls.padlock && flying;
  const toBogey = padlockOn ? anglesToward(directionInBody(flight, world.bogeyDirection(bogeyDir))) : null;
  const moved = updateHead(head, { padlock: toBogey, look: controls.takeLook(), looking: controls.looking }, dt);
  head = moved.head;
  // Under G the head is pushed down; hard manoeuvres and buffet near the stall shake it a little
  // (smooth, deterministic wobble; switched off with reduced motion).
  const g = flight.gLoad;
  shakeTime += dt;
  const shakeAmp = save.settings.reducedMotion || !flying ? 0 : Math.max(0, g - 6) * 0.0012 + (flight.stalled ? 0.004 : 0);
  const shake = { yaw: shakeAmp * Math.sin(shakeTime * 37), pitch: shakeAmp * Math.sin(shakeTime * 53 + 1) };
  world.setHead(head, save.settings.reducedMotion ? 0 : Math.min(0.08, Math.max(0, g - 1) * 0.01), shake);
  audio.update(g, isConscious(duel.a.body), flying);
  const padlockStatus: PadlockStatus = !padlockOn ? 'off' : moved.padlockInLimits ? 'locked' : 'out';
  padlockBtn.classList.toggle('on', controls.padlockLatched);

  const w = window.innerWidth;
  const h = window.innerHeight;
  const bogey = duel.b.health > 0 ? world.bogeyOnScreen(w, h) : null;
  const inGunRange = bogey !== null && bogey.dist < GUN.range * 1.6;
  hud.update(
    {
      flight,
      throttle: controls.state.throttle,
      assist: save.settings.assist,
      bogey: bogey && { ...bogey, health: duel.b.health },
      fpm: world.pathOnScreen(w, h),
      padlock: padlockStatus,
      pipper: inGunRange ? world.dirOnScreen(pipperDirection(flight, duel.b.state), w, h) : null,
      health: duel.a.health,
      ammo: duel.a.ammo,
      missiles: duel.a.missiles,
      seeker: hasLock(duel.a) ? 'locked' : duel.a.lockTime > 0 ? 'tracking' : 'none',
      missileWarning: flying && pilotContext(duel, 'a').incoming.length > 0,
      scoredHit,
      tookHit,
      vision: visionOf(duel.a.body),
    },
    dt,
  );
  world.render();
  requestAnimationFrame(frame);
}

// Wiring
$('fly').addEventListener('click', startFlight);
$('pause').addEventListener('click', endFlight);
$('again').addEventListener('click', startFlight);
$('to-menu').addEventListener('click', endFlight);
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
  if (e.code === 'KeyM') audio.setMuted(!audio.muted); // sound on/off (not saved yet: needs the settings screen)
  if (e.code === 'Enter' && !flying && $('result').hidden) startFlight();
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
