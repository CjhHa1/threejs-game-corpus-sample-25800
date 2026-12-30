import * as THREE from 'three';
import { AlertLevel, TowerInfo } from '../types';
import { Drone } from '../entities/drone';
import { Searchlight } from '../entities/searchlight';

// ---------------------------------------------------------------------------
// DOM HUD: objective card, detection eye, EMP charges, stance, hack prompt,
// alert banner, toasts, and a live radar minimap on a 2D canvas.
// ---------------------------------------------------------------------------

const CSS = /* css */ `
#ui .hud-card {
  position: absolute; padding: 10px 14px; border-radius: 10px;
  background: rgba(8, 14, 24, 0.62); border: 1px solid rgba(120, 180, 255, 0.22);
  color: #dfeaf6; backdrop-filter: blur(4px);
  font-size: 14px; line-height: 1.45; text-shadow: 0 1px 2px rgba(0,0,0,0.7);
}
#objective { top: 16px; left: 16px; max-width: 300px; }
#objective .obj-title { font-size: 11px; letter-spacing: 2px; color: #7fb4e8; text-transform: uppercase; }
#objective .obj-text { font-size: 16px; font-weight: 600; margin-top: 2px; }
#objective .obj-sub { color: #9db4cc; font-size: 12px; margin-top: 3px; }
#radar-card { top: 16px; right: 16px; padding: 8px; }
#radar { display: block; width: 168px; height: 168px; border-radius: 6px; }
#detect-wrap {
  position: absolute; top: 18px; left: 50%; transform: translateX(-50%);
  width: 240px; text-align: center;
}
#detect-eye { font-size: 20px; filter: drop-shadow(0 0 6px rgba(255,200,80,0.8)); transition: transform 0.15s; }
#detect-bar-bg {
  margin-top: 4px; height: 6px; border-radius: 3px;
  background: rgba(10, 16, 26, 0.7); border: 1px solid rgba(140,190,255,0.25); overflow: hidden;
}
#detect-bar { height: 100%; width: 0%; border-radius: 3px; background: #ffd24d; transition: width 0.1s linear, background 0.2s; }
#emp-card { bottom: 16px; left: 16px; min-width: 190px; }
#emp-card .emp-title { font-size: 11px; letter-spacing: 2px; color: #7fb4e8; }
#emp-charges { font-size: 18px; letter-spacing: 3px; margin: 2px 0; }
#emp-cd-bg { height: 5px; border-radius: 3px; background: rgba(10,16,26,0.7); overflow: hidden; }
#emp-cd { height: 100%; width: 100%; background: #4dd2ff; transition: width 0.1s linear; }
#stance-card { bottom: 16px; right: 16px; text-align: right; font-size: 13px; color: #9db4cc; }
#stance-card b { color: #dfeaf6; }
#hack-prompt {
  position: absolute; bottom: 22%; left: 50%; transform: translateX(-50%);
  padding: 10px 22px; border-radius: 10px; background: rgba(8,14,24,0.72);
  border: 1px solid rgba(80,255,200,0.4); color: #c9f5e3; font-size: 15px; text-align: center;
}
#hack-bar-bg { margin-top: 6px; height: 7px; border-radius: 4px; background: rgba(6,20,16,0.8); overflow: hidden; }
#hack-bar { height: 100%; width: 0%; background: linear-gradient(90deg, #2fe8b0, #8affdd); }
#alert-banner {
  position: absolute; top: 84px; left: 50%; transform: translateX(-50%);
  padding: 8px 26px; border-radius: 8px; font-size: 18px; font-weight: 700; letter-spacing: 2px;
  background: rgba(120, 12, 16, 0.72); border: 1px solid rgba(255,90,90,0.6); color: #ffd9d9;
  animation: pulse 0.8s infinite;
}
@keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.55; } }
#toast {
  position: absolute; top: 128px; left: 50%; transform: translateX(-50%);
  padding: 8px 20px; border-radius: 8px; background: rgba(10, 26, 44, 0.8);
  border: 1px solid rgba(110, 190, 255, 0.45); color: #cfe6ff; font-size: 15px;
  opacity: 0; transition: opacity 0.3s;
}
#mute-btn {
  position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%);
  pointer-events: auto; cursor: pointer; user-select: none;
  padding: 6px 14px; border-radius: 8px; font-size: 13px;
  background: rgba(8,14,24,0.62); border: 1px solid rgba(120,180,255,0.22); color: #9db4cc;
}
#mute-btn:hover { color: #fff; border-color: rgba(120,180,255,0.6); }
#fade {
  position: absolute; inset: 0; background: #000; opacity: 0;
  pointer-events: none; transition: opacity 0.9s ease;
}
#ui.hud-hidden .hud-card, #ui.hud-hidden #detect-wrap, #ui.hud-hidden #mute-btn,
#ui.hud-hidden #hack-prompt, #ui.hud-hidden #alert-banner, #ui.hud-hidden #toast { display: none !important; }
`;

export class HUD {
  private root: HTMLElement;
  private objText!: HTMLElement;
  private objSub!: HTMLElement;
  private detectEye!: HTMLElement;
  private detectBar!: HTMLElement;
  private empCharges!: HTMLElement;
  private empCd!: HTMLElement;
  private stanceEl!: HTMLElement;
  private hackPrompt!: HTMLElement;
  private hackBar!: HTMLElement;
  private banner!: HTMLElement;
  private toastEl!: HTMLElement;
  private fadeEl!: HTMLElement;
  private muteBtn!: HTMLElement;
  private radarCtx!: CanvasRenderingContext2D;
  private staticLayer: HTMLCanvasElement | null = null;
  private toastTimer = 0;
  onMuteToggle: (() => void) | null = null;

  constructor(root: HTMLElement) {
    this.root = root;
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    root.insertAdjacentHTML('beforeend', /* html */ `
      <div id="objective" class="hud-card">
        <div class="obj-title">Objective · 当前目标</div>
        <div class="obj-text">关闭信号中继塔</div>
        <div class="obj-sub">0 / 3</div>
      </div>
      <div id="radar-card" class="hud-card"><canvas id="radar" width="168" height="168"></canvas></div>
      <div id="detect-wrap">
        <div id="detect-eye">👁</div>
        <div id="detect-bar-bg"><div id="detect-bar"></div></div>
      </div>
      <div id="emp-card" class="hud-card">
        <div class="emp-title">EMP 电磁脉冲 [SPACE]</div>
        <div id="emp-charges">◆◆</div>
        <div id="emp-cd-bg"><div id="emp-cd"></div></div>
      </div>
      <div id="stance-card" class="hud-card">姿态 <b>站立</b> · [C] 蹲伏</div>
      <div id="hack-prompt" style="display:none">
        按住 <b>E</b> 关闭中继塔
        <div id="hack-bar-bg"><div id="hack-bar"></div></div>
      </div>
      <div id="alert-banner" style="display:none">⚠ 已被发现 — 寻找掩体！</div>
      <div id="toast"></div>
      <div id="mute-btn">🔊 声音 [M]</div>
      <div id="fade"></div>
    `);

    this.objText = root.querySelector('#objective .obj-text')!;
    this.objSub = root.querySelector('#objective .obj-sub')!;
    this.detectEye = root.querySelector('#detect-eye')!;
    this.detectBar = root.querySelector('#detect-bar')!;
    this.empCharges = root.querySelector('#emp-charges')!;
    this.empCd = root.querySelector('#emp-cd')!;
    this.stanceEl = root.querySelector('#stance-card b')!;
    this.hackPrompt = root.querySelector('#hack-prompt')!;
    this.hackBar = root.querySelector('#hack-bar')!;
    this.banner = root.querySelector('#alert-banner')!;
    this.toastEl = root.querySelector('#toast')!;
    this.fadeEl = root.querySelector('#fade')!;
    this.muteBtn = root.querySelector('#mute-btn')!;
    this.radarCtx = (root.querySelector('#radar') as HTMLCanvasElement).getContext('2d')!;
    this.muteBtn.addEventListener('click', () => this.onMuteToggle?.());
  }

  /** Hide every HUD card (title / end screens) without touching overlays. */
  setHudVisible(v: boolean) {
    this.root.classList.toggle('hud-hidden', !v);
  }

  setObjective(text: string, sub: string) {
    this.objText.textContent = text;
    this.objSub.textContent = sub;
  }

  setDetection(v: number, level: AlertLevel) {
    this.detectBar.style.width = `${Math.min(100, v)}%`;
    const color = level === 'hunt' ? '#ff4d4d' : level === 'suspicious' ? '#ff9f2d' : '#ffd24d';
    this.detectBar.style.background = color;
    this.detectEye.style.transform = level === 'hunt' ? 'scale(1.35)' : level === 'suspicious' ? 'scale(1.15)' : 'scale(1)';
    this.detectEye.style.filter = `drop-shadow(0 0 6px ${color})`;
    this.banner.style.display = level === 'hunt' ? 'block' : 'none';
  }

  setEMP(charges: number, max: number, cdFrac: number) {
    this.empCharges.textContent = '◆'.repeat(charges) + '◇'.repeat(Math.max(0, max - charges));
    this.empCharges.style.color = charges > 0 ? '#4dd2ff' : '#5a6b7d';
    this.empCd.style.width = `${(1 - cdFrac) * 100}%`;
  }

  setStance(s: string) {
    this.stanceEl.textContent = s;
  }

  setHackPrompt(progress: number | null) {
    this.hackPrompt.style.display = progress === null ? 'none' : 'block';
    if (progress !== null) this.hackBar.style.width = `${progress * 100}%`;
  }

  toast(text: string, ms = 3200) {
    this.toastEl.textContent = text;
    this.toastEl.style.opacity = '1';
    this.toastTimer = ms / 1000;
  }

  setMuted(m: boolean) {
    this.muteBtn.textContent = m ? '🔇 已静音 [M]' : '🔊 声音 [M]';
  }

  /** Full-screen black fade for cinematics (0 clear .. 1 black). */
  setFade(v: number) {
    this.fadeEl.style.opacity = String(THREE.MathUtils.clamp(v, 0, 1));
  }

  update(dt: number) {
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) this.toastEl.style.opacity = '0';
    }
  }

  // ------------------------------------------------------------ radar -------
  drawRadar(
    containerRects: Array<{ x: number; z: number; w: number; d: number }>,
    towers: TowerInfo[],
    drones: Drone[],
    searchlights: Searchlight[],
    player: THREE.Vector3,
    playerHeading: number,
    boat: THREE.Vector3,
    extraction: boolean,
  ) {
    const ctx = this.radarCtx;
    const S = 168;
    const scale = S / 170;           // world ±85 -> canvas
    const toX = (x: number) => S / 2 + x * scale;
    const toY = (z: number) => S / 2 + z * scale;

    // static background layer (containers) — rendered once
    if (!this.staticLayer) {
      this.staticLayer = document.createElement('canvas');
      this.staticLayer.width = this.staticLayer.height = S;
      const sc = this.staticLayer.getContext('2d')!;
      sc.fillStyle = 'rgba(8, 15, 26, 0.92)';
      sc.fillRect(0, 0, S, S);
      sc.fillStyle = 'rgba(90, 130, 175, 0.55)';
      for (const r of containerRects) {
        sc.fillRect(toX(r.x - r.w / 2), toY(r.z - r.d / 2), r.w * scale, r.d * scale);
      }
      // water edge
      sc.fillStyle = 'rgba(40, 90, 130, 0.5)';
      sc.fillRect(0, 0, S, toY(-92));
    }
    ctx.clearRect(0, 0, S, S);
    ctx.drawImage(this.staticLayer, 0, 0);

    // searchlight sweep directions
    for (const sl of searchlights) {
      const info = sl.radarInfo();
      if (!info.active) continue;
      ctx.fillStyle = 'rgba(255, 238, 180, 0.75)';
      ctx.beginPath();
      ctx.arc(toX(info.x), toY(info.z), 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 238, 180, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(toX(info.x), toY(info.z));
      ctx.lineTo(toX(info.x + Math.sin(info.yaw) * 14), toY(info.z + Math.cos(info.yaw) * 14));
      ctx.stroke();
      ctx.lineWidth = 1;
    }

    // towers
    for (const t of towers) {
      ctx.fillStyle = t.disabled ? '#3a4a55' : '#ff5544';
      ctx.beginPath();
      ctx.arc(toX(t.pos.x), toY(t.pos.z), 4, 0, Math.PI * 2);
      ctx.fill();
      if (!t.disabled) {
        ctx.strokeStyle = 'rgba(255, 85, 68, 0.5)';
        ctx.beginPath();
        ctx.arc(toX(t.pos.x), toY(t.pos.z), 7 + Math.sin(performance.now() / 300) * 1.5, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // drones with facing ticks
    for (const d of drones) {
      if (!d.group.visible) continue;
      const p = d.group.position;
      const disabled = d.state === 'disabled';
      ctx.fillStyle = disabled ? '#4a5a66' : d.state === 'hunt' ? '#ff4d4d' : '#ffc44d';
      ctx.beginPath();
      ctx.arc(toX(p.x), toY(p.z), 3, 0, Math.PI * 2);
      ctx.fill();
      if (!disabled) {
        const h = d.group.rotation.y;
        ctx.strokeStyle = 'rgba(255, 196, 77, 0.7)';
        ctx.beginPath();
        ctx.moveTo(toX(p.x), toY(p.z));
        ctx.lineTo(toX(p.x + Math.sin(h) * 8), toY(p.z + Math.cos(h) * 8));
        ctx.stroke();
      }
    }

    // boat marker
    ctx.fillStyle = extraction ? '#33ff77' : '#ff4455';
    ctx.fillRect(toX(boat.x) - 3, toY(boat.z) - 3, 6, 6);

    // player
    ctx.fillStyle = '#6fe3ff';
    ctx.beginPath();
    ctx.arc(toX(player.x), toY(player.z), 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#6fe3ff';
    ctx.beginPath();
    ctx.moveTo(toX(player.x), toY(player.z));
    ctx.lineTo(toX(player.x + Math.sin(playerHeading) * 9), toY(player.z + Math.cos(playerHeading) * 9));
    ctx.stroke();
  }
}
