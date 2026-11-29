import * as THREE from 'three';
import type { PadSnapshot } from '../ui/xrpad';
import type { World } from './world';

/**
 * VR mode (FR-16) through WebXR in the headset's browser (Meta Quest Browser): the player sits in the
 * Warden's cockpit and looks around with their own head.
 *
 * - The headset pose drives the camera (three.js applies it under the `head` group, so the cockpit and the
 *   jet stay attached around the pilot). The reference space is `local`: its origin is where the head was
 *   when VR started, which is the pilot's eye. Recentring is the headset's own long-press.
 * - The screen HUD is DOM, which a headset cannot show, so VR has its own: a helmet display panel fixed in
 *   the cockpit ahead of the pilot, a target marker and gun pipper drawn out in the sky, and a fade sphere
 *   around the eyes for grey-out and blackout.
 * - Comfort (PRD: "Comfort presets, mandatory for VR"): no head shake and no G sag in VR.
 */

export interface XrHudInfo {
  speedKt: number;
  altFt: number;
  g: number;
  alphaDeg: number;
  throttle: number;
  gun: number;
  msl: number;
  mrm: number;
  cm: number;
  radarOn: boolean;
  track: string;
  rangeKm: number | null;
  seeker: 'none' | 'tracking' | 'locked';
  mrmInRange: boolean;
  /** Inside the no-escape zone (the target cannot outrun a radar missile from here). */
  inNez: boolean;
  alert: string | null;
  hit: boolean;
  /** Drone wingmen line ("2 WISP ATTACK FREE"), null without drones. */
  wingmen: string | null;
  /** Academy: the current lesson step, null otherwise. */
  lesson?: string | null;
  /** True while the right hand grabs the stick. */
  grabbing: boolean;
  /** Shown big after a fight, with what the buttons do. */
  result: { title: string; win: boolean; hint: string } | null;
  /** Direction (world axes, unit) to the enemy track estimate, with how good the track is. */
  marker: { dir: { x: number; y: number; z: number }; level: 'suspected' | 'tracked' | 'weapons'; spreadRad: number } | null;
  /** Direction (world axes, unit) to the gun aim point, when in gun range. */
  pipper: { x: number; y: number; z: number } | null;
  vision: { grey: number; black: number; red: number };
}

const HUD_W = 768;
const HUD_H = 384;
const REDRAW_S = 0.1;
const MARK_DIST = 400; // m from the eye at which markers are drawn (far beyond the cockpit, well inside the fog)
const GREEN = '#7dffb0';
const RED = '#ff6a5a';

export class XrView {
  /** Called when the headset session ends (the player took it off or pressed the system button). */
  onEnd: () => void = () => {};
  /** Called when the headset's system menu covers the game (false) and when it goes away (true). */
  onVisible: (visible: boolean) => void = () => {};
  private session: XRSession | null = null;
  private readonly hudCanvas = document.createElement('canvas');
  private readonly hudTex: THREE.CanvasTexture;
  private readonly hudPanel: THREE.Mesh;
  private readonly marker: THREE.Sprite;
  private readonly pipper: THREE.Sprite;
  private readonly fade: THREE.Mesh;
  private readonly markerTex: Record<'ring' | 'box' | 'diamond', THREE.CanvasTexture>;
  private since = REDRAW_S;
  private hitFlash = 0;
  private readonly tmp = new THREE.Vector3();

  constructor(private readonly world: World) {
    this.hudCanvas.width = HUD_W;
    this.hudCanvas.height = HUD_H;
    this.hudTex = new THREE.CanvasTexture(this.hudCanvas);
    this.hudTex.colorSpace = THREE.SRGBColorSpace;
    // About 34 degrees wide, a little below eye level, just beyond the glare shield (always drawn on top).
    this.hudPanel = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.4), overlay(new THREE.MeshBasicMaterial({ map: this.hudTex, transparent: true })));
    this.hudPanel.position.set(0, -0.06, -1.25);
    this.hudPanel.renderOrder = 20;
    this.hudPanel.visible = false;
    world.airframe.add(this.hudPanel);

    this.markerTex = { ring: symbolTexture('ring'), box: symbolTexture('box'), diamond: symbolTexture('diamond') };
    this.marker = new THREE.Sprite(overlay(new THREE.SpriteMaterial({ map: this.markerTex.box, transparent: true })));
    this.pipper = new THREE.Sprite(overlay(new THREE.SpriteMaterial({ map: symbolTexture('pipper'), color: GREEN, transparent: true })));
    for (const s of [this.marker, this.pipper]) {
      s.renderOrder = 21;
      s.visible = false;
      world.scene.add(s);
    }

    // Grey-out and blackout: a dark shell just around the eyes, following the head.
    this.fade = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 8), overlay(new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, side: THREE.BackSide })));
    this.fade.renderOrder = 30;
    this.fade.visible = false;
    world.camera.add(this.fade);
  }

  /** True when the browser can show this game in a VR headset. */
  static async supported(): Promise<boolean> {
    try {
      return !!(await navigator.xr?.isSessionSupported('immersive-vr'));
    } catch {
      return false;
    }
  }

  get presenting(): boolean {
    return this.session !== null;
  }

  /** Starts VR; must run from a click. Resolves false when the headset refused. */
  async enter(lowQuality: boolean): Promise<boolean> {
    if (this.session || !navigator.xr) return !!this.session;
    try {
      const session = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local'] });
      const r = this.world.renderer;
      r.xr.enabled = true;
      r.xr.setReferenceSpaceType('local');
      r.xr.setFramebufferScaleFactor(lowQuality ? 0.8 : 1);
      await r.xr.setSession(session);
      r.xr.setFoveation(1); // fixed foveation: full detail in the centre, cheaper edges (Quest)
      this.session = session;
      session.addEventListener('visibilitychange', () => this.onVisible(session.visibilityState === 'visible'));
      session.addEventListener('end', () => {
        this.session = null;
        r.xr.enabled = false;
        this.show(false);
        this.onEnd();
      });
      this.show(true);
      return true;
    } catch {
      return false;
    }
  }

  exit(): void {
    void this.session?.end().catch(() => {});
  }

  /** The two hand controllers, as plain snapshots (null when one is missing or is a tracked hand). */
  pads(): { left: PadSnapshot | null; right: PadSnapshot | null } {
    let left: PadSnapshot | null = null;
    let right: PadSnapshot | null = null;
    const frame = this.world.renderer.xr.getFrame() as XRFrame | null;
    const space = this.world.renderer.xr.getReferenceSpace();
    for (const src of this.session?.inputSources ?? []) {
      if (!src.gamepad) continue;
      // Orientation in the cockpit (the reference space rides with the jet), for grabbing the stick.
      const pose = frame && space && src.gripSpace ? frame.getPose(src.gripSpace, space) : null;
      const snap: PadSnapshot = { axes: src.gamepad.axes, buttons: src.gamepad.buttons, orientation: pose ? pose.transform.orientation : null };
      if (src.handedness === 'left') left = snap;
      else if (src.handedness === 'right') right = snap;
    }
    return { left, right };
  }

  /** Brief buzz in one controller (a hit, a lock). Ignored where the controller cannot vibrate. */
  pulse(hand: 'left' | 'right', strength: number, ms: number): void {
    for (const src of this.session?.inputSources ?? []) {
      if (src.handedness !== hand || !src.gamepad) continue;
      const act = (src.gamepad as Gamepad & { hapticActuators?: { pulse?: (v: number, d: number) => Promise<boolean> }[] }).hapticActuators?.[0];
      void act?.pulse?.(strength, ms)?.catch?.(() => {});
    }
  }

  private show(on: boolean): void {
    this.hudPanel.visible = on;
    this.fade.visible = on;
    if (!on) this.marker.visible = this.pipper.visible = false;
  }

  /** Call every frame while presenting, after the world is placed for this frame. */
  update(info: XrHudInfo, dt: number): void {
    if (!this.session) return;
    const eye = this.world.eye;
    // Target marker: a symbol out in the sky toward the estimate, a constant size to the eye.
    const m = info.marker;
    this.marker.visible = !!m && !info.result;
    if (m) {
      const tex = m.level === 'weapons' && info.seeker === 'locked' ? this.markerTex.diamond : m.level === 'suspected' ? this.markerTex.ring : this.markerTex.box;
      const mat = this.marker.material as THREE.SpriteMaterial;
      if (mat.map !== tex) {
        mat.map = tex;
        mat.needsUpdate = true;
      }
      mat.color.set(m.level === 'weapons' ? RED : GREEN);
      this.marker.position.copy(eye).add(this.tmp.set(m.dir.x, m.dir.y, m.dir.z).multiplyScalar(MARK_DIST));
      const ang = m.level === 'suspected' ? Math.max(0.05, m.spreadRad * 2) : 0.045;
      this.marker.scale.setScalar(2 * MARK_DIST * Math.tan(ang / 2));
    }
    const p = info.pipper;
    this.pipper.visible = !!p && !info.result;
    if (p) {
      this.pipper.position.copy(eye).add(this.tmp.set(p.x, p.y, p.z).multiplyScalar(MARK_DIST));
      this.pipper.scale.setScalar(2 * MARK_DIST * Math.tan(0.02));
    }
    // Vision: grey shell at strain, black at G-LOC, red at negative G.
    const v = info.vision;
    const fm = this.fade.material as THREE.MeshBasicMaterial;
    fm.color.setRGB(v.red * 0.5, 0, 0);
    fm.opacity = Math.min(1, Math.max(v.black, v.grey * 0.45, v.red * 0.5));

    if (info.hit) this.hitFlash = 0.25;
    this.hitFlash = Math.max(0, this.hitFlash - dt);
    this.since += dt;
    if (this.since >= REDRAW_S || info.hit) {
      this.since = 0;
      this.draw(info);
      this.hudTex.needsUpdate = true;
    }
  }

  private draw(i: XrHudInfo): void {
    const c = this.hudCanvas.getContext('2d');
    if (!c) return;
    c.clearRect(0, 0, HUD_W, HUD_H);
    c.textBaseline = 'middle';
    c.lineWidth = 3;
    c.shadowColor = 'rgba(0,0,0,0.85)';
    c.shadowBlur = 6;
    const text = (s: string, x: number, y: number, size: number, color = GREEN, align: CanvasTextAlign = 'left') => {
      c.font = `bold ${size}px ui-monospace, monospace`;
      c.fillStyle = color;
      c.textAlign = align;
      c.fillText(s, x, y);
    };
    if (i.result) {
      text(i.result.title, HUD_W / 2, 150, 84, i.result.win ? GREEN : RED, 'center');
      text(i.result.hint, HUD_W / 2, 250, 32, GREEN, 'center');
      return;
    }
    // Left: speed and G. Right: altitude and angle of attack. Like the screen HUD's tapes, without the tapes.
    text(`${Math.round(i.speedKt)}`, 40, 60, 52);
    text('KT', 40, 102, 26);
    text(`${i.g.toFixed(1)} G`, 40, 160, 36, i.g > 7 ? RED : GREEN);
    text(`AOA ${Math.round(i.alphaDeg)}`, 40, 205, 30);
    text(`THR ${Math.round(i.throttle * 100)}`, 40, 245, 30);
    text(`${Math.round(i.altFt)}`, HUD_W - 40, 60, 52, GREEN, 'right');
    text('FT', HUD_W - 40, 102, 26, GREEN, 'right');
    text(i.radarOn ? 'RDR ON' : 'RDR OFF', HUD_W - 40, 160, 30, GREEN, 'right');
    text(i.rangeKm !== null ? `${i.track} ${i.rangeKm.toFixed(1)} KM` : i.track, HUD_W - 40, 205, 30, GREEN, 'right');
    if (i.mrmInRange) text(i.inNez ? 'MRM NEZ' : 'MRM RNG', HUD_W - 40, 245, 30, GREEN, 'right');
    // Centre: the alert, then the seeker.
    if (i.alert) text(i.alert, HUD_W / 2, 60, 46, i.alert === 'SPIKE' ? '#ffd166' : RED, 'center');
    if (i.seeker !== 'none') text(i.seeker === 'locked' ? 'LOCK' : 'SEEK', HUD_W / 2, 120, 34, i.seeker === 'locked' ? RED : GREEN, 'center');
    if (this.hitFlash > 0) text('HIT', HUD_W / 2, 180, 40, '#ffd166', 'center');
    if (i.grabbing) text('STICK', 40, 290, 26);
    if (i.wingmen) text(i.wingmen, HUD_W / 2, HUD_H - 82, 28, '#9fd8ff', 'center');
    if (i.lesson) text(i.lesson.length > 44 ? `${i.lesson.slice(0, 43)}…` : i.lesson, HUD_W / 2, HUD_H - 125, 26, '#ffd166', 'center');
    // Bottom: stores.
    text(`GUN ${i.gun}   MSL ${i.msl}   MRM ${i.mrm}   CM ${i.cm}`, HUD_W / 2, HUD_H - 40, 30, GREEN, 'center');
  }
}

/** HUD materials draw over the cockpit and never write depth (a helmet display, not an object). */
function overlay<M extends THREE.MeshBasicMaterial | THREE.SpriteMaterial>(m: M): M {
  m.depthTest = false;
  m.depthWrite = false;
  m.fog = false;
  return m;
}

function symbolTexture(kind: 'ring' | 'box' | 'diamond' | 'pipper'): THREE.CanvasTexture {
  const s = 128;
  const cv = document.createElement('canvas');
  cv.width = cv.height = s;
  const c = cv.getContext('2d');
  if (c) {
    // White strokes, tinted by the material colour (one texture serves green and red).
    c.strokeStyle = '#ffffff';
    c.lineWidth = 8;
    c.beginPath();
    if (kind === 'ring') {
      c.setLineDash([14, 10]);
      c.arc(s / 2, s / 2, s / 2 - 8, 0, Math.PI * 2);
    } else if (kind === 'box') c.rect(10, 10, s - 20, s - 20);
    else if (kind === 'diamond') {
      c.moveTo(s / 2, 6);
      c.lineTo(s - 6, s / 2);
      c.lineTo(s / 2, s - 6);
      c.lineTo(6, s / 2);
      c.closePath();
    } else {
      c.arc(s / 2, s / 2, s / 2 - 10, 0, Math.PI * 2);
      c.moveTo(s / 2 + 6, s / 2);
      c.arc(s / 2, s / 2, 6, 0, Math.PI * 2);
    }
    c.stroke();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
