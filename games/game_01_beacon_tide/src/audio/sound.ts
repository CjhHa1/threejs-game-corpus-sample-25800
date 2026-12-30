/**
 * 程序化 Web Audio 引擎：风浪环境声、船体吱呀、雷声、点灯和弦、胜利/失败。
 * 首次用户手势时 lazy-init。
 */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private windGain: GainNode | null = null;
  private waveGain: GainNode | null = null;
  private rainGain: GainNode | null = null;
  private muted = false;

  private ensure(): AudioContext | null {
    if (this.ctx) return this.ctx;
    try {
      this.ctx = new AudioContext();
    } catch {
      return null;
    }
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0.7;
    this.master.connect(ctx.destination);
    this.buildAmbient();
    return this.ctx;
  }

  resume(): void {
    const ctx = this.ensure();
    if (ctx && ctx.state === 'suspended') void ctx.resume();
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.7;
    return this.muted;
  }

  get isMuted(): boolean { return this.muted; }

  private noiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const buf = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  private buildAmbient(): void {
    const ctx = this.ctx!;
    // 风：带通噪声 + LFO
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = this.noiseBuffer(ctx, 4);
    windSrc.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 400;
    windFilter.Q.value = 0.8;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0.12;
    windSrc.connect(windFilter).connect(this.windGain).connect(this.master!);
    windSrc.start();
    const windLfo = ctx.createOscillator();
    windLfo.frequency.value = 0.13;
    const windLfoGain = ctx.createGain();
    windLfoGain.gain.value = 180;
    windLfo.connect(windLfoGain).connect(windFilter.frequency);
    windLfo.start();

    // 浪：低通噪声 + 慢 LFO 幅度
    const waveSrc = ctx.createBufferSource();
    waveSrc.buffer = this.noiseBuffer(ctx, 3);
    waveSrc.loop = true;
    const waveFilter = ctx.createBiquadFilter();
    waveFilter.type = 'lowpass';
    waveFilter.frequency.value = 240;
    this.waveGain = ctx.createGain();
    this.waveGain.gain.value = 0.16;
    waveSrc.connect(waveFilter).connect(this.waveGain).connect(this.master!);
    waveSrc.start();
    const waveLfo = ctx.createOscillator();
    waveLfo.frequency.value = 0.22;
    const waveLfoGain = ctx.createGain();
    waveLfoGain.gain.value = 0.07;
    waveLfo.connect(waveLfoGain).connect(this.waveGain.gain);
    waveLfo.start();

    // 雨：高通噪声
    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = this.noiseBuffer(ctx, 2);
    rainSrc.loop = true;
    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'highpass';
    rainFilter.frequency.value = 1800;
    this.rainGain = ctx.createGain();
    this.rainGain.gain.value = 0;
    rainSrc.connect(rainFilter).connect(this.rainGain).connect(this.master!);
    rainSrc.start();
  }

  /** 每帧更新环境声参数 */
  setEnvironment(wind01: number, rain01: number, speed01: number): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.windGain?.gain.setTargetAtTime(0.08 + wind01 * 0.2 + speed01 * 0.06, t, 0.4);
    this.waveGain?.gain.setTargetAtTime(0.12 + wind01 * 0.12, t, 0.5);
    this.rainGain?.gain.setTargetAtTime(rain01 * 0.05, t, 0.6);
  }

  private blip(freq: number, dur: number, type: OscillatorType, vol: number, slide = 0): void {
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    if (slide !== 0) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), ctx.currentTime + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.connect(g).connect(this.master);
    o.start();
    o.stop(ctx.currentTime + dur + 0.02);
  }

  /** 雷声：滤波噪声爆发 */
  thunder(intensity = 1): void {
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer(ctx, 1.6);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(300, ctx.currentTime);
    f.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 1.4);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.5 * intensity, ctx.currentTime + 0.06);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
    src.connect(f).connect(g).connect(this.master);
    src.start();
  }

  /** 碰撞闷响 */
  thud(): void {
    this.blip(70, 0.35, 'sine', 0.7, -40);
    this.thunder(0.25);
  }

  /** 拾取补给 */
  pickup(): void {
    this.blip(520, 0.12, 'triangle', 0.35);
    setTimeout(() => this.blip(780, 0.16, 'triangle', 0.35), 90);
  }

  /** 点灯：上升琶音和弦 */
  ignite(): void {
    const notes = [261.6, 329.6, 392, 523.3];
    notes.forEach((f, i) => setTimeout(() => this.blip(f, 0.6, 'triangle', 0.4), i * 110));
    this.thunder(0.4);
  }

  /** 警告（低油量/进入死风区） */
  warn(): void {
    this.blip(220, 0.18, 'square', 0.18, -60);
  }

  /** 胜利 */
  victory(): void {
    const seq = [392, 523.3, 659.3, 784, 1046.5];
    seq.forEach((f, i) => setTimeout(() => this.blip(f, 0.9, 'triangle', 0.45), i * 160));
  }

  /** 失败 */
  defeat(): void {
    this.blip(196, 1.2, 'sawtooth', 0.35, -120);
    setTimeout(() => this.blip(130, 1.6, 'sawtooth', 0.3, -60), 300);
    this.thunder(0.6);
  }

  /** 转舵吱呀（低频短促，概率触发） */
  creak(): void {
    this.blip(90 + Math.random() * 60, 0.25, 'sawtooth', 0.06, 40);
  }
}
