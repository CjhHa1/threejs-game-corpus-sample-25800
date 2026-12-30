export class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private engineOsc1: OscillatorNode | null = null;
  private engineOsc2: OscillatorNode | null = null;
  private engineGain: GainNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private screechGain: GainNode | null = null;
  private screechFilter: BiquadFilterNode | null = null;
  private rainGain: GainNode | null = null;
  private rainFilter: BiquadFilterNode | null = null;
  private nitroGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  muted = false;
  private unlocked = false;

  unlock(): void {
    if (this.unlocked) {
      if (this.ctx && this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.65;
      this.master.connect(this.ctx.destination);

      // Shared noise buffer
      const len = this.ctx.sampleRate * 2;
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

      // Engine continuous synth
      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 600;
      this.engineFilter.Q.value = 2.5;
      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0;
      this.engineOsc1 = this.ctx.createOscillator();
      this.engineOsc1.type = 'sawtooth';
      this.engineOsc1.frequency.value = 70;
      this.engineOsc2 = this.ctx.createOscillator();
      this.engineOsc2.type = 'triangle';
      this.engineOsc2.frequency.value = 140;
      const osc2Gain = this.ctx.createGain();
      osc2Gain.gain.value = 0.55;
      this.engineOsc1.connect(this.engineFilter);
      this.engineOsc2.connect(osc2Gain);
      osc2Gain.connect(this.engineFilter);
      this.engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.master);
      this.engineOsc1.start();
      this.engineOsc2.start();

      // Tire screech loop
      const screechSrc = this.ctx.createBufferSource();
      screechSrc.buffer = this.noiseBuffer;
      screechSrc.loop = true;
      this.screechFilter = this.ctx.createBiquadFilter();
      this.screechFilter.type = 'bandpass';
      this.screechFilter.frequency.value = 1100;
      this.screechFilter.Q.value = 4.2;
      this.screechGain = this.ctx.createGain();
      this.screechGain.gain.value = 0;
      screechSrc.connect(this.screechFilter);
      this.screechFilter.connect(this.screechGain);
      this.screechGain.connect(this.master);
      screechSrc.start();

      // Rain / wind ambient loop
      const rainSrc = this.ctx.createBufferSource();
      rainSrc.buffer = this.noiseBuffer;
      rainSrc.loop = true;
      this.rainFilter = this.ctx.createBiquadFilter();
      this.rainFilter.type = 'lowpass';
      this.rainFilter.frequency.value = 1400;
      this.rainGain = this.ctx.createGain();
      this.rainGain.gain.value = 0.015;
      rainSrc.connect(this.rainFilter);
      this.rainFilter.connect(this.rainGain);
      this.rainGain.connect(this.master);
      rainSrc.start();

      // Nitro whoosh loop
      const nitroSrc = this.ctx.createBufferSource();
      nitroSrc.buffer = this.noiseBuffer;
      nitroSrc.loop = true;
      const nf = this.ctx.createBiquadFilter();
      nf.type = 'bandpass';
      nf.frequency.value = 480;
      nf.Q.value = 1.4;
      this.nitroGain = this.ctx.createGain();
      this.nitroGain.gain.value = 0;
      nitroSrc.connect(nf);
      nf.connect(this.nitroGain);
      this.nitroGain.connect(this.master);
      nitroSrc.start();

      this.unlocked = true;
    } catch (e) {
      console.warn('Web Audio unavailable', e);
    }
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.65, this.ctx.currentTime, 0.05);
    }
    return this.muted;
  }

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.65, this.ctx.currentTime, 0.05);
  }

  update(speedKmh: number, throttle: number, drifting: number, wetness: number, nitroActive: boolean, active: boolean, rainIntensity: number): void {
    if (!this.ctx || !this.unlocked) return;
    const t = this.ctx.currentTime;
    const rpmBand = (speedKmh % 44) / 44;
    const gear = Math.min(6, Math.floor(speedKmh / 44) + 1);
    const baseFreq = 44 + rpmBand * 78 + gear * 4 + (nitroActive ? 28 : 0) + throttle * 10;
    this.engineOsc1!.frequency.setTargetAtTime(baseFreq, t, 0.06);
    this.engineOsc2!.frequency.setTargetAtTime(baseFreq * 2.02, t, 0.06);
    this.engineFilter!.frequency.setTargetAtTime(340 + throttle * 780 + speedKmh * 4 + (nitroActive ? 500 : 0), t, 0.08);
    const eg = active ? (0.075 + throttle * 0.075 + (nitroActive ? 0.04 : 0)) : 0.018;
    this.engineGain!.gain.setTargetAtTime(eg, t, 0.08);

    const screech = active && drifting > 0.2 ? Math.min(0.13, 0.04 + drifting * 0.08) * (1 - wetness * 0.55) : 0;
    this.screechGain!.gain.setTargetAtTime(screech, t, 0.05);
    this.screechFilter!.frequency.setTargetAtTime(920 + drifting * 420, t, 0.08);

    this.rainGain!.gain.setTargetAtTime(0.012 + rainIntensity * 0.11 + (active ? speedKmh / 2600 : 0), t, 0.25);
    this.rainFilter!.frequency.setTargetAtTime(900 + rainIntensity * 1600, t, 0.25);
    this.nitroGain!.gain.setTargetAtTime(nitroActive && active ? 0.14 : 0, t, 0.08);
  }

  private tone(freq: number, duration: number, type: OscillatorType, gain = 0.18, delay = 0, endFreq?: number): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + duration);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + duration + 0.05);
  }

  private noiseBurst(duration: number, filterFreq: number, gain: number, delay = 0, type: BiquadFilterType = 'lowpass'): void {
    if (!this.ctx || !this.master || !this.noiseBuffer || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = filterFreq;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    src.connect(f);
    f.connect(g);
    g.connect(this.master);
    src.start(t0);
    src.stop(t0 + duration + 0.05);
  }

  playClick(): void {
    this.unlock();
    this.tone(880, 0.07, 'sine', 0.1);
  }

  playCountdownBeep(final: boolean): void {
    if (final) {
      this.tone(880, 0.55, 'square', 0.11);
      this.tone(1320, 0.55, 'sine', 0.12);
    } else {
      this.tone(440, 0.22, 'square', 0.09);
    }
  }

  playBank(points: number): void {
    const base = 523.25;
    const scale = [1, 1.25, 1.5, 2, 2.5];
    const steps = Math.min(5, 3 + Math.floor(points / 6000));
    for (let i = 0; i < steps; i++) {
      this.tone(base * scale[i], 0.18, 'triangle', 0.14, i * 0.055);
    }
  }

  playComboBreak(): void {
    this.tone(260, 0.32, 'sawtooth', 0.1, 0, 85);
  }

  playCollision(intensity: number): void {
    const g = Math.min(0.28, 0.08 + intensity * 0.012);
    this.tone(120, 0.22, 'sine', g, 0, 36);
    this.noiseBurst(0.2, 950, g * 0.9);
  }

  playNitroIgnite(): void {
    this.noiseBurst(0.45, 650, 0.14, 0, 'bandpass');
    this.tone(180, 0.4, 'sawtooth', 0.06, 0, 460);
  }

  playOvertake(): void {
    this.tone(660, 0.1, 'sine', 0.08);
    this.tone(990, 0.14, 'sine', 0.08, 0.07);
  }

  playLapPhase(phase: number): void {
    if (phase === 2) {
      // Fog horn double blast
      this.tone(196, 0.85, 'sawtooth', 0.09);
      this.tone(247, 0.85, 'triangle', 0.1);
      this.tone(220, 1.1, 'sawtooth', 0.1, 1.0);
      this.tone(277, 1.1, 'triangle', 0.11, 1.0);
    } else if (phase === 3) {
      this.tone(330, 0.18, 'square', 0.1);
      this.tone(330, 0.18, 'square', 0.1, 0.28);
      this.tone(440, 0.5, 'square', 0.11, 0.56);
    } else {
      [523.25, 659.25, 783.99].forEach((f, i) => this.tone(f, 0.25, 'triangle', 0.13, i * 0.09));
    }
  }

  playThunder(delay = 0.6): void {
    this.noiseBurst(2.4, 240, 0.34, delay);
    this.tone(62, 1.6, 'sine', 0.18, delay, 28);
  }

  playVictory(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    notes.forEach((f, i) => this.tone(f, i === notes.length - 1 ? 0.8 : 0.2, 'triangle', 0.18, i * 0.14));
  }

  playDefeat(): void {
    [392, 349.23, 311.13, 261.63].forEach((f, i) => this.tone(f, 0.38, 'sawtooth', 0.09, i * 0.2));
  }
}
