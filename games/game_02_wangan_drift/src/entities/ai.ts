import * as THREE from 'three';
import { Track } from '../world/track';
import { createCarModel, CarVisual } from './carModel';

export interface AIPersonality {
  name: string;
  color: string;
  accent: string;
  number: string;
  underglow: string;
  topSpeed: number;     // m/s dry straight speed
  latAccel: number;     // cornering grip m/s^2
  preferredLane: number;
  nitroAggression: number;
}

export const AI_ROSTER: AIPersonality[] = [
  { name: '赤刃 AKIRA', color: '#d82335', accent: '#ffcf33', number: '07', underglow: '#ff2e55', topSpeed: 53.5, latAccel: 21.5, preferredLane: 2.5, nitroAggression: 0.8 },
  { name: '夜枭 KURO', color: '#2b2148', accent: '#b36bff', number: '19', underglow: '#a04dff', topSpeed: 52.0, latAccel: 22.6, preferredLane: -2.0, nitroAggression: 0.6 },
  { name: '海雾 REI', color: '#f28c28', accent: '#ffffff', number: '86', underglow: '#ff9f2e', topSpeed: 51.0, latAccel: 20.6, preferredLane: 0.5, nitroAggression: 0.7 },
];

export class AICar {
  visual: CarVisual;
  s = 0;               // unwrapped distance from start line
  wrappedS = 0;
  laneOffset = 0;
  targetLane = 0;
  laneVel = 0;
  speed = 0;
  yaw = 0;
  yawOffset = 0;
  nitroBurst = 0;
  nitroCooldown = 4;
  braking = false;
  driftingVisual = false;
  finished = false;
  finishTime = 0;
  gridOffset: number;
  laneOffsetWorld = 0;
  pos = new THREE.Vector3();
  curvatureHere = 0;
  private nextNitroRoll = 8;

  constructor(public personality: AIPersonality, gridS: number, lane: number) {
    this.s = gridS;
    this.wrappedS = ((gridS % 100000) + 100000) % 100000;
    this.gridOffset = gridS;
    this.laneOffset = lane;
    this.targetLane = lane;
    this.visual = createCarModel({
      color: personality.color,
      accent: personality.accent,
      number: personality.number,
      isPlayer: false,
      underglowColor: personality.underglow,
    });
  }

  reset(track: Track): void {
    this.s = this.gridOffset;
    this.speed = 0;
    this.finished = false;
    this.finishTime = 0;
    this.nitroBurst = 0;
    this.nitroCooldown = 5 + Math.random() * 4;
    this.nextNitroRoll = 12 + Math.random() * 10;
    const f = track.sampleAtS(this.s);
    this.laneOffset = this.personality.preferredLane * 1.4;
    this.targetLane = this.laneOffset;
    this.yaw = f.yaw;
    this.yawOffset = 0;
    this.updateTransform(track, 0, true);
  }

  update(dt: number, track: Track, wetness: number, elapsed: number, raceTime: number, playerS: number, playerLane: number, otherAIs: AICar[], canDrive: boolean): void {
    const p = this.personality;
    const L = track.length;
    if (!canDrive) {
      this.updateTransform(track, dt, false);
      return;
    }

    // Lookahead curvature (closer samples weighted more)
    let maxCurve = 0;
    let curveHere = 0;
    for (const d of [16, 32, 52, 78, 105]) {
      const k = Math.abs(track.sampleAtS(this.s + d).curvature);
      const eff = k * (d < 35 ? 1.0 : d < 60 ? 0.9 : 0.76);
      if (eff > maxCurve) maxCurve = eff;
      if (d === 16) curveHere = track.sampleAtS(this.s + d).curvature;
    }
    const kNow = track.sampleAtS(this.s).curvature;
    this.curvatureHere = kNow;

    const gripLat = p.latAccel * (1 - 0.31 * wetness);
    const vCorner = Math.sqrt(gripLat / Math.max(maxCurve, 0.00035));
    let vTop = p.topSpeed * (1 - 0.055 * wetness);

    // Nitro burst logic on straights
    this.nitroCooldown -= dt;
    if (this.nitroBurst > 0) {
      this.nitroBurst -= dt;
      vTop += 11.5;
    } else if (this.nitroCooldown <= 0) {
      if (maxCurve < 0.0045) {
        this.nitroBurst = 1.8 + Math.random() * 0.8;
        this.nitroCooldown = (11 + Math.random() * 8) * (1.2 - p.nitroAggression * 0.4);
      } else {
        this.nitroCooldown = 2.5;
      }
    }

    // Gentle rubber-band to keep pack racing tight (still beatable via drifting+nitro)
    const gap = this.s - playerS;
    if (gap > 65) vTop *= THREE.MathUtils.clamp(1 - (gap - 65) / 900, 0.88, 1);
    else if (gap < -75) vTop *= THREE.MathUtils.clamp(1 + (-gap - 75) / 1100, 1, 1.1);

    const targetSpeed = Math.min(vTop, vCorner);
    const prevSpeed = this.speed;
    if (this.speed < targetSpeed) {
      const accel = this.nitroBurst > 0 ? 24 : 15.5;
      this.speed = Math.min(targetSpeed, this.speed + accel * dt);
    } else {
      const decel = wetness > 0.5 ? 20 : 26;
      this.speed = Math.max(targetSpeed, this.speed - decel * dt);
    }
    this.braking = this.speed < prevSpeed - 0.06 || (Math.abs(kNow) > 0.008 && this.speed > 34);
    this.speed = Math.max(0, this.speed);

    if (!this.finished) {
      this.s += this.speed * dt;
    } else {
      // After finishing, cruise at parade pace
      this.speed = THREE.MathUtils.lerp(this.speed, 22, dt);
      this.s += this.speed * dt;
    }

    // Racing line: inside of upcoming turn + preferred lane bias
    let desiredLane = THREE.MathUtils.clamp(curveHere * 520, -7.2, 7.2) + p.preferredLane * 0.5;
    // Occasional lateral weaving for overtaking texture
    desiredLane += Math.sin(elapsed * 0.37 + p.preferredLane * 3.1) * 1.4;

    // Avoid other cars ahead within 15m
    const avoidCheck = (otherS: number, otherLane: number) => {
      const ds = otherS - this.s;
      if (ds > -5 && ds < 17 && Math.abs(otherLane - this.laneOffset) < 3.2) {
        const dir = this.laneOffset >= otherLane ? 1 : -1;
        const cand = otherLane + dir * 4.0;
        desiredLane = THREE.MathUtils.clamp(cand, -8.4, 8.4);
      }
    };
    avoidCheck(playerS, playerLane);
    for (const o of otherAIs) {
      if (o === this) continue;
      avoidCheck(o.s, o.laneOffset);
    }
    desiredLane = THREE.MathUtils.clamp(desiredLane, -8.4, 8.4);
    this.targetLane = desiredLane;
    const laneRate = THREE.MathUtils.clamp((desiredLane - this.laneOffset) * 1.8, -4.2, 4.2);
    this.laneVel = laneRate;
    this.laneOffset += this.laneVel * dt;

    this.updateTransform(track, dt, true);
  }

  private updateTransform(track: Track, dt: number, moving: boolean): void {
    const f = track.sampleAtS(this.s);
    const k = f.curvature;
    // Visual slip angle: car slides outward in fast corners (yaw turns slightly into corner)
    const targetYawOffset = THREE.MathUtils.clamp(-k * this.speed * 0.30, -0.34, 0.34) - this.laneVel * 0.018;
    this.yawOffset = THREE.MathUtils.lerp(this.yawOffset, targetYawOffset, dt > 0 ? 1 - Math.exp(-dt * 6) : 1);
    this.yaw = f.yaw + this.yawOffset;
    this.driftingVisual = moving && Math.abs(k) * this.speed > 0.78 && this.speed > 22 && !this.trackIsTunnel(track, this.s);

    this.pos.set(f.pos.x + f.right.x * this.laneOffset, f.pos.y, f.pos.z + f.right.y * this.laneOffset);
    this.wrappedS = ((this.s % track.length) + track.length) % track.length;
    this.visual.root.position.copy(this.pos);
    this.visual.root.rotation.set(Math.atan2(track.sampleAtS(this.s + 4).pos.y - track.sampleAtS(this.s - 4).pos.y, 8), this.yaw, 0, 'YXZ');
    this.visual.bodyGroup.rotation.z = THREE.MathUtils.clamp(-this.laneVel * 0.008 - k * this.speed * 0.04, -0.08, 0.08);

    for (const w of this.visual.wheels) {
      if (dt > 0) w.spin.rotation.x -= (this.speed / 0.36) * dt;
      if (w.front) w.pivot.rotation.y = THREE.MathUtils.clamp(-k * 24, -0.45, 0.45);
    }
    this.visual.brakeMat.color.set(this.braking ? '#ff223c' : '#9e1020').multiplyScalar(this.braking ? 2.8 : 1.25);
    this.visual.flameGroup.visible = this.nitroBurst > 0;
    if (this.nitroBurst > 0) {
      for (let i = 0; i < this.visual.flameOuter.length; i++) {
        this.visual.flameOuter[i].scale.set(1, 1, 1.0 + Math.random() * 0.4);
      }
    }
  }

  private trackIsTunnel(track: Track, s: number): boolean {
    return track.isTunnel((((s / track.length) % 1) + 1) % 1);
  }

  getRearWheelWorldPositions(outL: THREE.Vector3, outR: THREE.Vector3): void {
    this.visual.root.updateMatrixWorld();
    outL.set(-0.86, 0, 1.3).applyMatrix4(this.visual.root.matrixWorld);
    outR.set(0.86, 0, 1.3).applyMatrix4(this.visual.root.matrixWorld);
  }
}
