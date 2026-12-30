import './ui/styles.css';
import * as THREE from 'three';
import { GameMode, InputState, HudTelemetry, GAME_CONFIG } from './types';
import { Track } from './world/track';
import { Environment } from './world/environment';
import { WeatherSystem } from './world/weather';
import { createEnvironmentMap } from './world/textures';
import { PlayerCar } from './entities/player';
import { AICar, AI_ROSTER } from './entities/ai';
import { ParticleEffects } from './systems/particles';
import { CameraRig } from './systems/camera';
import { RaceManager } from './systems/race';
import { SoundEngine } from './audio/sound';
import { HudManager } from './ui/hud';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const uiRoot = document.getElementById('ui-root') as HTMLElement;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
renderer.shadowMap.enabled = false;

const scene = new THREE.Scene();
scene.environment = createEnvironmentMap(renderer);
if ('environmentIntensity' in scene) {
  (scene as THREE.Scene & { environmentIntensity: number }).environmentIntensity = 0.85;
}

const track = new Track();
scene.add(track.group);

const environment = new Environment(scene, track);
const weather = new WeatherSystem(scene);

const player = new PlayerCar();
scene.add(player.visual.root);

const aiGrid: [number, number][] = [
  [50, -4.4], // leader on grid (s=50, left lane)
  [37, 4.4],
  [24, -4.4],
];
const ais: AICar[] = AI_ROSTER.map((p, i) => {
  const ai = new AICar(p, aiGrid[i][0], aiGrid[i][1]);
  scene.add(ai.visual.root);
  return ai;
});

const particles = new ParticleEffects();
scene.add(particles.group);

const cameraRig = new CameraRig(window.innerWidth / window.innerHeight);
cameraRig.camera.aspect = window.innerWidth / window.innerHeight;
cameraRig.camera.updateProjectionMatrix();

const sound = new SoundEngine();
const race = new RaceManager();
race.reset(track.length, GAME_CONFIG.totalLaps);
weather.reset();
weather.onThunder = (delay) => sound.playThunder(delay);

let mode: GameMode = 'title';
let pausedFrom: GameMode = 'racing';
let countdownTimer = 3.2;
let lastCountdownInt = -1;
let greenLightTimer = 0;
let elapsed = 0;
let wallHitSfxCooldown = 0;
let carBumpCooldown = 0;
let smokeAccum = 0;
let sprayAccum = 0;

const keys = new Set<string>();
const input: InputState = { throttle: 0, brake: 0, steer: 0, handbrake: false, nitro: false };
let overrideInput: Partial<InputState> | null = null;
let qaFreezeSim = false;

function readInput(): void {
  if (overrideInput) {
    input.throttle = overrideInput.throttle ?? 0;
    input.brake = overrideInput.brake ?? 0;
    input.steer = overrideInput.steer ?? 0;
    input.handbrake = overrideInput.handbrake ?? false;
    input.nitro = overrideInput.nitro ?? false;
    return;
  }
  input.throttle = keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0;
  input.brake = keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0;
  const left = keys.has('KeyA') || keys.has('ArrowLeft');
  const right = keys.has('KeyD') || keys.has('ArrowRight');
  input.steer = (left ? 1 : 0) - (right ? 1 : 0); // +1 = left, -1 = right
  input.handbrake = keys.has('Space');
  input.nitro = keys.has('ShiftLeft') || keys.has('ShiftRight');
}

const hud = new HudManager(uiRoot, track, {
  onStart: () => { sound.playClick(); startRace(); },
  onResume: () => { sound.playClick(); resumeRace(); },
  onRestart: () => { sound.playClick(); startRace(); },
  onBackToTitle: () => { sound.playClick(); goToTitle(); },
  onToggleMute: () => { sound.unlock(); sound.toggleMute(); },
  onPause: () => { pauseRace(); },
});

function updateStartLights(redCount: number, green: boolean): void {
  track.startLightMats.forEach((mat, i) => {
    if (green) {
      mat.color.set('#22ff88').multiplyScalar(2.4);
    } else if (i < redCount) {
      mat.color.set('#ff2a3c').multiplyScalar(2.4);
    } else {
      mat.color.set('#2a1018');
    }
  });
}

function resetGridPositions(): void {
  track.clearSkids();
  particles.clear();
  player.reset(track, 14, 4.4);
  ais.forEach((ai, i) => {
    ai.gridOffset = aiGrid[i][0];
    ai.reset(track);
  });
  race.reset(track.length, GAME_CONFIG.totalLaps);
  weather.reset();
  track.setWetness(0);
  track.samples[0]; // warm cache
  updateStartLights(0, false);
}

function startRace(): void {
  sound.unlock();
  resetGridPositions();
  mode = 'countdown';
  pausedFrom = 'countdown';
  countdownTimer = 3.2;
  lastCountdownInt = -1;
  greenLightTimer = 0;
  hud.clearToasts();
  hud.setModeUI('countdown');
  cameraRig.mode = 'chaseNear';
  cameraRig.snapBehindCar(player);
  updateHud(0);
}

function pauseRace(): void {
  if (mode !== 'racing' && mode !== 'countdown') return;
  pausedFrom = mode;
  mode = 'paused';
  hud.setModeUI('paused');
  keys.clear();
}

function resumeRace(): void {
  if (mode !== 'paused') return;
  mode = pausedFrom === 'countdown' ? 'countdown' : 'racing';
  hud.setModeUI(mode);
}

function goToTitle(): void {
  resetGridPositions();
  mode = 'title';
  hud.clearToasts();
  hud.setModeUI('title');
  cameraRig.resetSmoothing();
  keys.clear();
}

window.addEventListener('keydown', (e) => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
    e.preventDefault();
  }
  if (e.repeat) {
    keys.add(e.code);
    return;
  }
  keys.add(e.code);
  sound.unlock();

  if (e.code === 'Enter') {
    if (mode === 'title') startRace();
    else if (mode === 'finished') startRace();
    else if (mode === 'paused') resumeRace();
  } else if (e.code === 'Escape' || e.code === 'KeyP') {
    if (mode === 'racing' || mode === 'countdown') pauseRace();
    else if (mode === 'paused') resumeRace();
  } else if (e.code === 'KeyM') {
    sound.toggleMute();
  } else if (e.code === 'KeyC') {
    if (mode === 'racing' || mode === 'countdown') {
      const label = cameraRig.cycleMode();
      hud.showToast(`视角切换：${label}`, '', 'info', 2.0);
    }
  } else if (e.code === 'KeyR') {
    if (mode === 'finished') startRace();
    else if (mode === 'racing' || mode === 'countdown' || mode === 'paused') {
      player.respawnOnTrack(track);
      if (mode === 'paused') resumeRace();
      hud.showToast('车辆已复位回赛道', '', 'info', 2.0);
    }
  }
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
});
window.addEventListener('blur', () => keys.clear());

window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  cameraRig.camera.aspect = window.innerWidth / window.innerHeight;
  cameraRig.camera.updateProjectionMatrix();
});

goToTitle();
// Camera starts right away on title hero framing
cameraRig.snapBehindCar(player);
cameraRig.update(1.0, player, true, 0);

const tmpL = new THREE.Vector3();
const tmpR = new THREE.Vector3();
let fpsWindowFrames = 0;
let fpsWindowTime = 0;
let currentFps = 60;
let frameCount = 0;

function stepSimulation(dt: number): void {
  readInput();
  wallHitSfxCooldown = Math.max(0, wallHitSfxCooldown - dt);
  carBumpCooldown = Math.max(0, carBumpCooldown - dt);
  if (greenLightTimer > 0) {
    greenLightTimer -= dt;
    if (greenLightTimer <= 0) updateStartLights(0, false);
  }

  if (mode === 'title') {
    // Gentle idle showcase rotation of front wheels/brake glow
    weather.update(dt * 0.5, cameraRig.camera.position, false);
    environment.update(dt, weather.fog.color, weather.fogDensity, weather.wetness, 0, elapsed);
    return;
  }

  if (mode === 'countdown') {
    countdownTimer -= dt;
    const cInt = Math.ceil(countdownTimer);
    if (cInt !== lastCountdownInt && cInt >= 1 && cInt <= 3) {
      lastCountdownInt = cInt;
      sound.playCountdownBeep(false);
    }
    const elapsedCd = 3.2 - Math.max(0, countdownTimer);
    const redCount = Math.min(4, Math.floor(elapsedCd / 0.75) + 1);
    updateStartLights(redCount, false);

    // Allow revving engine while stationary; rolling resistance holds car
    player.update(dt, { ...input, handbrake: true }, track, weather.wetness, false);

    if (countdownTimer <= 0) {
      mode = 'racing';
      sound.playCountdownBeep(true);
      updateStartLights(4, true);
      greenLightTimer = 1.6;
      hud.setModeUI('racing');
      hud.showToast('第 1 圈 · 晴夜霓虹', '按住 Space 手刹漂移积攒氮气，按 Shift 喷射加速！', 'info', 5.0);
    }
  }

  if (mode === 'racing') {
    const events = player.update(dt, input, track, weather.wetness, true);

    // AI updates
    for (const ai of ais) {
      ai.update(dt, track, weather.wetness, elapsed, race.raceTime, player.unwrappedS, player.lateral, ais, true);
    }

    // Car-to-car contact resolution (player vs AI)
    for (const ai of ais) {
      const dx = player.pos.x - ai.pos.x;
      const dz = player.pos.z - ai.pos.z;
      const distSq = dx * dx + dz * dz;
      const minDist = 3.7;
      if (distSq < minDist * minDist && distSq > 0.0001) {
        const dist = Math.sqrt(distSq);
        const nx = dx / dist, nz = dz / dist;
        const pen = minDist - dist;
        player.pos.x += nx * pen * 0.8;
        player.pos.z += nz * pen * 0.8;
        player.vel.x += nx * pen * 18;
        player.vel.y += nz * pen * 18;
        player.vel.multiplyScalar(0.985);
        ai.laneOffset = THREE.MathUtils.clamp(ai.laneOffset - (nx * ai.visual.root.matrixWorld.elements[0] + nz * ai.visual.root.matrixWorld.elements[2]) * 1.2, -8.6, 8.6);
        if (carBumpCooldown <= 0) {
          sound.playCollision(6);
          cameraRig.addShake(0.35);
          particles.emitWallSparks((player.pos.x + ai.pos.x) / 2, player.pos.y, (player.pos.z + ai.pos.z) / 2, 14, true);
          carBumpCooldown = 0.3;
        }
      }
    }

    // Race progress, laps & weather escalation
    const rRes = race.update(dt, player, ais);
    weather.setPhase(race.currentWeatherPhase, false);
    if (rRes.lapCompleted) {
      if (rRes.newLap === 2) {
        sound.playLapPhase(2);
        hud.showToast('第 2 圈 · 海雾警报！', '浓雾正在压境、路面开始返潮湿滑——开启漂移控线！', 'warn', 6.0);
      } else if (rRes.newLap === 3) {
        sound.playLapPhase(3);
        hud.showToast('最终圈 · 斜雨倾盆！', '强风斜雨导致路面湿滑积水，轮胎抓地力大幅下降！', 'danger', 6.5);
      }
    }

    if (race.positionChangedEvent !== 0 && race.raceTime > 1) {
      if (race.positionChangedEvent > 0) {
        sound.playOvertake();
        hud.showToast(`漂亮超车！升至第 ${race.position} 名`, '', 'info', 2.2);
      }
    }

    if (events.collisionImpact > 2.2) {
      // Sparks at outer contact edge of car
      const side = player.lateral > 0 ? 1 : -1;
      const f = track.sampleAtS(player.wrappedS);
      const cx = player.pos.x + f.right.x * side * 0.95;
      const cz = player.pos.z + f.right.y * side * 0.95;
      particles.emitWallSparks(cx, player.pos.y, cz, Math.min(28, Math.floor(events.collisionImpact * 2)), false);
      cameraRig.addShake(Math.min(1.3, events.collisionImpact * 0.07));
      if (wallHitSfxCooldown <= 0) {
        sound.playCollision(events.collisionImpact);
        wallHitSfxCooldown = 0.18;
      }
    }

    if (events.comboBroken > 0 && events.collisionImpact > 10.5) {
      sound.playComboBreak();
    }

    if (events.bankedPoints > 0) {
      sound.playBank(events.bankedPoints);
      if (events.bankedPoints >= 9000) {
        hud.showToast(`神级漂移！连击入账 +${events.bankedPoints.toLocaleString()}`, `氮气补充 +${events.bankedNitro}%`, 'info', 2.6);
      }
    }
    if (events.nitroStarted) sound.playNitroIgnite();

    // Tire smoke, skid marks & wet spray for player
    player.getRearWheelWorldPositions(tmpL, tmpR);
    if (player.isDrifting) {
      track.addSkidMark(0, tmpL, tmpR, Math.min(1, Math.abs(player.slipAngle) * 1.4));
      smokeAccum += dt * 85;
      while (smokeAccum >= 1) {
        smokeAccum -= 1;
        const pickLeft = Math.random() < 0.5;
        const wp = pickLeft ? tmpL : tmpR;
        particles.emitTireSmoke(wp.x, wp.y, wp.z, player.speed, weather.wetness);
      }
    } else {
      track.breakSkidSegment(0);
      smokeAccum = 0;
    }
    if (weather.wetness > 0.2 && player.speed > 14) {
      sprayAccum += dt * 42 * weather.wetness;
      while (sprayAccum >= 1) {
        sprayAccum -= 1;
        const wp = Math.random() < 0.5 ? tmpL : tmpR;
        particles.emitWaterSpray(wp.x, wp.y, wp.z, player.vel.x, player.vel.y);
      }
    }

    // AI nearby effects (smoke in corners, water spray on wet road)
    for (let aiIdx = 0; aiIdx < ais.length; aiIdx++) {
      const ai = ais[aiIdx];
      const dCam = ai.pos.distanceTo(player.pos);
      if (dCam > 170) continue;
      ai.getRearWheelWorldPositions(tmpL, tmpR);
      if (ai.driftingVisual) {
        track.addSkidMark(1 + aiIdx, tmpL, tmpR, 0.7);
        if (Math.random() < 0.55) {
          particles.emitTireSmoke(tmpL.x, tmpL.y, tmpL.z, ai.speed, weather.wetness);
          particles.emitTireSmoke(tmpR.x, tmpR.y, tmpR.z, ai.speed, weather.wetness);
        }
      } else {
        track.breakSkidSegment(1 + aiIdx);
      }
      if (weather.wetness > 0.25 && ai.speed > 18 && Math.random() < 0.4) {
        particles.emitWaterSpray(tmpR.x, tmpR.y, tmpR.z, ai.visual.root.matrixWorld.elements[8] * ai.speed, ai.visual.root.matrixWorld.elements[10] * ai.speed);
      }
    }

    if (rRes.finished) {
      finishRace();
    }

    // Apply road wetness material look
    track.setWetness(weather.wetness);
  } else if (mode === 'finished') {
    // Cool-down parade roll after finish line
    player.update(dt, { throttle: 0, brake: 0.25, steer: 0, handbrake: false, nitro: false }, track, weather.wetness, false);
  }

  weather.update(dt, cameraRig.camera.position, track.isTunnel(player.wrappedS / track.length));
  environment.update(dt, weather.fog.color, weather.fogDensity, weather.wetness, weather.lightning, elapsed);
  track.setWetness(weather.wetness);
  void greenLightTimer;
}

function finishRace(): void {
  mode = 'finished';
  const res = race.getResults()!;
  keys.clear();
  hud.setModeUI('finished');
  // Build final standings table consistent with finish position
  const finishDist = 3 * track.length;
  const entries = [
    { name: '你 · 02号车', color: '#3ff2ff', isPlayer: true, time: res.totalTime },
    ...ais.map((ai) => ({
      name: ai.personality.name,
      color: ai.personality.color,
      isPlayer: false,
      time: ai.finished && ai.finishTime > 0 ? Math.min(ai.finishTime, res.totalTime) : res.totalTime + Math.max(1.4, (finishDist - ai.s) / Math.max(22, ai.speed)),
    })),
  ];
  entries.sort((a, b) => a.time - b.time);
  hud.showResults(res, entries.map(({ name, color, isPlayer }) => ({ name, color, isPlayer })), entries.map((e) => fmtShort(e.time)));
  if (res.position === 1) sound.playVictory();
  else sound.playDefeat();
}

function fmtShort(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  return `${String(m).padStart(2, '0')}:${s.toFixed(2).padStart(5, '0')}`;
}

function updateHud(dt: number): void {
  const lapTime = race.raceTime - race.lapStartTime;
  const telemetry: HudTelemetry = {
    mode,
    speedKmh: player.speed * 3.6,
    rpm: ((player.speed * 3.6) % 44) / 44,
    gear: Math.min(6, Math.floor(player.speed * 3.6 / 44) + 1),
    nitro: player.nitro,
    nitroActive: player.nitroActive,
    drifting: player.isDrifting,
    handbrake: keys.has('Space'),
    drift: player.getTelemetry(),
    score: player.driftScore,
    lap: race.lap,
    totalLaps: race.totalLaps,
    position: race.position,
    totalRacers: 4,
    lapTime,
    bestLap: race.bestLap,
    totalTime: race.raceTime,
    weather: weather.getSnapshot(),
    wrongWay: player.wrongWay,
    countdownValue: mode === 'countdown' ? Math.max(1, Math.ceil(countdownTimer)) : 0,
    standings: race.racerProgress(player, ais),
    playerLatNorm: player.lateral / 11,
    playerHeadingRel: player.headingRelTrack,
    minimapCars: [
      { x: player.pos.x, z: player.pos.z, color: '#3ff2ff', isPlayer: true, heading: player.yaw },
      ...ais.map((ai) => ({ x: ai.pos.x, z: ai.pos.z, color: ai.personality.color, isPlayer: false, heading: ai.yaw })),
    ],
    cameraModeLabel: cameraRig.mode,
    muted: sound.muted,
  };
  const aiGaps = ais.map((ai) => ai.s - player.unwrappedS).filter((g) => g > 0);
  hud.update(dt, telemetry, aiGaps, lapTime);
}

let lastNow = performance.now();
function frame(now: number): void {
  const rawDt = (now - lastNow) / 1000;
  lastNow = now;
  // Clamp delta and sub-step physics at <= 1/60s so low-FPS software WebGL still advances near real time
  const dt = Math.min(Math.max(rawDt, 0.0001), 0.12);
  frameCount++;
  fpsWindowFrames++;
  fpsWindowTime += rawDt;
  if (fpsWindowTime >= 1.0) {
    currentFps = fpsWindowFrames / fpsWindowTime;
    fpsWindowFrames = 0;
    fpsWindowTime = 0;
  }

  if (mode !== 'paused' && !qaFreezeSim) {
    elapsed += dt;
    if (mode === 'racing' || mode === 'countdown') {
      const steps = Math.max(1, Math.ceil(dt / (1 / 60)));
      const subDt = dt / steps;
      for (let s = 0; s < steps; s++) stepSimulation(subDt);
    } else {
      stepSimulation(dt);
    }
    particles.update(dt);
    cameraRig.update(dt, player, mode === 'title', elapsed);
  }

  sound.update(
    player.speed * 3.6,
    mode === 'countdown' ? input.throttle : input.throttle,
    player.isDrifting ? Math.min(1, Math.abs(player.slipAngle) / 0.6) : 0,
    weather.wetness,
    player.nitroActive,
    mode === 'racing' || mode === 'countdown',
    weather.rainIntensity,
  );

  updateHud(dt);
  renderer.render(scene, cameraRig.camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// QA / automation hooks (deterministic verification of core mechanics without altering gameplay)
interface QaApi {
  getState: () => Record<string, unknown>;
  start: () => void;
  skipCountdown: () => void;
  setLap: (lap: number, immediateWeather?: boolean) => void;
  setWeatherPhase: (phase: number, immediate?: boolean) => void;
  teleportToS: (s: number) => void;
  grantNitro: (amount: number) => void;
  forceFinish: (win: boolean) => void;
  pause: () => void;
  resume: () => void;
  restart: () => void;
  backToTitle: () => void;
  stepWithInput: (partial: Partial<InputState>, dt?: number) => Record<string, unknown>;
  setFreeze: (freeze: boolean) => void;
}

const qa: QaApi = {
  getState: () => ({
    mode,
    frameCount,
    fps: currentFps,
    speedKmh: player.speed * 3.6,
    nitro: player.nitro,
    nitroActive: player.nitroActive,
    isDrifting: player.isDrifting,
    driftPoints: Math.round(player.unbankedPoints),
    driftMultiplier: player.multiplier,
    slipAngleDeg: Math.abs(player.slipAngle * 180 / Math.PI),
    signedSlipDeg: player.slipAngle * 180 / Math.PI,
    headingRelTrackDeg: player.headingRelTrack * 180 / Math.PI,
    inGrace: player.getTelemetry().inGrace,
    brokenTimer: player.getTelemetry().brokenTimer,
    driftScore: player.driftScore,
    bestCombo: player.bestCombo,
    lap: race.lap,
    position: race.position,
    raceTime: race.raceTime,
    unwrappedS: player.unwrappedS,
    trackLength: track.length,
    lateral: player.lateral,
    weatherPhase: weather.getSnapshot().phase,
    fogDensity: weather.fogDensity,
    rainIntensity: weather.rainIntensity,
    wetness: weather.wetness,
    inTunnel: track.isTunnel(player.wrappedS / track.length),
    pos: [player.pos.x, player.pos.y, player.pos.z],
    yaw: player.yaw,
    muted: sound.muted,
  }),
  start: () => startRace(),
  skipCountdown: () => {
    if (mode === 'countdown') {
      countdownTimer = 0.01;
    }
  },
  setLap: (lap: number, immediateWeather = false) => {
    const targetLap = THREE.MathUtils.clamp(Math.round(lap), 1, 3);
    player.unwrappedS = (targetLap - 1) * track.length + 16;
    const s = player.unwrappedS % track.length;
    player.respawnOnTrack(track);
    // Move along to wrapped s properly
    const f = track.sampleAtS(s);
    player.pos.copy(f.pos);
    player.yaw = f.yaw;
    player.unwrappedS = (targetLap - 1) * track.length + 16;
    player.wrappedS = s;
    player.vel.set(f.forward.x * 32, f.forward.y * 32);
    race.lap = targetLap;
    (race as unknown as { prevLapBoundary: number }).prevLapBoundary = targetLap - 1;
    race.lapStartTime = race.raceTime;
    weather.setPhase(targetLap, immediateWeather);
    if (immediateWeather) {
      for (let i = 0; i < 200; i++) weather.update(0.1, cameraRig.camera.position, false);
      track.setWetness(weather.wetness);
    }
    hud.showToast(
      targetLap === 1 ? '第 1 圈 · 晴夜霓虹' : targetLap === 2 ? '第 2 圈 · 海雾警报！' : '最终圈 · 斜雨倾盆！',
      targetLap === 1 ? '干燥路面 · 手刹漂移攒氮气' : targetLap === 2 ? '能见度降低 · 路面返潮微滑' : '强风斜雨 · 路面湿滑积水',
      targetLap === 1 ? 'info' : targetLap === 2 ? 'warn' : 'danger',
      4.0,
    );
    cameraRig.snapBehindCar(player);
  },
  setWeatherPhase: (phase: number, immediate = false) => {
    weather.setPhase(phase, immediate);
    if (immediate) {
      for (let i = 0; i < 200; i++) weather.update(0.1, cameraRig.camera.position, false);
      track.setWetness(weather.wetness);
    }
  },
  teleportToS: (s: number) => {
    player.resetCombo();
    player.unwrappedS = s;
    player.wrappedS = ((s % track.length) + track.length) % track.length;
    const f = track.sampleAtS(s);
    player.pos.copy(f.pos);
    player.yaw = f.yaw;
    player.vel.set(f.forward.x * 30, f.forward.y * 30);
    player.trackIndex = Math.floor((((s % track.length) + track.length) % track.length) / track.ds) % track.N;
    player.lateral = 0;
    (race as unknown as { prevLapBoundary: number }).prevLapBoundary = Math.floor(player.unwrappedS / track.length);
    cameraRig.snapBehindCar(player);
  },
  grantNitro: (amount: number) => {
    player.nitro = THREE.MathUtils.clamp(player.nitro + amount, 0, 100);
  },
  forceFinish: (win: boolean) => {
    if (mode !== 'racing') mode = 'racing';
    hud.setModeUI('racing');
    weather.setPhase(3, true);
    const targetS = 3 * track.length - 35;
    player.unwrappedS = targetS;
    player.wrappedS = targetS % track.length;
    const f = track.sampleAtS(player.wrappedS);
    player.pos.copy(f.pos);
    player.yaw = f.yaw;
    player.vel.set(f.forward.x * 52, f.forward.y * 52);
    player.trackIndex = Math.floor(player.wrappedS / track.ds) % track.N;
    race.lap = 3;
    race.lapTimes = [68.2, 71.4];
    race.bestLap = 68.2;
    race.lapStartTime = Math.max(0, race.raceTime - 60);
    race.raceTime = 195.0;
    (race as unknown as { prevLapBoundary: number }).prevLapBoundary = 2;
    ais.forEach((ai, i) => {
      ai.s = win ? 3 * track.length - (120 + i * 35) : 3 * track.length + (140 + i * 40);
      ai.finished = !win;
      ai.finishTime = win ? race.raceTime + 4 + i : race.raceTime - 3 - i;
    });
    cameraRig.snapBehindCar(player);
  },
  pause: () => pauseRace(),
  resume: () => resumeRace(),
  restart: () => startRace(),
  backToTitle: () => goToTitle(),
  setFreeze: (freeze: boolean) => { qaFreezeSim = freeze; },
  stepWithInput: (partial: Partial<InputState>, dt = 1 / 60) => {
    const prevOverride = overrideInput;
    overrideInput = partial;
    if (mode === 'racing' || mode === 'countdown') {
      elapsed += dt;
      stepSimulation(dt);
      cameraRig.update(dt, player, false, elapsed);
    }
    overrideInput = prevOverride;
    updateHud(dt);
    return {
      mode,
      speedKmh: player.speed * 3.6,
      nitro: player.nitro,
      isDrifting: player.isDrifting,
      inGrace: player.getTelemetry().inGrace,
      driftPoints: Math.round(player.unbankedPoints),
      driftMultiplier: player.multiplier,
      slipAngleDeg: Math.abs(player.slipAngle * 180 / Math.PI),
      signedSlipDeg: player.slipAngle * 180 / Math.PI,
      headingRelTrackDeg: player.headingRelTrack * 180 / Math.PI,
      lateral: player.lateral,
      driftScore: player.driftScore,
      bestCombo: player.bestCombo,
    };
  },
};
(window as unknown as { __qa: QaApi }).__qa = qa;
