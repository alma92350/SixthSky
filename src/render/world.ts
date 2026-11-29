import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { HeadState } from '../flight/head';
import { Cockpit } from './cockpit';
import { bodyBasis, type FlightState } from '../flight/model';

/**
 * Sea, islands, clouds, the bogey (flown by the AI), and the cockpit.
 * Scene graph: `airframe` (follows the jet) > cockpit meshes + `head` (the pilot's neck) > camera.
 * The cockpit belongs to the airframe, so turning the head sweeps the canopy frame across the view.
 */
export class World {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(72, 1, 0.05, 60000);
  private readonly sea: THREE.Mesh;
  private readonly bogey: THREE.Group;
  readonly bogeyPos = new THREE.Vector3();
  /** Follows the jet: position at the pilot's eye, orientation of the airframe. */
  readonly airframe = new THREE.Group();
  /** The pilot's head, turned relative to the airframe. */
  private readonly head = new THREE.Group();
  /** World position of the pilot's eye. */
  readonly eye = new THREE.Vector3();
  // Scratch objects reused every frame (no per-frame allocation on phones).
  private readonly basis = new THREE.Matrix4();
  private readonly tmpA = new THREE.Vector3();
  private readonly tmpB = new THREE.Vector3();
  private readonly tmpC = new THREE.Vector3();
  private readonly pathDir = new THREE.Vector3(0, 0, -1);
  private readonly missileMeshes: THREE.Object3D[] = [];
  /** The Warden's cockpit (fixed to the airframe); `main.ts` feeds it every frame. */
  readonly cockpit = new Cockpit();
  private readonly flareMeshes: THREE.Mesh[] = [];
  private readonly droneMeshes: THREE.Object3D[] = [];
  private readonly flareGeo = new THREE.IcosahedronGeometry(1, 0);
  private readonly blast = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.9 }));
  private blastAge = 0;

  private hemi!: THREE.HemisphereLight;
  private sun!: THREE.DirectionalLight;
  private qualityCap = 1.5;
  private renderScale = 1;

  /** `antialias` is fixed when the renderer is made: the low-quality setting turns it off at the next start. */
  constructor(canvas: HTMLCanvasElement, antialias = true) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const sky = new THREE.Color(0x8fb8e0);
    this.scene.background = sky;
    this.scene.fog = new THREE.Fog(sky, 4000, 38000);

    this.hemi = new THREE.HemisphereLight(0xdfeeff, 0x2a4058, 1.4);
    this.scene.add(this.hemi);
    const sun = new THREE.DirectionalLight(0xfff2dd, 1.6);
    this.sun = sun;
    sun.position.set(-1, 2, -1.5);
    this.scene.add(sun);

    this.sea = new THREE.Mesh(new THREE.PlaneGeometry(120000, 120000), new THREE.MeshLambertMaterial({ color: 0x1f4f73 }));
    this.sea.rotation.x = -Math.PI / 2;
    this.scene.add(this.sea);

    this.addIslands();
    this.addClouds();
    this.blast.visible = false;
    this.scene.add(this.blast);
    this.bogey = this.makeJet(0x6b6f76);
    this.scene.add(this.bogey);
    this.head.add(this.camera);
    this.airframe.add(this.cockpit.group, this.head);
    this.scene.add(this.airframe);
  }

  /** Night (campaign): a dark sky and dim light, so the fight is found by sensors more than by eye. */
  setNight(on: boolean): void {
    const sky = new THREE.Color(on ? 0x0b1424 : 0x8fb8e0);
    this.scene.background = sky;
    if (this.scene.fog instanceof THREE.Fog) {
      this.scene.fog.color = sky;
      this.scene.fog.far = on ? 16000 : 38000;
      this.scene.fog.near = on ? 1500 : 4000;
    }
    this.hemi.intensity = on ? 0.35 : 1.4;
    this.sun.intensity = on ? 0.25 : 1.6;
  }

  /** Graphics quality: caps the render resolution (low saves battery and heat on phones). */
  setQuality(q: 'low' | 'medium' | 'high'): void {
    this.qualityCap = q === 'low' ? 1 : q === 'medium' ? 1.5 : 2;
    this.applyPixelRatio();
  }

  /** Dynamic resolution from the frame governor (1 = full, lower when frames are too slow). */
  setRenderScale(scale: number): void {
    this.renderScale = scale;
    this.applyPixelRatio();
  }

  private applyPixelRatio(): void {
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.qualityCap) * this.renderScale);
  }

  resize(w: number, h: number): void {
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // Phones in portrait get a wider vertical view so the horizon stays readable.
    this.camera.fov = w < h ? 90 : 72;
    this.camera.updateProjectionMatrix();
  }

  /** Moves the airframe (and so the eye) to the flight state. */
  update(s: FlightState): void {
    this.airframe.position.set(s.x, s.y + 1.2, s.z);
    this.eye.copy(this.airframe.position);
    // Airframe axes: x right, y up, z backward (the camera looks down -z).
    const b = bodyBasis(s);
    this.basis.makeBasis(this.tmpA.set(b.right.x, b.right.y, b.right.z), this.tmpB.set(b.up.x, b.up.y, b.up.z), this.tmpC.set(-b.forward.x, -b.forward.y, -b.forward.z));
    this.airframe.quaternion.setFromRotationMatrix(this.basis);
    this.pathDir.set(s.fx, s.fy, s.fz);
    // The sea follows the player so it never ends.
    this.sea.position.set(Math.round(s.x / 1000) * 1000, 0, Math.round(s.z / 1000) * 1000);
  }

  /** Places the bogey (flown by the AI) at its flight state. */
  setBogey(s: FlightState): void {
    this.bogeyPos.set(s.x, s.y, s.z);
    this.bogey.position.copy(this.bogeyPos);
    const b = bodyBasis(s);
    this.basis.makeBasis(this.tmpA.set(b.right.x, b.right.y, b.right.z), this.tmpB.set(b.up.x, b.up.y, b.up.z), this.tmpC.set(-b.forward.x, -b.forward.y, -b.forward.z));
    this.bogey.quaternion.setFromRotationMatrix(this.basis);
  }

  /**
   * Turns the head relative to the airframe, then refreshes matrices so HUD projections use this frame's view.
   * `sag` (m) pushes the head down under G; `shake` (rad) adds a small jolt (buffet, hard manoeuvres).
   */
  setHead(h: HeadState, sag = 0, shake = { yaw: 0, pitch: 0 }): void {
    this.head.position.set(0, -sag, 0);
    this.head.rotation.set(h.pitch + shake.pitch, -(h.yaw + shake.yaw), 0, 'YXZ'); // yaw is right-positive; three.js turns left for +y
    this.airframe.updateMatrixWorld(true);
  }

  /** Where the pilot is looking (world unit vector): the camera's forward axis, the headset's in VR. */
  viewDirection(): { x: number; y: number; z: number } {
    this.camera.getWorldDirection(this.tmpA);
    return { x: this.tmpA.x, y: this.tmpA.y, z: this.tmpA.z };
  }

  /** Unit vector from the pilot's eye to the bogey, in world axes. */
  bogeyDirection(out: { x: number; y: number; z: number }): { x: number; y: number; z: number } {
    this.tmpA.copy(this.bogeyPos).sub(this.eye).normalize();
    out.x = this.tmpA.x;
    out.y = this.tmpA.y;
    out.z = this.tmpA.z;
    return out;
  }

  render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  /** Read-only render numbers for the performance probe and the debug overlay. */
  stats(): { calls: number; triangles: number; pixelRatio: number; renderScale: number } {
    const r = this.renderer.info.render;
    return { calls: r.calls, triangles: r.triangles, pixelRatio: this.renderer.getPixelRatio(), renderScale: this.renderScale };
  }

  /** Screen position (pixels) of the flight-path marker: where the jet is actually going. Null when behind the camera. */
  pathOnScreen(w: number, h: number): { x: number; y: number } | null {
    return this.dirOnScreen(this.pathDir, w, h);
  }

  /** Screen position (pixels) of a world direction seen from the eye, or null when behind the camera. */
  dirOnScreen(dir: { x: number; y: number; z: number }, w: number, h: number): { x: number; y: number } | null {
    this.tmpA.set(dir.x, dir.y, dir.z).multiplyScalar(1000).add(this.eye).project(this.camera);
    if (this.tmpA.z > 1) return null;
    return { x: ((this.tmpA.x + 1) / 2) * w, y: ((1 - this.tmpA.y) / 2) * h };
  }

  /**
   * Edge-of-screen arrow toward a world direction that is off screen (behind or outside the view):
   * position on an ellipse near the screen edge, and the angle to point the arrow (rad, screen axes).
   * Null when the direction is on screen.
   */
  edgeArrow(dir: { x: number; y: number; z: number }, w: number, h: number): { x: number; y: number; angle: number } | null {
    const on = this.dirOnScreen(dir, w, h);
    if (on && on.x > 0 && on.x < w && on.y > 0 && on.y < h) return null;
    // Direction in camera axes: x right, y up, z backward.
    this.tmpB.set(dir.x, dir.y, dir.z).transformDirection(this.camera.matrixWorldInverse);
    const angle = Math.atan2(-this.tmpB.y, this.tmpB.x);
    return { x: w / 2 + Math.cos(angle) * w * 0.42, y: h / 2 + Math.sin(angle) * h * 0.4, angle };
  }

  /** Shows the missiles in flight (a pool of meshes, reused frame to frame). */
  setMissiles(list: readonly { x: number; y: number; z: number; vx: number; vy: number; vz: number }[]): void {
    while (this.missileMeshes.length < list.length) {
      const m = this.makeMissile();
      this.missileMeshes.push(m);
      this.scene.add(m);
    }
    this.missileMeshes.forEach((mesh, i) => {
      const m = list[i];
      mesh.visible = !!m;
      if (!m) return;
      mesh.position.set(m.x, m.y, m.z);
      this.tmpA.set(m.x + m.vx, m.y + m.vy, m.z + m.vz);
      mesh.lookAt(this.tmpA);
    });
  }

  /** Shows the wingmen: your drones blue-grey, enemy drones dark grey (smaller), enemy wingman jets full size; `null` = down. */
  setDrones(list: readonly ({ state: FlightState; enemy: boolean; jet?: boolean } | null)[]): void {
    while (this.droneMeshes.length < list.length) {
      const m = this.makeJet(0x5b7a99);
      m.scale.setScalar(2);
      this.droneMeshes.push(m);
      this.scene.add(m);
    }
    this.droneMeshes.forEach((mesh, i) => {
      const d = list[i];
      mesh.visible = !!d;
      if (!d) return;
      const s = d.state;
      // Wingman jets (Skirmish) are full-size Ronins, coloured like the enemy leader; drones are smaller.
      this.tintJet(mesh, d.jet ? 0x6b6f76 : d.enemy ? 0x4a4d52 : 0x5b7a99);
      mesh.scale.setScalar(d.jet ? 3 : 2);
      mesh.position.set(s.x, s.y, s.z);
      const b = bodyBasis(s);
      this.basis.makeBasis(this.tmpA.set(b.right.x, b.right.y, b.right.z), this.tmpB.set(b.up.x, b.up.y, b.up.z), this.tmpC.set(-b.forward.x, -b.forward.y, -b.forward.z));
      mesh.quaternion.setFromRotationMatrix(this.basis);
    });
  }

  /** Recolours a jet made by `makeJet` (its first material), only when the colour changes. */
  private tintJet(jet: THREE.Object3D, color: number): void {
    jet.traverse((o) => {
      const mat = (o as THREE.Mesh).material as THREE.MeshLambertMaterial | undefined;
      if (mat && 'color' in mat && mat.userData.tint !== undefined && mat.userData.tint !== color) {
        mat.color.setHex(color);
        mat.userData.tint = color;
      }
    });
  }

  /** Shows burning flares (a pool of bright points that fade as they burn out). */
  setFlares(list: readonly { x: number; y: number; z: number; age: number }[]): void {
    while (this.flareMeshes.length < list.length) {
      const m = new THREE.Mesh(this.flareGeo, new THREE.MeshBasicMaterial({ color: 0xfff1b8, transparent: true }));
      this.flareMeshes.push(m);
      this.scene.add(m);
    }
    this.flareMeshes.forEach((mesh, i) => {
      const f = list[i];
      mesh.visible = !!f;
      if (!f) return;
      mesh.position.set(f.x, f.y, f.z);
      mesh.scale.setScalar(6 + f.age * 4);
      (mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - f.age / 3);
    });
  }

  /** A fireball where a jet was destroyed; it grows and fades over a second. */
  explode(at: { x: number; y: number; z: number }): void {
    this.blast.position.set(at.x, at.y, at.z);
    this.blast.visible = true;
    this.blastAge = 0;
  }

  setBogeyVisible(visible: boolean): void {
    this.bogey.visible = visible;
  }

  /** Advances short-lived effects (explosion). */
  tickEffects(dt: number): void {
    if (!this.blast.visible) return;
    this.blastAge += dt;
    const k = this.blastAge / 1.2;
    this.blast.scale.setScalar(10 + k * 60);
    (this.blast.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.95 * (1 - k));
    if (k >= 1) this.blast.visible = false;
  }

  /** Screen position (pixels) of a world point, its distance (m) and how many pixels `radius` metres span there. */
  pointOnScreen(p: { x: number; y: number; z: number }, w: number, h: number, radius = 0): { x: number; y: number; dist: number; radiusPx: number } | null {
    const dist = this.tmpB.set(p.x, p.y, p.z).distanceTo(this.eye);
    this.tmpB.project(this.camera);
    if (this.tmpB.z > 1) return null;
    const pxPerRad = h / 2 / Math.tan((this.camera.fov * Math.PI) / 360);
    return { x: ((this.tmpB.x + 1) / 2) * w, y: ((1 - this.tmpB.y) / 2) * h, dist, radiusPx: (radius / Math.max(dist, 1)) * pxPerRad };
  }

  /** Unit direction from the eye to a world point. */
  directionTo(p: { x: number; y: number; z: number }): { x: number; y: number; z: number } {
    this.tmpA.set(p.x, p.y, p.z).sub(this.eye).normalize();
    return { x: this.tmpA.x, y: this.tmpA.y, z: this.tmpA.z };
  }

  /** Screen position (pixels) of the bogey, or null when behind the camera. */
  bogeyOnScreen(w: number, h: number): { x: number; y: number; dist: number } | null {
    const p = this.tmpB.copy(this.bogeyPos).project(this.camera);
    if (p.z > 1) return null;
    return { x: ((p.x + 1) / 2) * w, y: ((1 - p.y) / 2) * h, dist: this.bogeyPos.distanceTo(this.eye) };
  }

  /**
   * Islands, batched: every island's hill and beach are baked into two merged meshes (one per material),
   * so 70 islands cost 2 draw calls instead of 140. The layout is seeded, so it is the same every visit.
   */
  private addIslands(): void {
    const rock = new THREE.MeshLambertMaterial({ color: 0x5d6b4a, flatShading: true });
    const sand = new THREE.MeshLambertMaterial({ color: 0xc9b98a, flatShading: true });
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const hills: THREE.BufferGeometry[] = [];
    const beaches: THREE.BufferGeometry[] = [];
    const place = new THREE.Matrix4();
    const local = new THREE.Matrix4();
    for (let i = 0; i < 70; i++) {
      const size = 400 + rnd() * 2600;
      const height = size * (0.25 + rnd() * 0.5);
      const hill = new THREE.ConeGeometry(size, height, 7).applyMatrix4(local.makeTranslation(0, height / 2, 0));
      const beach = new THREE.CylinderGeometry(size * 1.15, size * 1.2, 8, 9);
      const x = (rnd() - 0.5) * 90000;
      const z = (rnd() - 0.5) * 90000;
      place.makeRotationY(rnd() * Math.PI).setPosition(x, 0, z);
      hills.push(hill.applyMatrix4(place));
      beaches.push(beach.applyMatrix4(place));
    }
    this.scene.add(new THREE.Mesh(mergeGeometries(hills), rock), new THREE.Mesh(mergeGeometries(beaches), sand));
    hills.concat(beaches).forEach((g) => g.dispose());
  }

  /** Clouds, batched the same way: 240 puffs in one draw call. */
  private addClouds(): void {
    const mat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, flatShading: true });
    let seed = 99;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const puffs: THREE.BufferGeometry[] = [];
    const m = new THREE.Matrix4();
    const s = new THREE.Matrix4();
    for (let i = 0; i < 60; i++) {
      const offsets: { r: number; x: number; y: number; z: number }[] = [];
      for (let j = 0; j < 4; j++) offsets.push({ r: 300 + rnd() * 500, x: (rnd() - 0.5) * 1200, y: (rnd() - 0.5) * 150, z: (rnd() - 0.5) * 600 });
      const cx = (rnd() - 0.5) * 70000;
      const cy = 1800 + rnd() * 3500;
      const cz = (rnd() - 0.5) * 70000;
      for (const o of offsets) {
        const g = new THREE.IcosahedronGeometry(o.r, 0);
        g.applyMatrix4(s.makeScale(1, 0.45, 1));
        g.applyMatrix4(m.makeTranslation(cx + o.x, cy + o.y, cz + o.z));
        puffs.push(g);
      }
    }
    this.scene.add(new THREE.Mesh(mergeGeometries(puffs), mat));
    puffs.forEach((g) => g.dispose());
  }

  /** A missile: white body with a bright motor glow at the tail, scaled up so it can be followed by eye. */
  private makeMissile(): THREE.Object3D {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 3, 6), new THREE.MeshBasicMaterial({ color: 0xf2f2f2 }));
    body.rotation.x = Math.PI / 2; // along z
    g.add(body);
    const glow = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 0), new THREE.MeshBasicMaterial({ color: 0xffd27a }));
    glow.position.z = -1.8; // lookAt points +z at the target, so the tail is at -z
    g.add(glow);
    g.scale.setScalar(4);
    return g;
  }

  /** A generic tailless delta, not a copy of any real aircraft's shape. */
  private makeJet(color: number): THREE.Group {
    const g = new THREE.Group();
    const mat = new THREE.MeshLambertMaterial({ color, flatShading: true });
    mat.userData.tint = color;
    const shape = new THREE.Shape();
    shape.moveTo(0, -9);
    shape.lineTo(7, 5);
    shape.lineTo(3, 4);
    shape.lineTo(0, 6);
    shape.lineTo(-3, 4);
    shape.lineTo(-7, 5);
    shape.closePath();
    const wing = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.8, bevelEnabled: false }), mat);
    // +90 degrees puts the shape's apex (y = -9) at -z, the jet's nose (the camera convention: forward is -z).
    wing.rotation.x = Math.PI / 2;
    wing.position.y = 0.8; // extrusion now goes downward; lift it back under the body
    g.add(wing);
    const body = new THREE.Mesh(new THREE.ConeGeometry(1.2, 14, 6), mat);
    body.rotation.x = -Math.PI / 2;
    body.position.set(0, 0.8, -1);
    g.add(body);
    g.scale.setScalar(3); // easier to spot at a distance for this first build
    return g;
  }

}
