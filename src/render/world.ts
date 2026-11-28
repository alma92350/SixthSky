import * as THREE from 'three';
import type { FlightState } from '../flight/model';
import type { Quality } from '../core/save';
import { aimAt, clampHead, stepHead, type Head } from '../flight/head';

/**
 * Sea, islands, clouds and one orbiting bogey. The airframe (with the cockpit fixed to it) is a
 * group; the camera sits on a head node inside it that can turn within neck limits (FR-02).
 */
export class World {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(72, 1, 0.05, 60000);
  readonly aircraft = new THREE.Group();
  private readonly headNode = new THREE.Group();
  private head: Head = { yaw: 0, pitch: 0 };
  private readonly sea: THREE.Mesh;
  private readonly clouds: THREE.Group[] = [];
  private pixelCap = 1.5;
  private readonly bogey: THREE.Group;
  readonly bogeyPos = new THREE.Vector3();

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.pixelCap));
    const sky = new THREE.Color(0x8fb8e0);
    this.scene.background = sky;
    this.scene.fog = new THREE.Fog(sky, 4000, 38000);

    this.scene.add(new THREE.HemisphereLight(0xdfeeff, 0x2a4058, 1.4));
    const sun = new THREE.DirectionalLight(0xfff2dd, 1.6);
    sun.position.set(-1, 2, -1.5);
    this.scene.add(sun);

    this.sea = new THREE.Mesh(new THREE.PlaneGeometry(120000, 120000), new THREE.MeshLambertMaterial({ color: 0x1f4f73 }));
    this.sea.rotation.x = -Math.PI / 2;
    this.scene.add(this.sea);

    this.addIslands();
    this.addClouds();
    this.bogey = this.makeJet(0x6b6f76);
    this.scene.add(this.bogey);
    this.headNode.position.set(0, 1.2, 0);
    this.headNode.add(this.camera);
    const cockpit = this.makeCockpit();
    cockpit.position.set(0, 1.2, 0); // fixed to the airframe: the head turns, the canopy does not
    this.aircraft.add(this.headNode, cockpit);
    this.scene.add(this.aircraft);
  }

  /** Graphics tier: render resolution and how many clouds are drawn. */
  setQuality(q: Quality): void {
    this.pixelCap = q === 'low' ? 1 : q === 'medium' ? 1.5 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.pixelCap));
    this.clouds.forEach((c, i) => (c.visible = q === 'high' || (q === 'medium' && i % 2 === 0)));
  }

  resize(w: number, h: number): void {
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // Phones in portrait get a wider vertical view so the horizon stays readable.
    this.camera.fov = w < h ? 90 : 72;
    this.camera.updateProjectionMatrix();
  }

  /**
   * @param foe the opponent's flight state
   * @param look free-look offset from the controls (head angles); ignored while padlocking
   * @param padlock true to swing the head toward the bogey
   */
  update(s: FlightState, dt: number, foe: FlightState, look: Head = { yaw: 0, pitch: 0 }, padlock = false): void {
    this.aircraft.position.set(s.x, s.y, s.z);
    // The nose points above the flight path by the angle of attack.
    this.aircraft.rotation.set(s.pitch + s.aoa, -s.heading, -s.roll, 'YXZ');
    this.aircraft.updateMatrixWorld(true);
    const goal = padlock ? aimAt(this.aircraft.worldToLocal(this.bogeyPos.clone())) : clampHead(look);
    this.head = stepHead(this.head, goal, dt);
    this.headNode.rotation.set(this.head.pitch, this.head.yaw, 0, 'YXZ');
    // The sea follows the player so it never ends.
    this.sea.position.set(Math.round(s.x / 1000) * 1000, 0, Math.round(s.z / 1000) * 1000);

    // The bogey is a real flight-model jet flown by the AI.
    this.bogeyPos.set(foe.x, foe.y, foe.z);
    this.bogey.position.copy(this.bogeyPos);
    this.bogey.rotation.set(foe.pitch + foe.aoa, -foe.heading, -foe.roll, 'YXZ');
    this.aircraft.updateMatrixWorld(true);
  }

  render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  /** Screen position (pixels) of any world point, or null when it is behind the camera. */
  project(x: number, y: number, z: number, w: number, h: number): { x: number; y: number } | null {
    const p = new THREE.Vector3(x, y, z).project(this.camera);
    if (p.z > 1) return null;
    return { x: ((p.x + 1) / 2) * w, y: ((1 - p.y) / 2) * h };
  }

  /** Screen position (pixels) of the bogey, or null when behind the camera. */
  bogeyOnScreen(w: number, h: number): { x: number; y: number; dist: number } | null {
    const p = this.bogeyPos.clone().project(this.camera);
    if (p.z > 1) return null;
    const eye = this.camera.getWorldPosition(new THREE.Vector3());
    return { x: ((p.x + 1) / 2) * w, y: ((1 - p.y) / 2) * h, dist: this.bogeyPos.distanceTo(eye) };
  }

  private addIslands(): void {
    const rock = new THREE.MeshLambertMaterial({ color: 0x5d6b4a, flatShading: true });
    const sand = new THREE.MeshLambertMaterial({ color: 0xc9b98a, flatShading: true });
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 70; i++) {
      const g = new THREE.Group();
      const size = 400 + rnd() * 2600;
      const hill = new THREE.Mesh(new THREE.ConeGeometry(size, size * (0.25 + rnd() * 0.5), 7), rock);
      hill.position.y = (hill.geometry as THREE.ConeGeometry).parameters.height / 2;
      const beach = new THREE.Mesh(new THREE.CylinderGeometry(size * 1.15, size * 1.2, 8, 9), sand);
      g.add(beach, hill);
      g.position.set((rnd() - 0.5) * 90000, 0, (rnd() - 0.5) * 90000);
      g.rotation.y = rnd() * Math.PI;
      this.scene.add(g);
    }
  }

  private addClouds(): void {
    const mat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, flatShading: true });
    let seed = 99;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 60; i++) {
      const c = new THREE.Group();
      for (let j = 0; j < 4; j++) {
        const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(300 + rnd() * 500, 0), mat);
        puff.position.set((rnd() - 0.5) * 1200, (rnd() - 0.5) * 150, (rnd() - 0.5) * 600);
        puff.scale.y = 0.45;
        c.add(puff);
      }
      c.position.set((rnd() - 0.5) * 70000, 1800 + rnd() * 3500, (rnd() - 0.5) * 70000);
      this.scene.add(c);
      this.clouds.push(c);
    }
  }

  /** A generic tailless delta, not a copy of any real aircraft's shape. */
  private makeJet(color: number): THREE.Group {
    const g = new THREE.Group();
    const mat = new THREE.MeshLambertMaterial({ color, flatShading: true });
    const shape = new THREE.Shape();
    shape.moveTo(0, 9); // nose; the mesh is rotated so +y of the shape points forward (-z)
    shape.lineTo(7, -5);
    shape.lineTo(3, -4);
    shape.lineTo(0, -6);
    shape.lineTo(-3, -4);
    shape.lineTo(-7, -5);
    shape.closePath();
    const wing = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.8, bevelEnabled: false }), mat);
    wing.rotation.x = -Math.PI / 2;
    g.add(wing);
    const body = new THREE.Mesh(new THREE.ConeGeometry(1.2, 14, 6), mat);
    body.rotation.x = -Math.PI / 2;
    body.position.set(0, 0.8, -1);
    g.add(body);
    g.scale.setScalar(3); // easier to spot at a distance for this first build
    return g;
  }

  /** Canopy frame, glare shield and dark display panels, all attached to the pilot's head. */
  private makeCockpit(): THREE.Group {
    const g = new THREE.Group();
    const frame = new THREE.MeshBasicMaterial({ color: 0x15191e });
    const panel = new THREE.MeshBasicMaterial({ color: 0x0c0f12 });
    const screen = new THREE.MeshBasicMaterial({ color: 0x0f2a22 });

    const dash = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.5, 0.6), panel);
    dash.position.set(0, -0.62, -0.9);
    g.add(dash);
    const shield = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 0.35), frame);
    shield.position.set(0, -0.36, -0.8);
    g.add(shield);
    // One large area display, as expected in a sixth-gen cockpit.
    const lad = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.22), screen);
    lad.position.set(0, -0.48, -0.59);
    lad.rotation.x = -0.35;
    g.add(lad);
    // Canopy bow and side rails.
    const bow = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.022, 6, 32, Math.PI), frame);
    bow.position.set(0, -0.35, -1.25);
    g.add(bow);
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 2.4), frame);
      rail.position.set(side * 0.78, -0.42, -0.2);
      g.add(rail);
    }
    return g;
  }
}
