import * as THREE from 'three';
import { Ocean } from './world/ocean';
import { StormSky } from './world/sky';
import { Islands, PLATEAU_Y } from './world/islands';
import { Ship } from './entities/ship';
import { Driftwood } from './entities/driftwood';
import { WindSystem } from './systems/wind';
import { Particles, Lightning } from './systems/particles';
import { CameraRig } from './systems/camera';
import { SoundEngine } from './audio/sound';
import { Hud } from './ui/hud';
import { SeaChart } from './ui/chart';
import { Screens } from './ui/screens';
import {
  GamePhase, ISLANDS, BARREL_POSITIONS, WORLD_RADIUS,
  WEATHER_STAGES, STAGE_NAMES, OIL_COST_PER_LIGHT, OIL_MAX,
  BARREL_OIL, BARREL_REPAIR, HULL_MAX, OIL_START, TrailPoint,
} from './types';

interface InputState {
  keys: Set<string>;
}

export class Game {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private ocean!: Ocean;
  private sky!: StormSky;
  private islands!: Islands;
  private ship!: Ship;
  private driftwood = new Driftwood();
  private wind = new WindSystem();
  private particles!: Particles;
  private lightning!: Lightning;
  private rig: CameraRig;
  private sound = new SoundEngine();
  private hud: Hud;
  private chart: SeaChart;
  private screens: Screens;

  phase: GamePhase = 'title';
  private input: InputState = { keys: new Set() };
  private clock = new THREE.Clock();
  private elapsed = 0;
  private runTime = 0;
  private stage = 0;
  private fogColor = new THREE.Color(0x1c2836);
  private trail: TrailPoint[] = [];
  private trailTimer = 0;
  private chartHeld = false;
  private waveDamageTimer = 0;
  private noGoWarnTimer = 0;
  private creakTimer = 0;
  private flashValue = 0;
  private warnBeeped = false;
  private boundaryWarned = false;
  private hemi!: THREE.HemisphereLight;
  private dirLight!: THREE.DirectionalLight;
  private titleShipPos = new THREE.Vector3();
  private titleLhBase = new THREE.Vector3();
  private titleWindDir = 0;

  constructor(container: HTMLElement, uiRoot: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.22;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.domElement.className = 'webgl';
    container.appendChild(this.renderer.domElement);

    this.rig = new CameraRig(window.innerWidth / window.innerHeight);

    this.buildScene();

    this.hud = new Hud(uiRoot);
    this.chart = new SeaChart(uiRoot);
    this.screens = new Screens(uiRoot);
    this.screens.onPlay = () => this.startRun();
    this.screens.showTitle();
    this.setupTitleScene();

    this.bindInput();
    window.addEventListener('resize', () => this.onResize());

    // 调试/QA 钩子
    (window as unknown as { __game: unknown }).__game = this;
  }

  private buildScene(): void {
    this.scene.fog = new THREE.FogExp2(this.fogColor, WEATHER_STAGES[0].fogDensity);
    this.scene.background = this.fogColor.clone();

    // 光照
    this.hemi = new THREE.HemisphereLight(0x6d82a0, 0x273847, 1.6);
    this.scene.add(this.hemi);
    this.dirLight = new THREE.DirectionalLight(0xaec4dc, 1.35);
    this.dirLight.position.set(80, 160, 60);
    this.scene.add(this.dirLight);

    this.ocean = new Ocean();
    this.scene.add(this.ocean.mesh);

    this.sky = new StormSky();
    this.scene.add(this.sky.group);

    this.islands = new Islands(ISLANDS);
    this.islands.spawnBarrels(BARREL_POSITIONS);
    this.scene.add(this.islands.group);

    this.ship = new Ship();
    this.scene.add(this.ship.group);

    this.scene.add(this.driftwood.group);

    this.particles = new Particles();
    this.scene.add(this.particles.group);

    this.lightning = new Lightning();
    this.scene.add(this.lightning.light);
    this.scene.add(this.lightning.light.target);
    this.scene.add(this.lightning.mesh);
    this.scene.add(this.lightning.warning);
    this.lightning.onStrikeNear = (dist) => {
      if (this.phase !== 'playing') return;
      const dmg = Math.max(0, 13 - dist * 0.22);
      if (dmg > 1) {
        this.damage(dmg, '闪电击中船体！');
      }
      this.sound.thunder(1);
    };
  }

  /** 标题实景：船锚泊在碎浪屿外侧，灯塔点亮暖光扫掠，船体侧后 3/4 与灯塔错层入画 */
  private setupTitleScene(): void {
    const isl0 = ISLANDS[0];
    this.titleShipPos.set(isl0.pos.x + 72, 0, isl0.pos.z + 56);
    this.titleLhBase.set(isl0.pos.x, PLATEAU_Y - 0.2, isl0.pos.z);
    const s = this.ship.state;
    s.pos.copy(this.titleShipPos);
    s.heading = 1.12;
    s.speed = 0;
    s.sailAmount = 0.88;
    s.sailTrim = 0.2;
    this.titleWindDir = s.heading + 1.5; // 帆桁吹向背向镜头一舷，露出完整船身与鼓帆正面
    this.ship.snapSails(this.titleWindDir, 10);
    this.islands.light(this.islands.lighthouses[0]);
    this.hud.setVisible(false);
    this.rig.titleMode = true;
    this.rig.configureTitle(this.titleShipPos, this.titleLhBase);
  }

  private bindInput(): void {
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Tab') { e.preventDefault(); this.chartHeld = true; return; }
      this.input.keys.add(e.code);
      if (e.code === 'KeyM') {
        const m = this.sound.toggleMute();
        this.hud.setMuted(m);
      }
      if (e.code === 'Escape') this.onEscape();
      if (e.code === 'KeyR' && (this.phase === 'victory' || this.phase === 'defeat')) this.startRun();
      if (e.code === 'KeyF') this.tryLight();
      this.sound.resume();
    });
    window.addEventListener('keyup', (e) => {
      if (e.code === 'Tab') { e.preventDefault(); this.chartHeld = false; return; }
      this.input.keys.delete(e.code);
    });
    window.addEventListener('pointerdown', () => this.sound.resume());
  }

  private onEscape(): void {
    if (this.phase === 'playing') {
      this.phase = 'paused';
      this.screens.showPause(true);
    } else if (this.phase === 'paused') {
      this.phase = 'playing';
      this.screens.showPause(false);
    }
  }

  private resetRun(): void {
    const s = this.ship.state;
    s.pos.set(0, 0, 0);
    s.heading = Math.PI;
    s.speed = 0;
    s.rudder = 0;
    s.sailAmount = 0.4;
    s.sailTrim = 0;
    s.hull = HULL_MAX;
    s.oil = OIL_START;
    s.collisions = 0;
    this.runTime = 0;
    this.stage = 0;
    this.trail = [];
    this.boundaryWarned = false;

    // 灯塔复位
    this.islands.resetLighthouses();
    // 补给桶复位
    this.islands.barrels.forEach((b, i) => {
      b.collected = false;
      b.group.visible = true;
      b.pos.copy(BARREL_POSITIONS[i]);
    });
    this.wind.setStage(0);
    this.driftwood.reset();
    this.applyWeather(0);
  }

  startRun(): void {
    this.resetRun();
    this.ship.snapSails(this.wind.direction, this.wind.speed);
    this.phase = 'playing';
    this.rig.titleMode = false;
    this.rig.snapFollow(this.ship.state.pos, this.ship.state.heading, this.ship.getBoomAngle());
    this.hud.setVisible(true);
    this.hud.setInteract(null);
    this.screens.hideTitle();
    this.screens.hideEnd();
    this.screens.showPause(false);
    this.sound.resume();
    this.hud.toast('出航 —— 点亮 4 座灯塔', '#ffe9a8');
  }

  private applyWeather(stage: number): void {
    const w = WEATHER_STAGES[stage];
    this.scene.fog = new THREE.FogExp2(this.fogColor, w.fogDensity);
    this.ocean.setWaveHeight(w.waveHeight);
    this.ocean.setFog(this.fogColor, w.fogDensity);
    this.particles.rainIntensity = w.rainIntensity;
    this.lightning.rate = w.lightningRate;
    this.wind.setStage(stage);
    this.driftwood.setStage(stage);
  }

  private damage(amount: number, reason?: string): void {
    const s = this.ship.state;
    s.hull = Math.max(0, s.hull - amount);
    this.rig.impact(Math.min(amount / 12, 1.2));
    this.sound.thud();
    if (reason) this.hud.toast(reason, '#ff9a8a');
    if (s.hull <= 0) this.endRun(false);
  }

  private tryLight(): void {
    if (this.phase !== 'playing') return;
    const s = this.ship.state;
    for (const lh of this.islands.lighthouses) {
      if (lh.lit) continue;
      const d = s.pos.distanceTo(lh.def.pos);
      if (d < lh.def.radius + 42) {
        if (s.oil < OIL_COST_PER_LIGHT) {
          this.hud.toast('灯油不足！寻找漂浮的补给桶', '#ff9a8a');
          this.sound.warn();
          return;
        }
        s.oil -= OIL_COST_PER_LIGHT;
        this.islands.light(lh);
        this.sound.ignite();
        this.flashValue = 1;
        this.rig.impact(0.5);
        const lit = this.islands.lighthouses.filter((l) => l.lit).length;
        if (lit >= 4) {
          this.endRun(true);
          return;
        }
        this.stage = lit;
        this.applyWeather(this.stage);
        this.hud.toast(`${lh.def.name} 灯塔已点亮 · 天候转劣：${STAGE_NAMES[this.stage]}`, '#ffe9a8');
        return;
      }
    }
  }

  private endRun(victory: boolean): void {
    this.phase = victory ? 'victory' : 'defeat';
    const s = this.ship.state;
    if (victory) {
      this.sound.victory();
      // 风暴平息
      this.applyWeather(0);
      this.stage = 0;
      this.hud.toast('风暴平息了……', '#ffe9a8');
    } else {
      this.sound.defeat();
    }
    this.screens.showEnd(victory, {
      timeSec: this.runTime,
      collisions: s.collisions,
      hullLeft: s.hull,
      oilLeft: s.oil,
      lightsLit: this.islands.lighthouses.filter((l) => l.lit).length,
    });
  }

  private onResize(): void {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.rig.setAspect(window.innerWidth / window.innerHeight);
  }

  /** 供 QA 脚本读取的遥测 */
  getTelemetry(): Record<string, number | string> {
    const s = this.ship.state;
    return {
      phase: this.phase,
      x: +s.pos.x.toFixed(1),
      z: +s.pos.z.toFixed(1),
      speed: +s.speed.toFixed(2),
      hull: +s.hull.toFixed(1),
      oil: +s.oil.toFixed(1),
      stage: this.stage,
      lit: this.islands.lighthouses.filter((l) => l.lit).length,
      time: +this.elapsed.toFixed(2),
    };
  }

  /** QA 辅助：直接点灯 */
  debugLightNearest(): void {
    this.ship.state.oil = OIL_MAX;
    this.tryLight();
  }

  /** QA 辅助：标题页船/灯塔/文字面板在屏幕上的投影位置 */
  getTitleFraming(): Record<string, unknown> {
    this.ship.group.updateMatrixWorld(true);
    this.titleLhGroupUpdate();
    const cam = this.rig.camera;
    const toScreen = (world: THREE.Vector3) => {
      const p = world.clone().project(cam);
      return { x: +( (p.x * 0.5 + 0.5) * window.innerWidth ).toFixed(1), y: +( (0.5 - p.y * 0.5) * window.innerHeight ).toFixed(1) };
    };
    const copyEl = document.getElementById('title-copy');
    const r = copyEl?.getBoundingClientRect();
    const lhGroup = this.islands.lighthouses[0].group;
    return {
      hudVisible: this.hud.isVisible(),
      shipCenter: toScreen(this.ship.group.localToWorld(new THREE.Vector3(0, 2, 0))),
      shipMastTop: toScreen(this.ship.group.localToWorld(new THREE.Vector3(0, 16.9, -0.6))),
      shipWaterline: toScreen(this.ship.group.localToWorld(new THREE.Vector3(0, 0, 4.6))),
      lighthouseBase: toScreen(lhGroup.localToWorld(new THREE.Vector3(0, 0, 0))),
      lighthouseTop: toScreen(lhGroup.localToWorld(new THREE.Vector3(0, 33, 0))),
      titleCopyRect: r ? { left: r.left, right: r.right, top: r.top, bottom: r.bottom } : null,
    };
  }

  private titleLhGroupUpdate(): void {
    this.islands.lighthouses[0].group.updateMatrixWorld(true);
  }

  run(): void {
    this.renderer.setAnimationLoop(() => this.tick());
  }

  private tick(): void {
    const rawDt = this.clock.getDelta();
    const dt = Math.min(rawDt, 0.05);
    this.elapsed += dt;

    // 风始终更新（标题界面也有氛围）
    this.wind.update(dt);
    this.ocean.update(dt);
    this.sky.update(dt, this.elapsed);
    this.islands.update(dt, this.elapsed, (x, z) => this.ocean.getHeight(x, z));

    if (this.phase === 'playing') {
      this.updatePlaying(dt);
    } else {
      this.ship.setWind(this.phase === 'title' ? this.titleWindDir : this.wind.direction, this.wind.speed);
      this.ship.applyWaveMotion((x, z) => this.ocean.getHeight(x, z), this.elapsed, dt);
    }

    // 闪电/闪光衰减 → 海面增亮
    this.flashValue = Math.max(0, this.flashValue - dt * 2.5);
    const skyFlash = this.sky.getFlash();
    this.ocean.setFlash(skyFlash * 0.6 + this.flashValue * 0.9);

    this.lightning.update(dt, this.ship.state.pos, (strength) => {
      this.sky.triggerFlash(strength);
      if (this.phase === 'playing') this.sound.thunder(strength);
    });
    // 落雷预警提示音（每轮预警只提示一次）
    if (this.lightning.hasWarning && !this.warnBeeped && this.phase === 'playing') {
      this.warnBeeped = true;
      this.sound.warn();
      this.hud.toast('避雷！海面出现落雷光圈', '#ffcf8a');
    } else if (!this.lightning.hasWarning) {
      this.warnBeeped = false;
    }

    this.driftwood.update(dt, this.elapsed, this.wind.direction, this.wind.speed, (x, z) => this.ocean.getHeight(x, z), this.ship.state.pos);

    this.particles.update(dt, this.rig.camera.position, this.wind.direction, this.wind.speed);

    const s = this.ship.state;
    this.rig.update(dt, s.pos, s.heading, s.speed, this.ship.maxSpeed, s.rudder, this.ship.getBoomAngle());

    // 海图
    const showChart = this.chartHeld && (this.phase === 'playing' || this.phase === 'paused');
    if (showChart !== this.chart.visible) this.chart.show(showChart);
    if (showChart) {
      this.chart.render(
        { x: s.pos.x, z: s.pos.z, heading: s.heading },
        this.wind.direction,
        this.islands.lighthouses,
        this.islands.barrels.map((b) => ({ x: b.pos.x, z: b.pos.z, collected: b.collected })),
        this.trail,
      );
    }

    // 环境音
    this.sound.setEnvironment(this.wind.gustiness(), this.particles.rainIntensity, s.speed / this.ship.maxSpeed);
    this.renderer.render(this.scene, this.rig.camera);
  }

  /** QA 辅助：主帆当前屏幕投影跨度 */
  getSailScreenBounds(): { width: number; height: number } {
    return this.ship.getSailScreenBounds(this.rig.camera);
  }

  /** QA 辅助：传送后让相机立即吸附到船后机位 */
  snapCameraToShip(): void {
    this.rig.titleMode = false;
    this.rig.snapFollow(this.ship.state.pos, this.ship.state.heading, this.ship.getBoomAngle());
  }

  private updatePlaying(dt: number): void {
    this.runTime += dt;
    const s = this.ship.state;
    const k = this.input.keys;

    const rudder = (k.has('KeyA') ? 1 : 0) + (k.has('KeyD') ? -1 : 0);
    const sailDelta = (k.has('KeyW') ? 1 : 0) + (k.has('KeyS') ? -1 : 0);
    const trimDelta = (k.has('KeyQ') ? 1 : 0) + (k.has('KeyE') ? -1 : 0);

    this.ship.update(dt, this.wind.direction, this.wind.speed, { rudder, sailDelta, trimDelta });
    this.ship.applyWaveMotion((x, z) => this.ocean.getHeight(x, z), this.elapsed, dt);

    // 顶风停船区提示
    if (s.pointFactor < 0.25 && s.sailAmount > 0.2) {
      this.noGoWarnTimer -= dt;
      if (this.noGoWarnTimer <= 0) {
        this.hud.toast('顶风停船区！转舵让风舷受风', '#ffcf8a');
        this.sound.warn();
        this.noGoWarnTimer = 6;
      }
    }

    // 转舵吱呀声
    if (rudder !== 0 && s.speed > 2) {
      this.creakTimer -= dt;
      if (this.creakTimer <= 0) {
        this.sound.creak();
        this.creakTimer = 1.2 + Math.random() * 1.5;
      }
    }

    // 尾迹与船首浪花
    if (this.ship.tickWake(dt) && s.speed > 2.5) {
      const back = new THREE.Vector3(Math.sin(s.heading), 0, Math.cos(s.heading));
      this.particles.addWake(s.pos.clone().add(back.multiplyScalar(4)).setY(this.ocean.getHeight(s.pos.x, s.pos.z)));
      if (s.speed > 8) {
        const bow = s.pos.clone().add(back.multiplyScalar(-6));
        bow.y = this.ocean.getHeight(bow.x, bow.z) + 0.4;
        this.particles.burst(bow, 2, 0.7);
      }
    }

    // 浪涌拍击（高阶段持续小伤害）
    if (this.stage >= 2) {
      this.waveDamageTimer -= dt;
      if (this.waveDamageTimer <= 0) {
        this.waveDamageTimer = 7 + Math.random() * 6;
        const dmg = this.stage === 2 ? 2 : 3.5;
        s.hull = Math.max(0, s.hull - dmg);
        this.rig.impact(0.35);
        this.hud.toast('巨浪拍击船体！', '#ffcf8a');
        this.sound.thud();
        this.particles.burst(s.pos.clone().setY(1), 10, 1.2);
        if (s.hull <= 0) { this.endRun(false); return; }
      }
    }

    // 碰撞：礁石
    for (const rock of this.islands.rocks) {
      const d = Math.hypot(s.pos.x - rock.pos.x, s.pos.z - rock.pos.z);
      if (d < rock.radius + 3.5) {
        // 推离 + 伤害（带冷却靠速度方向翻转实现）
        const push = new THREE.Vector3(s.pos.x - rock.pos.x, 0, s.pos.z - rock.pos.z).normalize();
        s.pos.add(push.multiplyScalar(3));
        if (Math.abs(s.speed) > 2) {
          s.collisions++;
          this.damage(8 + Math.abs(s.speed) * 0.8, '撞上礁石！');
          this.particles.burst(s.pos.clone().setY(0.5), 14, 1.4);
        }
        s.speed *= -0.3;
      }
    }

    // 碰撞：岛屿浅滩（减速）与陆地（撞伤）
    for (const isl of ISLANDS) {
      const d = Math.hypot(s.pos.x - isl.pos.x, s.pos.z - isl.pos.z);
      if (d < isl.radius + 4) {
        const push = new THREE.Vector3(s.pos.x - isl.pos.x, 0, s.pos.z - isl.pos.z).normalize();
        s.pos.add(push.multiplyScalar(2.5));
        if (Math.abs(s.speed) > 2) {
          s.collisions++;
          this.damage(10 + Math.abs(s.speed) * 0.9, '搁浅撞击！');
          this.particles.burst(s.pos.clone().setY(0.5), 16, 1.5);
        }
        s.speed *= -0.25;
      } else if (d < isl.radius * 1.35) {
        s.speed *= 1 - dt * 0.8; // 浅滩减速
      }
    }

    // 碰撞：漂流浮木（雷暴阶段起）
    if (this.driftwood.active) {
      for (const l of this.driftwood.logs) {
        if (l.cooldown > 0 || !l.group.visible) continue;
        const d = Math.hypot(s.pos.x - l.pos.x, s.pos.z - l.pos.z);
        if (d < 4.5) {
          l.cooldown = 2.5;
          const push = new THREE.Vector3(s.pos.x - l.pos.x, 0, s.pos.z - l.pos.z).normalize();
          s.pos.add(push.multiplyScalar(2));
          if (Math.abs(s.speed) > 2) {
            s.collisions++;
            this.damage(4 + Math.abs(s.speed) * 0.5, '撞上漂流浮木！');
            this.particles.burst(s.pos.clone().setY(0.5), 10, 1.1);
          }
          s.speed *= 0.55;
        }
      }
    }

    // 补给桶拾取
    for (const b of this.islands.barrels) {
      if (b.collected) continue;
      const d = Math.hypot(s.pos.x - b.pos.x, s.pos.z - b.pos.z);
      if (d < 7) {
        b.collect();
        s.oil = Math.min(OIL_MAX, s.oil + BARREL_OIL);
        s.hull = Math.min(HULL_MAX, s.hull + BARREL_REPAIR);
        this.sound.pickup();
        this.hud.toast('拾取补给桶 +25 灯油 +15 耐久', '#a8e6a0');
      }
    }

    // 世界边界：风墙推回
    const distC = Math.hypot(s.pos.x, s.pos.z);
    if (distC > WORLD_RADIUS) {
      const push = new THREE.Vector3(-s.pos.x, 0, -s.pos.z).normalize();
      s.pos.add(push.multiplyScalar((distC - WORLD_RADIUS) * dt * 2));
      s.speed *= 1 - dt * 0.5;
      if (!this.boundaryWarned) {
        this.hud.toast('风暴外缘！调头回到海域', '#ffcf8a');
        this.boundaryWarned = true;
      }
    } else if (distC < WORLD_RADIUS - 80) {
      this.boundaryWarned = false;
    }

    // 点灯交互提示
    let interact: string | null = null;
    for (const lh of this.islands.lighthouses) {
      if (lh.lit) continue;
      const d = s.pos.distanceTo(lh.def.pos);
      if (d < lh.def.radius + 42) {
        interact = s.oil >= OIL_COST_PER_LIGHT ? `按 F 点亮「${lh.def.name}」灯塔（-${OIL_COST_PER_LIGHT} 灯油）` : '灯油不足！寻找补给桶';
        break;
      }
    }
    this.hud.setInteract(interact);

    // 航迹采样
    this.trailTimer += dt;
    if (this.trailTimer > 1.2) {
      this.trailTimer = 0;
      this.trail.push({ x: s.pos.x, z: s.pos.z });
      if (this.trail.length > 400) this.trail.shift();
    }

    const lit = this.islands.lighthouses.filter((l) => l.lit).length;

    // 罗盘目标针：最近的未点亮灯塔方位角（世界方位，与 heading 同约定）
    let targetDir: number | null = null;
    let bestD = Infinity;
    for (const lh of this.islands.lighthouses) {
      if (lh.lit) continue;
      const d = Math.hypot(lh.def.pos.x - s.pos.x, lh.def.pos.z - s.pos.z);
      if (d < bestD) {
        bestD = d;
        targetDir = Math.atan2(lh.def.pos.x - s.pos.x, lh.def.pos.z - s.pos.z);
      }
    }
    this.hud.update(dt, s, this.wind.direction, this.wind.speed, lit, this.stage, targetDir, s.optimalTrim);
  }
}
