import * as THREE from 'three';
import { woodTexture, glowSpriteTexture } from '../world/textures';

export interface DriftLog {
  group: THREE.Group;
  pos: THREE.Vector3;
  phase: number;
  cooldown: number;
}

/**
 * 漂流浮木障碍：雷暴阶段起出现，随风缓漂、随浪起伏。
 * 离船太远时回收到船的迎风前方，保证持续威胁而不堆积。
 */
export class Driftwood {
  group = new THREE.Group();
  logs: DriftLog[] = [];
  active = false;
  private activeCount = 0;

  constructor(count = 12) {
    const wood = woodTexture();
    const glowTex = glowSpriteTexture();
    const logMat = new THREE.MeshStandardMaterial({ map: wood, roughness: 0.95, color: 0xa89880 });
    for (let i = 0; i < count; i++) {
      const g = new THREE.Group();
      const len = 3.5 + Math.random() * 2.5;
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32 + Math.random() * 0.16, 0.42 + Math.random() * 0.2, len, 7),
        logMat
      );
      body.rotation.z = Math.PI / 2;
      body.rotation.y = Math.random() * Math.PI;
      g.add(body);
      // 断枝
      const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.13, 1.5, 5), logMat);
      branch.position.set(0.4, 0.45, 0.25);
      branch.rotation.z = 0.7;
      g.add(branch);
      // 微弱冷光标记（雾中依稀可辨，但不至于像补给桶那样醒目）
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTex, color: 0x86b8d8, transparent: true, opacity: 0.32,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      glow.scale.set(4.5, 4.5, 1);
      glow.position.y = 1.3;
      g.add(glow);

      const pos = new THREE.Vector3((Math.random() - 0.5) * 1000, 0, (Math.random() - 0.5) * 1000);
      g.position.copy(pos);
      g.visible = false;
      this.group.add(g);
      this.logs.push({ group: g, pos, phase: Math.random() * Math.PI * 2, cooldown: 0 });
    }
  }

  /** 按阶段启用数量：雷暴 6 根，风暴之眼全开 */
  setStage(stage: number): void {
    this.activeCount = stage >= 3 ? this.logs.length : stage >= 2 ? 7 : 0;
    this.active = this.activeCount > 0;
    this.logs.forEach((l, i) => { l.group.visible = i < this.activeCount; });
  }

  reset(): void {
    for (const l of this.logs) {
      l.pos.set((Math.random() - 0.5) * 1000, 0, (Math.random() - 0.5) * 1000);
      l.cooldown = 0;
    }
    this.setStage(0);
  }

  update(dt: number, t: number, windDir: number, windSpeed: number, oceanH: (x: number, z: number) => number, shipPos: THREE.Vector3): void {
    if (!this.active) return;
    const drift = 1.0 + windSpeed * 0.14;
    const wx = Math.sin(windDir);
    const wz = Math.cos(windDir);
    for (let i = 0; i < this.activeCount; i++) {
      const l = this.logs[i];
      l.pos.x += wx * drift * dt;
      l.pos.z += wz * drift * dt;
      // 漂离太远 → 回收到船的迎风前方
      const dx = l.pos.x - shipPos.x;
      const dz = l.pos.z - shipPos.z;
      if (dx * dx + dz * dz > 430 * 430) {
        const ang = Math.random() * Math.PI * 2;
        l.pos.set(
          shipPos.x - wx * 320 + Math.cos(ang) * 160,
          0,
          shipPos.z - wz * 320 + Math.sin(ang) * 160
        );
        l.cooldown = 1.5; // 刚回收不立即判定碰撞
      }
      const h = oceanH(l.pos.x, l.pos.z);
      l.group.position.set(l.pos.x, h + 0.05, l.pos.z);
      l.group.rotation.x = Math.sin(t * 0.9 + l.phase) * 0.14;
      l.group.rotation.z = Math.cos(t * 0.7 + l.phase) * 0.11;
      l.group.rotation.y += dt * 0.06;
      if (l.cooldown > 0) l.cooldown -= dt;
    }
  }
}
