// ---------------------------------------------------------------------------
// Procedural Web Audio engine: wind bed, drone hum proximity, footsteps, EMP,
// alarms, hack ticks, power-down, victory / defeat stingers. Lazy AudioContext
// unlocked on the first user gesture. M toggles mute.
// ---------------------------------------------------------------------------

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private windGain!: GainNode;
  private windFilter!: BiquadFilterNode;
  private humGain!: GainNode;
  private humOsc!: OscillatorNode;
  private alarmOsc: OscillatorNode | null = null;
  private alarmGain: GainNode | null = null;
  private hackOsc: OscillatorNode | null = null;
  private hackGain: GainNode | null = null;
  muted = false;
  private started = false;

  /** Must be called from a user gesture (click / keydown). */
  start() {
    if (this.started) return;
    try {
      this.ctx = new AudioContext();
    } catch {
      return;
    }
    const ctx = this.ctx;
    this.started = true;

    this.master = ctx.createGain();
    this.master.gain.value = 0.55;
    this.master.connect(ctx.destination);

    // -- wind bed: looped filtered noise -------------------------------------
    const noiseBuf = this.makeNoise(4);
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = noiseBuf;
    windSrc.loop = true;
    this.windFilter = ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 480;
    this.windFilter.Q.value = 0.6;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0.16;
    windSrc.connect(this.windFilter).connect(this.windGain).connect(this.master);
    windSrc.start();

    // slow LFO on the wind filter for gusts
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.13;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 220;
    lfo.connect(lfoGain).connect(this.windFilter.frequency);
    lfo.start();

    // -- drone hum (proximity-driven gain) ------------------------------------
    this.humOsc = ctx.createOscillator();
    this.humOsc.type = 'sawtooth';
    this.humOsc.frequency.value = 88;
    const humFilter = ctx.createBiquadFilter();
    humFilter.type = 'lowpass';
    humFilter.frequency.value = 420;
    this.humGain = ctx.createGain();
    this.humGain.gain.value = 0;
    this.humOsc.connect(humFilter).connect(this.humGain).connect(this.master);
    this.humOsc.start();
  }

  private makeNoise(seconds: number): AudioBuffer {
    const ctx = this.ctx!;
    const buf = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.master) this.master.gain.value = m ? 0 : 0.55;
  }

  /** Continuous: wind intensity 0..1, nearest drone distance. */
  updateAmbience(wind: number, droneDist: number) {
    if (!this.started || this.muted) return;
    const t = this.ctx!.currentTime;
    this.windGain.gain.setTargetAtTime(0.10 + wind * 0.14, t, 0.5);
    const prox = Math.max(0, 1 - droneDist / 26);
    this.humGain.gain.setTargetAtTime(prox * prox * 0.055, t, 0.2);
    this.humOsc.frequency.setTargetAtTime(84 + prox * 30, t, 0.3);
  }

  // -------------------------------------------------------------- one-shots ---

  private blip(freq: number, dur: number, type: OscillatorType, gain: number, slideTo?: number) {
    if (!this.started || this.muted) return;
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g).connect(this.master);
    o.start();
    o.stop(ctx.currentTime + dur + 0.02);
  }

  footstep(intensity: number) {
    if (!this.started || this.muted) return;
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.makeNoise(0.09);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 300 + Math.random() * 250;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.12 * intensity, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.09);
    src.connect(f).connect(g).connect(this.master);
    src.start();
  }

  emp() {
    if (!this.started || this.muted) return;
    this.blip(880, 0.7, 'sawtooth', 0.35, 40);
    this.blip(120, 0.9, 'sine', 0.5, 30);
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.makeNoise(0.5);
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 900;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.25, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
    src.connect(f).connect(g).connect(this.master);
    src.start();
  }

  hackTick(progress: number) {
    this.blip(420 + progress * 500, 0.08, 'square', 0.07);
  }

  powerDown() {
    this.blip(520, 1.4, 'sawtooth', 0.3, 45);
    this.blip(260, 1.2, 'triangle', 0.25, 30);
  }

  towerDownChord() {
    [220, 277, 330].forEach((f, i) =>
      setTimeout(() => this.blip(f, 0.5, 'triangle', 0.22), i * 90));
  }

  suspiciousPing() {
    this.blip(660, 0.16, 'sine', 0.16);
  }

  /** Rising two-tone alarm while hunt is active. */
  setAlarm(on: boolean) {
    if (!this.started) return;
    if (on && !this.alarmOsc) {
      const ctx = this.ctx!;
      this.alarmOsc = ctx.createOscillator();
      this.alarmOsc.type = 'square';
      this.alarmOsc.frequency.value = 520;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 2.2;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 160;
      lfo.connect(lfoGain).connect(this.alarmOsc.frequency);
      lfo.start();
      this.alarmGain = ctx.createGain();
      this.alarmGain.gain.value = this.muted ? 0 : 0.05;
      this.alarmOsc.connect(this.alarmGain).connect(this.master);
      this.alarmOsc.start();
      this.alarmOsc.onended = () => lfo.stop();
    } else if (!on && this.alarmOsc) {
      this.alarmGain!.gain.setTargetAtTime(0, this.ctx!.currentTime, 0.1);
      const osc = this.alarmOsc;
      setTimeout(() => { try { osc.stop(); } catch { /* already stopped */ } }, 300);
      this.alarmOsc = null;
      this.alarmGain = null;
    }
  }

  hackLoop(on: boolean, progress: number) {
    if (!this.started) return;
    if (on && !this.hackOsc) {
      const ctx = this.ctx!;
      this.hackOsc = ctx.createOscillator();
      this.hackOsc.type = 'sine';
      this.hackGain = ctx.createGain();
      this.hackGain.gain.value = this.muted ? 0 : 0.05;
      this.hackOsc.connect(this.hackGain).connect(this.master);
      this.hackOsc.start();
    } else if (!on && this.hackOsc) {
      const osc = this.hackOsc;
      this.hackGain!.gain.setTargetAtTime(0, this.ctx!.currentTime, 0.05);
      setTimeout(() => { try { osc.stop(); } catch { /* already stopped */ } }, 200);
      this.hackOsc = null;
      this.hackGain = null;
    }
    if (on && this.hackOsc) {
      this.hackOsc.frequency.setTargetAtTime(300 + progress * 480, this.ctx!.currentTime, 0.05);
    }
  }

  victory() {
    [262, 330, 392, 523, 659].forEach((f, i) =>
      setTimeout(() => this.blip(f, 0.6, 'triangle', 0.28), i * 130));
  }

  defeat() {
    [330, 262, 196, 131].forEach((f, i) =>
      setTimeout(() => this.blip(f, 0.7, 'sawtooth', 0.22), i * 170));
  }

  uiClick() {
    this.blip(700, 0.07, 'square', 0.08);
  }
}
