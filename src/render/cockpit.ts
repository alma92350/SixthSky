/**
 * The Warden's cockpit (stage 1c: "final-quality cockpit for one jet"). A generic sixth-generation layout,
 * not a copy of any real aircraft: a low glare shield over one large area display, side consoles, a centre
 * stick and a left-hand throttle that move with the pilot's inputs, a canopy frame and the seat headrest.
 *
 * The large display is a canvas texture, redrawn about seven times a second, with three pages side by side:
 * the tactical situation (heading up, contacts, drones, missiles), stores and status, and flight data.
 * Everything is fixed to the airframe, so it sweeps across the view when the pilot turns the head.
 */
import * as THREE from 'three';
import type { DisplaySymbol } from '../ui/situation';

export interface CockpitInfo {
  stick: { pitch: number; roll: number };
  throttle: number; // 0..1
  speedKt: number;
  altFt: number;
  g: number;
  alphaDeg: number;
  health: number;
  gun: number;
  msl: number;
  mrm: number;
  flr: number;
  chf: number;
  radarOn: boolean;
  track: string; // NO CONTACT / SUSP / TRK / WPN
  rangeKm: number | null;
  wingmen: string | null; // e.g. "WISP x2 SCREEN WPN FREE"
  picture: DisplaySymbol[];
  pictureRangeKm: number;
  alert: string | null; // MISSILE / SPIKE / STALL / G-LOC RISK
}

const W = 1024; // layout units of the display
const H = 320;
const TEX_SCALE = 0.75; // the texture is drawn at 768 x 240: sharp enough, and cheaper to upload each redraw
const REDRAW_S = 0.15;
const GREEN = '#6dff9c';
const DIM = '#2c6b49';
const AMBER = '#ffb84d';
const RED = '#ff5c4d';
const BLUE = '#9fd3ff';

export class Cockpit {
  readonly group = new THREE.Group();
  private readonly stick = new THREE.Group();
  private readonly throttleLever = new THREE.Group();
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D | null;
  private readonly texture: THREE.CanvasTexture;
  private sinceDraw = 1;

  constructor() {
    const shell = new THREE.MeshLambertMaterial({ color: 0x1a1f25 });
    const dark = new THREE.MeshLambertMaterial({ color: 0x0e1115 });
    const frame = new THREE.MeshLambertMaterial({ color: 0x23282f });
    const grip = new THREE.MeshLambertMaterial({ color: 0x0b0b0c });
    const g = this.group;

    // Glare shield: a low curved brow over the display, its profile extruded across the cockpit.
    const brow = new THREE.Shape();
    brow.moveTo(-0.7, 0);
    brow.quadraticCurveTo(0, 0.09, 0.7, 0);
    brow.lineTo(0.7, -0.04);
    brow.quadraticCurveTo(0, 0.04, -0.7, -0.04);
    brow.closePath();
    // The profile is the brow seen from the front; extruded straight forward (no rotation), so it stays a low
    // ledge under the horizon instead of a wall in the view.
    const shield = new THREE.Mesh(new THREE.ExtrudeGeometry(brow, { depth: 0.32, bevelEnabled: false }), shell);
    shield.position.set(0, -0.36, -1.0);
    g.add(shield);

    // Instrument panel, tilted toward the pilot, with the large area display set into it.
    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.36, 0.08), dark);
    panel.position.set(0, -0.52, -0.66);
    panel.rotation.x = -0.32;
    g.add(panel);
    this.canvas = document.createElement('canvas');
    this.canvas.width = W * TEX_SCALE;
    this.canvas.height = H * TEX_SCALE;
    this.ctx = this.canvas.getContext('2d');
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    const display = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.375), new THREE.MeshBasicMaterial({ map: this.texture, toneMapped: false }));
    display.position.set(0, -0.515, -0.615);
    display.rotation.x = -0.32;
    g.add(display);

    // The tub: floor, side walls up to the canopy sills, and a knee panel under the display, so looking
    // down shows a cockpit, not the sea.
    const floor = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.04, 1.6), dark);
    floor.position.set(0, -1.0, -0.25);
    g.add(floor);
    const knee = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.34, 0.06), shell);
    knee.position.set(0, -0.85, -0.74);
    g.add(knee);
    for (const side of [-1, 1]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.62, 1.9), shell);
      wall.position.set(side * 0.63, -0.7, -0.2);
      g.add(wall);
      const consoleMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.85), shell);
      consoleMesh.position.set(side * 0.52, -0.74, -0.08);
      g.add(consoleMesh);
      const sill = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 1.9), frame);
      sill.position.set(side * 0.62, -0.38, -0.2);
      g.add(sill);
    }

    // Canopy: a thin forward bow and a rear hoop (one-piece canopy, so no heavy frames in the view).
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.016, 6, 40, Math.PI), frame);
    bow.scale.set(1, 1.15, 1);
    bow.position.set(0, -0.38, -1.05);
    g.add(bow);
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.035, 6, 40, Math.PI), frame);
    hoop.scale.set(1, 1.1, 1);
    hoop.position.set(0, -0.38, 0.55);
    g.add(hoop);

    // Seat headrest, seen when looking back over the shoulder.
    const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.3, 0.1), dark);
    headrest.position.set(0, 0.02, 0.32);
    g.add(headrest);

    // Centre stick: pivots at its base with the pilot's pitch and roll.
    const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.05, 10), dark);
    boot.position.set(0, -0.96, -0.32);
    g.add(boot);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.34, 8), frame);
    shaft.position.y = 0.17;
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.11, 10), grip);
    handle.position.set(0, 0.38, 0.01);
    handle.rotation.x = 0.25;
    this.stick.add(shaft, handle);
    this.stick.position.set(0, -0.95, -0.32);
    g.add(this.stick);

    // Throttle on the left console: slides forward for more power.
    const quadrant = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.02, 0.36), dark);
    quadrant.position.set(-0.5, -0.685, -0.2);
    g.add(quadrant);
    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.08, 0.025), frame);
    lever.position.y = 0.04;
    const knob = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.035, 0.055), grip);
    knob.position.y = 0.09;
    this.throttleLever.add(lever, knob);
    this.throttleLever.position.set(-0.5, -0.68, -0.1);
    g.add(this.throttleLever);
  }

  /** Moves the stick and throttle every frame; redraws the large display about seven times a second. */
  update(info: CockpitInfo, dt: number): void {
    // Stick: pull = top toward the pilot; roll right = top to the right.
    this.stick.rotation.set(info.stick.pitch * 0.28, 0, -info.stick.roll * 0.3);
    this.throttleLever.position.z = -0.1 - Math.max(0, Math.min(1, info.throttle)) * 0.28;
    this.sinceDraw += dt;
    if (this.sinceDraw >= REDRAW_S && this.ctx) {
      this.sinceDraw = 0;
      this.draw(this.ctx, info);
      this.texture.needsUpdate = true;
    }
  }

  private draw(c: CanvasRenderingContext2D, i: CockpitInfo): void {
    c.setTransform(TEX_SCALE, 0, 0, TEX_SCALE, 0, 0);
    c.fillStyle = '#050a08';
    c.fillRect(0, 0, W, H);
    c.lineWidth = 2;
    c.font = '600 22px ui-monospace, Menlo, Consolas, monospace';
    c.textBaseline = 'middle';

    // ---- Page 1: tactical situation, heading up ----
    const cx = 170;
    const cy = 170;
    const R = 140;
    c.strokeStyle = DIM;
    for (const f of [0.5, 1]) {
      c.beginPath();
      c.arc(cx, cy, R * f, 0, Math.PI * 2);
      c.stroke();
    }
    c.fillStyle = DIM;
    c.fillText(`${i.pictureRangeKm} KM`, cx + R - 60, cy - R + 34);
    // Own jet.
    c.strokeStyle = GREEN;
    c.beginPath();
    c.moveTo(cx, cy - 12);
    c.lineTo(cx - 9, cy + 9);
    c.lineTo(cx + 9, cy + 9);
    c.closePath();
    c.stroke();
    for (const s of i.picture) {
      const x = cx + s.x * R;
      const y = cy - s.y * R;
      if (s.kind === 'enemy') {
        c.strokeStyle = s.level === 'weapons' ? RED : AMBER;
        c.setLineDash(s.level === 'suspected' ? [4, 4] : []);
        c.beginPath();
        if (s.level === 'suspected') c.arc(x, y, 14, 0, Math.PI * 2);
        else {
          c.moveTo(x, y - 10);
          c.lineTo(x + 10, y);
          c.lineTo(x, y + 10);
          c.lineTo(x - 10, y);
          c.closePath();
        }
        c.stroke();
        c.setLineDash([]);
      } else if (s.kind === 'drone') {
        c.strokeStyle = BLUE;
        c.strokeRect(x - 6, y - 6, 12, 12);
      } else {
        c.fillStyle = s.kind === 'missile-in' ? RED : GREEN;
        c.beginPath();
        c.arc(x, y, 5, 0, Math.PI * 2);
        c.fill();
      }
    }
    c.fillStyle = i.radarOn ? GREEN : DIM;
    c.fillText(`RDR ${i.radarOn ? 'ON' : 'OFF'}`, 20, 48);
    c.fillStyle = GREEN;
    c.fillText(`${i.track}${i.rangeKm !== null ? ` ${i.rangeKm.toFixed(1)}` : ''}`, 20, H - 22);

    // ---- Page 2: stores and status ----
    const x2 = 370;
    c.strokeStyle = DIM;
    c.strokeRect(x2, 14, 290, H - 28);
    c.fillStyle = GREEN;
    const rows: [string, string][] = [
      ['GUN', String(i.gun)],
      ['MSL IR', String(i.msl)],
      ['MRM', String(i.mrm)],
      ['FLARE', String(i.flr)],
      ['CHAFF', String(i.chf)],
    ];
    rows.forEach(([k, v], n) => {
      c.fillStyle = DIM;
      c.fillText(k, x2 + 18, 48 + n * 38);
      c.fillStyle = Number(v) === 0 ? RED : GREEN;
      c.fillText(v, x2 + 190, 48 + n * 38);
    });
    // Airframe health bar.
    c.fillStyle = DIM;
    c.fillText('AIRFRAME', x2 + 18, 48 + 5 * 38);
    c.strokeStyle = DIM;
    c.strokeRect(x2 + 150, 36 + 5 * 38, 120, 22);
    c.fillStyle = i.health > 40 ? GREEN : RED;
    c.fillRect(x2 + 152, 38 + 5 * 38, (116 * Math.max(0, i.health)) / 100, 18);
    if (i.wingmen) {
      c.fillStyle = BLUE;
      c.font = '600 18px ui-monospace, Menlo, Consolas, monospace';
      c.fillText(i.wingmen, x2 + 18, H - 34);
      c.font = '600 22px ui-monospace, Menlo, Consolas, monospace';
    }

    // ---- Page 3: flight data and alerts ----
    const x3 = 690;
    c.strokeStyle = DIM;
    c.strokeRect(x3, 14, 320, H - 28);
    const flight: [string, string][] = [
      ['SPD KT', String(Math.round(i.speedKt))],
      ['ALT FT', Math.round(i.altFt).toLocaleString('en-US')],
      ['G', i.g.toFixed(1)],
      ['AOA', `${Math.round(i.alphaDeg)}°`],
    ];
    flight.forEach(([k, v], n) => {
      c.fillStyle = DIM;
      c.fillText(k, x3 + 18, 48 + n * 38);
      c.fillStyle = GREEN;
      c.fillText(v, x3 + 170, 48 + n * 38);
    });
    // Throttle bar.
    c.fillStyle = DIM;
    c.fillText('THR', x3 + 18, 48 + 4 * 38);
    c.strokeStyle = DIM;
    c.strokeRect(x3 + 100, 36 + 4 * 38, 200, 22);
    c.fillStyle = i.throttle > 0.95 ? AMBER : GREEN;
    c.fillRect(x3 + 102, 38 + 4 * 38, 196 * Math.max(0, Math.min(1, i.throttle)), 18);
    if (i.alert) {
      c.fillStyle = i.alert === 'SPIKE' ? AMBER : RED;
      c.font = '700 28px ui-monospace, Menlo, Consolas, monospace';
      c.fillText(i.alert, x3 + 18, H - 40);
    }
  }
}
