import { ShipState, STAGE_NAMES } from '../types';

/** HUD：耐久/灯油条、帆量与调帆表、风向罗盘、灯塔进度、Toast 播报、操作提示（标题页整体隐藏） */
export class Hud {
  private root: HTMLElement;
  private hullBar!: HTMLElement;
  private oilBar!: HTMLElement;
  private sailBar!: HTMLElement;
  private trimBar!: HTMLElement;
  private trimNeedle!: HTMLElement;
  private compassArrow!: HTMLElement;
  private targetArrow!: HTMLElement;
  private trimOptimal!: HTMLElement;
  private headingLabel!: HTMLElement;
  private hullLow = false;
  private windSpeedLabel!: HTMLElement;
  private lightLabel!: HTMLElement;
  private toastEl!: HTMLElement;
  private interactEl!: HTMLElement;
  private muteEl!: HTMLElement;
  private stageEl!: HTMLElement;
  private toastTimer = 0;

  constructor(parent: HTMLElement) {
    this.root = document.createElement('div');
    this.root.id = 'game-hud';
    this.root.style.cssText = 'position:absolute;inset:0;pointer-events:none;display:none;';
    parent.appendChild(this.root);
    this.build();
  }

  setVisible(visible: boolean): void {
    this.root.style.display = visible ? 'block' : 'none';
  }

  isVisible(): boolean {
    return this.root.style.display !== 'none';
  }

  private el(tag: string, css: string, parent: HTMLElement, text = ''): HTMLElement {
    const e = document.createElement(tag);
    e.style.cssText = css;
    e.textContent = text;
    parent.appendChild(e);
    return e;
  }

  private bar(parent: HTMLElement, label: string, color: string): HTMLElement {
    const wrap = this.el('div', 'margin-bottom:9px;', parent);
    this.el('div', 'font-size:11px;letter-spacing:2px;color:#a8bccf;margin-bottom:4px;display:flex;justify-content:space-between;', wrap, label);
    const track = this.el('div', 'width:184px;height:10px;background:#0c1420cc;border:1px solid #3a4a5c;border-radius:5px;overflow:hidden;', wrap);
    return this.el('div', `height:100%;width:100%;background:${color};border-radius:4px;transition:width .18s;`, track);
  }

  private build(): void {
    const card = 'position:absolute;background:#0a121cd9;border:1px solid #2c3e52;border-radius:10px;padding:12px 16px;backdrop-filter:blur(4px);box-sizing:border-box;';

    // 左上：资源
    const res = this.el('div', card + 'left:16px;top:16px;', this.root);
    this.hullBar = this.bar(res, '船体耐久', 'linear-gradient(90deg,#3fbf6f,#7ee2a0)');
    this.oilBar = this.bar(res, '灯油', 'linear-gradient(90deg,#d99a2b,#ffd76e)');
    this.lightLabel = this.el('div', 'font-size:13px;color:#cfe0ee;margin-top:2px;letter-spacing:1px;', res, '灯塔 0 / 4');
    this.stageEl = this.el('div', 'font-size:12px;color:#8fa8c0;margin-top:4px;', res, '天候 · 起风');

    // 右上：风向罗盘
    const compassCard = this.el('div', card + 'right:16px;top:16px;width:124px;text-align:center;', this.root);
    this.el('div', 'font-size:11px;letter-spacing:2px;color:#a8bccf;margin-bottom:6px;', compassCard, '风向');
    const compass = this.el('div', 'position:relative;width:84px;height:84px;margin:0 auto;border:2px solid #3a4a5c;border-radius:50%;background:#0c1622;', compassCard);
    this.el('div', 'position:absolute;top:2px;left:50%;transform:translateX(-50%);font-size:10px;color:#7d93aa;', compass, 'N');
    this.compassArrow = this.el('div', 'position:absolute;left:50%;top:50%;width:4px;height:34px;background:linear-gradient(180deg,#ffd76e,#d99a2b);border-radius:2px;transform-origin:50% 100%;transform:translate(-50%,-100%) rotate(0deg);box-shadow:0 0 8px #ffd76e88;', compass);
    this.targetArrow = this.el('div', 'position:absolute;left:50%;top:50%;width:3px;height:24px;background:linear-gradient(180deg,#8fe8ff,#3d9ec4);border-radius:2px;transform-origin:50% 100%;transform:translate(-50%,-100%) rotate(0deg);box-shadow:0 0 7px #7ecfffaa;display:none;', compass);
    this.el('div', 'position:absolute;left:50%;top:50%;width:7px;height:7px;background:#aef0ff;transform:translate(-50%,-50%);border-radius:50%;box-shadow:0 0 5px #7ecfff88;', compass);
    this.windSpeedLabel = this.el('div', 'font-size:13px;color:#ffd76e;margin-top:6px;', compassCard, '8 m/s');
    this.headingLabel = this.el('div', 'font-size:11px;color:#7d93aa;margin-top:2px;', compassCard, '航向 180°');

    // 底部中央：帆量 + 调帆（与左下按键说明、右下静音按钮保持充足间距）
    const sailCard = this.el('div', card + 'left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:18px;align-items:center;padding:10px 18px;', this.root);
    sailCard.id = 'hud-sail-card';
    const sailWrap = this.el('div', '', sailCard);
    this.el('div', 'font-size:11px;letter-spacing:2px;color:#a8bccf;margin-bottom:4px;', sailWrap, '帆量 W/S');
    const sailTrack = this.el('div', 'width:118px;height:10px;background:#0c1420cc;border:1px solid #3a4a5c;border-radius:5px;overflow:hidden;', sailWrap);
    this.sailBar = this.el('div', 'height:100%;width:40%;background:linear-gradient(90deg,#4a90c2,#8fd0ff);border-radius:4px;transition:width .12s;', sailTrack);
    const trimWrap = this.el('div', '', sailCard);
    this.el('div', 'font-size:11px;letter-spacing:2px;color:#a8bccf;margin-bottom:4px;', trimWrap, '调帆 Q/E');
    const trimTrack = this.el('div', 'position:relative;width:118px;height:10px;background:#0c1420cc;border:1px solid #3a4a5c;border-radius:5px;overflow:hidden;', trimWrap);
    this.trimBar = this.el('div', 'position:absolute;left:0;top:0;height:100%;width:100%;background:#1d3a52;', trimTrack);
    this.trimNeedle = this.el('div', 'position:absolute;top:-2px;width:3px;height:14px;background:#ffd76e;border-radius:2px;transform:translateX(-50%);box-shadow:0 0 6px #ffd76e;', trimTrack);
    this.trimOptimal = this.el('div', 'position:absolute;top:-1px;width:5px;height:12px;background:#7ee2a0;border-radius:2px;transform:translateX(-50%);opacity:0.85;box-shadow:0 0 5px #7ee2a088;', trimTrack);

    // 交互提示（高于底部帆量卡片）
    this.interactEl = this.el('div', 'position:absolute;left:50%;bottom:106px;transform:translateX(-50%);font-size:16px;color:#ffe9a8;text-shadow:0 0 12px #ff990088;letter-spacing:2px;display:none;background:#0a121cd0;border:1px solid #5a4b2c;border-radius:8px;padding:8px 18px;white-space:nowrap;', this.root, '按 F 点亮灯塔');

    // Toast（顶部居中小胶囊，避开桅顶）
    this.toastEl = this.el('div', 'position:absolute;left:50%;top:11%;transform:translateX(-50%);font-size:22px;font-weight:bold;color:#ffe9a8;letter-spacing:4px;text-shadow:0 0 18px #ff880088;background:rgba(10,18,28,0.78);border:1px solid rgba(255,215,110,0.3);border-radius:10px;padding:8px 24px;opacity:0;transition:opacity .4s;pointer-events:none;white-space:nowrap;', this.root);

    // 静音提示
    this.muteEl = this.el('div', 'position:absolute;right:16px;bottom:16px;font-size:12px;color:#8fa4b8;background:#0a121cd9;border:1px solid #2c3e52;border-radius:8px;padding:8px 12px;', this.root, 'M 声音:开');
    this.muteEl.id = 'hud-mute';

    // 按键说明：显式三行短文本（避免 \n 不换行导致整行横铺压到帆量条）
    const legend = this.el('div', 'position:absolute;left:16px;bottom:16px;font-size:11px;line-height:1.85;color:#9cb0c4;background:#0a121cd9;border:1px solid #2c3e52;border-radius:8px;padding:8px 12px;max-width:196px;box-sizing:border-box;', this.root);
    legend.id = 'hud-controls';
    legend.innerHTML = `
      <div style="color:#ffd76e;letter-spacing:2px;font-size:10px;margin-bottom:2px;">航海操控</div>
      <div>W/S 帆量 · A/D 转舵</div>
      <div>Q/E 调帆 · Tab 海图</div>
      <div>F 点灯 · Esc 暂停</div>`;
  }

  setInteract(text: string | null): void {
    if (text) {
      this.interactEl.textContent = text;
      this.interactEl.style.display = 'block';
    } else {
      this.interactEl.style.display = 'none';
    }
  }

  toast(text: string, color = '#ffe9a8'): void {
    this.toastEl.textContent = text;
    this.toastEl.style.color = color;
    this.toastEl.style.opacity = '1';
    this.toastTimer = 2.6;
  }

  setMuted(muted: boolean): void {
    this.muteEl.textContent = muted ? 'M 声音:关' : 'M 声音:开';
  }

  update(dt: number, s: ShipState, windDir: number, windSpeed: number, lightsLit: number, stage: number, targetDir: number | null, optimalTrim: number): void {
    this.hullBar.style.width = `${(s.hull / 100) * 100}%`;
    const low = s.hull < 30;
    if (low !== this.hullLow) {
      this.hullLow = low;
      this.hullBar.style.background = low
        ? 'linear-gradient(90deg,#c23a3a,#ff7a6e)'
        : 'linear-gradient(90deg,#3fbf6f,#7ee2a0)';
    }
    this.oilBar.style.width = `${s.oil}%`;
    this.sailBar.style.width = `${s.sailAmount * 100}%`;
    this.trimNeedle.style.left = `${50 + s.sailTrim * 48}%`;
    this.trimOptimal.style.left = `${50 + optimalTrim * 48}%`;
    this.trimBar.style.background = s.trimQuality > 0.65 ? '#2e6b46' : '#1d3a52';

    const rel = windDir - s.heading;
    this.compassArrow.style.transform = `translate(-50%,-100%) rotate(${(-rel * 180 / Math.PI + 180).toFixed(1)}deg)`;
    if (targetDir === null) {
      this.targetArrow.style.display = 'none';
    } else {
      this.targetArrow.style.display = 'block';
      const trel = targetDir - s.heading;
      this.targetArrow.style.transform = `translate(-50%,-100%) rotate(${(-trel * 180 / Math.PI + 180).toFixed(1)}deg)`;
    }
    this.windSpeedLabel.textContent = `${windSpeed.toFixed(1)} m/s`;
    const deg = ((-s.heading * 180 / Math.PI) % 360 + 360) % 360;
    this.headingLabel.textContent = `航向 ${deg.toFixed(0)}°`;

    this.lightLabel.textContent = `灯塔 ${lightsLit} / 4`;
    this.stageEl.textContent = `天候 · ${STAGE_NAMES[stage]}`;

    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) this.toastEl.style.opacity = '0';
    }
  }
}
