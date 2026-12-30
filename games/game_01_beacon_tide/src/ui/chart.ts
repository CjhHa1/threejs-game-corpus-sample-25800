import { ISLANDS, WORLD_RADIUS, LighthouseState, TrailPoint } from '../types';

/** 海图覆盖层（按住 Tab）：羊皮纸风格，绘制岛屿/灯塔状态/船位/风向/航迹/补给桶 */
export class SeaChart {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private wrap: HTMLElement;
  visible = false;

  constructor(root: HTMLElement) {
    this.wrap = document.createElement('div');
    this.wrap.style.cssText = 'position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(4,8,14,0.72);backdrop-filter:blur(3px);pointer-events:none;';
    this.canvas = document.createElement('canvas');
    this.canvas.width = 720;
    this.canvas.height = 720;
    this.canvas.style.cssText = 'border:3px solid #6b543a;border-radius:12px;box-shadow:0 0 60px #000;max-width:86vmin;max-height:86vmin;';
    this.ctx = this.canvas.getContext('2d')!;
    this.wrap.appendChild(this.canvas);

    const hint = document.createElement('div');
    hint.style.cssText = 'position:absolute;bottom:6%;left:50%;transform:translateX(-50%);color:#c8b68a;font-size:14px;letter-spacing:3px;';
    hint.textContent = '— 松开 Tab 收起海图 —';
    this.wrap.appendChild(hint);
    root.appendChild(this.wrap);
  }

  show(v: boolean): void {
    this.visible = v;
    this.wrap.style.display = v ? 'flex' : 'none';
  }

  private toMap(x: number, z: number): [number, number] {
    const s = 700 / (WORLD_RADIUS * 2.15);
    return [360 + x * s, 360 + z * s];
  }

  render(
    ship: { x: number; z: number; heading: number },
    windDir: number,
    lighthouses: LighthouseState[],
    barrels: { x: number; z: number; collected: boolean }[],
    trail: TrailPoint[],
  ): void {
    const ctx = this.ctx;
    // 羊皮纸底
    const grad = ctx.createRadialGradient(360, 360, 80, 360, 360, 500);
    grad.addColorStop(0, '#d9c69a');
    grad.addColorStop(1, '#b8a176');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 720, 720);

    // 网格
    ctx.strokeStyle = 'rgba(120,95,60,0.25)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      ctx.beginPath(); ctx.moveTo(10 + i * 70, 10); ctx.lineTo(10 + i * 70, 710); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(10, 10 + i * 70); ctx.lineTo(710, 10 + i * 70); ctx.stroke();
    }

    // 世界边界
    const [cx, cy] = this.toMap(0, 0);
    ctx.strokeStyle = 'rgba(90,60,30,0.7)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, WORLD_RADIUS * (700 / (WORLD_RADIUS * 2.15)), 0, Math.PI * 2);
    ctx.stroke();

    // 航迹
    if (trail.length > 1) {
      ctx.strokeStyle = 'rgba(70,50,25,0.65)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      trail.forEach((p, i) => {
        const [x, y] = this.toMap(p.x, p.z);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 补给桶
    for (const b of barrels) {
      if (b.collected) continue;
      const [x, y] = this.toMap(b.x, b.z);
      ctx.fillStyle = '#8a6a30';
      ctx.fillRect(x - 3, y - 3, 6, 6);
    }

    // 岛屿与灯塔
    ISLANDS.forEach((isl, i) => {
      const [x, y] = this.toMap(isl.pos.x, isl.pos.z);
      const lit = lighthouses[i]?.lit;
      ctx.fillStyle = lit ? '#e8d27a' : '#7a6a4e';
      ctx.beginPath();
      ctx.arc(x, y, Math.max(6, isl.radius * 0.28), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#5a4526';
      ctx.lineWidth = 2;
      ctx.stroke();
      // 灯塔标记
      ctx.fillStyle = lit ? '#c23a1a' : '#4a3c28';
      ctx.beginPath();
      ctx.moveTo(x, y - 10);
      ctx.lineTo(x + 5, y);
      ctx.lineTo(x - 5, y);
      ctx.closePath();
      ctx.fill();
      if (lit) {
        ctx.strokeStyle = 'rgba(194,58,26,0.8)';
        ctx.beginPath();
        ctx.arc(x, y - 4, 10, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = '#3a2c18';
      ctx.font = '13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${isl.name}${lit ? ' ✦' : ''}`, x, y + 22);
    });

    // 风玫瑰（左上）
    ctx.save();
    ctx.translate(70, 70);
    ctx.strokeStyle = '#6a5232';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#6a5232';
    ctx.font = '12px sans-serif';
    ctx.fillText('N', -4, -40);
    // 风向箭头
    ctx.rotate(-windDir + Math.PI);
    ctx.fillStyle = '#8a2f1a';
    ctx.beginPath();
    ctx.moveTo(0, -28); ctx.lineTo(6, 0); ctx.lineTo(0, 8); ctx.lineTo(-6, 0);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#5a4526';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('风向', 70, 122);

    // 船位
    const [sx, sy] = this.toMap(ship.x, ship.z);
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(-ship.heading + Math.PI);
    ctx.fillStyle = '#1a3a5c';
    ctx.beginPath();
    ctx.moveTo(0, -9); ctx.lineTo(5, 7); ctx.lineTo(0, 3); ctx.lineTo(-5, 7);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(26,58,92,0.5)';
    ctx.beginPath(); ctx.arc(sx, sy, 11, 0, Math.PI * 2); ctx.stroke();

    // 标题
    ctx.fillStyle = '#4a3820';
    ctx.font = 'bold 22px serif';
    ctx.textAlign = 'center';
    ctx.fillText('烽 潮 海 图', 360, 42);
  }
}
