import * as THREE from 'three';
import type { Vec3 } from '../sim/geom';

/** Visual-only effects: gun tracers, sparks, smoke and explosions. They never feed back into the simulation. */
export class Effects {
  private readonly tracers: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number }[] = [];
  private readonly puffs: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; life: number; maxLife: number; size: number; grow: number }[] = [];
  private tracerNext = 0;
  private puffNext = 0;
  private seed = 12345;

  constructor(private readonly scene: THREE.Scene) {
    const tGeo = new THREE.BoxGeometry(0.3, 0.3, 24);
    const tMat = new THREE.MeshBasicMaterial({ color: 0xffd66b });
    for (let i = 0; i < 64; i++) {
      const mesh = new THREE.Mesh(tGeo, tMat);
      mesh.visible = false;
      scene.add(mesh);
      this.tracers.push({ mesh, vel: new THREE.Vector3(), life: 0 });
    }
    const pGeo = new THREE.IcosahedronGeometry(1, 0);
    for (let i = 0; i < 120; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false });
      const mesh = new THREE.Mesh(pGeo, mat);
      mesh.visible = false;
      scene.add(mesh);
      this.puffs.push({ mesh, mat, life: 0, maxLife: 1, size: 1, grow: 1 });
    }
  }

  /** Cheap repeatable noise for visuals (no Math.random: effects look the same on every replay). */
  private rnd(): number {
    this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0;
    return this.seed / 4294967296;
  }

  tracer(origin: Vec3, dir: Vec3, ownVelocity: Vec3): void {
    const t = this.tracers[this.tracerNext++ % this.tracers.length]!;
    const vel = t.vel.set(dir.x * 1000 + ownVelocity.x, dir.y * 1000 + ownVelocity.y, dir.z * 1000 + ownVelocity.z);
    t.mesh.position.set(origin.x, origin.y, origin.z);
    t.mesh.lookAt(origin.x + vel.x, origin.y + vel.y, origin.z + vel.z);
    t.mesh.visible = true;
    t.life = 0.9;
  }

  private puff(pos: Vec3, color: number, size: number, life: number, grow: number, spread: number): void {
    const p = this.puffs[this.puffNext++ % this.puffs.length]!;
    p.mesh.position.set(pos.x + (this.rnd() - 0.5) * spread, pos.y + (this.rnd() - 0.5) * spread, pos.z + (this.rnd() - 0.5) * spread);
    p.mat.color.setHex(color);
    p.size = size;
    p.grow = grow;
    p.life = p.maxLife = life;
    p.mesh.scale.setScalar(size);
    p.mesh.visible = true;
  }

  spark(pos: Vec3): void {
    for (let i = 0; i < 3; i++) this.puff(pos, 0xffc94a, 4, 0.25, 2, 14);
  }

  smoke(pos: Vec3): void {
    this.puff(pos, 0x3a3a3a, 7, 2.2, 4, 6);
  }

  explosion(pos: Vec3): void {
    for (let i = 0; i < 14; i++) this.puff(pos, i % 3 === 0 ? 0xffffff : i % 3 === 1 ? 0xff9a2e : 0x4a4a4a, 14, 1.4 + this.rnd() * 0.8, 30, 40);
  }

  clear(): void {
    for (const t of this.tracers) (t.mesh.visible = false), (t.life = 0);
    for (const p of this.puffs) (p.mesh.visible = false), (p.life = 0);
  }

  update(dt: number): void {
    for (const t of this.tracers) {
      if (t.life <= 0) continue;
      t.life -= dt;
      if (t.life <= 0) t.mesh.visible = false;
      else t.mesh.position.addScaledVector(t.vel, dt);
    }
    for (const p of this.puffs) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      const k = 1 - p.life / p.maxLife;
      p.mesh.scale.setScalar(p.size + p.grow * k * 2);
      p.mat.opacity = 1 - k;
    }
  }
}
