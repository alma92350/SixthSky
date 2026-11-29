/**
 * Cockpit sound for G (FR-04), synthesised with Web Audio (no sound files to download):
 *  - breathing: filtered-noise breaths that come faster and harder as G rises, the straining breath
 *    of a pilot fighting the G; silent while blacked out
 *  - G-suit: a low hiss that swells as the suit inflates above about 3 G
 * The AudioContext is created on a user gesture (the Duel button), as browsers require.
 * This is presentation only: nothing here feeds back into the simulation.
 */
export class CockpitAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private suit: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private nextBreath = 0;
  private exhale = false;
  muted = false;

  /** Call from a click or key handler. Safe to call repeatedly; does nothing where Web Audio is missing. */
  start(): void {
    try {
      if (!this.ctx) {
        const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return;
        this.ctx = new Ctor();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : 0.6;
        this.master.connect(this.ctx.destination);
        this.noise = this.makeNoise(this.ctx);
        this.suit = this.startSuitHiss(this.ctx, this.master, this.noise);
      }
      void this.ctx.resume();
    } catch {
      this.ctx = null; // sound is a bonus
    }
  }

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.6, this.ctx.currentTime, 0.05);
  }

  /** Call every frame with the load factor and whether the pilot is conscious and flying. */
  update(g: number, conscious: boolean, flying: boolean): void {
    const ctx = this.ctx;
    if (!ctx || !this.master || !this.suit || !this.noise) return;
    const now = ctx.currentTime;
    const active = flying && conscious;
    const suitLevel = active ? Math.min(1, Math.max(0, (g - 3) / 6)) : 0;
    this.suit.gain.setTargetAtTime(suitLevel * 0.35, now, 0.15);

    if (!active) {
      this.nextBreath = now + 0.5;
      return;
    }
    if (now < this.nextBreath) return;
    const effort = Math.min(1, Math.max(0, (g - 1.5) / 7));
    const period = 3.2 - 2.2 * effort; // calm 3.2 s per half-cycle, down to 1 s under heavy G
    this.breath(ctx, this.master, this.noise, now, this.exhale, effort);
    this.exhale = !this.exhale;
    this.nextBreath = now + period * (this.exhale ? 0.45 : 0.55);
  }

  private breath(ctx: AudioContext, out: AudioNode, noise: AudioBuffer, at: number, exhale: boolean, effort: number): void {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = exhale ? 700 + effort * 300 : 1200 + effort * 500;
    band.Q.value = 1.2;
    const env = ctx.createGain();
    const dur = 0.35 + (1 - effort) * 0.45;
    const peak = 0.05 + effort * 0.25;
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(peak, at + dur * 0.3);
    env.gain.linearRampToValueAtTime(0, at + dur);
    src.connect(band).connect(env).connect(out);
    src.start(at, Math.random() * 1.5); // presentation only: randomness here never reaches the simulation
    src.stop(at + dur + 0.05);
  }

  private startSuitHiss(ctx: AudioContext, out: AudioNode, noise: AudioBuffer): GainNode {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    const low = ctx.createBiquadFilter();
    low.type = 'lowpass';
    low.frequency.value = 450;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    src.connect(low).connect(gain).connect(out);
    src.start();
    return gain;
  }

  private makeNoise(ctx: AudioContext): AudioBuffer {
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }
}
