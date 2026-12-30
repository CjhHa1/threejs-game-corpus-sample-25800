import * as THREE from 'three';
import { glowSpriteTexture } from '../world/textures';

/** 雨幕（倾斜细长雨丝 LineSegments） + 船首浪花 + 尾迹泡沫 粒子池 */
export class Particles {
  private rain!: THREE.LineSegments;
  private rainVel: Float32Array = new Float32Array(0);
  private rainCount = 1600;
  private splash!: THREE.Points;
  private splashData: { vel: THREE.Vector3; life: number }[] = [];
  private splashCount = 300;
  private wake!: THREE.Points;
  private wakeData: { life: number }[] = [];
  private wakeCount = 200;
  private wakeIdx = 0;
  group = new THREE.Group();
  rainIntensity = 0;

  constructor() {
    this.buildRain();
    this.buildSplash();
    this.buildWake();
  }

  private buildRain(): void {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(this.rainCount * 6);
    this.rainVel = new Float32Array(this.rainCount);
    for (let i = 0; i < this.rainCount; i++) {
      const x = (Math.random() - 0.5) * 160;
      const y = Math.random() * 90;
      const z = (Math.random() - 0.5) * 160;
      pos[i * 6] = x; pos[i * 6 + 1] = y; pos[i * 6 + 2] = z;
      pos[i * 6 + 3] = x - 0.5; pos[i * 6 + 4] = y + 3.4; pos[i * 6 + 5] = z - 0.5;
      this.rainVel[i] = 55 + Math.random() * 25;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0x9fb6c8, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.rain = new THREE.LineSegments(geo, mat);
    this.rain.frustumCulled = false;
    this.group.add(this.rain);
  }

  private buildSplash(): void {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.splashCount * 3), 3));
    const mat = new THREE.PointsMaterial({
      map: glowSpriteTexture(), color: 0xdff2f8, size: 2.2, transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.splash = new THREE.Points(geo, mat);
    this.splash.frustumCulled = false;
    for (let i = 0; i < this.splashCount; i++) {
      this.splashData.push({ vel: new THREE.Vector3(), life: 0 });
      geo.getAttribute('position').setY(i, -999);
    }
    this.group.add(this.splash);
  }

  private buildWake(): void {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.wakeCount * 3), 3));
    const mat = new THREE.PointsMaterial({
      map: glowSpriteTexture(), color: 0xbfe0e8, size: 3.2, transparent: true, opacity: 0.5,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.wake = new THREE.Points(geo, mat);
    this.wake.frustumCulled = false;
    for (let i = 0; i < this.wakeCount; i++) {
      this.wakeData.push({ life: 0 });
      geo.getAttribute('position').setY(i, -999);
    }
    this.group.add(this.wake);
  }

  /** 在船首/碰撞点喷发浪花 */
  burst(pos: THREE.Vector3, n: number, power = 1): void {
    const attr = this.splash.geometry.getAttribute('position') as THREE.BufferAttribute;
    let spawned = 0;
    for (let i = 0; i < this.splashCount && spawned < n; i++) {
      const d = this.splashData[i];
      if (d.life <= 0) {
        d.life = 0.5 + Math.random() * 0.6;
        d.vel.set((Math.random() - 0.5) * 8 * power, 4 + Math.random() * 7 * power, (Math.random() - 0.5) * 8 * power);
        attr.setXYZ(i, pos.x + (Math.random() - 0.5) * 2, pos.y, pos.z + (Math.random() - 0.5) * 2);
        spawned++;
      }
    }
    attr.needsUpdate = true;
  }

  /** 尾迹泡沫点 */
  addWake(pos: THREE.Vector3): void {
    const attr = this.wake.geometry.getAttribute('position') as THREE.BufferAttribute;
    const i = this.wakeIdx;
    this.wakeIdx = (this.wakeIdx + 1) % this.wakeCount;
    this.wakeData[i].life = 2.2;
    attr.setXYZ(i, pos.x + (Math.random() - 0.5) * 1.5, pos.y + 0.15, pos.z + (Math.random() - 0.5) * 1.5);
    attr.needsUpdate = true;
  }

  update(dt: number, center: THREE.Vector3, windDir: number, windSpeed: number): void {
    // 雨：细长斜雨丝围绕镜头循环下落，随风倾斜
    const rAttr = this.rain.geometry.getAttribute('position') as THREE.BufferAttribute;
    const mat = this.rain.material as THREE.LineBasicMaterial;
    mat.opacity = this.rainIntensity * 0.36;
    if (this.rainIntensity > 0.01) {
      const wx = Math.sin(windDir) * windSpeed * 0.62;
      const wz = Math.cos(windDir) * windSpeed * 0.62;
      for (let i = 0; i < this.rainCount; i++) {
        const vel = this.rainVel[i];
        let y = rAttr.getY(i * 2) - vel * dt;
        let x = rAttr.getX(i * 2) + wx * dt;
        let z = rAttr.getZ(i * 2) + wz * dt;
        if (y < 0) {
          y = 70 + Math.random() * 20;
          x = center.x + (Math.random() - 0.5) * 160;
          z = center.z + (Math.random() - 0.5) * 160;
        }
        if (Math.abs(x - center.x) > 90) x = center.x + (Math.random() - 0.5) * 160;
        if (Math.abs(z - center.z) > 90) z = center.z + (Math.random() - 0.5) * 160;
        const streak = vel * 0.052;
        const lenScale = streak / Math.hypot(vel, wx, wz);
        rAttr.setXYZ(i * 2, x, y, z);
        rAttr.setXYZ(i * 2 + 1, x - wx * lenScale * 1.2, y + vel * lenScale, z - wz * lenScale * 1.2);
      }
      rAttr.needsUpdate = true;
    }

    // 浪花
    const sAttr = this.splash.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < this.splashCount; i++) {
      const d = this.splashData[i];
      if (d.life > 0) {
        d.life -= dt;
        d.vel.y -= 22 * dt;
        sAttr.setXYZ(i, sAttr.getX(i) + d.vel.x * dt, sAttr.getY(i) + d.vel.y * dt, sAttr.getZ(i) + d.vel.z * dt);
        if (d.life <= 0 || sAttr.getY(i) < -1) { d.life = 0; sAttr.setY(i, -999); }
      }
    }
    sAttr.needsUpdate = true;

    // 尾迹
    const wAttr = this.wake.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < this.wakeCount; i++) {
      const d = this.wakeData[i];
      if (d.life > 0) {
        d.life -= dt;
        if (d.life <= 0) wAttr.setY(i, -999);
      }
    }
    wAttr.needsUpdate = true;
  }
}

/** 闪电：瞬时强方向光 + 天空闪光 + 近船直击（落雷前 0.95s 海面预警圈） */
export class Lightning {
  light: THREE.DirectionalLight;
  private flashT = 0;
  /** 近船直击回调（落雷瞬间以实际距离判定伤害） */
  onStrikeNear: ((dist: number) => void) | null = null;
  rate = 0;
  private boltMesh: THREE.Mesh;
  private warnRing: THREE.Mesh;
  private pending: { x: number; z: number; t: number } | null = null;
  /** 预警时长（秒），玩家可借此规避 */
  readonly warnDuration = 0.95;

  constructor() {
    this.light = new THREE.DirectionalLight(0xcfd8ff, 0);
    this.light.position.set(100, 200, 50);
    // 折线闪电体
    const pts: THREE.Vector3[] = [];
    let p = new THREE.Vector3(0, 160, 0);
    pts.push(p.clone());
    for (let i = 0; i < 8; i++) {
      p = p.clone().add(new THREE.Vector3((Math.random() - 0.5) * 18, -20, (Math.random() - 0.5) * 18));
      pts.push(p);
    }
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 1.2, 5, false);
    this.boltMesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      color: 0xeef2ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    this.boltMesh.visible = false;

    // 海面落雷预警圈（外环 + 内盘）
    const ringGeo = new THREE.RingGeometry(5.5, 9, 40);
    ringGeo.rotateX(-Math.PI / 2);
    const discGeo = new THREE.CircleGeometry(5.5, 32);
    discGeo.rotateX(-Math.PI / 2);
    const merged = new THREE.Group();
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffd087, transparent: true, opacity: 0, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide,
    });
    const discMat = new THREE.MeshBasicMaterial({
      color: 0xffb060, transparent: true, opacity: 0, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide,
    });
    merged.add(new THREE.Mesh(ringGeo, ringMat), new THREE.Mesh(discGeo, discMat));
    this.warnRing = merged as unknown as THREE.Mesh;
    this.warnRing.position.y = 0.7;
    this.warnRing.visible = false;
  }

  get mesh(): THREE.Mesh { return this.boltMesh; }
  get warning(): THREE.Mesh { return this.warnRing; }
  get intensity(): number { return this.light.intensity; }
  /** 是否有正在预警的落雷（供 HUD/音效提示） */
  get hasWarning(): boolean { return this.pending !== null; }

  /** @param shipPos 用于判定近船直击 */
  update(dt: number, shipPos: THREE.Vector3, flashCb: (strength: number) => void): void {
    this.flashT -= dt;

    // 预警倒计时 → 落雷
    if (this.pending) {
      this.pending.t -= dt;
      const k = Math.max(this.pending.t / this.warnDuration, 0);
      const flash = Math.abs(Math.sin(this.pending.t * 16));
      const [ring, disc] = this.warnRing.children as THREE.Mesh[];
      (ring.material as THREE.MeshBasicMaterial).opacity = 0.35 + flash * 0.55;
      (disc.material as THREE.MeshBasicMaterial).opacity = 0.1 + flash * 0.2;
      this.warnRing.scale.setScalar(0.55 + k * 0.85); // 圈随落雷逼近收缩
      if (this.pending.t <= 0) {
        const dist = Math.hypot(shipPos.x - this.pending.x, shipPos.z - this.pending.z);
        this.strikeAt(this.pending.x, this.pending.z, true, flashCb);
        if (this.onStrikeNear) this.onStrikeNear(dist);
        this.pending = null;
        this.warnRing.visible = false;
      }
    } else if (this.rate > 0 && Math.random() < this.rate * dt) {
      // 75% 远处环境闪（瞬发）；25% 近船直击（先预警）
      if (Math.random() < 0.25) {
        const ang = Math.random() * Math.PI * 2;
        const dist = 16 + Math.random() * 42;
        const x = shipPos.x + Math.cos(ang) * dist;
        const z = shipPos.z + Math.sin(ang) * dist;
        this.pending = { x, z, t: this.warnDuration };
        this.warnRing.position.set(x, 0.7, z);
        this.warnRing.visible = true;
      } else {
        const ang = Math.random() * Math.PI * 2;
        const dist = 150 + Math.random() * 500;
        this.strikeAt(shipPos.x + Math.cos(ang) * dist, shipPos.z + Math.sin(ang) * dist, false, flashCb);
      }
    }

    // 衰减
    this.light.intensity = Math.max(0, this.light.intensity - dt * 14);
    const bm = this.boltMesh.material as THREE.MeshBasicMaterial;
    if (bm.opacity > 0) {
      bm.opacity = Math.max(0, bm.opacity - dt * 5);
      if (bm.opacity === 0) this.boltMesh.visible = false;
    }
  }

  private strikeAt(x: number, z: number, near: boolean, flashCb: (s: number) => void): void {
    this.boltMesh.position.set(x, 0, z);
    this.boltMesh.visible = true;
    (this.boltMesh.material as THREE.MeshBasicMaterial).opacity = 0.95;
    this.light.intensity = 3.2;
    this.light.position.set(x, 200, z);
    this.light.target.position.set(x, 0, z);
    this.light.target.updateMatrixWorld();
    flashCb(near ? 0.9 : 0.5);
  }
}
