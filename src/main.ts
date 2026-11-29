import './ui/style.css';
import { exportText, importText, SaveStore, shouldRemindExport, type FlightAssist, type LoadResult, type SaveData } from './core/save';
import { codeFromText, codeToSave, saveLink, saveToCode } from './core/savecode';
import { requestPersistentStorage } from './core/storage';
import { APP_BUILD, APP_VERSION } from './core/version';
import qrcode from 'qrcode-generator';
import { anglesToward, centeredHead, directionInBody, lookDirection, updateHead } from './flight/head';
import { isConscious, visionOf } from './flight/pilot';
import { WARDEN, initialState, RONIN, makeState, pathAttitude, step, type FlightState } from './flight/model';
import { Bot, BOT_SKILLS, steerNose } from './sim/bot';
import { ENEMY_JET, PLAYER_JET } from './content/aircraft';
import { createDuel, enemiesOf, entity, pilotContext, stepDuel, type Duel, type DuelEvent } from './sim/duel';
import type { Side } from './sim/missile';
import { PeerLink } from './net/peer';
import { applySnapshot, snapshotOf } from './net/protocol';
import { hasLock, isAlive, makeFighter, type Command, type Fighter } from './sim/fighter';
import { GUN, pipperDirection } from './sim/gun';
import { launchZone } from './sim/missile';
import { situationPicture, type SituationItem } from './ui/situation';
import { LESSONS, LessonRun, lessonById, type Lesson } from './sim/academy';
import { missionById, missionOpen, MISSIONS, radioDue, type Mission } from './sim/campaign';
import { JET_IDS, JETS, makeJet, type JetId } from './sim/jets';
import { jetUnlocked, UNLOCK_RULES } from './core/progress';
import { AIRCRAFT } from './content/aircraft';
import { RONIN_SENSORS, trackErrorRadius, trackLevel, WARDEN_SENSORS } from './sim/sensors';
import { FrameGovernor } from './render/governor';
import { World } from './render/world';
import { XrView, type XrHudInfo } from './render/xr';
import { nextDroneOrder, prevDroneOrder, XrPadReader, type XrControls } from './ui/xrpad';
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
// VR mode (FR-16): the headset session, its controllers, and what the VR helmet display shows after a fight.
const xr = new XrView(world);
const xrPads = new XrPadReader();
let xrNow: XrControls | null = null;
let xrResult: XrHudInfo['result'] = null;
let lastSeeker: 'none' | 'tracking' | 'locked' = 'none';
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
/** Enemy drones by difficulty (stage 2): the Ronin brings its own wingmen from Rookie up. */
const ENEMY_DRONES = { trainee: 0, rookie: 1, veteran: 2, ace: 2 } as const;

/** Skirmish squadrons by difficulty (stage 2): the Ronin leader plus wingman jets and Shrikes. */
const SQUADRON = {
  trainee: { jetsB: 1, dronesB: 0, jetsGunOnly: true },
  rookie: { jetsB: 1, dronesB: 1, jetsGunOnly: false },
  veteran: { jetsB: 2, dronesB: 1, jetsGunOnly: false },
  ace: { jetsB: 2, dronesB: 2, jetsGunOnly: false },
} as const;
/** What the player flies against the AI: a Duel (one Ronin) or a Skirmish (a whole squadron). */
type Game = 'duel' | 'skirmish' | 'academy' | 'campaign';
let game: Game = 'duel';
/** The Academy lesson or campaign mission being flown, and the fight events since its last check. */
let lessonRun: LessonRun | null = null;
let lessonEvents: DuelEvent[] = [];
let lessonShown = '';
/** Campaign radio: lines already played this mission, and the line on screen with its time left. */
let radioPlayed = new Set<number>();
let radioLeft = 0;
/** True while flying an Academy lesson or a campaign mission (objectives on the HUD, no free result). */
const guided = (): boolean => (game === 'academy' || game === 'campaign') && lessonRun !== null;
/** The list the current lesson or mission belongs to. */
const courseList = (): readonly Lesson[] => (game === 'campaign' ? MISSIONS : LESSONS);

let duel: Duel = newDuel(1);
let ai = new Bot(1);
// Peer-to-peer Duel (FR-14): 'ai' = against the bot; 'host' runs the fight for a friend (who flies the Ronin);
// 'guest' flies the Ronin and draws the fight the host sends.
type Mode = 'ai' | 'host' | 'guest';
let mode: Mode = 'ai';
let my: Side = 'a';
let op: Side = 'b';
let link: PeerLink | null = null;
let remoteCmd: Command = { input: { pitch: 0, roll: 0, throttle: 0.6 }, fire: false };
let netClock = 0;
const NET_TICK = 1 / 30; // s between network messages
const guestPending = { fireMissile: false, fireRadarMissile: false };
const netHits = { scored: false, took: false };
/** Host: events of every step since the last snapshot (the guest must see each hit and kill, not just the last step's). */
let hostEvents: DuelEvent[] = [];
let resultShownIn = -1; // s until the result screen appears after a kill (-1: not pending)

/** A Duel against a friend: one Warden, one Ronin, no drones. */
function newP2PDuel(): Duel {
  const start = initialState();
  return createDuel(1, makeFighter(start, WARDEN, WARDEN_SENSORS), makeFighter(spawnEnemy(start), RONIN, RONIN_SENSORS));
}


/** The jet the player flies against the AI: the chosen one if unlocked, the Warden otherwise. */
function playerJet(): JetId {
  return jetUnlocked(save, save.settings.jet) ? save.settings.jet : 'warden';
}

function newDuel(seed: number): Duel {
  const start = initialState();
  if (guided()) return lessonRun!.lesson.setup(seed);
  const jet = playerJet();
  const dronesA = JETS[jet].drones;
  const opts = game === 'skirmish' ? { dronesA, ...SQUADRON[save.settings.difficulty], kind: 'skirmish' as const } : { dronesA, dronesB: ENEMY_DRONES[save.settings.difficulty] };
  return createDuel(seed, makeJet(jet, start), makeFighter(spawnEnemy(start), RONIN, RONIN_SENSORS), opts);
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
  if (xr.presenting) return; // the headset sets its own size
  world.resize(window.innerWidth, window.innerHeight);
}

function persist(): void {
  saves.write(save);
}

/** Banks the flight time and XP into the save; a won duel adds a bonus. */
function unlockedJets(): JetId[] {
  return JET_IDS.filter((id) => jetUnlocked(save, id));
}
/** " New jet unlocked: X (choose it in Settings)." for jets unlocked since `before`, else "". */
function unlockNote(before: JetId[]): string {
  const fresh = unlockedJets().filter((id) => !before.includes(id));
  for (const id of fresh) if (!save.unlocks.includes(id)) save.unlocks.push(id);
  if (fresh.length) persist();
  return fresh.length ? ` New jet unlocked: ${fresh.map((id) => AIRCRAFT[id].name).join(', ')} (choose it in Settings).` : '';
}

/** Banks a flight; a win or loss goes to the Duel or the Skirmish record (the Academy keeps its own). */
function bankFlight(outcome: 'won' | 'lost' | 'none', kind: 'duel' | 'skirmish' | 'academy' | 'campaign' = 'duel'): void {
  save.stats.flights += 1;
  save.stats.flightSeconds += Math.round(flightSeconds);
  save.pilot.xp += Math.floor(flightSeconds / 10) + (outcome === 'won' ? 50 : 0);
  save.pilot.level = 1 + Math.floor(save.pilot.xp / 100);
  if (kind === 'duel' && outcome === 'won') save.stats.duelsWon += 1;
  if (kind === 'duel' && outcome === 'lost') save.stats.duelsLost += 1;
  if (kind === 'skirmish' && outcome === 'won') save.stats.skirmishesWon += 1;
  if (kind === 'skirmish' && outcome === 'lost') save.stats.skirmishesLost += 1;
  persist();
}

/** Leaves the cockpit for the menu. A duel abandoned mid-fight counts as a flight, not a win or a loss. */
function endFlight(): void {
  if (flying) bankFlight('none');
  flying = false;
  if (link) {
    link.close();
    link = null;
  }
  mode = 'ai';
  setPaused(false);
  resultShownIn = -1;
  xrResult = null;
  $('result').hidden = true;
  document.body.classList.remove('in-flight');
  renderMenu();
}

/** An Academy lesson is over (done or failed): record it and offer the next one or a retry. */
function showLessonResult(run: LessonRun): void {
  flying = false;
  const done = run.complete;
  const l = run.lesson;
  const campaign = game === 'campaign';
  const record = campaign ? save.campaign : save.academy;
  const first = done && !record.includes(l.id);
  const before = unlockedJets();
  if (first) record.push(l.id);
  const bonus = campaign ? 60 : 30;
  if (first) save.pilot.xp += bonus; // before banking, so the level counts it
  bankFlight('none', campaign ? 'campaign' : 'academy');
  const unlock = unlockNote(before);
  const list = courseList();
  const next = list[list.indexOf(l) + 1];
  const word = campaign ? 'MISSION' : 'LESSON';
  $('result-title').textContent = done ? `${word} COMPLETE` : campaign ? 'MISSION FAILED' : 'TRY AGAIN';
  $('result-detail').textContent = (done ? `${l.title}: done.${first ? ` +${bonus} XP.` : ''} ${next ? `Next: ${next.title}.` : campaign ? 'You have finished the Lantern arc.' : 'You have finished the Academy.'}` : `${l.title}: ${run.failure ?? ''}`) + unlock;
  $('result').className = done ? 'win' : 'loss';
  $('again').textContent = done ? (next ? (campaign ? 'Next mission' : 'Next lesson') : 'Fly a Duel') : 'Try again';
  $('again').hidden = false;
  $('result').hidden = false;
  xrResult = { title: done ? `${word} COMPLETE` : 'TRY AGAIN', win: done, hint: done ? (next ? `A: NEXT ${word}    B: LEAVE VR` : 'A: DUEL    B: LEAVE VR') : 'A: TRY AGAIN    B: LEAVE VR' };
  renderAcademy();
  renderCampaign();
}

/** The lesson panel: "Title · 2/4: what to do" and, on a second line, how. */
function lessonLine(run: LessonRun): string {
  const l = run.lesson;
  if (run.complete) return `${l.title} · done\n`;
  const s = l.steps[run.step]!;
  return `${l.title} · ${run.step + 1}/${l.steps.length}: ${s.text}\n${s.how}`;
}

/** "Fight again" / "Next lesson" / "Try again", by what was just flown. */
function again(): void {
  if (guided() && lessonRun) {
    const list = courseList();
    const next = list[list.indexOf(lessonRun.lesson) + 1];
    if (lessonRun.complete) {
      if (next) lessonRun = new LessonRun(next);
      else {
        lessonRun = null;
        startFlight('ai', 'duel');
        return;
      }
    }
    startFlight('ai', game);
    return;
  }
  startFlight('ai');
}

function startLesson(id: string): void {
  const l = lessonById(id);
  if (!l) return;
  lessonRun = new LessonRun(l);
  $('academy').hidden = true;
  startFlight('ai', 'academy');
}

function startMission(id: string): void {
  const m = missionById(id);
  if (!m) return;
  lessonRun = new LessonRun(m);
  $('campaign').hidden = true;
  startFlight('ai', 'campaign');
}

/** The campaign list: done missions ticked, the next one open, the rest locked; tapping one shows its briefing. */
function renderCampaign(): void {
  const list = $('campaign-list');
  list.replaceChildren(
    ...MISSIONS.map((m, i) => {
      const b = document.createElement('button');
      const open = missionOpen(save.campaign, i);
      b.className = 'lesson';
      b.disabled = !open;
      b.textContent = `${save.campaign.includes(m.id) ? '✓ ' : open ? '' : '🔒 '}${i + 1}. ${m.title}: ${m.summary}`;
      b.addEventListener('click', () => {
        $('campaign-brief-title').textContent = `${i + 1}. ${m.title}`;
        $('campaign-brief-text').textContent = m.briefing;
        $('campaign-brief').hidden = false;
        $('campaign-fly').onclick = () => startMission(m.id);
      });
      return b;
    }),
  );
}

function renderAcademy(): void {
  const list = $('academy-list');
  list.replaceChildren(
    ...LESSONS.map((l, i) => {
      const b = document.createElement('button');
      b.className = 'lesson';
      b.textContent = `${save.academy.includes(l.id) ? '✓ ' : ''}${i + 1}. ${l.title}: ${l.summary}`;
      b.addEventListener('click', () => startLesson(l.id));
      return b;
    }),
  );
}

/** The duel is over: bank it and show what happened. */
function showResult(): void {
  if (guided() && lessonRun) {
    showLessonResult(lessonRun);
    return;
  }
  const r = duel.result;
  if (!r) return;
  flying = false;
  const won = r.winner === my;
  const lost = r.winner === op || (r.winner === null && r.reason !== 'timeout');
  const foe = mode === 'ai' ? ENEMY_JET : my === 'a' ? `friend's ${ENEMY_JET}` : `friend's ${PLAYER_JET}`;
  const before = unlockedJets();
  bankFlight(won ? 'won' : lost ? 'lost' : 'none', duel.kind);
  const unlock = unlockNote(before);
  const secs = Math.round(r.time);
  const weapon = r.reason === 'missile' ? 'with a missile' : 'with the gun';
  let title: string;
  let detail: string;
  if (duel.kind === 'skirmish') {
    const downed = duel.drones.filter((dr) => dr.side === op && !entity(duel, dr.id)).length + (isAlive(duel[op]) ? 0 : 1);
    const total = duel.drones.filter((dr) => dr.side === op).length + 1;
    title = won ? 'SQUADRON DOWN' : r.reason === 'crash' && r.winner === op ? 'CRASHED' : 'SHOT DOWN';
    detail = `${downed} of ${total} enemy aircraft down in ${secs} s.`;
  } else if (won) {
    title = 'VICTORY';
    detail = r.reason === 'crash' ? `The ${foe} flew into the sea after ${secs} s.` : `The ${foe} is down, ${weapon}, in ${secs} s.`;
  } else if (r.winner === op) {
    title = r.reason === 'crash' ? 'CRASHED' : 'SHOT DOWN';
    detail = r.reason === 'crash' ? `You flew into the sea after ${secs} s.` : `The ${foe} got you ${weapon} after ${secs} s.`;
  } else {
    title = 'DRAW';
    detail = `Both jets went down after ${secs} s.`;
  }
  $('result-title').textContent = title;
  $('result-detail').textContent = `${detail} Record: ${save.stats.duelsWon} won, ${save.stats.duelsLost} lost.${unlock}`;
  $('result').className = won ? 'win' : 'loss';
  $('again').hidden = mode !== 'ai'; // a rematch with a friend needs new codes
  $('again').textContent = 'Fight again';
  xrResult = { title, win: won, hint: mode === 'ai' ? 'A: FLY AGAIN    B: LEAVE VR' : 'B: LEAVE VR' };
  $('result').hidden = false;
}

function startFlight(m: Mode = 'ai', g: Game = m === 'ai' ? game : 'duel'): void {
  game = g;
  if (guided()) lessonRun = new LessonRun(lessonRun!.lesson); // a fresh try
  radioPlayed = new Set();
  radioLeft = 0;
  world.setNight(game === 'campaign' && !!(lessonRun?.lesson as Mission | undefined)?.night);
  lessonEvents = [];
  lessonShown = '';
  audio.start(); // always from a click or key press, as browsers require
  mode = m;
  my = m === 'guest' ? 'b' : 'a';
  op = my === 'a' ? 'b' : 'a';
  const seed = save.stats.flights + 1; // a different (but reproducible) fight each time
  duel = m === 'ai' ? newDuel(seed) : newP2PDuel();
  remoteCmd = { input: { pitch: 0, roll: 0, throttle: 0.6 }, fire: false };
  netClock = 0;
  ai = new Bot(seed, BOT_SKILLS[save.settings.difficulty]);
  resultShownIn = -1;
  xrResult = null;
  $('result').hidden = true;
  world.setBogeyVisible(true);
  head = centeredHead();
  controls.resetView();
  if (guided() && lessonRun?.lesson.radarOff) controls.radarOn = false;
  // Campaign missions set how well the enemy flies (the Trainee setting keeps everything at Trainee).
  if (game === 'campaign' && lessonRun) ai = new Bot(seed, BOT_SKILLS[save.settings.difficulty === 'trainee' ? 'trainee' : (lessonRun.lesson as Mission).skill]);
  gyro.recenter(); // the grip at the start is "stick centred"
  aimAz = pathAttitude(duel[my].state).heading;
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
  $('pilot').textContent = `${save.pilot.callsign} · level ${save.pilot.level} · ${save.stats.flights} flights · duels ${save.stats.duelsWon}–${save.stats.duelsLost} · skirmishes ${save.stats.skirmishesWon}–${save.stats.skirmishesLost} · Academy ${save.academy.length}/${LESSONS.length} · campaign ${save.campaign.length}/${MISSIONS.length}`;
  $('fly').textContent = `Duel · ${DIFFICULTY_LABEL[save.settings.difficulty]} · ${AIRCRAFT[playerJet()].name}`;
  const sq = SQUADRON[save.settings.difficulty];
  $('skirmish').textContent = `Skirmish · ${1 + sq.jetsB} jets, ${sq.dronesB} drone${sq.dronesB === 1 ? '' : 's'}`;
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
  adoptSave(importText(await file.text()), 'file');
}

/** Replaces the progress in this browser with an imported save, after the player confirms. True if taken. */
function adoptSave(r: LoadResult, what: 'file' | 'code'): boolean {
  if (!r.ok) {
    alert(r.reason === 'future' ? 'This save comes from a newer version. Update the game first.' : what === 'file' ? 'This file is not a Sixth Sky save.' : 'This is not a Sixth Sky save code (or it was cut short).');
    return false;
  }
  if (!confirm(`Replace your progress with this save (${r.save.pilot.callsign}, level ${r.save.pilot.level})?`)) return false;
  save = r.save;
  saves.replace(save);
  applySettings();
  renderMenu();
  return true;
}

/** Move to another device (FR-24): show this save as a QR code of a link, and its code to copy. */
async function openTransfer(): Promise<void> {
  const code = await saveToCode(save);
  const link = saveLink(location.href, code);
  $<HTMLImageElement>('transfer-qr').src = qrDataUrl(link);
  $<HTMLTextAreaElement>('transfer-code').value = link;
  $<HTMLTextAreaElement>('transfer-input').value = '';
  $('transfer-status').textContent = '';
  save.stats.lastExportAt = new Date().toISOString(); // a copy now exists elsewhere: no export reminder for a while
  persist();
  renderMenu();
  $('transfer').hidden = false;
}

async function loadTransferCode(text: string): Promise<boolean> {
  const code = codeFromText(text);
  if (!code) {
    $('transfer-status').textContent = 'Paste a code or link that contains "#save=SX".';
    return false;
  }
  const ok = adoptSave(await codeToSave(code), 'code');
  if (ok) $('transfer').hidden = true;
  return ok;
}

/** Opened from a save QR code / link: offer to load it, then clear it from the address bar. */
async function importFromLink(): Promise<void> {
  const code = codeFromText(location.hash);
  if (!code) return;
  history.replaceState(null, '', location.pathname + location.search);
  adoptSave(await codeToSave(code), 'code');
}

let lastFrameMs = 0;

function frame(now: number): void {
  lastFrameMs = now - last;
  const dt = Math.max(0, Math.min(0.1, (now - last) / 1000));
  last = now;
  let scoredHit = false;
  let tookHit = false;
  // VR controllers: read once a frame. Between fights, A flies again (against the AI) and B leaves VR.
  const pads = xr.presenting ? xr.pads() : null;
  xrNow = pads ? xrPads.read(pads.left, pads.right, dt) : null;
  controls.xr = flying ? xrNow : null;
  if (xrNow && !flying) {
    if (xrNow.confirm && (mode === 'ai' || !xrResult)) again();
    else if (xrNow.back) {
      endFlight();
      xr.exit();
    }
  }
  // Against the bot, pause freezes the fight; with a friend the shared fight goes on.
  if (flying && (!paused || mode !== 'ai')) {
    const scale = xr.presenting ? null : governor.sample(lastFrameMs); // VR: the headset paces frames, foveation saves fill
    if (scale !== null) {
      world.setRenderScale(scale);
      resize();
    }
    const input = controls.update(dt, gyro.read());
    // Mouse aim: the mouse moves a world-fixed aim point and the jet flies its nose there (keys override).
    const move = controls.takeAim();
    if (save.settings.mouseAim && !xr.presenting) {
      aimAz += move.yaw;
      aimEl = Math.max(-1.45, Math.min(1.45, aimEl + move.pitch));
      const aimDir = aimDirOf();
      const losRate = lastAimDir ? Math.acos(Math.min(1, aimDir.x * lastAimDir.x + aimDir.y * lastAimDir.y + aimDir.z * lastAimDir.z)) / Math.max(dt, 1e-3) : 0;
      lastAimDir = aimDir;
      if (!controls.manualActive) Object.assign(input, steerNose(duel[my].state, duel[my].airframe, aimDir, losRate, input.assist ?? 'assisted'));
    }
    // The missile seeker follows the helmet when the pilot looks away from the nose (off-boresight shots).
    // In VR the seeker follows where the player's own head points.
    const cue = xr.presenting ? world.viewDirection() : Math.abs(head.yaw) + Math.abs(head.pitch) > 0.05 ? lookDirection(duel[my].state, head) : undefined;
    const order = controls.takeDroneOrder() ?? (xrNow?.nextOrder ? nextDroneOrder(duel.orders[my].order) : xrNow?.prevOrder ? prevDroneOrder(duel.orders[my].order) : null);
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
      droneWeaponsFree: toggle ? !duel.orders[my].weaponsFree : undefined,
    };
    if (mode === 'guest') {
      // The guest does not run the fight: it sends its controls and draws the host's snapshots.
      guestPending.fireMissile ||= !!player.fireMissile;
      guestPending.fireRadarMissile ||= !!player.fireRadarMissile;
      netClock += dt;
      if (netClock >= NET_TICK && link) {
        netClock = 0;
        link.send({ t: 'cmd', c: { ...player, fireMissile: guestPending.fireMissile, fireRadarMissile: guestPending.fireRadarMissile } });
        guestPending.fireMissile = guestPending.fireRadarMissile = false;
      }
      if (netHits.scored) scoredHit = true;
      if (netHits.took) tookHit = true;
      netHits.scored = netHits.took = false;
    } else {
      acc += dt;
      while (acc >= STEP) {
        // The other side: the friend's latest controls, or the bot fighting whichever of our aircraft it chose.
        const scripted = (game === 'academy' || game === 'campaign') && lessonRun?.lesson.enemy;
        const other = mode === 'host' ? remoteCmd : scripted ? scripted(duel) : ai.decide(duel[op], entity(duel, duel[op].targetId) ?? duel[my], STEP, pilotContext(duel, op));
        stepDuel(duel, player, other, STEP);
        if (guided() && lessonRun) {
          lessonEvents.push(...duel.events);
          lessonRun.lesson.script?.(duel);
        }
        if (mode === 'host') {
          remoteCmd = { ...remoteCmd, fireMissile: false, fireRadarMissile: false };
          hostEvents.push(...duel.events);
        }
        // After the kill the fight is frozen; a surviving player keeps flying until the result screen.
        if (duel.result && isAlive(duel[my])) duel[my].state = step(duel[my].state, input, STEP, duel[my].airframe);
        player.fireMissile = false; // one launch per press
        player.fireRadarMissile = false;
        player.droneOrder = undefined;
        player.droneWeaponsFree = undefined;
        for (const e of duel.events) {
          if (e.type === 'drone-down') {
            const dr = duel.drones.find((x) => x.id === e.id);
            if (dr) world.explode(dr.f.state);
            if (e.side !== my) scoredHit = true;
          }
          if (e.type === 'gun-hit' || e.type === 'missile-hit') {
            if (e.by === my) scoredHit = true;
            else tookHit = true;
          }
          if (e.type === 'kill') {
            const dead = e.by === my ? duel[op] : duel[my];
            world.explode(dead.state);
            if (e.by === my) world.setBogeyVisible(false);
          }
        }
        acc -= STEP;
      }
      if (mode === 'host' && link) {
        netClock += dt;
        if (netClock >= NET_TICK) {
          netClock = 0;
          link.send({ t: 'snap', s: { ...snapshotOf(duel), events: hostEvents } });
          hostEvents = [];
        }
      }
    }
    flightSeconds += dt;
    if (guided() && lessonRun) {
      lessonRun.check({ d: duel, padlock: controls.padlock, events: lessonEvents });
      lessonEvents = [];
      if (duel.result && !lessonRun.complete && !lessonRun.failure) lessonRun.failure = duel.result.winner === my ? 'He went down before the lesson was done.' : 'You went down.';
      if ((lessonRun.complete || lessonRun.failure) && resultShownIn < 0) resultShownIn = 1;
    }
    if (duel.result && resultShownIn < 0) resultShownIn = 1.5; // let the fireball play first
  }
  if (resultShownIn >= 0 && (!paused || mode !== 'ai')) {
    resultShownIn -= dt;
    if (resultShownIn < 0 && flying) showResult();
  }

  const flight = duel[my].state;
  world.update(flight);
  world.setBogey(duel[op].state);
  world.setMissiles(duel.missiles);
  world.setFlares(duel.flares);
  world.setDrones(duel.drones.map((dr) => (entity(duel, dr.id) ? { state: dr.f.state, enemy: dr.side !== my, jet: !!dr.jet } : null)));
  world.tickEffects(dt);

  // The head is separate from the airframe: padlock chases the bogey, free look offsets it by hand.
  const padlockOn = controls.padlock && flying;
  // You can only look at what you have found: padlock needs a track, and aims at the estimate.
  // The player's current target: the enemy jet or one of its drones, whichever the sensors hold best.
  const tgt = entity(duel, duel[my].targetId) ?? duel[op];
  const tgtAlive = tgt.health > 0 && !tgt.state.crashed;
  const level = trackLevel(duel[my].track);
  const known = tgtAlive && (level === 'tracked' || level === 'weapons');
  const toBogey = padlockOn && known ? anglesToward(directionInBody(flight, world.directionTo(duel[my].track.pos))) : null;
  const moved = updateHead(head, { padlock: toBogey, look: controls.takeLook(), looking: controls.looking }, dt);
  // In VR the headset is the head: the head group stays centred and the headset pose turns the camera.
  head = xr.presenting ? centeredHead() : moved.head;
  // Under G the head is pushed down; hard manoeuvres and buffet near the stall shake it a little
  // (smooth, deterministic wobble; switched off with reduced motion).
  const g = flight.gLoad;
  shakeTime += dt;
  const shakeAmp = save.settings.reducedMotion || !flying || xr.presenting ? 0 : Math.max(0, g - 6) * 0.0012 + (flight.stalled ? 0.004 : 0);
  const shake = { yaw: shakeAmp * Math.sin(shakeTime * 37), pitch: shakeAmp * Math.sin(shakeTime * 53 + 1) };
  world.setHead(head, save.settings.reducedMotion || xr.presenting ? 0 : Math.min(0.08, Math.max(0, g - 1) * 0.01), shake);
  audio.update(g, isConscious(duel[my].body), flying && !paused);
  const padlockStatus: PadlockStatus = !padlockOn ? 'off' : !known || !moved.padlockInLimits ? 'out' : 'locked';
  padlockBtn.classList.toggle('on', controls.padlockLatched);

  const w = window.innerWidth;
  const h = window.innerHeight;
  const est = known ? world.pointOnScreen(duel[my].track.pos, w, h) : null;
  const bogey = est ? { x: est.x, y: est.y, dist: est.dist } : null;
  const vague = tgtAlive && level === 'suspected' ? world.pointOnScreen(duel[my].track.pos, w, h, trackErrorRadius(duel[my].track, 1000)) : null;
  if (vague) vague.radiusPx = world.pointOnScreen(duel[my].track.pos, w, h, trackErrorRadius(duel[my].track, vague.dist))?.radiusPx ?? 40;
  const inGunRange = bogey !== null && bogey.dist < GUN.range * 1.6;
  hud.update(
    {
      flight,
      throttle: controls.state.throttle,
      assist: save.settings.assist,
      bogey: bogey && { ...bogey, health: tgt.health },
      fpm: world.pathOnScreen(w, h),
      padlock: padlockStatus,
      pipper: inGunRange ? world.dirOnScreen(pipperDirection(flight, tgt.state), w, h) : null,
      health: duel[my].health,
      ammo: duel[my].ammo,
      missiles: duel[my].missiles,
      flares: duel[my].flares,
      chaff: duel[my].chaff,
      radarMissiles: duel[my].radarMissiles,
      trackRange: level !== 'none' ? Math.hypot(duel[my].track.pos.x - flight.x, duel[my].track.pos.y - flight.y, duel[my].track.pos.z - flight.z) : null,
      mrmInRange:
        tgtAlive &&
        duel[my].radarOn &&
        level === 'weapons' &&
        duel[my].radarMissiles > 0 &&
        Math.hypot(duel[my].track.pos.x - flight.x, duel[my].track.pos.y - flight.y, duel[my].track.pos.z - flight.z) <= launchZone(flight, duel[my].track.pos, duel[my].track.vel).rmax,
      seeker: hasLock(duel[my]) ? 'locked' : duel[my].lockTime > 0 ? 'tracking' : 'none',
      missileWarning: flying && pilotContext(duel, my).incoming.length > 0,
      scoredHit,
      tookHit,
      vision: visionOf(duel[my].body),
      aim: save.settings.mouseAim && flying ? world.dirOnScreen(aimDirOf(), w, h) : null,
      threatArrow: flying && tgtAlive && level !== 'none' ? world.edgeArrow(world.directionTo(duel[my].track.pos), w, h) : null,
      contact: vague ? { x: vague.x, y: vague.y, radiusPx: vague.radiusPx } : null,
      track: tgtAlive ? level : 'none',
      targetIsDrone: !!duel.drones.find((dr) => dr.id === duel[my].targetId && !dr.jet),
      enemiesLeft: duel.kind === 'skirmish' ? enemiesOf(duel, my).filter((id) => id === op || duel.drones.some((dr) => dr.id === id && dr.jet)).length - (isAlive(duel[op]) ? 0 : 1) : null,
      zone: tgtAlive && level !== 'none' && duel[my].radarMissiles > 0 ? launchZone(flight, duel[my].track.pos, duel[my].track.vel) : null,
      radarOn: duel[my].radarOn,
      spiked: flying && !!pilotContext(duel, my).spiked,
      drones: flying && duel.drones.some((dr) => dr.side === my)
        ? {
            marks: duel.drones.filter((dr) => dr.side === my).map((dr) => (entity(duel, dr.id) ? world.pointOnScreen(dr.f.state, w, h) : null)),
            alive: duel.drones.filter((dr) => dr.side === my && entity(duel, dr.id)).length,
            order: duel.orders[my].order,
            weaponsFree: duel.orders[my].weaponsFree,
          }
        : null,
    },
    dt,
  );
  // Academy: the current step on the HUD (only rewritten when it changes).
  // Campaign radio: one line at a time, about seven seconds each.
  if (game === 'campaign' && lessonRun && flying) {
    const due = radioDue(lessonRun.lesson as Mission, duel.t, lessonRun.step, radioPlayed);
    const line = due[due.length - 1];
    if (line) {
      $('radio').textContent = `${line.from}: ${line.text}`;
      radioLeft = 7;
    }
  }
  radioLeft = Math.max(0, radioLeft - dt);
  $('radio').hidden = radioLeft <= 0 || !flying;
  const lessonText = guided() && flying ? lessonLine(lessonRun!) : '';
  if (lessonText !== lessonShown) {
    lessonShown = lessonText;
    $('lesson').hidden = !lessonText;
    document.body.classList.toggle('guided', !!lessonText);
    const [what, how] = lessonText.split('\n');
    $('lesson-step').textContent = what ?? '';
    $('lesson-how').textContent = how ?? '';
  }
  // The cockpit's large display and moving stick and throttle (stage 1c cockpit).
  const me = duel[my];
  const items: SituationItem[] = [];
  // Every enemy contact the sensors hold (the jet and its drones), not just the current target.
  for (const id of enemiesOf(duel, my)) {
    const tr = id === me.targetId ? me.track : me.tracks[id];
    const lv = tr ? trackLevel(tr) : 'none';
    if (tr && lv !== 'none') items.push({ kind: 'enemy', pos: tr.pos, level: lv });
  }
  for (const dr of duel.drones) if (dr.side === my && entity(duel, dr.id)) items.push({ kind: 'drone', pos: dr.f.state });
  for (const m of duel.missiles) if (!m.done) items.push({ kind: m.owner === my ? 'missile-out' : 'missile-in', pos: m });
  const vis = visionOf(me.body);
  world.cockpit.update(
    {
      stick: { pitch: controls.state.pitch, roll: controls.state.roll },
      throttle: controls.state.throttle,
      speedKt: flight.speed * 1.94384,
      altFt: flight.y * 3.28084,
      g: flight.gLoad,
      alphaDeg: (flight.alpha * 180) / Math.PI,
      health: me.health,
      gun: me.ammo,
      msl: me.missiles,
      mrm: me.radarMissiles,
      flr: me.flares,
      chf: me.chaff,
      radarOn: me.radarOn,
      track: { none: 'NO CONTACT', suspected: 'SUSP', tracked: 'TRK', weapons: 'WPN' }[tgtAlive ? level : 'none'],
      rangeKm: level !== 'none' && tgtAlive ? Math.hypot(me.track.pos.x - flight.x, me.track.pos.y - flight.y, me.track.pos.z - flight.z) / 1000 : null,
      wingmen: duel.drones.some((dr) => dr.side === my) ? `${duel.drones.filter((dr) => dr.side === my && entity(duel, dr.id)).length} WISP ${duel.orders[my].order.toUpperCase()} ${duel.orders[my].weaponsFree ? 'FREE' : 'HOLD'}` : null,
      picture: situationPicture(flight, items, 40000),
      pictureRangeKm: 40,
      alert: pilotContext(duel, my).incoming.length > 0 ? 'MISSILE' : flight.stalled ? 'STALL' : vis.warning ? 'G-LOC RISK' : pilotContext(duel, my).spiked ? 'SPIKE' : null,
    },
    dt,
  );
  if (xr.presenting) updateXrHud(flight, tgt, level, inGunRange, scoredHit, tookHit, dt);
  world.render();
}

/** The VR helmet display, target marker, controller buzz and vision fade (VR mode). */
function updateXrHud(flight: FlightState, tgt: Fighter, level: ReturnType<typeof trackLevel>, inGunRange: boolean, scoredHit: boolean, tookHit: boolean, dt: number): void {
  const me = duel[my];
  const ctx = pilotContext(duel, my);
  const alive = tgt.health > 0 && !tgt.state.crashed;
  const range = Math.hypot(me.track.pos.x - flight.x, me.track.pos.y - flight.y, me.track.pos.z - flight.z);
  const seeker = hasLock(me) ? 'locked' : me.lockTime > 0 ? 'tracking' : 'none';
  if (seeker === 'locked' && lastSeeker !== 'locked') xr.pulse('right', 0.3, 40);
  lastSeeker = seeker;
  if (scoredHit) xr.pulse('right', 0.6, 60);
  if (tookHit) {
    xr.pulse('left', 1, 150);
    xr.pulse('right', 1, 150);
  }
  const vis = visionOf(me.body);
  const shown = level !== 'none' && alive;
  xr.update(
    {
      speedKt: flight.speed * 1.94384,
      altFt: flight.y * 3.28084,
      g: flight.gLoad,
      alphaDeg: (flight.alpha * 180) / Math.PI,
      throttle: controls.state.throttle,
      gun: me.ammo,
      msl: me.missiles,
      mrm: me.radarMissiles,
      cm: me.flares + me.chaff,
      radarOn: me.radarOn,
      track: { none: 'NO CONTACT', suspected: 'SUSP', tracked: 'TRK', weapons: 'WPN' }[shown ? level : 'none'],
      rangeKm: shown ? range / 1000 : null,
      seeker,
      mrmInRange: alive && me.radarOn && level === 'weapons' && me.radarMissiles > 0 && range <= launchZone(flight, me.track.pos, me.track.vel).rmax,
      inNez: alive && me.radarOn && level === 'weapons' && me.radarMissiles > 0 && range <= launchZone(flight, me.track.pos, me.track.vel).nez,
      alert: !flying ? null : ctx.incoming.length > 0 ? 'MISSILE' : flight.stalled ? 'STALL' : vis.warning ? 'G-LOC RISK' : ctx.spiked ? 'SPIKE' : null,
      hit: scoredHit,
      lesson: guided() && lessonRun && flying && !lessonRun.complete ? lessonRun.lesson.steps[lessonRun.step]!.text.toUpperCase() : null,
      wingmen: duel.drones.some((dr) => dr.side === my) ? `${duel.drones.filter((dr) => dr.side === my && entity(duel, dr.id)).length} WISP ${duel.orders[my].order.toUpperCase()} ${duel.orders[my].weaponsFree ? 'FREE' : 'HOLD'}` : null,
      grabbing: !!xrNow?.grabbing,
      result: flying ? null : xrResult ?? { title: 'SIXTH SKY', win: true, hint: 'A: DUEL    B: LEAVE VR' },
      marker: shown ? { dir: world.directionTo(me.track.pos), level, spreadRad: trackErrorRadius(me.track, range) / Math.max(range, 1) } : null,
      pipper: inGunRange && flying ? pipperDirection(flight, tgt.state) : null,
      vision: save.settings.reducedMotion ? { grey: vis.grey * 0.5, black: vis.black, red: vis.red * 0.5 } : { grey: vis.grey, black: vis.black, red: vis.red },
    },
    dt,
  );
}

/** Puts the player in the headset (from a click, as browsers require); starts a duel against the AI unless one is on. */
async function enterVr(): Promise<void> {
  if (!(await xr.enter(save.settings.quality === 'low'))) {
    alert('VR could not start on this device.');
    return;
  }
  if (!flying) startFlight('ai');
}
xr.onEnd = () => {
  if (flying && mode === 'ai') setPaused(true);
  resize();
};
xr.onVisible = (visible) => {
  // The headset's system menu hides the game: the fight against the AI waits (a friend's fight goes on).
  if (flying && mode === 'ai') setPaused(!visible);
};
void XrView.supported().then((ok) => {
  $('fly-vr').hidden = !ok;
  document.body.classList.toggle('xr-ok', ok);
});

/** Freezes or resumes the fight. The simulation does not advance while paused. */
function setPaused(p: boolean): void {
  paused = p && flying;
  $('paused').hidden = !paused;
  last = performance.now();
  acc = 0;
}

/** The jet list in Settings: locked jets are disabled and say how to unlock them. */
function renderJetChoice(): void {
  const sel = $<HTMLSelectElement>('jet-select');
  sel.replaceChildren(
    ...JET_IDS.map((id) => {
      const o = document.createElement('option');
      const open = jetUnlocked(save, id);
      o.value = id;
      o.disabled = !open;
      o.textContent = `${AIRCRAFT[id].name}: ${AIRCRAFT[id].role}${open ? '' : ` (locked: ${UNLOCK_RULES[id]})`}`;
      return o;
    }),
  );
  for (const id of JET_IDS) if (jetUnlocked(save, id) && !save.unlocks.includes(id)) save.unlocks.push(id);
}

function openSettings(): void {
  renderJetChoice();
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
$('fly').addEventListener('click', () => startFlight('ai', 'duel'));
$('skirmish').addEventListener('click', () => startFlight('ai', 'skirmish'));
$('fly-vr').addEventListener('click', () => void enterVr());
$('vr').addEventListener('click', () => void enterVr());
$('pause').addEventListener('click', () => setPaused(true));
$('resume').addEventListener('click', () => setPaused(false));
$('quit').addEventListener('click', endFlight);
$('open-settings').addEventListener('click', openSettings);
$('pause-settings').addEventListener('click', openSettings);
$('close-settings').addEventListener('click', () => ($('settings').hidden = true));
$<HTMLFormElement>('settings-form').addEventListener('change', (e) => void onSettingChange(e.target as HTMLInputElement | HTMLSelectElement));
// ---- Duel a friend (FR-14) ----
const p2pStatus = (text: string) => ($('p2p-status').textContent = text);

function qrDataUrl(text: string): string {
  const q = qrcode(0, 'L');
  q.addData(text);
  q.make();
  return q.createDataURL(4, 8);
}

async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    p2pStatus('Copied.');
  } catch {
    p2pStatus('Copy did not work here: select the code and copy it by hand.');
  }
}

/** Messages from the friend, for both roles. */
function wireLink(l: PeerLink, role: 'host' | 'guest'): void {
  link = l;
  l.onState = (s) => {
    if (s === 'open') {
      p2pStatus('Connected. Checking versions...');
      if (role === 'guest') l.send({ t: 'hello', build: APP_BUILD });
    }
    if (s === 'closed' && link === l) {
      if (flying && mode !== 'ai') {
        endFlight();
        alert('The connection to your friend was lost.');
      } else p2pStatus('Not connected.');
    }
  };
  l.onMessage = (m) => {
    if (m.t === 'hello') {
      if (role === 'host') {
        const ok = m.build === APP_BUILD;
        l.send({ t: 'hello', build: APP_BUILD, ok });
        if (!ok) return p2pStatus('Your friend runs a different version of the game: both of you, reload to update, then try again.');
        $('p2p').hidden = true;
        startFlight('host');
      } else {
        if (!m.ok || m.build !== APP_BUILD) return p2pStatus('The host runs a different version of the game: both of you, reload to update, then try again.');
        $('p2p').hidden = true;
        startFlight('guest');
      }
    } else if (m.t === 'cmd' && role === 'host') {
      // Keep one-shot presses (missile launches) until the fight has used them.
      remoteCmd = { ...m.c, fireMissile: m.c.fireMissile || remoteCmd.fireMissile, fireRadarMissile: m.c.fireRadarMissile || remoteCmd.fireRadarMissile };
    } else if (m.t === 'snap' && role === 'guest') {
      applySnapshot(duel, m.s);
      for (const e of m.s.events) {
        if (e.type === 'gun-hit' || e.type === 'missile-hit') {
          if (e.by === my) netHits.scored = true;
          else netHits.took = true;
        }
        if (e.type === 'kill') {
          world.explode((e.by === my ? duel[op] : duel[my]).state);
          if (e.by === my) world.setBogeyVisible(false);
        }
      }
    } else if (m.t === 'bye') {
      l.close();
    }
  };
}

function resetP2P(): void {
  link?.close();
  link = null;
  for (const id of ['p2p-host-box', 'p2p-join-box', 'p2p-reply-box', 'p2p-video']) $(id).hidden = true;
  $('p2p-choose').hidden = false;
  $<HTMLTextAreaElement>('p2p-host-reply').value = '';
  $<HTMLTextAreaElement>('p2p-join-code').value = '';
  $('p2p-scan').hidden = !('BarcodeDetector' in window);
  p2pStatus('');
}

$('open-p2p').addEventListener('click', () => {
  resetP2P();
  $('p2p').hidden = false;
});
$('p2p-close').addEventListener('click', () => {
  resetP2P();
  $('p2p').hidden = true;
});
$('p2p-host').addEventListener('click', async () => {
  $('p2p-choose').hidden = true;
  p2pStatus('Making the invite...');
  try {
    const { link: l, code } = await PeerLink.host();
    wireLink(l, 'host');
    $<HTMLTextAreaElement>('p2p-host-code').value = code;
    $<HTMLImageElement>('p2p-host-qr').src = qrDataUrl(code);
    $('p2p-host-box').hidden = false;
    p2pStatus('Waiting for the reply code.');
  } catch {
    p2pStatus('This browser cannot open a direct connection (WebRTC).');
  }
});
$('p2p-copy-host').addEventListener('click', () => void copyText($<HTMLTextAreaElement>('p2p-host-code').value));
$('p2p-connect').addEventListener('click', async () => {
  if (!link) return;
  const ok = await link.accept($<HTMLTextAreaElement>('p2p-host-reply').value);
  p2pStatus(ok ? 'Connecting...' : 'That is not a reply code. It starts with S6 and comes from your friend.');
});
$('p2p-join').addEventListener('click', () => {
  $('p2p-choose').hidden = true;
  $('p2p-join-box').hidden = false;
});
$('p2p-make-reply').addEventListener('click', async () => {
  p2pStatus('Making your reply...');
  const r = await PeerLink.join($<HTMLTextAreaElement>('p2p-join-code').value).catch(() => null);
  if (!r) return p2pStatus('That is not an invite code. It starts with S6 and comes from the host.');
  wireLink(r.link, 'guest');
  $<HTMLTextAreaElement>('p2p-join-reply').value = r.code;
  $<HTMLImageElement>('p2p-join-qr').src = qrDataUrl(r.code);
  $('p2p-reply-box').hidden = false;
  p2pStatus('Send the reply to the host, then wait: the fight starts when the host connects.');
});
$('p2p-copy-join').addEventListener('click', () => void copyText($<HTMLTextAreaElement>('p2p-join-reply').value));
// Scan a QR code with the camera where the browser can read barcodes (e.g. Chrome on Android).
$('p2p-scan').addEventListener('click', async () => {
  const video = $<HTMLVideoElement>('p2p-video');
  try {
    const Detector = (window as unknown as { BarcodeDetector: new (o: { formats: string[] }) => { detect(v: HTMLVideoElement): Promise<{ rawValue: string }[]> } }).BarcodeDetector;
    const detector = new Detector({ formats: ['qr_code'] });
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    video.srcObject = stream;
    video.hidden = false;
    await video.play();
    const stop = () => {
      stream.getTracks().forEach((tr) => tr.stop());
      video.hidden = true;
    };
    const look = async () => {
      if (video.hidden) return;
      const codes = await detector.detect(video).catch(() => []);
      const hit = codes.find((c) => c.rawValue.startsWith('S6'));
      if (hit) {
        $<HTMLTextAreaElement>('p2p-join-code').value = hit.rawValue;
        stop();
        p2pStatus('Invite scanned. Make your reply.');
      } else setTimeout(() => void look(), 300);
    };
    void look();
  } catch {
    p2pStatus('The camera is not available: paste the code instead.');
  }
});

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
$('again').addEventListener('click', again);
$('open-transfer').addEventListener('click', () => void openTransfer());
$('transfer-close').addEventListener('click', () => ($('transfer').hidden = true));
$('transfer-copy').addEventListener('click', () => void copyText($<HTMLTextAreaElement>('transfer-code').value));
$('transfer-load').addEventListener('click', () => void loadTransferCode($<HTMLTextAreaElement>('transfer-input').value));
$('open-campaign').addEventListener('click', () => {
  renderCampaign();
  $('campaign-brief').hidden = true;
  $('campaign').hidden = false;
});
$('campaign-close').addEventListener('click', () => ($('campaign').hidden = true));
$('open-academy').addEventListener('click', () => {
  renderAcademy();
  $('academy').hidden = false;
});
$('academy-close').addEventListener('click', () => ($('academy').hidden = true));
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
    if (flying && mode === 'ai') setPaused(true);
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
(window as unknown as { __sixthskyStats?: () => unknown }).__sixthskyStats = () => ({ ...world.stats(), frameMs: lastFrameMs, vr: xr.presenting, flying, ammo: duel[my].ammo, throttle: controls.state.throttle, roll: controls.state.roll, pitch: controls.state.pitch, radarOn: duel[my].radarOn });

applySettings();
resize();
renderMenu();
void importFromLink();
// The renderer's loop (not requestAnimationFrame) keeps running inside a VR session.
world.renderer.setAnimationLoop(frame);
