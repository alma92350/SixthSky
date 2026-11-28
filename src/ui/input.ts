import type { FlightInput } from '../flight/model';
import type { Head } from '../flight/head';

/**
 * One input state fed by keyboard, touch (left-thumb stick + right-side throttle) and gamepads.
 * Keyboard: S / ↓ pull, W / ↑ push, A D / ← → roll, Shift / Ctrl throttle up / down.
 */
export class Controls {
  readonly state: FlightInput = { pitch: 0, roll: 0, throttle: 0.6 };
  private keys = new Set<string>();
  private stick = { active: false, id: -1, x0: 0, y0: 0, dx: 0, dy: 0 };
  /** Free-look offset set by dragging the view; springs back to centre on release. */
  readonly look: Head = { yaw: 0, pitch: 0 };
  /** True while F / the FIRE button / gamepad A is held. */
  fire = false;
  /** True while V / Space / the padlock button is held. */
  padlock = false;
  private lookDrag = { active: false, id: -1, x: 0, y: 0 };
  invertPitch = false;
  sensitivity = 1;

  constructor(
    private readonly stickEl: HTMLElement,
    private readonly knobEl: HTMLElement,
    private readonly throttleEl: HTMLInputElement,
    lookEl: HTMLElement,
    padlockEl: HTMLElement,
    fireEl: HTMLElement,
  ) {
    window.addEventListener('keydown', (e) => {
      this.keys.add(e.code);
      if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());

    stickEl.addEventListener('pointerdown', (e) => {
      this.stick = { active: true, id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0 };
      stickEl.setPointerCapture(e.pointerId);
    });
    stickEl.addEventListener('pointermove', (e) => {
      if (!this.stick.active || e.pointerId !== this.stick.id) return;
      const r = 60;
      this.stick.dx = Math.max(-1, Math.min(1, (e.clientX - this.stick.x0) / r));
      this.stick.dy = Math.max(-1, Math.min(1, (e.clientY - this.stick.y0) / r));
      knobEl.style.transform = `translate(${this.stick.dx * 40}px, ${this.stick.dy * 40}px)`;
    });
    const release = () => {
      this.stick = { active: false, id: -1, x0: 0, y0: 0, dx: 0, dy: 0 };
      knobEl.style.transform = '';
    };
    stickEl.addEventListener('pointerup', release);
    stickEl.addEventListener('pointercancel', release);
    // Free-look: drag the view (mouse anywhere, finger on the right side; the left side is the stick).
    lookEl.addEventListener('pointerdown', (e) => {
      if (this.lookDrag.active) return;
      this.lookDrag = { active: true, id: e.pointerId, x: e.clientX, y: e.clientY };
      lookEl.setPointerCapture(e.pointerId);
    });
    lookEl.addEventListener('pointermove', (e) => {
      if (!this.lookDrag.active || e.pointerId !== this.lookDrag.id) return;
      this.look.yaw -= (e.clientX - this.lookDrag.x) * 0.006;
      this.look.pitch += (e.clientY - this.lookDrag.y) * 0.006 * (this.invertPitch ? -1 : 1);
      this.lookDrag.x = e.clientX;
      this.lookDrag.y = e.clientY;
    });
    const lookEnd = (e: PointerEvent) => {
      if (e.pointerId === this.lookDrag.id) this.lookDrag.active = false;
    };
    lookEl.addEventListener('pointerup', lookEnd);
    lookEl.addEventListener('pointercancel', lookEnd);

    let padPointer = false;
    padlockEl.addEventListener('pointerdown', (e) => {
      padPointer = true;
      padlockEl.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    const padEnd = () => (padPointer = false);
    padlockEl.addEventListener('pointerup', padEnd);
    padlockEl.addEventListener('pointercancel', padEnd);
    this.padlockPointer = () => padPointer;

    let firePointer = false;
    fireEl.addEventListener('pointerdown', (e) => {
      firePointer = true;
      fireEl.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    const fireEnd = () => (firePointer = false);
    fireEl.addEventListener('pointerup', fireEnd);
    fireEl.addEventListener('pointercancel', fireEnd);
    this.firePointer = () => firePointer;

    throttleEl.addEventListener('input', () => (this.state.throttle = Number(throttleEl.value) / 100));
  }

  private padlockPointer: () => boolean = () => false;
  private firePointer: () => boolean = () => false;

  /** Call once per frame. */
  update(dt: number): FlightInput {
    const k = this.keys;
    let pitch = (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0) - (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0);
    let roll = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    const thrDelta = (k.has('ShiftLeft') || k.has('ShiftRight') ? 1 : 0) - (k.has('ControlLeft') || k.has('ControlRight') ? 1 : 0);

    if (this.stick.active) {
      pitch = this.stick.dy; // drag down = pull, like a real stick
      roll = this.stick.dx;
    }

    const pad = navigator.getGamepads?.().find((g) => g && g.connected);
    if (pad) {
      const dz = (v: number) => (Math.abs(v) < 0.12 ? 0 : v);
      const ax = dz(pad.axes[0] ?? 0);
      const ay = dz(pad.axes[1] ?? 0);
      if (ax || ay) {
        roll = ax;
        pitch = ay;
      }
      const rt = pad.buttons[7]?.value ?? 0;
      const lt = pad.buttons[6]?.value ?? 0;
      if (rt || lt) this.state.throttle = Math.max(0, Math.min(1, this.state.throttle + (rt - lt) * dt * 0.6));
    }

    this.padlock = k.has('KeyV') || k.has('Space') || this.padlockPointer() || !!pad?.buttons[5]?.pressed;
    this.fire = k.has('KeyF') || this.firePointer() || !!pad?.buttons[0]?.pressed;
    if (!this.lookDrag.active) {
      const back = Math.exp(-6 * dt); // free-look springs back when released
      this.look.yaw *= back;
      this.look.pitch *= back;
    }

    if (thrDelta) this.state.throttle = Math.max(0, Math.min(1, this.state.throttle + thrDelta * dt * 0.5));
    this.throttleEl.value = String(Math.round(this.state.throttle * 100));

    const shape = (v: number) => Math.sign(v) * Math.abs(v) ** 1.5 * this.sensitivity; // finer control near centre
    this.state.pitch = Math.max(-1, Math.min(1, shape(pitch) * (this.invertPitch ? -1 : 1)));
    this.state.roll = Math.max(-1, Math.min(1, shape(roll)));
    return this.state;
  }
}
