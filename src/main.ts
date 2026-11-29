import './ui/style.css';
import { exportText, importText, SaveStore, shouldRemindExport, type FlightAssist, type SaveData } from './core/save';
import { requestPersistentStorage } from './core/storage';
import { APP_VERSION } from './core/version';
import { anglesToward, centeredHead, directionInBody, lookDirection, updateHead } from './flight/head';
import { isConscious, visionOf } from './flight/pilot';
import { WARDEN, initialState, RONIN, makeState, pathAttitude, step, type FlightState } from './flight/model';
import { Bot, BOT_SKILLS, steerNose } from './sim/bot';
import { ENEMY_JET } from './content/aircraft';
import { createDuel, entity, pilotContext, stepDuel, type Duel } from './sim/duel';
import { hasLock, isAlive, makeFighter, type Command } from './sim/fighter';
import { GUN, pipperDirection } from './sim/gun';
import { MRM } from './sim/missile';
import { RONIN_SENSORS, trackErrorRadius, trackLevel, WARDEN_SENSORS } from './sim/sensors';
import { FrameGovernor } from './render/governor';
import { World } from './render/world';
import { Hud, type PadlockStatus } from './ui/hud';
import { Controls } from './ui/input';
import { CockpitAudio } from './ui/audio';
import { GyroInput } from './ui/gyro';
import { canPromptInstall, isIOS, isStandalone, onInstallAvailabilityChange, promptInstall, watchInstallPrompt } from './ui/install';
import { watchForUpdates } from './ui/updater';

const $ = <T extends HTMLElement = HTMLElement>(id: string): T => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`#${id} missing`);
  return el as T;
};

const saves = new SaveStore();
let save: SaveData = saves.load();

const world = new World($<HTMLCanvasElement>('view'), save.settings.quality !== 'low');
const governor = new FrameGovernor();
const hud = new Hud();
const padlockBtn = $('padlock');
const audio = new CockpitAudio();
const gyro = new GyroInput();
let paused = false;
// Mouse aim (PC instructor mode): a world-fixed aim point, as azimuth/elevation, that the jet flies toward.
let aimAz = 0;
let aimEl = 0;
let lastAimDir: { x: number; y: number; z: number } | null = null;
const aimDirOf = () => ({ x: Math.sin(aimAz) * Math.cos(aimEl), y: Math.sin(aimEl), z: -Math.cos(aimAz) * Math.cos(aimEl) });
const HUD_MODES = ['full', 'combat', 'minimal'] as const;
const DIFFICULTY_LABEL = { trainee: 'Trainee', rookie: 'Rookie', veteran: 'Veteran', ace: 'Ace' } as const;
let shakeTime = 0;
const controls = new Controls($('stick'), $('stick-knob'), $<HTMLInputElement>('throttle'), $('look'), $('padlock'), $('fire'), $('missile'), $('flare'), $('radar'), $('mrm'));

let head = centeredHead();
const bogeyDir = { x: 0, y: 0, z: -1 };

// Duel: the player (side a, Warden) against an AI-flown Ronin (side b). Both run through the same stepDuel
// as the headless tests, so what the tests prove is what the game plays.
let duel: Duel = newDuel(1);
let ai = new Bot(1);
let resultShownIn = -1; // s until the result screen appears after a kill (-1: not pending)

function newDuel(seed: number): Duel {
  const start = initialState();
  return createDuel(seed, makeFighter(start, WARDEN, WARDEN_SENSORS), makeFighter(spawnEnemy(start), RONIN, RONIN_SENSORS), { dronesA: 2 });
}

/** Puts the enemy 20 km ahead, coming head-on: far enough that the fight starts with finding him (FR-05). */
function spawnEnemy(p: FlightState): FlightState {
  const h = pathAttitude(p).heading;
  return makeState({ x: p.x + Math.sin(h) * 20000 + 600, y: Math.max(2000, p.y + 300), z: p.z - Math.cos(h) * 20000, heading: h + Math.PI, speed: 250 });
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
  audio.setMuted(!save.settings.sound);
  gyro.enabled = save.settings.gyro;
  if (gyro.enabled) gyro.listen();
  document.body.classList.toggle('layout-mirrored', save.settings.touchLayout === 'mirrored');
  controls.mouseAim = save.settings.mouseAim;
  document.body.classList.toggle('hud-combat', save.settings.hudMode === 'combat');
  document.body.classList.toggle('hud-minimal', save.settings.hudMode === 'minimal');
  world.setQuality(save.settings.quality);
  resize();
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
  setPaused(false);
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
    detail = r.reason === 'crash' ? `The ${ENEMY_JET} flew into the sea after ${secs} s.` : `${ENEMY_JET} destroyed ${weapon} in ${secs} s.`;
  } else if (r.winner === 'b') {
    title = r.reason === 'crash' ? 'CRASHED' : 'SHOT DOWN';
    detail = r.reason === 'crash' ? `You flew into the sea after ${secs} s.` : `The ${ENEMY_JET} got you ${weapon} after ${secs} s.`;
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
  ai = new Bot(seed, BOT_SKILLS[save.settings.difficulty]);
  resultShownIn = -1;
  $('result').hidden = true;
  world.setBogeyVisible(true);
  head = centeredHead();
  controls.resetView();
  gyro.recenter(); // the grip at the start is "stick centred"
  aimAz = pathAttitude(duel.a.state).heading;
  aimEl = 0;
  lastAimDir = null;
  setPaused(false);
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
  $('fly').textContent = `Duel · ${DIFFICULTY_LABEL[save.settings.difficulty]}`;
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

let lastFrameMs = 0;

function frame(now: number): void {
  lastFrameMs = now - last;
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  let scoredHit = false;
  let tookHit = false;
  if (flying && !paused) {
    const scale = governor.sample(lastFrameMs);
    if (scale !== null) {
      world.setRenderScale(scale);
      resize();
    }
    const input = controls.update(dt, gyro.read());
    // Mouse aim: the mouse moves a world-fixed aim point and the jet flies its nose there (keys override).
    const move = controls.takeAim();
    if (save.settings.mouseAim) {
      aimAz += move.yaw;
      aimEl = Math.max(-1.45, Math.min(1.45, aimEl + move.pitch));
      const aimDir = aimDirOf();
      const losRate = lastAimDir ? Math.acos(Math.min(1, aimDir.x * lastAimDir.x + aimDir.y * lastAimDir.y + aimDir.z * lastAimDir.z)) / Math.max(dt, 1e-3) : 0;
      lastAimDir = aimDir;
      if (!controls.manualActive) Object.assign(input, steerNose(duel.a.state, duel.a.airframe, aimDir, losRate, input.assist ?? 'assisted'));
    }
    // The missile seeker follows the helmet when the pilot looks away from the nose (off-boresight shots).
    const cue = Math.abs(head.yaw) + Math.abs(head.pitch) > 0.05 ? lookDirection(duel.a.state, head) : undefined;
    const order = controls.takeDroneOrder();
    const toggle = controls.takeWeaponsToggle();
    const player: Command = {
      input,
      fire: controls.gun,
      fireMissile: controls.takeMissile(),
      fireRadarMissile: controls.takeRadarMissile(),
      dropFlare: controls.flare,
      radar: controls.radarOn,
      cue,
      droneOrder: order ?? undefined,
      droneWeaponsFree: toggle ? !duel.orders.a.weaponsFree : undefined,
    };
    acc += dt;
    while (acc >= STEP) {
      // The bot fights whichever of our aircraft it has chosen (the Warden or a drone).
      const bot = ai.decide(duel.b, entity(duel, duel.b.targetId) ?? duel.a, STEP, pilotContext(duel, 'b'));
      stepDuel(duel, player, bot, STEP);
      // After the kill the fight is frozen; a surviving player keeps flying until the result screen.
      if (duel.result && isAlive(duel.a)) duel.a.state = step(duel.a.state, input, STEP, duel.a.airframe);
      player.fireMissile = false; // one launch per press
      player.fireRadarMissile = false;
      player.droneOrder = undefined;
      player.droneWeaponsFree = undefined;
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
  if (resultShownIn >= 0 && !paused) {
    resultShownIn -= dt;
    if (resultShownIn < 0 && flying) showResult();
  }

  const flight = duel.a.state;
  world.update(flight);
  world.setBogey(duel.b.state);
  world.setMissiles(duel.missiles);
  world.setFlares(duel.flares);
  world.setDrones(duel.drones.map((dr) => (entity(duel, dr.id) ? dr.f.state : null)));
  world.tickEffects(dt);

  // The head is separate from the airframe: padlock chases the bogey, free look offsets it by hand.
  const padlockOn = controls.padlock && flying;
  // You can only look at what you have found: padlock needs a track, and aims at the estimate.
  const level = trackLevel(duel.a.track);
  const known = duel.b.health > 0 && (level === 'tracked' || level === 'weapons');
  const toBogey = padlockOn && known ? anglesToward(directionInBody(flight, world.directionTo(duel.a.track.pos))) : null;
  const moved = updateHead(head, { padlock: toBogey, look: controls.takeLook(), looking: controls.looking }, dt);
  head = moved.head;
  // Under G the head is pushed down; hard manoeuvres and buffet near the stall shake it a little
  // (smooth, deterministic wobble; switched off with reduced motion).
  const g = flight.gLoad;
  shakeTime += dt;
  const shakeAmp = save.settings.reducedMotion || !flying ? 0 : Math.max(0, g - 6) * 0.0012 + (flight.stalled ? 0.004 : 0);
  const shake = { yaw: shakeAmp * Math.sin(shakeTime * 37), pitch: shakeAmp * Math.sin(shakeTime * 53 + 1) };
  world.setHead(head, save.settings.reducedMotion ? 0 : Math.min(0.08, Math.max(0, g - 1) * 0.01), shake);
  audio.update(g, isConscious(duel.a.body), flying && !paused);
  const padlockStatus: PadlockStatus = !padlockOn ? 'off' : !known || !moved.padlockInLimits ? 'out' : 'locked';
  padlockBtn.classList.toggle('on', controls.padlockLatched);

  const w = window.innerWidth;
  const h = window.innerHeight;
  const est = known ? world.pointOnScreen(duel.a.track.pos, w, h) : null;
  const bogey = est ? { x: est.x, y: est.y, dist: est.dist } : null;
  const vague = duel.b.health > 0 && level === 'suspected' ? world.pointOnScreen(duel.a.track.pos, w, h, trackErrorRadius(duel.a.track, 1000)) : null;
  if (vague) vague.radiusPx = world.pointOnScreen(duel.a.track.pos, w, h, trackErrorRadius(duel.a.track, vague.dist))?.radiusPx ?? 40;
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
      flares: duel.a.flares,
      chaff: duel.a.chaff,
      radarMissiles: duel.a.radarMissiles,
      trackRange: level !== 'none' ? Math.hypot(duel.a.track.pos.x - flight.x, duel.a.track.pos.y - flight.y, duel.a.track.pos.z - flight.z) : null,
      mrmInRange:
        duel.b.health > 0 &&
        duel.a.radarOn &&
        level === 'weapons' &&
        duel.a.radarMissiles > 0 &&
        Math.hypot(duel.a.track.pos.x - flight.x, duel.a.track.pos.y - flight.y, duel.a.track.pos.z - flight.z) <= MRM.maxRange,
      seeker: hasLock(duel.a) ? 'locked' : duel.a.lockTime > 0 ? 'tracking' : 'none',
      missileWarning: flying && pilotContext(duel, 'a').incoming.length > 0,
      scoredHit,
      tookHit,
      vision: visionOf(duel.a.body),
      aim: save.settings.mouseAim && flying ? world.dirOnScreen(aimDirOf(), w, h) : null,
      threatArrow: flying && duel.b.health > 0 && level !== 'none' ? world.edgeArrow(world.directionTo(duel.a.track.pos), w, h) : null,
      contact: vague ? { x: vague.x, y: vague.y, radiusPx: vague.radiusPx } : null,
      track: duel.b.health > 0 ? level : 'none',
      radarOn: duel.a.radarOn,
      spiked: flying && !!pilotContext(duel, 'a').spiked,
      drones: flying
        ? {
            marks: duel.drones.map((dr) => (entity(duel, dr.id) ? world.pointOnScreen(dr.f.state, w, h) : null)),
            alive: duel.drones.filter((dr) => entity(duel, dr.id)).length,
            order: duel.orders.a.order,
            weaponsFree: duel.orders.a.weaponsFree,
          }
        : null,
    },
    dt,
  );
  world.render();
  requestAnimationFrame(frame);
}

/** Freezes or resumes the fight. The simulation does not advance while paused. */
function setPaused(p: boolean): void {
  paused = p && flying;
  $('paused').hidden = !paused;
  last = performance.now();
  acc = 0;
}

function openSettings(): void {
  const form = $<HTMLFormElement>('settings-form');
  const s = save.settings;
  for (const [key, value] of Object.entries(s)) {
    const el = form.elements.namedItem(key) as HTMLInputElement | HTMLSelectElement | null;
    if (!el) continue;
    if (el instanceof HTMLInputElement && el.type === 'checkbox') el.checked = Boolean(value);
    else el.value = String(value);
  }
  $('gyro-note').hidden = true;
  $('settings').hidden = false;
}

async function onSettingChange(el: HTMLInputElement | HTMLSelectElement): Promise<void> {
  const s = save.settings as unknown as Record<string, unknown>;
  const key = el.name;
  if (!(key in s)) return;
  if (el instanceof HTMLInputElement && el.type === 'checkbox') {
    if (key === 'gyro' && el.checked) {
      // iOS shows its motion-permission prompt only from a tap like this one.
      const ok = await gyro.requestPermission();
      if (!ok) {
        el.checked = false;
        $('gyro-note').hidden = false;
        return;
      }
    }
    s[key] = el.checked;
  } else if (el instanceof HTMLInputElement && el.type === 'range') s[key] = Number(el.value);
  else s[key] = el.value;
  applySettings();
  persist();
  renderMenu();
}

// Wiring
$('fly').addEventListener('click', startFlight);
$('pause').addEventListener('click', () => setPaused(true));
$('resume').addEventListener('click', () => setPaused(false));
$('quit').addEventListener('click', endFlight);
$('open-settings').addEventListener('click', openSettings);
$('pause-settings').addEventListener('click', openSettings);
$('close-settings').addEventListener('click', () => ($('settings').hidden = true));
$<HTMLFormElement>('settings-form').addEventListener('change', (e) => void onSettingChange(e.target as HTMLInputElement | HTMLSelectElement));
// Touch order bar (FR-07): ORD opens it, a tap gives the order and closes it.
$('orders').addEventListener('pointerdown', (e) => {
  e.preventDefault();
  $('order-bar').hidden = !$('order-bar').hidden;
});
$('order-bar').addEventListener('pointerdown', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-order]');
  if (!b) return;
  e.preventDefault();
  controls.queueOrder(b.dataset.order as 'attack');
  $('order-bar').hidden = true;
});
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
  if (e.code === 'Escape') {
    if (!$('settings').hidden) $('settings').hidden = true;
    else if (flying) setPaused(!paused);
  }
  if (e.code === 'KeyH') {
    // Helmet display declutter, one press (FR-03): full -> combat -> minimal.
    save.settings.hudMode = HUD_MODES[(HUD_MODES.indexOf(save.settings.hudMode) + 1) % HUD_MODES.length] ?? 'full';
    applySettings();
    persist();
  }
  if (e.code === 'KeyM') {
    save.settings.sound = !save.settings.sound;
    applySettings();
    persist();
  }
  if (e.code === 'Enter' && !flying && $('result').hidden) startFlight();
  // Flight assist level (FR-13) shortcut in flight: 1 assisted, 2 standard, 3 manual (also in Settings).
  const assist = ASSIST_KEYS[e.code];
  if (assist && flying) {
    save.settings.assist = assist;
    applySettings();
    persist();
  }
});
window.addEventListener('resize', resize);
document.addEventListener('visibilitychange', () => {
  // Backgrounding the tab (notification shade, app switch) pauses the fight instead of ending it.
  if (document.visibilityState === 'hidden') {
    if (flying) setPaused(true);
    persist();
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

// Read-only numbers for e2e/perf-probe.mjs (no network, nothing leaves the device).
(window as unknown as { __sixthskyStats?: () => unknown }).__sixthskyStats = () => ({ ...world.stats(), frameMs: lastFrameMs });

applySettings();
resize();
renderMenu();
requestAnimationFrame(frame);
