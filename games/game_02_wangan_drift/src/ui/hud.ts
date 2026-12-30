import { HudTelemetry, RaceResult } from '../types';
import { Track } from '../world/track';

interface ToastItem {
  el: HTMLDivElement;
  ttl: number;
}

export interface HudCallbacks {
  onStart: () => void;
  onResume: () => void;
  onRestart: () => void;
  onBackToTitle: () => void;
  onToggleMute: () => void;
  onPause: () => void;
}

function fmtTime(sec: number): string {
  if (!isFinite(sec) || sec < 0) return '--:--.---';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const ms = Math.floor((sec - Math.floor(sec)) * 1000);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
}

export class HudManager {
  private root: HTMLElement;
  private hudEl: HTMLDivElement;
  private titleEl: HTMLDivElement;
  private pauseEl: HTMLDivElement;
  private resultEl: HTMLDivElement;
  private minimapCtx: CanvasRenderingContext2D;
  private toastWrap: HTMLDivElement;
  private toasts: ToastItem[] = [];

  // Cached DOM refs
  private rankEl: HTMLElement;
  private lapPillEl: HTMLElement;
  private weatherBadgeEl: HTMLElement;
  private weatherTitleEl: HTMLElement;
  private weatherSubEl: HTMLElement;
  private lapTimeEl: HTMLElement;
  private totalTimeEl: HTMLElement;
  private gapEl: HTMLElement;
  private muteBtn: HTMLButtonElement;
  private countdownEl: HTMLElement;
  private wrongWayEl: HTMLElement;
  private driftEl: HTMLElement;
  private driftLabel: HTMLElement;
  private driftSubLabel: HTMLElement;
  private driftPoints: HTMLElement;
  private driftMult: HTMLElement;
  private driftBar: HTMLElement;
  private speedEl: HTMLElement;
  private gearEl: HTMLElement;
  private nitroFill: HTMLElement;
  private nitroPct: HTMLElement;
  private nitroHint: HTMLElement;
  private gripVal: HTMLElement;

  private trackBounds: { minX: number; maxX: number; minZ: number; maxZ: number; scale: number; cx: number; cz: number } | null = null;
  private trackOutlinePath: [number, number][] = [];
  private lastBankedId = 0;
  private shownResult: RaceResult | null = null;

  constructor(private uiRoot: HTMLElement, private track: Track, private cb: HudCallbacks) {
    this.root = uiRoot;
    this.buildMinimapGeometry();

    this.root.innerHTML = `
      <div id="hud" class="hidden">
        <div class="glass hud-top-left">
          <div class="rank-lap-row">
            <div class="rank-big" id="hud-rank">4<span>/ 4 名</span></div>
            <div class="lap-pill mono" id="hud-lap">LAP 1 / 3</div>
          </div>
          <div class="weather-badge" id="hud-weather-badge">
            <div class="weather-title" id="hud-weather-title">晴夜 · 湾岸霓虹</div>
            <div class="weather-sub" id="hud-weather-sub">干燥路面 · 抓地良好</div>
          </div>
          <div class="time-rows mono">
            <span>本圈时间</span><span class="val" id="hud-lap-time">00:00.000</span>
            <span>总用时</span><span class="val" id="hud-total-time">00:00.000</span>
          </div>
          <div class="gap-line" id="hud-gap">与头车差距 -- m</div>
        </div>

        <div class="hud-top-right">
          <div class="glass minimap-card">
            <div class="minimap-label">BAYSIDE CIRCUIT</div>
            <canvas id="minimap-canvas" width="364" height="364"></canvas>
          </div>
          <div class="icon-btn-row">
            <button class="icon-btn" id="btn-mute" type="button">🔊 音效 M</button>
            <button class="icon-btn" id="btn-pause" type="button">⏸ 暂停 Esc</button>
          </div>
        </div>

        <div class="toast-wrap" id="toast-wrap"></div>
        <div class="countdown-overlay hidden" id="countdown-overlay">3</div>
        <div class="wrong-way hidden" id="wrong-way">⚠ 逆行警告 · 请调转车头</div>

        <div class="glass drift-widget hidden" id="drift-widget">
          <div class="drift-label-row">
            <span id="drift-label">DRIFT · 手刹漂移</span>
            <span id="drift-sublabel" class="mono">滑移角 24°</span>
          </div>
          <div class="drift-main-row">
            <div class="drift-points mono" id="drift-points">+0</div>
            <div class="drift-mult mono" id="drift-mult">×1</div>
          </div>
          <div class="drift-bar-bg"><div class="drift-bar-fill" id="drift-bar" style="width:0%"></div></div>
        </div>

        <div class="glass hud-bottom-right">
          <div class="speed-row">
            <div><span class="speed-val mono" id="hud-speed">0</span><span class="speed-unit">km/h</span></div>
            <div class="gear-badge mono" id="hud-gear">1</div>
          </div>
          <div class="nitro-header mono"><span>N₂O 氮气槽</span><span id="hud-nitro-pct">50%</span></div>
          <div class="nitro-bar-bg"><div class="nitro-bar-fill" id="hud-nitro-fill" style="width:50%"></div></div>
          <div class="nitro-hint" id="hud-nitro-hint">按住 SHIFT 喷射加速</div>
          <div class="grip-row" id="hud-grip-row"><span>路面抓地力</span><span id="hud-grip-val">100% · 干燥</span></div>
        </div>

        <div class="glass hud-legend">
          <div><kbd>W / ↑</kbd>油门　<kbd>S / ↓</kbd>刹车</div>
          <div><kbd>A D</kbd>转向　<kbd>Space</kbd>手刹漂移</div>
          <div><kbd>Shift</kbd>氮气加速　<kbd>R</kbd>复位车辆</div>
          <div><kbd>C</kbd>切换视角　<kbd>Esc</kbd>暂停</div>
        </div>
      </div>

      <div id="title-screen" class="overlay-backdrop">
        <div class="title-card">
          <div class="title-kicker">TOKYO BAY · MIDNIGHT EXPRESSWAY</div>
          <h1 class="title-h1">湾岸漂移</h1>
          <div class="title-h2">雾雨海岸 · WANGAN DRIFT</div>
          <p class="title-desc">
            夜幕降临湾岸高架与海岸山道。用手刹甩尾拉满连击、赢取氮气，在直道喷射超越 3 辆宿敌。
            第二圈海雾压境、第三圈斜雨倾盆——湿滑路面上，唯有真正的漂移手才能封王。
          </p>
          <div class="phase-preview">
            <div class="phase-row"><span class="phase-lap">第 1 圈</span><span>晴夜霓虹 · 干燥路面，练习手刹漂移攒氮气</span></div>
            <div class="phase-row p2"><span class="phase-lap">第 2 圈</span><span>海雾侵袭 · 浓雾压境，返潮路面抓地下降</span></div>
            <div class="phase-row p3"><span class="phase-lap">第 3 圈</span><span>斜雨湿滑 · 强风暴雨 + 闪电，镜面湿滑山道</span></div>
          </div>
          <button class="btn-primary" id="btn-start" type="button">开始比赛 · START (Enter)</button>
          <div class="title-controls">
            <div><kbd>W A S D</kbd>驾驶 / 转向</div>
            <div><kbd>Space</kbd>手刹漂移</div>
            <div><kbd>Shift</kbd>氮气加速</div>
            <div><kbd>C</kbd>切换视角</div>
            <div><kbd>Esc</kbd>暂停</div>
            <div><kbd>M</kbd>静音开关</div>
          </div>
        </div>
      </div>

      <div id="pause-screen" class="overlay-backdrop hidden" style="background:rgba(4,9,18,0.58);backdrop-filter:blur(4px);">
        <div class="glass modal-card">
          <div class="modal-kicker">PAUSED</div>
          <div class="modal-title">比赛暂停</div>
          <div class="modal-sub">海雾与对手都在等你。准备好就回到赛道。</div>
          <div class="btn-stack">
            <button class="btn-primary" id="btn-resume" type="button">继续比赛 (Esc)</button>
            <button class="btn-secondary" id="btn-restart-pause" type="button">重新开始本局</button>
            <button class="btn-secondary" id="btn-title-pause" type="button">返回主菜单</button>
          </div>
        </div>
      </div>

      <div id="result-screen" class="overlay-backdrop hidden" style="background:rgba(4,9,18,0.62);backdrop-filter:blur(5px);">
        <div class="glass modal-card" style="width:520px;">
          <div class="modal-kicker" id="res-kicker">RACE FINISHED</div>
          <div class="modal-title" id="res-title">冠军 · 湾岸制霸</div>
          <div class="modal-sub" id="res-sub">你征服了雾雨之夜的首都湾岸！</div>
          <div class="stats-grid">
            <div class="stat-cell"><div class="stat-label">最终名次</div><div class="stat-value mono" id="res-pos">第 1 名</div></div>
            <div class="stat-cell"><div class="stat-label">总用时</div><div class="stat-value mono" id="res-time">--:--</div></div>
            <div class="stat-cell"><div class="stat-label">最佳单圈</div><div class="stat-value mono" id="res-bestlap">--:--</div></div>
            <div class="stat-cell"><div class="stat-label">漂移总分</div><div class="stat-value mono" id="res-score">0</div></div>
            <div class="stat-cell"><div class="stat-label">最高单段连击</div><div class="stat-value mono" id="res-combo">0</div></div>
            <div class="stat-cell"><div class="stat-label">最高时速</div><div class="stat-value mono" id="res-topspeed">0 km/h</div></div>
          </div>
          <div class="standings-list" id="res-standings"></div>
          <div class="btn-stack">
            <button class="btn-primary" id="btn-restart-result" type="button">再来一局 (R / Enter)</button>
            <button class="btn-secondary" id="btn-title-result" type="button">返回主菜单</button>
          </div>
        </div>
      </div>
    `;

    this.hudEl = this.el('hud');
    this.titleEl = this.el('title-screen');
    this.pauseEl = this.el('pause-screen');
    this.resultEl = this.el('result-screen');
    this.toastWrap = this.el('toast-wrap');

    const canvas = this.el('minimap-canvas') as HTMLCanvasElement;
    this.minimapCtx = canvas.getContext('2d')!;

    this.rankEl = this.el('hud-rank');
    this.lapPillEl = this.el('hud-lap');
    this.weatherBadgeEl = this.el('hud-weather-badge');
    this.weatherTitleEl = this.el('hud-weather-title');
    this.weatherSubEl = this.el('hud-weather-sub');
    this.lapTimeEl = this.el('hud-lap-time');
    this.totalTimeEl = this.el('hud-total-time');
    this.gapEl = this.el('hud-gap');
    this.muteBtn = this.el('btn-mute') as HTMLButtonElement;
    this.countdownEl = this.el('countdown-overlay');
    this.wrongWayEl = this.el('wrong-way');
    this.driftEl = this.el('drift-widget');
    this.driftLabel = this.el('drift-label');
    this.driftSubLabel = this.el('drift-sublabel');
    this.driftPoints = this.el('drift-points');
    this.driftMult = this.el('drift-mult');
    this.driftBar = this.el('drift-bar');
    this.speedEl = this.el('hud-speed');
    this.gearEl = this.el('hud-gear');
    this.nitroFill = this.el('hud-nitro-fill');
    this.nitroPct = this.el('hud-nitro-pct');
    this.nitroHint = this.el('hud-nitro-hint');
    this.gripVal = this.el('hud-grip-val');

    const clickWrap = (fn: () => void) => () => {
      cb.onResume; // no-op ref
      fn();
    };
    this.el('btn-start').addEventListener('click', clickWrap(cb.onStart));
    this.el('btn-resume').addEventListener('click', clickWrap(cb.onResume));
    this.el('btn-restart-pause').addEventListener('click', clickWrap(cb.onRestart));
    this.el('btn-title-pause').addEventListener('click', clickWrap(cb.onBackToTitle));
    this.el('btn-restart-result').addEventListener('click', clickWrap(cb.onRestart));
    this.el('btn-title-result').addEventListener('click', clickWrap(cb.onBackToTitle));
    this.el('btn-pause').addEventListener('click', clickWrap(cb.onPause));
    this.muteBtn.addEventListener('click', clickWrap(cb.onToggleMute));
    void this.lastBankedId;
  }

  private el<T extends HTMLElement = HTMLDivElement>(id: string): T {
    return this.root.querySelector('#' + id) as T;
  }

  private buildMinimapGeometry(): void {
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const s of this.track.samples) {
      minX = Math.min(minX, s.pos.x); maxX = Math.max(maxX, s.pos.x);
      minZ = Math.min(minZ, s.pos.z); maxZ = Math.max(maxZ, s.pos.z);
    }
    const spanX = maxX - minX, spanZ = maxZ - minZ;
    const scale = 300 / Math.max(spanX, spanZ);
    const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
    this.trackBounds = { minX, maxX, minZ, maxZ, scale, cx, cz };
    for (let i = 0; i < this.track.N; i += 12) {
      const s = this.track.samples[i];
      this.trackOutlinePath.push([(s.pos.x - cx) * scale + 182, (s.pos.z - cz) * scale + 182]);
    }
  }

  isTitleVisible(): boolean {
    return !this.titleEl.classList.contains('hidden');
  }

  setModeUI(mode: 'title' | 'countdown' | 'racing' | 'paused' | 'finished'): void {
    this.titleEl.classList.toggle('hidden', mode !== 'title');
    this.hudEl.classList.toggle('hidden', mode === 'title');
    this.pauseEl.classList.toggle('hidden', mode !== 'paused');
    this.resultEl.classList.toggle('hidden', mode !== 'finished');
    if (mode === 'title' || mode === 'paused' || mode === 'finished') {
      this.countdownEl.classList.add('hidden');
    }
  }

  showToast(title: string, subtitle = '', kind: 'info' | 'warn' | 'danger' = 'info', duration = 4.5): void {
    const div = document.createElement('div');
    div.className = `toast ${kind === 'info' ? '' : kind}`.trim();
    div.innerHTML = `<div>${title}</div>${subtitle ? `<small>${subtitle}</small>` : ''}`;
    this.toastWrap.appendChild(div);
    this.toasts.push({ el: div, ttl: duration });
    while (this.toasts.length > 3) {
      const old = this.toasts.shift()!;
      old.el.remove();
    }
  }

  clearToasts(): void {
    for (const t of this.toasts) t.el.remove();
    this.toasts = [];
  }

  update(dt: number, t: HudTelemetry, aiGapsAhead: number[], lapTime: number): void {
    // Toast lifetimes
    for (let i = this.toasts.length - 1; i >= 0; i--) {
      this.toasts[i].ttl -= dt;
      if (this.toasts[i].ttl <= 0) {
        this.toasts[i].el.remove();
        this.toasts.splice(i, 1);
      }
    }

    this.rankEl.innerHTML = `${t.position}<span>/ ${t.totalRacers} 名</span>`;
    this.lapPillEl.textContent = `LAP ${t.lap} / ${t.totalLaps}`;
    this.weatherTitleEl.textContent = t.weather.label;
    this.weatherSubEl.textContent = t.weather.sublabel;
    const badgeColors = ['#3ff2ff', '#ffd166', '#ff4d8b'];
    this.weatherBadgeEl.style.borderLeftColor = badgeColors[t.weather.phase - 1] || '#3ff2ff';

    this.lapTimeEl.textContent = fmtTime(lapTime);
    this.totalTimeEl.textContent = fmtTime(t.totalTime);

    if (t.position === 1) {
      this.gapEl.textContent = '领跑中 · 保持节奏！';
    } else if (aiGapsAhead.length > 0) {
      const nearest = Math.min(...aiGapsAhead.filter((g) => g > 0));
      this.gapEl.textContent = isFinite(nearest) ? `距前车 ${Math.round(nearest)} m · 漂移攒氮气超车` : `距头车 ${Math.round(aiGapsAhead[0])} m`;
    }

    this.muteBtn.textContent = t.muted ? '🔇 静音 M' : '🔊 音效 M';

    // Countdown
    if (t.mode === 'countdown') {
      this.countdownEl.classList.remove('hidden');
      this.countdownEl.textContent = t.countdownValue > 0 ? String(t.countdownValue) : 'GO!';
      this.countdownEl.style.color = t.countdownValue > 0 ? '#ffffff' : '#52ffb8';
    } else if (t.mode === 'racing' && t.totalTime < 0.9) {
      this.countdownEl.classList.remove('hidden');
      this.countdownEl.textContent = 'GO!';
      this.countdownEl.style.color = '#52ffb8';
    } else {
      this.countdownEl.classList.add('hidden');
    }

    this.wrongWayEl.classList.toggle('hidden', !t.wrongWay);

    // Drift combo widget
    const d = t.drift;
    const showBank = d.lastBankTimer > 0 && !d.active;
    const showBroken = d.brokenTimer > 0 && d.points === 0 && !showBank;
    if (d.active || d.inGrace || showBank || showBroken) {
      this.driftEl.classList.remove('hidden');
      this.driftEl.classList.toggle('banked', showBank);
      this.driftEl.classList.toggle('broken', showBroken && !d.active && !d.inGrace);
      if (d.active || d.inGrace) {
        this.driftLabel.textContent = d.active ? 'DRIFT · 漂移连击中' : 'COMBO HOLD · 连击保持';
        this.driftLabel.style.color = d.active ? '#ff9ec6' : '#ffd166';
        this.driftSubLabel.textContent = `滑移角 ${Math.round(d.slipAngleDeg)}°`;
        this.driftPoints.textContent = `+${d.points.toLocaleString()}`;
        this.driftMult.textContent = `×${d.multiplier}`;
        this.driftBar.classList.toggle('grace', !d.active);
        const pct = d.active ? d.comboProgress * 100 : d.graceRatio * 100;
        this.driftBar.style.width = `${pct.toFixed(1)}%`;
      } else if (showBank) {
        this.driftLabel.textContent = 'PERFECT EXIT · 漂移入账';
        this.driftLabel.style.color = '#6ff7ff';
        this.driftSubLabel.textContent = `氮气 +${d.lastBankedNitro}%`;
        this.driftPoints.textContent = `+${d.lastBankedPoints.toLocaleString()}`;
        this.driftMult.textContent = '⚡';
        this.driftBar.classList.remove('grace');
        this.driftBar.style.width = `${Math.min(100, (d.lastBankTimer / 2.6) * 100).toFixed(1)}%`;
      } else {
        this.driftLabel.textContent = 'WALL HIT · 连击受损';
        this.driftLabel.style.color = '#ff6b7a';
        this.driftSubLabel.textContent = '擦撞护栏丢失未入账分数';
        this.driftPoints.textContent = `-${d.lastBrokenPoints.toLocaleString()}`;
        this.driftMult.textContent = '✕';
        this.driftBar.classList.add('grace');
        this.driftBar.style.width = `${Math.min(100, (d.brokenTimer / 2.0) * 100).toFixed(1)}%`;
      }
    } else {
      this.driftEl.classList.add('hidden');
    }

    // Speedo & nitro
    this.speedEl.textContent = String(Math.round(t.speedKmh));
    this.gearEl.textContent = t.speedKmh < 1 && t.handbrake ? 'N' : String(t.gear);
    this.nitroFill.style.width = `${t.nitro.toFixed(1)}%`;
    this.nitroFill.classList.toggle('active', t.nitroActive);
    this.nitroPct.textContent = `${Math.round(t.nitro)}%`;
    if (t.nitroActive) {
      this.nitroHint.textContent = '🔥 NITRO 喷射加速中！';
      this.nitroHint.style.color = '#5df5ff';
    } else if (t.nitro >= 25) {
      this.nitroHint.textContent = '按住 SHIFT 喷射氮气加速';
      this.nitroHint.style.color = '#8fb9d6';
    } else {
      this.nitroHint.textContent = '氮气不足 · 手刹漂移可补充氮气';
      this.nitroHint.style.color = '#ffb86b';
    }
    const gripPct = Math.round((1 - t.weather.wetness * 0.38) * 100);
    if (t.weather.wetness < 0.12) {
      this.gripVal.textContent = `${gripPct}% · 干燥`;
      this.gripVal.classList.remove('wet-high');
    } else {
      this.gripVal.textContent = `${gripPct}% · ${t.weather.wetness > 0.75 ? '湿滑积水' : '返潮微滑'}`;
      this.gripVal.classList.add('wet-high');
    }

    this.drawMinimap(t);
  }

  private drawMinimap(t: HudTelemetry): void {
    const ctx = this.minimapCtx;
    const b = this.trackBounds!;
    ctx.clearRect(0, 0, 364, 364);

    // Track outer glow + inner dark road ribbon
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    this.trackOutlinePath.forEach(([x, y], i) => {
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.strokeStyle = 'rgba(63, 242, 255, 0.22)';
    ctx.lineWidth = 18;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(16, 32, 52, 0.95)';
    ctx.lineWidth = 11;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(110, 220, 255, 0.55)';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Start/finish line marker
    const s0 = this.track.samples[0];
    const sx = (s0.pos.x - b.cx) * b.scale + 182;
    const sy = (s0.pos.z - b.cz) * b.scale + 182;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(sx - 4, sy - 4, 8, 8);

    // Cars (AI first, player last on top)
    const cars = [...t.minimapCars.filter((c) => !c.isPlayer), ...t.minimapCars.filter((c) => c.isPlayer)];
    for (const car of cars) {
      const x = (car.x - b.cx) * b.scale + 182;
      const y = (car.z - b.cz) * b.scale + 182;
      ctx.beginPath();
      ctx.arc(x, y, car.isPlayer ? 8.5 : 6.5, 0, Math.PI * 2);
      ctx.fillStyle = car.isPlayer ? '#ffffff' : car.color;
      ctx.fill();
      if (car.isPlayer) {
        ctx.strokeStyle = '#3ff2ff';
        ctx.lineWidth = 3.5;
        ctx.stroke();
      }
    }
  }

  showResults(res: RaceResult, standings: { name: string; color: string; isPlayer: boolean }[], timesLabel: string[]): void {
    this.shownResult = res;
    const win = res.position === 1;
    const kicker = this.el('res-kicker');
    const title = this.el('res-title');
    const sub = this.el('res-sub');
    kicker.textContent = win ? 'VICTORY · KING OF WANGAN' : 'RACE COMPLETE';
    title.textContent = win ? '冠军 · 湾岸制霸' : `惜败 · 第 ${res.position} 名完赛`;
    title.classList.toggle('victory', win);
    sub.textContent = win ? '你在海雾与斜雨之中击败了所有对手！' : '距离湾岸之巅只差一步。多用手刹漂移攒氮气，在直道一举反超！';
    this.el('res-pos').textContent = `第 ${res.position} 名`;
    this.el('res-time').textContent = fmtTime(res.totalTime).slice(0, 8);
    this.el('res-bestlap').textContent = fmtTime(res.bestLap).slice(0, 8);
    this.el('res-score').textContent = res.driftScore.toLocaleString();
    this.el('res-combo').textContent = res.bestCombo.toLocaleString();
    this.el('res-topspeed').textContent = `${Math.round(res.topSpeedKmh)} km/h`;

    const list = this.el('res-standings');
    list.innerHTML = '';
    standings.forEach((s, i) => {
      const row = document.createElement('div');
      row.className = 'standing-row' + (s.isPlayer ? ' me' : '');
      row.innerHTML = `<span><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${s.color};margin-right:8px;"></span>${i + 1}. ${s.name}</span><span class="mono">${timesLabel[i]}</span>`;
      list.appendChild(row);
    });
    void this.shownResult;
  }
}
