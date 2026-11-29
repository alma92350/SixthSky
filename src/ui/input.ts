import type { FlightInput } from '../flight/model';
import type { XrControls } from './xrpad';

/**
 * One input state fed by keyboard, touch (left-thumb stick + right-side throttle) and gamepads.
 * Keyboard: S / ↓ pull, W / ↑ push, A D / ← → roll, Shift / Ctrl throttle up / down.
 * Weapons: hold F (or FIRE, or gamepad A) for the gun; press R (or MSL, or gamepad B) to launch a missile;
 * hold C (or FLR, or gamepad Y) to release flares.
 * View: hold Space (or the PADLOCK button, or R3) to lock the head onto the threat;
 * drag with the mouse or a finger (or the right stick) to look around.
 */
const LOOK_RAD_PER_PX = 0.005;
const AIM_RAD_PER_PX = 0.0025; // mouse-aim: how far the aim point moves per pixel
const LOOK_STICK_RATE = 2.5; // rad/s at full right-stick deflection

export class Controls {
  readonly state: FlightInput = { pitch: 0, roll: 0, throttle: 0.6 };
  private keys = new Set<string>();
  private stick = { active: false, id: -1, x0: 0, y0: 0, dx: 0, dy: 0 };
  invertPitch = false;
  sensitivity = 1;
  /** Touch PADLOCK button state (tap to lock, tap again to release). */
  padlockLatched = false;
  private look = { yaw: 0, pitch: 0 };
  private lookPointer = { id: -1, x: 0, y: 0 };
  private stickLooking = false;
  private padLocked = false;
  private gunTouch = false;
  private flareTouch = false;
  private padFlare = false;
  private padGun = false;
  private missileQueued = false;
  private padMissileWas = false;
  /** Radar on or off (toggled by V, the RDR button or gamepad X). */
  radarOn = true;
  private padRadarWas = false;
  private mrmQueued = false;
  /** Drone orders (FR-07): set by keys 4-9, the touch order bar or the gamepad D-pad; read once. */
  private orderQueued: 'attack' | 'screen' | 'scout' | 'decoy' | 'rejoin' | null = null;
  private weaponsToggleQueued = false;
  private padDpadWas = [false, false, false, false, false];
  private padMrmWas = false;
  /** Mouse-aim mode (PC): mouse movement moves an aim point instead of the head; Alt held = free look. */
  mouseAim = false;
  private aimMove = { yaw: 0, pitch: 0 };
  private mouseGun = false;
  private padFlying = false;
  /** VR hand controllers this frame (set by main.ts while in VR; null otherwise). */
  xr: XrControls | null = null;

  constructor(
    private readonly stickEl: HTMLElement,
    private readonly knobEl: HTMLElement,
    private readonly throttleEl: HTMLInputElement,
    lookEl: HTMLElement,
    padlockBtn: HTMLElement,
    fireBtn: HTMLElement,
    missileBtn: HTMLElement,
    flareBtn: HTMLElement,
    radarBtn: HTMLElement,
    mrmBtn: HTMLElement,
  ) {
    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyR' && !e.repeat) this.missileQueued = true;
      if (e.code === 'KeyV' && !e.repeat) this.radarOn = !this.radarOn;
      if (e.code === 'KeyT' && !e.repeat) this.mrmQueued = true;
      const order = ({ Digit4: 'attack', Digit5: 'screen', Digit6: 'scout', Digit7: 'decoy', Digit8: 'rejoin' } as const)[e.code as 'Digit4'];
      if (order && !e.repeat) this.orderQueued = order;
      if (e.code === 'Digit9' && !e.repeat) this.weaponsToggleQueued = true;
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
    throttleEl.addEventListener('input', () => (this.state.throttle = Number(throttleEl.value) / 100));

    // Mouse aim: moving the mouse moves the aim point; left button = gun, right button = missile.
    // A click captures the pointer (pointer lock) so the mouse can turn without hitting the screen edge.
    window.addEventListener('pointermove', (e) => {
      if (!this.mouseAim || e.pointerType !== 'mouse' || e.altKey) return;
      this.aimMove.yaw += e.movementX * AIM_RAD_PER_PX;
      this.aimMove.pitch -= e.movementY * AIM_RAD_PER_PX;
    });
    lookEl.addEventListener('contextmenu', (e) => e.preventDefault());

    // Free look: drag anywhere that is not a control (mouse drag, or a finger on the free part of the screen).
    lookEl.addEventListener('pointerdown', (e) => {
      if (this.mouseAim && e.pointerType === 'mouse' && !e.altKey) {
        if (e.button === 0) this.mouseGun = true;
        if (e.button === 2) this.missileQueued = true;
        if (document.pointerLockElement !== lookEl) lookEl.requestPointerLock?.()?.catch?.(() => {});
        return;
      }
      if (this.lookPointer.id !== -1) return;
      this.lookPointer = { id: e.pointerId, x: e.clientX, y: e.clientY };
      lookEl.setPointerCapture(e.pointerId);
    });
    lookEl.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.lookPointer.id) return;
      this.look.yaw += (e.clientX - this.lookPointer.x) * LOOK_RAD_PER_PX;
      this.look.pitch -= (e.clientY - this.lookPointer.y) * LOOK_RAD_PER_PX; // drag up = look up
      this.lookPointer.x = e.clientX;
      this.lookPointer.y = e.clientY;
    });
    const endLook = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button === 0) this.mouseGun = false;
      if (e.pointerId === this.lookPointer.id) this.lookPointer = { id: -1, x: 0, y: 0 };
    };
    lookEl.addEventListener('pointerup', endLook);
    lookEl.addEventListener('pointercancel', endLook);

    fireBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.gunTouch = true;
      fireBtn.setPointerCapture(e.pointerId);
    });
    const stopGun = () => (this.gunTouch = false);
    fireBtn.addEventListener('pointerup', stopGun);
    fireBtn.addEventListener('pointercancel', stopGun);
    mrmBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.mrmQueued = true;
    });
    radarBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.radarOn = !this.radarOn;
    });
    flareBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.flareTouch = true;
      flareBtn.setPointerCapture(e.pointerId);
    });
    const stopFlare = () => (this.flareTouch = false);
    flareBtn.addEventListener('pointerup', stopFlare);
    flareBtn.addEventListener('pointercancel', stopFlare);
    missileBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.missileQueued = true;
    });

    padlockBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.padlockLatched = !this.padlockLatched;
    });
  }

  /** True while the gun trigger is held. */
  get gun(): boolean {
    return this.keys.has('KeyF') || this.gunTouch || this.padGun || this.mouseGun || !!this.xr?.gun;
  }

  /** True while the flare button is held (releases are rate-limited by the simulation). */
  get flare(): boolean {
    return this.keys.has('KeyC') || this.flareTouch || this.padFlare || !!this.xr?.flare;
  }

  /** A new drone order, once per press (null when none). */
  takeDroneOrder(): 'attack' | 'screen' | 'scout' | 'decoy' | 'rejoin' | null {
    const o = this.orderQueued;
    this.orderQueued = null;
    return o;
  }

  /** True once per weapons free/hold toggle. */
  takeWeaponsToggle(): boolean {
    const q = this.weaponsToggleQueued;
    this.weaponsToggleQueued = false;
    return q;
  }

  /** The touch order bar calls this. */
  queueOrder(o: 'attack' | 'screen' | 'scout' | 'decoy' | 'rejoin' | 'weapons'): void {
    if (o === 'weapons') this.weaponsToggleQueued = true;
    else this.orderQueued = o;
  }

  /** True once per radar-missile press (T, MRM button, gamepad RB); resets when read. */
  takeRadarMissile(): boolean {
    const q = this.mrmQueued;
    this.mrmQueued = false;
    return q;
  }

  /** True once per missile press (keyboard, button or gamepad); resets when read. */
  takeMissile(): boolean {
    const q = this.missileQueued;
    this.missileQueued = false;
    return q;
  }

  /** True while the head should chase the threat: Space held, the PADLOCK button latched, or R3 held. */
  get padlock(): boolean {
    return this.keys.has('Space') || this.padlockLatched || this.padLocked;
  }

  /** True while the player is actively looking around (drag or right stick), so the head must not spring back. */
  get looking(): boolean {
    return this.lookPointer.id !== -1 || this.stickLooking;
  }

  /** Mouse-aim movement accumulated since the last call (rad); resets the accumulator. */
  takeAim(): { yaw: number; pitch: number } {
    const out = this.aimMove;
    this.aimMove = { yaw: 0, pitch: 0 };
    return out;
  }

  /** True while the player flies by hand (keys, thumb stick or gamepad), which overrides mouse aim. */
  get manualActive(): boolean {
    const k = this.keys;
    const keyFlying = ['KeyW', 'KeyS', 'KeyA', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].some((c) => k.has(c));
    return keyFlying || this.stick.active || this.padFlying || (!!this.xr && (this.xr.pitch !== 0 || this.xr.roll !== 0));
  }

  /** Free-look movement accumulated since the last call (rad); resets the accumulator. */
  takeLook(): { yaw: number; pitch: number } {
    const out = this.look;
    this.look = { yaw: 0, pitch: 0 };
    return out;
  }

  /** Forget view state (new flight, back to the menu). */
  resetView(): void {
    this.padlockLatched = false;
    this.radarOn = true;
    this.mrmQueued = false;
    this.missileQueued = false;
    this.gunTouch = false;
    this.flareTouch = false;
    this.mouseGun = false;
    this.aimMove = { yaw: 0, pitch: 0 };
    this.look = { yaw: 0, pitch: 0 };
    this.lookPointer = { id: -1, x: 0, y: 0 };
  }

  /** Call once per frame. `tilt` is stick deflection from the phone's motion sensor (gyro aiming), if on. */
  update(dt: number, tilt: { roll: number; pitch: number } | null = null): FlightInput {
    const k = this.keys;
    let pitch = (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0) - (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0);
    let roll = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    const thrDelta = (k.has('ShiftLeft') || k.has('ShiftRight') ? 1 : 0) - (k.has('ControlLeft') || k.has('ControlRight') ? 1 : 0);

    if (tilt && (tilt.roll !== 0 || tilt.pitch !== 0)) {
      pitch = tilt.pitch;
      roll = tilt.roll;
    }
    if (this.stick.active) {
      pitch = this.stick.dy; // drag down = pull, like a real stick (the thumb stick overrides tilt)
      roll = this.stick.dx;
    }

    const pad = navigator.getGamepads?.().find((g) => g && g.connected);
    if (!pad) {
      this.padFlying = false;
      this.stickLooking = false;
      this.padLocked = false;
      this.padGun = false;
      this.padFlare = false;
    }
    if (pad) {
      const dz = (v: number) => (Math.abs(v) < 0.12 ? 0 : v);
      const ax = dz(pad.axes[0] ?? 0);
      const ay = dz(pad.axes[1] ?? 0);
      this.padFlying = ax !== 0 || ay !== 0;
      if (ax || ay) {
        roll = ax;
        pitch = ay;
      }
      // Right stick looks around; R3 (stick click) holds padlock.
      const rx = dz(pad.axes[2] ?? 0);
      const ry = dz(pad.axes[3] ?? 0);
      this.stickLooking = rx !== 0 || ry !== 0;
      this.look.yaw += rx * LOOK_STICK_RATE * dt;
      this.look.pitch -= ry * LOOK_STICK_RATE * dt;
      this.padLocked = pad.buttons[11]?.pressed ?? false;
      this.padGun = pad.buttons[0]?.pressed ?? false;
      this.padFlare = pad.buttons[3]?.pressed ?? false;
      const radarDown = pad.buttons[2]?.pressed ?? false;
      if (radarDown && !this.padRadarWas) this.radarOn = !this.radarOn;
      this.padRadarWas = radarDown;
      // D-pad: up attack, down rejoin, left screen, right scout; Select toggles weapons free/hold.
      const dpad = [12, 13, 14, 15, 8].map((b) => pad.buttons[b]?.pressed ?? false);
      const dpadOrders = ['attack', 'rejoin', 'screen', 'scout'] as const;
      dpad.forEach((down, i) => {
        if (down && !this.padDpadWas[i]) {
          if (i < 4) this.orderQueued = dpadOrders[i]!;
          else this.weaponsToggleQueued = true;
        }
      });
      this.padDpadWas = dpad;
      const mrmDown = pad.buttons[5]?.pressed ?? false;
      if (mrmDown && !this.padMrmWas) this.mrmQueued = true;
      this.padMrmWas = mrmDown;
      const missileBtnDown = pad.buttons[1]?.pressed ?? false;
      if (missileBtnDown && !this.padMissileWas) this.missileQueued = true;
      this.padMissileWas = missileBtnDown;
      const rt = pad.buttons[7]?.value ?? 0;
      const lt = pad.buttons[6]?.value ?? 0;
      if (rt || lt) this.state.throttle = Math.max(0, Math.min(1, this.state.throttle + (rt - lt) * dt * 0.6));
    }

    const xr = this.xr;
    if (xr) {
      if (xr.pitch || xr.roll) {
        pitch = xr.pitch;
        roll = xr.roll;
      }
      if (xr.throttleRate) this.state.throttle = Math.max(0, Math.min(1, this.state.throttle + xr.throttleRate * dt * 0.5));
      if (xr.missile) this.missileQueued = true;
      if (xr.radarMissile) this.mrmQueued = true;
      if (xr.radarToggle) this.radarOn = !this.radarOn;
      if (xr.weaponsToggle) this.weaponsToggleQueued = true;
    }

    if (thrDelta) this.state.throttle = Math.max(0, Math.min(1, this.state.throttle + thrDelta * dt * 0.5));
    this.throttleEl.value = String(Math.round(this.state.throttle * 100));

    const shape = (v: number) => Math.sign(v) * Math.abs(v) ** 1.5 * this.sensitivity; // finer control near centre
    this.state.pitch = Math.max(-1, Math.min(1, shape(pitch) * (this.invertPitch ? -1 : 1)));
    this.state.roll = Math.max(-1, Math.min(1, shape(roll)));
    return this.state;
  }
}
