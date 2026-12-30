import { RunStats } from '../types';

// ---------------------------------------------------------------------------
// Full-screen overlays: title / pause / victory / defeat. Pointer-events are
// enabled only on these panels; the HUD underneath stays non-interactive.
// ---------------------------------------------------------------------------

const CSS = /* css */ `
#ui .screen {
  position: absolute; inset: 0; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 14px;
  pointer-events: auto; text-align: center;
  background: radial-gradient(ellipse at center, rgba(6,10,20,0.25) 0%, rgba(4,7,14,0.82) 100%);
  color: #e6f0fb;
}
#ui .screen h1 {
  margin: 0; font-size: 56px; letter-spacing: 10px; font-weight: 800;
  color: #dceaff; text-shadow: 0 0 24px rgba(90,160,255,0.65), 0 2px 4px #000;
}
#ui .screen h1 .accent { color: #6fd7ff; }
#ui .screen h2 { margin: 0; font-size: 20px; letter-spacing: 4px; color: #8fb8e8; font-weight: 500; }
#ui .screen .tagline { color: #9db4cc; font-size: 15px; max-width: 520px; line-height: 1.6; }
#ui .controls-grid {
  display: grid; grid-template-columns: auto auto; gap: 5px 18px;
  padding: 14px 22px; border-radius: 12px; font-size: 14px;
  background: rgba(8,14,24,0.6); border: 1px solid rgba(120,180,255,0.2);
  color: #b9cadd; text-align: left;
}
#ui .controls-grid b { color: #6fd7ff; font-family: monospace; }
#ui .btn {
  margin-top: 8px; padding: 13px 54px; font-size: 19px; font-weight: 700; letter-spacing: 4px;
  color: #06121f; background: linear-gradient(180deg, #7fdcff, #3da9e8);
  border: none; border-radius: 10px; cursor: pointer;
  box-shadow: 0 0 22px rgba(80,190,255,0.5);
  transition: transform 0.12s, box-shadow 0.12s;
}
#ui .btn:hover { transform: scale(1.05); box-shadow: 0 0 32px rgba(120,220,255,0.8); }
#ui .stats { display: flex; gap: 26px; margin-top: 6px; }
#ui .stat { display: flex; flex-direction: column; gap: 2px; }
#ui .stat .v { font-size: 26px; font-weight: 700; color: #8fe3ff; }
#ui .stat .k { font-size: 12px; letter-spacing: 2px; color: #7d95b2; }
#ui .win-title { color: #7dffb8 !important; text-shadow: 0 0 24px rgba(60,255,150,0.6), 0 2px 4px #000 !important; }
#ui .lose-title { color: #ff8f7d !important; text-shadow: 0 0 24px rgba(255,80,60,0.6), 0 2px 4px #000 !important; }
#ui .hint { color: #6d8299; font-size: 13px; }
`;

export class Screens {
  private root: HTMLElement;
  private el: HTMLElement | null = null;
  onStart: (() => void) | null = null;
  onRestart: (() => void) | null = null;
  onResume: (() => void) | null = null;

  constructor(root: HTMLElement) {
    this.root = root;
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  private show(html: string): HTMLElement {
    this.hide();
    this.el = document.createElement('div');
    this.el.className = 'screen';
    this.el.innerHTML = html;
    this.root.appendChild(this.el);
    return this.el;
  }

  hide() {
    this.el?.remove();
    this.el = null;
  }

  get visible(): boolean { return this.el !== null; }

  title() {
    const el = this.show(/* html */ `
      <h1>FROST <span class="accent">RELAY</span></h1>
      <h2>冰霜中继 · 雪夜港口潜行</h2>
      <div class="tagline">
        潜入被暴雪封锁的工业港口。借助集装箱掩体避开巡逻无人机与探照灯，
        用电磁脉冲瘫痪安保系统，关闭 <b style="color:#ff7d6d">3 座信号中继塔</b>，
        然后赶往码头，登船撤离。
      </div>
      <div class="controls-grid">
        <span><b>W A S D</b></span><span>移动（Shift 冲刺 / C 蹲伏）</span>
        <span><b>鼠标拖拽 / Q</b></span><span>环绕视角 · 滚轮缩放</span>
        <span><b>E（按住）</b></span><span>关闭中继塔控制台</span>
        <span><b>SPACE</b></span><span>EMP 电磁脉冲（瘫痪无人机/探照灯）</span>
        <span><b>Esc</b></span><span>暂停 · <b>M</b> 静音</span>
      </div>
      <button class="btn" id="start-btn">开始行动</button>
      <div class="hint">双击画面可锁定鼠标视角</div>
    `);
    el.querySelector('#start-btn')!.addEventListener('click', () => this.onStart?.());
  }

  pause() {
    const el = this.show(/* html */ `
      <h1 style="font-size:40px">已暂停</h1>
      <div class="tagline">按 Esc 或点击按钮继续行动</div>
      <button class="btn" id="resume-btn">继续</button>
      <button class="btn" id="restart-btn" style="background:linear-gradient(180deg,#9db4cc,#5a718c)">重新开始</button>
    `);
    el.querySelector('#resume-btn')!.addEventListener('click', () => this.onResume?.());
    el.querySelector('#restart-btn')!.addEventListener('click', () => this.onRestart?.());
  }

  victory(stats: RunStats) {
    const el = this.show(/* html */ `
      <h1 class="win-title">撤离成功</h1>
      <h2>EXTRACTION COMPLETE</h2>
      <div class="tagline">你关闭了全部中继塔，在暴风雪中登上了撤离艇。港口的警报在你身后渐渐远去。</div>
      ${this.statsHtml(stats)}
      <button class="btn" id="restart-btn">再次潜入 [R]</button>
    `);
    el.querySelector('#restart-btn')!.addEventListener('click', () => this.onRestart?.());
  }

  defeat(stats: RunStats) {
    const el = this.show(/* html */ `
      <h1 class="lose-title">行动失败</h1>
      <h2>SIGNAL LOST · 被无人机捕获</h2>
      <div class="tagline">巡逻无人机锁定了你的位置。下次多利用集装箱阴影，或用 EMP 先瘫痪追踪者。</div>
      ${this.statsHtml(stats)}
      <button class="btn" id="restart-btn">重新尝试 [R]</button>
    `);
    el.querySelector('#restart-btn')!.addEventListener('click', () => this.onRestart?.());
  }

  private statsHtml(s: RunStats): string {
    const mm = Math.floor(s.timeSec / 60);
    const ss = Math.floor(s.timeSec % 60).toString().padStart(2, '0');
    return /* html */ `
      <div class="stats">
        <div class="stat"><span class="v">${mm}:${ss}</span><span class="k">用时</span></div>
        <div class="stat"><span class="v">${s.towersDown}/3</span><span class="k">中继塔</span></div>
        <div class="stat"><span class="v">${s.empsUsed}</span><span class="k">EMP 使用</span></div>
        <div class="stat"><span class="v">${s.timesSpotted}</span><span class="k">被发现</span></div>
      </div>`;
  }
}
