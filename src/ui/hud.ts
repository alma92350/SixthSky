import { attitude, type AssistLevel, type FlightState } from '../flight/model';

const KNOTS = 1.94384;
const FEET = 3.28084;
/** off: head free; locked: head is on the threat; out: threat is beyond the neck's reach (e.g. behind the jet). */
export type PadlockStatus = 'off' | 'locked' | 'out';

const ASSIST_LABEL: Record<AssistLevel, string> = { assisted: 'ASSIST', standard: 'STD', manual: 'MANUAL' };

/** Helmet-display layer drawn as HTML over the canvas: flight data, bogey box, G effects. */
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
  private readonly vignette = byId('vignette');
  reducedMotion = false;

  update(
    s: FlightState,
    throttle: number,
    bogey: { x: number; y: number; dist: number } | null,
    assist: AssistLevel,
    fpm: { x: number; y: number } | null,
    padlock: PadlockStatus,
  ): void {
    this.speed.textContent = `${Math.round(s.speed * KNOTS)}`;
    this.alt.textContent = `${Math.round(s.y * FEET).toLocaleString('en-US')}`;
    this.g.textContent = `${s.gLoad.toFixed(1)} G`;
    this.hdg.textContent = String(Math.round((attitude(s).heading * 180) / Math.PI) % 360).padStart(3, '0');
    this.thr.textContent = throttle > 0.95 ? 'AB' : `${Math.round(throttle * 100)}%`;
    this.aoa.textContent = `α ${Math.round((s.alpha * 180) / Math.PI)}°`;
    this.mode.textContent = ASSIST_LABEL[assist];
    this.warn.hidden = !s.stalled;
    this.padlockLabel.hidden = padlock === 'off';
    this.padlockLabel.classList.toggle('out', padlock === 'out');
    this.padlockLabel.textContent = padlock === 'out' ? 'PADLOCK · TARGET OUT OF VIEW' : 'PADLOCK';
    this.box.classList.toggle('locked', padlock === 'locked');

    // Flight-path marker: where the jet is going, which is not where the nose points once angle of attack builds.
    if (fpm) {
      this.fpm.hidden = false;
      this.fpm.style.transform = `translate(${fpm.x}px, ${fpm.y}px)`;
    } else this.fpm.hidden = true;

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
