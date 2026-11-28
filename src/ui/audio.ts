/**
 * Pilot breathing from synthesised noise, driven by G and G stress. Browsers only allow audio after a user
 * gesture, so `start()` is called from the Fly button. Everything is guarded: no audio is never an error.
 */
export class Breath {
  muted = false;
  private ctx: AudioContext | null = null;
  private gain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private phase = 0;

  start(): void {
    try {
      if (!this.ctx) {
        const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return;
        const ctx = new Ctor();
        const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let seed = 12345; // fixed seed: the same hiss every time
        for (let i = 0; i < data.length; i++) {
          seed = (seed * 16807) % 2147483647;
          data[i] = (seed / 2147483647) * 2 - 1;
        }
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 700;
        filter.Q.value = 0.8;
        const gain = ctx.createGain();
        gain.gain.value = 0;
        src.connect(filter).connect(gain).connect(ctx.destination);
        src.start();
        this.ctx = ctx;
        this.gain = gain;
        this.filter = filter;
      }
      void this.ctx.resume();
    } catch {
      /* audio is a bonus */
    }
  }

  stop(): void {
    try {
      this.gain?.gain.setTargetAtTime(0, this.ctx?.currentTime ?? 0, 0.1);
      void this.ctx?.suspend();
    } catch {
      /* ignore */
    }
  }

  /** Call every frame. `stress` is 0..1 from the G model. */
  update(g: number, stress: number, dt: number): void {
    if (!this.ctx || !this.gain || !this.filter) return;
    try {
      const rate = 0.28 + Math.max(0, g - 1) * 0.06 + stress * 0.6; // breaths per second
      this.phase = (this.phase + dt * rate * Math.PI * 2) % (Math.PI * 2);
      const breath = 0.5 + 0.5 * Math.sin(this.phase);
      const strain = Math.min(1, Math.max(0, (g - 3) / 6) + stress * 0.5);
      const level = this.muted ? 0 : (0.012 + 0.05 * breath) * (0.5 + strain * 1.5);
      const now = this.ctx.currentTime;
      this.gain.gain.setTargetAtTime(level, now, 0.05);
      this.filter.frequency.setTargetAtTime(600 + 500 * breath - 250 * strain, now, 0.1);
    } catch {
      /* ignore */
    }
  }
}
