import type { GView } from '../flight/gtol';
import type { FlightState } from '../flight/model';

const KNOTS = 1.94384;
const FEET = 3.28084;

export interface HudView {
  stalled: boolean;
  fpmDropPx: number;
  hpMe: number; // 0..100
  hpFoe: number;
  ammo: number; // seconds of gun fire left
  pipper: { x: number; y: number; inRange: boolean } | null;
  gView: GView;
}

/** Helmet-display layer drawn as HTML over the canvas: flight data, bogey box, G effects. */
export class Hud {
  private readonly speed = byId('hud-speed');
  private readonly alt = byId('hud-alt');
  private readonly g = byId('hud-g');
  private readonly hdg = byId('hud-hdg');
  private readonly thr = byId('hud-thr');
  private readonly box = byId('hud-box');
  private readonly vignette = byId('vignette');
  private readonly aoa = byId('hud-aoa');
  private readonly stall = byId('hud-stall');
  private readonly fpm = byId('hud-fpm');
  private readonly meBar = byId('hud-hp-me');
  private readonly foeBar = byId('hud-hp-foe');
  private readonly ammo = byId('hud-ammo');
  private readonly pipper = byId('hud-pipper');
  private readonly flash = byId('hit-flash');
  private lastHp = 100;
  reducedMotion = false;

  update(s: FlightState, throttle: number, bogey: { x: number; y: number; dist: number } | null, fm: HudView): void {
    this.speed.textContent = `${Math.round(s.speed * KNOTS)}`;
    this.alt.textContent = `${Math.round(s.y * FEET).toLocaleString('en-US')}`;
    this.g.textContent = `${s.gLoad.toFixed(1)} G`;
    this.hdg.textContent = String(Math.round((s.heading * 180) / Math.PI) % 360).padStart(3, '0');
    this.aoa.textContent = `${((s.aoa * 180) / Math.PI).toFixed(0)}°`;
    this.stall.hidden = !fm.stalled;
    this.fpm.style.transform = `translateY(${fm.fpmDropPx.toFixed(1)}px)`; // flight-path marker sits below the nose by the AoA
    this.meBar.style.width = `${Math.max(0, fm.hpMe)}%`;
    this.foeBar.style.width = `${Math.max(0, fm.hpFoe)}%`;
    this.ammo.textContent = `GUN ${Math.max(0, fm.ammo).toFixed(0)}s`;
    if (fm.pipper) {
      this.pipper.hidden = false;
      this.pipper.style.transform = `translate(${fm.pipper.x - 20}px, ${fm.pipper.y - 20}px)`;
      this.pipper.classList.toggle('in-range', fm.pipper.inRange);
    } else this.pipper.hidden = true;
    if (fm.hpMe < this.lastHp - 0.01 && !this.reducedMotion) {
      this.flash.classList.remove('on');
      void this.flash.offsetWidth; // restart the CSS animation
      this.flash.classList.add('on');
    }
    this.lastHp = fm.hpMe;
    this.thr.textContent = throttle > 0.95 ? 'AB' : `${Math.round(throttle * 100)}%`;

    if (bogey) {
      this.box.hidden = false;
      this.box.style.transform = `translate(${bogey.x - 18}px, ${bogey.y - 18}px)`;
      this.box.dataset.dist = `${(bogey.dist / 1852).toFixed(1)} nm`;
    } else this.box.hidden = true;

    // Grey-out, tunnel vision and blackout come from the G-tolerance model (src/flight/gtol.ts).
    const v = fm.gView;
    this.vignette.style.setProperty('--grey', String(this.reducedMotion ? v.grey * 0.5 : v.grey));
    this.vignette.style.setProperty('--black', String(this.reducedMotion ? Math.min(v.black, 0.6) : v.black));
    this.vignette.style.setProperty('--red', String(v.red));
  }
}

function byId(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`#${id} missing`);
  return el;
}
