import { RunStats } from '../types';

/** 标题 / 暂停 / 胜利 / 失败 全屏面板 */
export class Screens {
  private root: HTMLElement;
  private titleEl: HTMLElement;
  private pauseEl: HTMLElement;
  private endEl: HTMLElement;
  private endTitle: HTMLElement;
  private endStats: HTMLElement;
  private endHint: HTMLElement;

  onPlay: (() => void) | null = null;

  constructor(root: HTMLElement) {
    this.root = root;

    const overlay = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(ellipse at center, rgba(6,10,16,0.35) 0%, rgba(4,7,12,0.85) 100%);pointer-events:auto;';

    // 标题：左栏文案 + 左侧渐暗遮罩；右侧留给 3D 船体与灯塔实景，杜绝帆布挡字
    this.titleEl = document.createElement('div');
    this.titleEl.id = 'title-screen';
    this.titleEl.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding-left:68px;box-sizing:border-box;background:linear-gradient(90deg, rgba(5,9,15,0.92) 0%, rgba(5,9,15,0.78) 26%, rgba(5,9,15,0.34) 43%, rgba(5,9,15,0.0) 62%);pointer-events:auto;';
    this.titleEl.innerHTML = `
      <div id="title-copy" style="max-width:380px;">
        <div style="font-size:12px;letter-spacing:5px;color:#8fb8d8;margin-bottom:14px;">风暴海域 · 点灯航海志</div>
        <div style="font-size:56px;font-weight:bold;letter-spacing:8px;color:#ffe9a8;text-shadow:0 0 30px #ff990066;line-height:1.15;margin-bottom:10px;">烽潮灯塔</div>
        <div style="font-size:15px;letter-spacing:7px;color:#8fa8c0;margin-bottom:18px;">BEACON TIDE</div>
        <div style="font-size:15px;line-height:1.8;color:#d2e0ec;margin-bottom:30px;">驾单桅帆船穿越浓雾与雷暴，<br/>抢在风暴吞没海面之前点亮四座离岛灯塔。</div>
        <button id="bt-play" style="font-size:21px;letter-spacing:10px;padding:14px 52px;background:linear-gradient(180deg,#244964,#193247);color:#ffe9a8;border:2px solid #ffd76e;border-radius:10px;cursor:pointer;font-family:inherit;box-shadow:0 0 26px rgba(255,190,80,0.18);">出 航</button>
        <div style="margin-top:28px;font-size:13px;line-height:2.05;color:#93a9be;border-left:2px solid rgba(255,215,110,0.45);padding-left:16px;">
          <div><span style="color:#ffd76e;">W/S</span> 帆量 · <span style="color:#ffd76e;">A/D</span> 转舵 · <span style="color:#ffd76e;">Q/E</span> 调帆</div>
          <div><span style="color:#ffd76e;">F</span> 靠近灯塔点灯 · <span style="color:#ffd76e;">Tab</span> 海图 · <span style="color:#ffd76e;">M</span> 声音</div>
          <div style="color:#6f869c;font-size:12px;">侧风吃满帆效率最高，补给桶可补充灯油与耐久</div>
        </div>
      </div>`;
    this.root.appendChild(this.titleEl);
    this.titleEl.querySelector('#bt-play')!.addEventListener('click', () => this.onPlay?.());

    // 暂停
    this.pauseEl = document.createElement('div');
    this.pauseEl.style.cssText = overlay + 'display:none;';
    this.pauseEl.innerHTML = `
      <div style="font-size:36px;letter-spacing:10px;color:#cfe0ee;margin-bottom:18px;">暂 停</div>
      <div style="font-size:14px;color:#8fa8c0;">按 Esc 继续航行</div>`;
    this.root.appendChild(this.pauseEl);

    // 结算（胜利/失败共用）
    this.endEl = document.createElement('div');
    this.endEl.style.cssText = overlay + 'display:none;';
    this.endTitle = document.createElement('div');
    this.endTitle.style.cssText = 'font-size:44px;font-weight:bold;letter-spacing:12px;margin-bottom:24px;';
    this.endStats = document.createElement('div');
    this.endStats.style.cssText = 'font-size:16px;line-height:2.2;color:#c0d2e2;text-align:center;margin-bottom:26px;';
    this.endHint = document.createElement('div');
    this.endHint.style.cssText = 'font-size:15px;color:#ffd76e;letter-spacing:4px;';
    this.endHint.textContent = '按 R 再次出航';
    this.endEl.appendChild(this.endTitle);
    this.endEl.appendChild(this.endStats);
    this.endEl.appendChild(this.endHint);
    this.root.appendChild(this.endEl);
  }

  showTitle(): void {
    this.titleEl.style.display = 'flex';
    this.pauseEl.style.display = 'none';
    this.endEl.style.display = 'none';
  }

  hideTitle(): void {
    this.titleEl.style.display = 'none';
  }

  showPause(v: boolean): void {
    this.pauseEl.style.display = v ? 'flex' : 'none';
  }

  showEnd(victory: boolean, stats: RunStats): void {
    this.endEl.style.display = 'flex';
    this.endTitle.textContent = victory ? '灯 火 长 明' : '葬 身 怒 海';
    this.endTitle.style.color = victory ? '#ffe9a8' : '#ff7a6e';
    this.endTitle.style.textShadow = victory ? '0 0 34px #ff990088' : '0 0 34px #c22a1a88';
    const min = Math.floor(stats.timeSec / 60);
    const sec = Math.floor(stats.timeSec % 60);
    this.endStats.innerHTML = victory
      ? `点亮灯塔 ${stats.lightsLit} / 4<br/>用时 ${min} 分 ${sec} 秒 · 剩余耐久 ${stats.hullLeft.toFixed(0)} · 剩余灯油 ${stats.oilLeft.toFixed(0)}<br/>撞礁 ${stats.collisions} 次`
      : `点亮灯塔 ${stats.lightsLit} / 4<br/>坚持 ${min} 分 ${sec} 秒 · 撞礁 ${stats.collisions} 次`;
  }

  hideEnd(): void {
    this.endEl.style.display = 'none';
  }
}
