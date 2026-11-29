import { attitude, type AssistLevel, type FlightState } from '../flight/model';
import type { Vision } from '../flight/pilot';
import { DRONE_NAME, ENEMY_DRONE_NAME } from '../content/aircraft';

const KNOTS = 1.94384;
const FEET = 3.28084;
/** off: head free; locked: head is on the threat; out: threat is beyond the neck's reach (e.g. behind the jet). */
export type PadlockStatus = 'off' | 'locked' | 'out';

const ASSIST_LABEL: Record<AssistLevel, string> = { assisted: 'ASSIST', standard: 'STD', manual: 'MANUAL' };

type ScreenPoint = { x: number; y: number };

/** Everything the helmet display shows in one frame. */
export interface HudFrame {
  flight: FlightState;
  throttle: number;
  assist: AssistLevel;
  /** Target box position, range (m) and the enemy's remaining health; null when off screen. */
  bogey: (ScreenPoint & { dist: number; health: number }) | null;
  fpm: ScreenPoint | null;
  padlock: PadlockStatus;
  /** Lead-computing gun pipper, shown inside gun range; null otherwise. */
  pipper: ScreenPoint | null;
  health: number;
  ammo: number;
  missiles: number;
  radarMissiles: number;
  flares: number;
  chaff: number;
  /** Estimated range to the enemy (m) when there is a track, for the radar-missile envelope cue. */
  trackRange: number | null;
  /** True inside the radar missile's launch range with a weapons-quality track and the radar on. */
  mrmInRange: boolean;
  /** Skirmish: enemy jets still flying (null in a Duel). */
  enemiesLeft?: number | null;
  /** True when the current target is an enemy drone, not the enemy jet. */
  targetIsDrone?: boolean;
  /** Radar missile launch zone against the current target (m), with its range; null when not shown. */
  zone?: { rmax: number; nez: number; range: number } | null;
  /** A vague contact (suspected): an uncertainty circle at the estimate, radius in pixels; null otherwise. */
  contact: (ScreenPoint & { radiusPx: number }) | null;
  /** Sensor track on the enemy (FR-05). */
  track: 'none' | 'suspected' | 'tracked' | 'weapons';
  radarOn: boolean;
  /** The enemy's radar is pointed at us. */
  spiked: boolean;
  /** Drone wingmen (FR-07): screen positions (null = off screen or lost), current order and rules of engagement. */
  drones: { marks: ({ x: number; y: number } | null)[]; alive: number; order: string; weaponsFree: boolean } | null;
  /** Missile seeker: 'none', 'tracking' (building a lock) or 'locked'. */
  seeker: 'none' | 'tracking' | 'locked';
  /** An enemy missile is in the air toward us. */
  missileWarning: boolean;
  /** Our rounds hit this frame / we were hit this frame. */
  scoredHit: boolean;
  tookHit: boolean;
  /** What the pilot's eyes can do right now (grey-out, tunnel, blackout, red-out). */
  vision: Vision;
  /** Mouse-aim point on screen (PC instructor mode), or null. */
  aim: ScreenPoint | null;
  /** Arrow at the screen edge toward the enemy when it is out of view, or null. */
  threatArrow: (ScreenPoint & { angle: number }) | null;
}

/** Helmet-display layer drawn as HTML over the canvas: flight data, target box, weapons, warnings, G effects. */
export class Hud {
  private readonly speed = byId('hud-speed');
  private readonly alt = byId('hud-alt');
  private readonly g = byId('hud-g');
  private readonly hdg = byId('hud-hdg');
  private readonly thr = byId('hud-thr');
  private readonly box = byId('hud-box');
  private readonly fpm = byId('hud-fpm');
  private readonly aoa = byId('hud-aoa');
  private readonly mode = byId('hud-assist');
  private readonly warn = byId('hud-warn');
  private readonly padlockLabel = byId('hud-padlock');
  private readonly pipper = byId('hud-pipper');
  private readonly weapons = byId('hud-weapons');
  private readonly hp = byId('hud-hp');
  private readonly mwarn = byId('hud-mwarn');
  private readonly aimMark = byId('hud-aim');
  private readonly contactMark = byId('hud-contact');
  private readonly sensorLine = byId('hud-sensors');
  private readonly zone = byId('hud-zone');
  private readonly spike = byId('hud-spike');
  private readonly wingLine = byId('hud-wingmen');
  private readonly droneMarks: HTMLElement[] = [byId('hud-drone1'), byId('hud-drone2'), byId('hud-drone3')];
  private readonly arrow = byId('hud-arrow');
  private readonly vignette = byId('vignette');
  private readonly blackout = byId('blackout');
  private readonly glocLabel = byId('gloc-label');
  private hitFlash = 0; // frames left of the "hit" flash on the target box
  private damage = 0; // red flash when we are hit, decays
  reducedMotion = false;

  update(f: HudFrame, dt: number): void {
    const s = f.flight;
    this.speed.textContent = `${Math.round(s.speed * KNOTS)}`;
    this.alt.textContent = `${Math.round(s.y * FEET).toLocaleString('en-US')}`;
    this.g.textContent = `${s.gLoad.toFixed(1)} G`;
    this.hdg.textContent = String(Math.round((attitude(s).heading * 180) / Math.PI) % 360).padStart(3, '0');
    this.thr.textContent = f.throttle > 0.95 ? 'AB' : `${Math.round(f.throttle * 100)}%`;
    this.aoa.textContent = `α ${Math.round((s.alpha * 180) / Math.PI)}°`;
    this.mode.textContent = ASSIST_LABEL[f.assist];
    this.warn.hidden = !s.stalled && !f.vision.warning;
    this.warn.textContent = s.stalled ? 'STALL' : 'G-LOC RISK';
    this.padlockLabel.hidden = f.padlock === 'off';
    this.padlockLabel.classList.toggle('out', f.padlock === 'out');
    this.padlockLabel.textContent = f.padlock === 'out' ? 'PADLOCK · TARGET OUT OF VIEW' : 'PADLOCK';

    this.weapons.textContent = `GUN ${f.ammo} · MSL ${f.missiles} · MRM ${f.radarMissiles} · FLR ${f.flares} · CHF ${f.chaff}${f.seeker === 'locked' ? ' · LOCK' : ''}`;
    this.hp.textContent = `HP ${Math.ceil(f.health)}`;
    this.hp.classList.toggle('low', f.health <= 40);
    this.mwarn.hidden = !f.missileWarning;

    place(this.fpm, f.fpm);
    place(this.pipper, f.pipper);
    place(this.aimMark, f.aim);
    if (f.contact) {
      this.contactMark.hidden = false;
      const r = Math.max(18, Math.min(220, f.contact.radiusPx));
      this.contactMark.style.width = this.contactMark.style.height = `${2 * r}px`;
      this.contactMark.style.transform = `translate(${f.contact.x - r}px, ${f.contact.y - r}px)`;
    } else this.contactMark.hidden = true;
    const trackText = (f.targetIsDrone && f.track !== 'none' ? `${ENEMY_DRONE_NAME.toUpperCase()} ` : '') + { none: 'NO CONTACT', suspected: 'SUSP', tracked: 'TRK', weapons: 'WPN' }[f.track];
    const rangeText = f.trackRange !== null && f.track !== 'none' ? ` · ${(f.trackRange / 1000).toFixed(1)} km` : '';
    this.sensorLine.textContent = `RDR ${f.radarOn ? 'ON' : 'OFF'} · ${trackText}${rangeText}${f.mrmInRange ? ' · MRM RNG' : ''}${f.enemiesLeft != null ? ` · ${f.enemiesLeft} JETS LEFT` : ''}`;
    this.sensorLine.classList.toggle('shoot', f.mrmInRange);
    this.spike.hidden = !f.spiked;
    // Launch zone bar: bottom = 0 km, top = 1.3 x Rmax; NEZ thick, Rmax thin, caret at the target's range.
    const z = f.zone;
    this.zone.hidden = !z;
    if (z) {
      const top = z.rmax * 1.3;
      const pct = (m: number) => `${Math.max(0, Math.min(100, (m / top) * 100))}%`;
      const [rmaxBand, nezBand, caret] = Array.from(this.zone.children) as HTMLElement[];
      rmaxBand!.style.bottom = '0';
      rmaxBand!.style.height = pct(z.rmax);
      nezBand!.style.bottom = '0';
      nezBand!.style.height = pct(z.nez);
      caret!.style.bottom = pct(z.range);
      this.zone.classList.toggle('in-nez', z.range <= z.nez);
    }
    if (f.drones) {
      this.wingLine.hidden = false;
      this.wingLine.textContent = f.drones.alive > 0 ? `${DRONE_NAME.toUpperCase()} ×${f.drones.alive} · ${f.drones.order.toUpperCase()} · ${f.drones.weaponsFree ? 'WPN FREE' : 'WPN HOLD'}` : `${DRONE_NAME.toUpperCase()} LOST`;
      this.droneMarks.forEach((el, i) => place(el, f.drones?.marks[i] ?? null));
    } else {
      this.wingLine.hidden = true;
      this.droneMarks.forEach((el) => (el.hidden = true));
    }
    if (f.threatArrow) {
      this.arrow.hidden = false;
      this.arrow.style.transform = `translate(${f.threatArrow.x}px, ${f.threatArrow.y}px) rotate(${f.threatArrow.angle}rad)`;
    } else this.arrow.hidden = true;

    if (f.scoredHit) this.hitFlash = 6;
    else if (this.hitFlash > 0) this.hitFlash -= 1;
    if (f.bogey) {
      this.box.hidden = false;
      this.box.style.transform = `translate(${f.bogey.x - 18}px, ${f.bogey.y - 18}px)`;
      const hpText = f.bogey.health < 100 ? ` · ${Math.ceil(f.bogey.health)}%` : '';
      this.box.dataset.dist = `${(f.bogey.dist / 1852).toFixed(1)} nm${hpText}`;
    } else this.box.hidden = true;
    this.box.classList.toggle('locked', f.padlock === 'locked');
    this.box.classList.toggle('tracking', f.seeker === 'tracking');
    this.box.classList.toggle('msl-lock', f.seeker === 'locked');
    this.box.classList.toggle('hit', this.hitFlash > 0);

    if (f.tookHit) this.damage = 1;
    else this.damage = Math.max(0, this.damage - dt * 2.5);

    // The pilot's vision, from the body model: grey wash, closing tunnel, blackout; red-out and a red
    // pulse when hit. Reduced motion softens the grey and tunnel, but never hides a blackout.
    const v = f.vision;
    const soft = this.reducedMotion ? 0.5 : 1;
    this.vignette.style.setProperty('--grey', String(v.grey * soft));
    this.vignette.style.setProperty('--tunnel', String(v.tunnel * soft));
    this.vignette.style.setProperty('--red', String(Math.max(v.red, this.damage * (this.reducedMotion ? 0.4 : 0.8))));
    this.blackout.style.setProperty('--black', String(v.black));
    this.glocLabel.hidden = v.black < 1;
  }
}

function place(el: HTMLElement, p: ScreenPoint | null): void {
  if (p) {
    el.hidden = false;
    el.style.transform = `translate(${p.x}px, ${p.y}px)`;
  } else el.hidden = true;
}

function byId(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`#${id} missing`);
  return el;
}
