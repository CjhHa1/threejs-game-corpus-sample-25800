import * as THREE from 'three';
import {
  WORLD, EMP, HACK, PHASES, GameState, GamePhase, RunStats,
} from './types';
import { Environment } from './world/environment';
import { Port } from './world/port';
import { RelayTowers } from './world/towers';
import { Player } from './entities/player';
import { DroneFleet } from './entities/drone';
import { Searchlight, SEARCHLIGHT_SPECS } from './entities/searchlight';
import { Input } from './systems/input';
import { CameraRig, HackCameraFocus } from './systems/camera';
import { FXPool } from './systems/particles';
import { Footprints } from './systems/footprints';
import { DetectionSystem } from './systems/detection';
import { SoundEngine } from './audio/sound';
import { HUD } from './ui/hud';
import { Screens } from './ui/screens';

// ---------------------------------------------------------------------------
// Game: top-level orchestrator. Owns the state machine (title / playing /
// paused / victory / defeat), phase escalation, EMP + hack interactions, and
// the extraction finale.
// ---------------------------------------------------------------------------

export class Game {
  state: GameState = 'title';
  phase: GamePhase = 0;

  private scene = new THREE.Scene();
  private renderer: THREE.WebGLRenderer;
  private softwareGL = false;
  private frameCount = 0;
  private env: Environment;
  private port: Port;
  private towers: RelayTowers;
  private player: Player;
  private fleet: DroneFleet;
  private searchlights: Searchlight[];
  private rig: CameraRig;
  private input: Input;
  private fx: FXPool;
  private footprints: Footprints;
  private detection: DetectionSystem;
  private sound = new SoundEngine();
  private hud: HUD;
  private screens: Screens;

  private empCharges: number = EMP.startCharges;
  private empCooldown = 0;
  private runTime = 0;
  private empsUsed = 0;
  private timesSpotted = 0;
  private titleTime = 0;
  private extraction = false;
  private departT = 0;
  private departFrom = new THREE.Vector3();
  private wakeAcc = 0;
  private hackTarget = -1;
  private hackTickAcc = 0;
  private hackTether!: THREE.Mesh;
  private hackTetherMat!: THREE.MeshBasicMaterial;
  private hackFocus: HackCameraFocus | null = null;
  private upAxis = new THREE.Vector3(0, 1, 0);
  private nearestDroneDist = 999;

  constructor(canvasHost: HTMLElement, uiRoot: HTMLElement) {
    // Detect software rasterizers (SwiftShader/llvmpipe, e.g. headless QA CI) and
    // use lighter shadow/MSAA settings there so frame times stay interactive.
    const probeCanvas = document.createElement('canvas');
    const probeGl = (probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl')) as WebGLRenderingContext | null;
    let softwareGL = false;
    if (probeGl) {
      const ext = probeGl.getExtension('WEBGL_debug_renderer_info');
      const rname = ext ? String(probeGl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : String(probeGl.getParameter(probeGl.RENDERER));
      softwareGL = /swiftshader|llvmpipe|software|softpipe/i.test(rname);
      probeGl.getExtension('WEBGL_lose_context')?.loseContext();
    }
    this.softwareGL = softwareGL;
    this.renderer = new THREE.WebGLRenderer({ antialias: !softwareGL, powerPreference: 'high-performance', preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(softwareGL ? 0.75 : Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = softwareGL ? THREE.BasicShadowMap : THREE.PCFSoftShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = true;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.22;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    canvasHost.appendChild(this.renderer.domElement);

    // world
    this.env = new Environment(this.scene, this.renderer);
    if (this.softwareGL) this.env.moonLight.shadow.mapSize.set(1024, 1024);
    this.port = new Port(this.scene);
    this.towers = new RelayTowers(this.scene, this.port.colliders);

    // entities
    this.player = new Player(this.port.spawnPos);
    this.player.heading = Math.PI;
    this.scene.add(this.player.group);
    this.fleet = new DroneFleet(this.scene);
    this.searchlights = SEARCHLIGHT_SPECS.map((s) => {
      const sl = new Searchlight(s);
      sl.enabled = s.activeFromPhase <= 0;
      this.scene.add(sl.group);
      this.scene.add(sl.pool);
      this.port.colliders.push({ minX: s.x - 0.4, maxX: s.x + 0.4, minZ: s.z - 0.4, maxZ: s.z + 0.4, height: 9 });
      return sl;
    });

    // systems
    this.rig = new CameraRig(window.innerWidth / window.innerHeight);
    this.input = new Input(this.renderer.domElement);
    this.fx = new FXPool(this.scene);
    this.footprints = new Footprints(this.scene);
    this.hackTetherMat = new THREE.MeshBasicMaterial({
      color: 0x5cffdf, transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const tetherGeo = new THREE.CylinderGeometry(0.035, 0.035, 1, 8);
    tetherGeo.translate(0, 0.5, 0); // base at origin, extends along +Y by scale.y
    this.hackTether = new THREE.Mesh(tetherGeo, this.hackTetherMat);
    this.hackTether.frustumCulled = false;
    this.hackTether.visible = false;
    this.scene.add(this.hackTether);
    this.detection = new DetectionSystem({
      onSuspicious: () => {
        this.sound.suspiciousPing();
        this.hud.toast('⚠ 无人机产生了怀疑 — 保持隐蔽', 2200);
      },
      onHuntStart: () => {
        this.timesSpotted++;
        this.sound.setAlarm(true);
        this.rig.addShake(0.5);
      },
      onHuntEnd: () => {
        this.sound.setAlarm(false);
        this.hud.toast('已摆脱追踪', 1800);
      },
      onCaptured: () => this.gameOver(),
    });
    this.player.onStep((i) => {
      this.sound.footstep(i);
      this.footprints.step(this.player.pos, this.player.heading, i >= 0.5);
    });

    // ui
    this.hud = new HUD(uiRoot);
    this.screens = new Screens(uiRoot);
    this.screens.onStart = () => this.startGame();
    this.screens.onRestart = () => this.restart();
    this.screens.onResume = () => this.togglePause();
    this.hud.onMuteToggle = () => this.toggleMute();
    this.hud.setHudVisible(false);
    this.screens.title();

    window.addEventListener('resize', () => this.onResize());
  }

  // ------------------------------------------------------------ state -------
  private startGame() {
    this.sound.start();
    this.sound.uiClick();
    this.rig.yaw = 0;
    this.rig.pitch = 0.15;
    this.rig.snapNext();
    this.screens.hide();
    this.hud.setHudVisible(true);
    this.state = 'playing';
    this.hud.toast(`阶段 I · ${PHASES[0].name} — 关闭 3 座中继塔`, 3600);
  }

  restart() {
    // entities
    this.player.pos.copy(this.port.spawnPos);
    this.player.vel.set(0, 0, 0);
    this.player.heading = Math.PI;
    this.player.stance = 'stand';
    this.player.group.rotation.set(0, Math.PI, 0);
    this.fleet.resetAll();
    this.searchlights.forEach((sl) => sl.reset());
    this.towers.resetAll();
    this.port.reset();
    this.detection.reset();
    this.sound.setAlarm(false);
    this.sound.hackLoop(false, 0);
    this.footprints.reset();
    this.rig.snapNext();

    // meta
    this.phase = 0;
    this.extraction = false;
    this.runTime = 0;
    this.empsUsed = 0;
    this.timesSpotted = 0;
    this.empCharges = EMP.startCharges;
    this.empCooldown = 0;
    this.hackTarget = -1;
    this.player.hacking = false;
    this.hackTether.visible = false;
    this.hackFocus = null;
    this.applyPhase(0, false);
    this.fleet.setActive(2);

    this.screens.hide();
    this.hud.setHudVisible(true);
    this.hud.setFade(0);
    this.state = 'playing';
    this.sound.uiClick();
    this.hud.toast(`阶段 I · ${PHASES[0].name} — 关闭 3 座中继塔`, 3200);
  }

  private togglePause() {
    if (this.state === 'playing') {
      this.state = 'paused';
      this.screens.pause();
      this.sound.setAlarm(false);
    } else if (this.state === 'paused') {
      this.state = 'playing';
      this.screens.hide();
      if (this.detection.level === 'hunt') this.sound.setAlarm(true);
    }
  }

  private toggleMute() {
    this.sound.setMuted(!this.sound.muted);
    this.hud.setMuted(this.sound.muted);
  }

  private gameOver() {
    if (this.state !== 'playing') return;
    this.state = 'defeat';
    this.player.hacking = false;
    this.hackTether.visible = false;
    this.hackFocus = null;
    this.sound.setAlarm(false);
    this.sound.hackLoop(false, 0);
    this.sound.defeat();
    this.rig.addShake(0.8);
    this.screens.defeat(this.stats());
  }

  private win() {
    if (this.state !== 'playing') return;
    // cut to the departure cinematic: board the boat and pull out to sea
    this.state = 'departing';
    this.player.hacking = false;
    this.hackTether.visible = false;
    this.hackFocus = null;
    this.departT = 0;
    this.wakeAcc = 0;
    this.departFrom.copy(this.player.pos);
    this.port.beginDeparture();
    this.sound.setAlarm(false);
    this.sound.hackLoop(false, 0);
    this.hud.setHackPrompt(null);
    this.sound.victory();
  }

  /** Boat-pulls-away cinematic; ends on the victory screen under a fade. */
  private updateDeparture(dt: number) {
    this.departT += dt;
    const t = this.departT;
    const deck = this.port.deckPos;

    // board over the first second, then ride the deck
    if (t < 1) {
      const k = 1 - Math.exp(-6 * t);
      this.player.pos.lerpVectors(this.departFrom, deck, k);
    } else {
      this.player.pos.copy(deck);
    }
    this.player.group.position.copy(this.player.pos);
    this.player.group.rotation.y = Math.PI; // face the bow, out to sea

    // foam kicked up at the stern once the throttle opens
    if (this.port.departSpeed > 3) {
      this.wakeAcc += dt;
      if (this.wakeAcc > 0.14) {
        this.wakeAcc = 0;
        this.fx.burst(this.port.sternPos, 6, 0xbfe4ff, 3.5);
      }
    }

    // chase camera: off the stern quarter, slowly rising and pulling back
    const pull = 13 + t * 1.6;
    const rise = 5.5 + t * 0.7;
    const drift = Math.sin(t * 0.35) * 3;
    const camTarget = new THREE.Vector3(
      this.port.deckPos.x + 9 + drift,
      rise,
      this.port.deckPos.z + pull,
    );
    const cam = this.rig.camera;
    cam.position.lerp(camTarget, 1 - Math.exp(-2.2 * dt));
    cam.lookAt(this.port.deckPos.x, this.port.deckPos.y + 1, this.port.deckPos.z - 4);

    // fade to black, then roll the victory card
    if (t > 4.4) this.hud.setFade(Math.min(1, (t - 4.4) / 0.9));
    if (t > 5.4) {
      this.state = 'victory';
      this.screens.victory(this.stats());
      this.hud.setFade(0);
    }
  }

  private stats(): RunStats {
    return {
      timeSec: this.runTime,
      towersDown: 3 - this.towers.remaining,
      empsUsed: this.empsUsed,
      timesSpotted: this.timesSpotted,
      alertPeak: this.detection.level,
    };
  }

  // ------------------------------------------------------------ phases ------
  private applyPhase(p: GamePhase, announce = true) {
    this.phase = p;
    const def = PHASES[p];
    this.env.setFogDensity(def.fogDensity);
    this.env.snow.setIntensity(def.snowRate);
    for (const sl of this.searchlights) {
      sl.speedMul = def.searchSpeedMul;
      sl.enabled = sl.spec.activeFromPhase <= p;
    }
    if (announce) {
      const msgs = [
        '',
        `阶段 II · ${def.name} — 增援无人机上线，探照灯加速`,
        `阶段 III · ${def.name} — 暴雪加强，无人机提速`,
        `全部中继塔已关闭 — 前往码头登船撤离！`,
      ];
      this.hud.toast(msgs[p], 3800);
    }
  }

  private onTowerDown() {
    const down = 3 - this.towers.remaining;
    this.sound.powerDown();
    this.sound.towerDownChord();
    this.fx.burst(this.towers.towers[this.hackTarget].pos.clone().setY(18), 80, 0x9fd8ff, 12);
    this.empCharges = Math.min(EMP.maxCharges, this.empCharges + 1);
    if (down >= 3) {
      this.extraction = true;
      this.port.setExtractionReady();
      this.applyPhase(3);
      // surviving drones take up guard positions on a ring around the pier —
      // gaps remain for a careful (or EMP-armed) player to slip through
      const active = this.fleet.active;
      active.forEach((d, i) => {
        if (d.state === 'disabled') return;
        d.state = 'hunt';
        const ang = (i / Math.max(1, active.length)) * Math.PI * 2 + 0.7;
        d.lastKnown.set(
          this.port.boatPos.x + Math.cos(ang) * 17,
          0,
          this.port.boatPos.z + 15 + Math.sin(ang) * 9,
        );
      });
    } else {
      this.applyPhase((down) as GamePhase);
      this.fleet.setActive(2 + down);
    }
  }

  // ------------------------------------------------------------- loop -------
  update(rawDt: number) {
    const dt = Math.min(rawDt, 0.05);

    if (this.state === 'title') {
      this.titleTime += dt;
      this.rig.orbitTitle(new THREE.Vector3(2, 0, 6), 34, 12.5, this.titleTime);
      this.idleWorld(dt);
      this.input.flush();
      this.render();
      return;
    }

    if (this.state === 'paused' || this.state === 'victory' || this.state === 'defeat') {
      if (this.state === 'paused' && this.input.pressed('Escape')) this.togglePause();
      if ((this.state === 'victory' || this.state === 'defeat') && this.input.pressed('KeyR')) this.restart();
      this.input.flush();
      this.render();
      return;
    }

    // ---- departure cinematic -------------------------------------------------
    if (this.state === 'departing') {
      this.updateDeparture(dt);
      this.idleWorld(dt);
      this.input.flush();
      this.render();
      return;
    }

    // ---- playing ------------------------------------------------------------
    this.runTime += dt;

    if (this.input.pressed('Escape')) { this.togglePause(); this.input.flush(); return; }
    if (this.input.pressed('KeyM')) this.toggleMute();

    // player
    this.player.update(dt, this.input, this.rig.yaw, this.port.colliders, 76);
    this.constrainToLand(dt);

    // EMP
    this.empCooldown = Math.max(0, this.empCooldown - dt);
    if (this.input.pressed('Space') && this.empCharges > 0 && this.empCooldown <= 0) {
      this.fireEMP();
    }

    // hack consoles
    this.updateHack(dt);

    // drones + searchlights
    this.nearestDroneDist = 999;
    for (const d of this.fleet.active) {
      d.update(dt, this.runTime, this.player.pos, this.detection.anyLOS, this.port.colliders);
      const dist = d.group.position.distanceTo(this.player.pos);
      if (dist < this.nearestDroneDist) this.nearestDroneDist = dist;
      if (d.spark > 0) {
        d.spark = 0;
        this.fx.burst(d.group.position, 14, 0x9fd8ff, 5);
      }
    }
    for (const sl of this.searchlights) {
      sl.update(dt, this.port.colliders);
      if (sl.spark > 0) {
        sl.spark = 0;
        this.fx.burst(new THREE.Vector3(sl.spec.x, 9.3, sl.spec.z), 12, 0xffe9a0, 5);
      }
    }

    // detection
    const speedMul = PHASES[this.phase].droneSpeedMul;
    this.detection.update(dt, this.player, this.fleet.active, this.searchlights, this.port.colliders, speedMul);

    // escape check
    if (this.extraction && this.player.pos.distanceTo(this.port.boatPos) < 4.2) {
      this.win();
    }

    this.idleWorld(dt);

    // camera + audio + hud
    this.rig.update(dt, this.input, this.player.pos, this.player.sprinting, this.port.colliders, this.hackFocus);
    this.sound.updateAmbience(PHASES[this.phase].snowRate, this.nearestDroneDist);
    this.updateHUD(dt);

    this.input.flush();
    this.render();
  }

  /** Visual-only world updates that run in every state (title alive, etc). */
  private idleWorld(dt: number) {
    this.env.update(dt, this.rig.camera.position);
    this.port.update(dt);
    this.towers.update(dt);
    this.fx.update(dt);
    if (this.state !== 'playing') {
      // keep patrols flying behind the title screen
      for (const d of this.fleet.active) d.update(dt, performance.now() / 1000, this.player.pos, false, this.port.colliders);
      for (const sl of this.searchlights) sl.update(dt, this.port.colliders);
    }
  }

  private fireEMP() {
    this.empCharges--;
    this.empsUsed++;
    this.empCooldown = EMP.cooldown;
    const center = this.player.pos.clone();
    this.fx.shockwave(center, EMP.radius);
    this.sound.emp();
    this.rig.addShake(0.45);
    for (const d of this.fleet.active) {
      if (d.group.position.distanceTo(center) < EMP.radius) d.hitByEMP(EMP.disableTime);
    }
    for (const sl of this.searchlights) {
      const d = Math.hypot(sl.spec.x - center.x, sl.spec.z - center.z);
      if (d < EMP.radius) sl.hitByEMP(EMP.disableTime);
    }
  }

  private updateHack(dt: number) {
    // find nearest hackable tower
    let target = -1;
    let best: number = HACK.range;
    this.towers.towers.forEach((t, i) => {
      if (t.disabled) return;
      const d = t.pos.distanceTo(this.player.pos);
      if (d < best) { best = d; target = i; }
    });

    if (target === -1) {
      if (this.hackTarget !== -1) this.sound.hackLoop(false, 0);
      this.hackTarget = -1;
      this.player.hacking = false;
      this.hackTether.visible = false;
      this.hackFocus = null;
      this.hud.setHackPrompt(null);
      for (const t of this.towers.towers) {
        if (!t.disabled) t.hackProgress = Math.max(0, t.hackProgress - dt * 0.5);
      }
      return;
    }

    this.hackTarget = target;
    const t = this.towers.towers[target];
    const holding = this.input.down('KeyE');
    this.player.hacking = holding;

    if (holding) {
      t.hackProgress += dt / HACK.holdTime;
      this.sound.hackLoop(true, t.hackProgress);
      this.hackTickAcc += dt;
      if (this.hackTickAcc > 0.16) {
        this.hackTickAcc = 0;
        this.sound.hackTick(t.hackProgress);
      }
      this.detection.meter = Math.min(99, this.detection.meter + dt * 3);

      // turn operative toward console + show glowing uplink tether hand -> screen
      const con = this.towers.consoleWorldPos(target);
      const face = Math.atan2(con.x - this.player.pos.x, con.z - this.player.pos.z);
      let dh = face - this.player.heading;
      while (dh > Math.PI) dh -= Math.PI * 2;
      while (dh < -Math.PI) dh += Math.PI * 2;
      this.player.heading += dh * (1 - Math.exp(-10 * dt));
      this.player.group.rotation.y = this.player.heading;

      this.player.group.updateMatrixWorld(true);
      const hand = this.player.handWorldPos(new THREE.Vector3());
      const delta = con.clone().sub(hand);
      const len = Math.max(0.1, delta.length());
      this.hackTether.position.copy(hand);
      this.hackTether.quaternion.setFromUnitVectors(this.upAxis, delta.normalize());
      this.hackTether.scale.set(1 + Math.sin(this.runTime * 30) * 0.25, len, 1 + Math.sin(this.runTime * 30) * 0.25);
      this.hackTether.visible = true;
      this.hackTetherMat.opacity = 0.65 + Math.sin(this.runTime * 22) * 0.25;
      if (Math.random() < dt * 7) this.fx.burst(con, 2, 0x5cffdf, 1.4);

      // dedicated side three-quarter camera while hacking
      this.hackFocus = { consolePos: con, towerPos: t.pos.clone() };

      if (t.hackProgress >= 1) {
        this.sound.hackLoop(false, 0);
        this.player.hacking = false;
        this.hackTether.visible = false;
        this.hackFocus = null;
        this.towers.disable(target);
        this.onTowerDown();
        this.hud.setHackPrompt(null);
        return;
      }
    } else {
      this.sound.hackLoop(false, 0);
      t.hackProgress = Math.max(0, t.hackProgress - dt * 0.4);
      this.hackTether.visible = false;
      this.hackFocus = null;
    }
    this.hud.setHackPrompt(t.hackProgress);
  }

  /** Keep the player out of the water (except on the pier planks). */
  private constrainToLand(dt: number) {
    const p = this.player.pos;
    const pierHalf = 5.2;
    const onPier = Math.abs(p.x - this.port.dockGateX) < pierHalf && p.z < WORLD.dockZ + 4;
    if (p.z < WORLD.dockZ + 6 && !onPier) {
      p.z = WORLD.dockZ + 6;
    }
    const targetY = onPier ? 0.72 : 0;
    p.y = THREE.MathUtils.damp(p.y, targetY, 8, dt);
  }

  private updateHUD(dt: number) {
    this.hud.update(dt);
    const down = 3 - this.towers.remaining;
    if (this.extraction) {
      this.hud.setObjective('前往码头，登船撤离！', '跟随绿色信标 → 东北方向码头');
    } else {
      this.hud.setObjective('关闭信号中继塔', `${down} / 3 · 跟随红色光柱`);
    }
    this.hud.setDetection(this.detection.meter, this.detection.level);
    this.hud.setEMP(this.empCharges, EMP.maxCharges, this.empCooldown / EMP.cooldown);
    this.hud.setStance(this.player.stance === 'crouch' ? '蹲伏' : this.player.sprinting ? '冲刺' : '站立');
    this.hud.drawRadar(
      this.port.containerRects,
      this.towers.towers,
      this.fleet.active,
      this.searchlights.filter((s) => s.enabled),
      this.player.pos,
      this.player.heading,
      this.port.boatPos,
      this.extraction,
    );
  }

  private render() {
    this.frameCount++;
    // static geometry dominates shadow casters: refresh shadow map every 4th frame
    // on software GL (every frame on real GPUs for crisp dynamic shadows)
    if (!this.softwareGL || this.frameCount % 4 === 1) this.renderer.shadowMap.needsUpdate = true;
    this.renderer.render(this.scene, this.rig.camera);
  }

  private onResize() {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.rig.resize(window.innerWidth / window.innerHeight);
  }

  /** Runtime snapshot for the automated playtest harness (no gameplay effect). */
  debugSnapshot() {
    return {
      state: this.state,
      phase: this.phase,
      playerPos: { x: this.player.pos.x, y: this.player.pos.y, z: this.player.pos.z },
      towersRemaining: this.towers.remaining,
      detection: this.detection.meter,
      alertLevel: this.detection.level,
      empCharges: this.empCharges,
      cameraPos: { x: this.rig.camera.position.x, y: this.rig.camera.position.y, z: this.rig.camera.position.z },
      camToPlayerDist: this.rig.camera.position.distanceTo(this.player.group.position),
      hackProgress: this.hackTarget >= 0 ? this.towers.towers[this.hackTarget].hackProgress : 0,
      hacking: this.player.hacking,
    };
  }

  /** Playtest-only teleport (drives the real interaction code paths). */
  debugTeleport(x: number, z: number) {
    this.player.pos.set(x, 0, z);
    this.player.vel.set(0, 0, 0);
    this.rig.snapNext();
  }

  /** Place player at the tower's console in front of its screen for hack QA. */
  debugTeleportToHack(id: number) {
    const t = this.towers.towers[id];
    this.player.pos.set(t.pos.x + 3.55, 0, t.pos.z);
    this.player.vel.set(0, 0, 0);
    this.player.heading = -Math.PI / 2;
    this.player.group.position.copy(this.player.pos);
    this.player.group.rotation.y = this.player.heading;
    this.rig.yaw = 1.15;
    this.rig.snapNext();
  }
}
