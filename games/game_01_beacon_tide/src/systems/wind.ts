/** 风模型：基础方向 + 缓慢偏转 + 阵风 */
export class WindSystem {
  /** 风吹"向"的方位角（rad） */
  direction = Math.PI * 0.25; // 东北风（吹向西南）
  speed = 8;
  private baseDir = Math.PI * 0.25;
  private targetDir = this.baseDir;
  private shiftTimer = 0;
  private gustT = 0;
  private gustAmp = 0;
  private stage = 0;

  setStage(stage: number): void {
    this.stage = stage;
  }

  update(dt: number): void {
    // 周期性地选择新风向（阶段越高偏转越猛）
    this.shiftTimer -= dt;
    if (this.shiftTimer <= 0) {
      const range = 0.5 + this.stage * 0.35;
      this.targetDir = this.baseDir + (Math.random() - 0.5) * 2 * range;
      this.shiftTimer = 14 - this.stage * 2 + Math.random() * 8;
    }
    // 缓慢转向目标
    let d = this.targetDir - this.direction;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    this.direction += d * dt * 0.08;

    // 阵风包络
    this.gustT += dt;
    const gustFreq = 0.25 + this.stage * 0.1;
    this.gustAmp = 0.85 + Math.sin(this.gustT * gustFreq * Math.PI * 2) * 0.15
      + Math.sin(this.gustT * 0.11 * Math.PI * 2) * 0.08;
    const baseSpeed = 8 + this.stage * 2.2;
    this.speed = baseSpeed * this.gustAmp;
  }

  /** 阵风强度（0..1，供音效/HUD） */
  gustiness(): number {
    return (this.gustAmp - 0.7) / 0.6;
  }
}
