import type { FlightState } from '../flight/model';

const KNOTS = 1.94384;
const FEET = 3.28084;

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
  reducedMotion = false;

  update(s: FlightState, throttle: number, bogey: { x: number; y: number; dist: number } | null, fm: { stalled: boolean; fpmDropPx: number }): void {
    this.speed.textContent = `${Math.round(s.speed * KNOTS)}`;
    this.alt.textContent = `${Math.round(s.y * FEET).toLocaleString('en-US')}`;
    this.g.textContent = `${s.gLoad.toFixed(1)} G`;
    this.hdg.textContent = String(Math.round((s.heading * 180) / Math.PI) % 360).padStart(3, '0');
    this.aoa.textContent = `${((s.aoa * 180) / Math.PI).toFixed(0)}°`;
    this.stall.hidden = !fm.stalled;
    this.fpm.style.transform = `translateY(${fm.fpmDropPx.toFixed(1)}px)`; // flight-path marker sits below the nose by the AoA
    this.thr.textContent = throttle > 0.95 ? 'AB' : `${Math.round(throttle * 100)}%`;

    if (bogey) {
      this.box.hidden = false;
      this.box.style.transform = `translate(${bogey.x - 18}px, ${bogey.y - 18}px)`;
      this.box.dataset.dist = `${(bogey.dist / 1852).toFixed(1)} nm`;
    } else this.box.hidden = true;

    // Grey-out and tunnel vision above 5 G, red-out below -2 G.
    const grey = Math.max(0, Math.min(1, (s.gLoad - 5) / 4));
    const red = Math.max(0, Math.min(1, (-s.gLoad - 2) / 1));
    this.vignette.style.setProperty('--grey', String(this.reducedMotion ? grey * 0.5 : grey));
    this.vignette.style.setProperty('--red', String(red));
  }
}

function byId(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`#${id} missing`);
  return el;
}
