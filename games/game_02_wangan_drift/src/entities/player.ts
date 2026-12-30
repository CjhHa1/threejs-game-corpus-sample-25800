import * as THREE from 'three';
import { InputState, DriftTelemetry } from '../types';
import { Track } from '../world/track';
import { createCarModel, CarVisual } from './carModel';

export interface PlayerStepEvents {
  collisionImpact: number;   // normal impact speed m/s (0 if none)
  bankedPoints: number;      // >0 if combo banked this step
  bankedNitro: number;
  comboBroken: number;       // lost points if combo broken this step
  nitroStarted: boolean;
}

export class PlayerCar {
  visual: CarVisual;
  pos = new THREE.Vector3();
  vel = new THREE.Vector2(); // world XZ velocity
  yaw = 0;
  yawRate = 0;
  steerVisual = 0;
  nitro = 50; // 0..100
  nitroActive = false;
  nitroTimeTotal = 0;
  topSpeedKmh = 0;
  unwrappedS = 14;       // arc-length position from start line (start grid ahead of line)
  wrappedS = 14;
  trackIndex = 0;
  lateral = 0;
  headingRelTrack = 0;
  wrongWayTimer = 0;
  wrongWay = false;
  speed = 0;
  vForward = 0;
  vRight = 0;
  slipAngle = 0;         // rad
  isDrifting = false;

  // Combo state
  driftAccum = 0;        // cumulative drifting seconds in current chain
  unbankedBase = 0;      // base points before multiplier? Track weighted directly
  unbankedPoints = 0;
  multiplier = 1;
  graceTimer = 0;
  readonly graceMax = 2.2;
  driftScore = 0;
  bestCombo = 0;
  private lastBankedPoints = 0;
  private lastBankedNitro = 0;
  private lastBankTimer = 0;
  private brokenTimer = 0;
  private lastBrokenPoints = 0;
  private bankedPopupId = 0;

  headlight: THREE.SpotLight;
  private bodyRoll = 0;
  private bodyPitch = 0;
  private bouncePhase = 0;

  constructor() {
    this.visual = createCarModel({
      color: '#eef3fa',
      accent: '#20e8ff',
      number: '02',
      isPlayer: true,
      underglowColor: '#19e6ff',
    });
    this.headlight = new THREE.SpotLight('#cfeeff', 26, 105, 0.56, 0.65, 1.0);
    this.headlight.position.set(0, 1.05, -1.6);
    this.headlight.target.position.set(0, -1.2, -30);
    this.visual.root.add(this.headlight);
    this.visual.root.add(this.headlight.target);
  }

  reset(track: Track, sStart = 14, lateral = 4.2): void {
    const f = track.sampleAtS(sStart);
    this.pos.copy(f.pos).add(new THREE.Vector3(f.right.x * lateral, 0, f.right.y * lateral));
    this.yaw = f.yaw;
    this.vel.set(0, 0);
    this.yawRate = 0;
    this.steerVisual = 0;
    this.nitro = 50;
    this.nitroActive = false;
    this.nitroTimeTotal = 0;
    this.topSpeedKmh = 0;
    this.unwrappedS = sStart;
    this.wrappedS = sStart;
    this.trackIndex = Math.floor(sStart / track.ds) % track.N;
    this.lateral = lateral;
    this.wrongWay = false;
    this.wrongWayTimer = 0;
    this.isDrifting = false;
    this.resetCombo();
    this.driftScore = 0;
    this.bestCombo = 0;
    this.lastBankTimer = 0;
    this.brokenTimer = 0;
    this.visual.root.position.copy(this.pos);
    this.visual.root.rotation.set(0, this.yaw, 0);
    this.visual.bodyGroup.rotation.set(0, 0, 0);
  }

  resetCombo(): void {
    this.driftAccum = 0;
    this.unbankedBase = 0;
    this.unbankedPoints = 0;
    this.multiplier = 1;
    this.graceTimer = 0;
  }

  respawnOnTrack(track: Track): void {
    const f = track.sampleAtS(this.wrappedS);
    this.pos.copy(f.pos);
    this.yaw = f.yaw;
    this.vel.set(f.forward.x * 12, f.forward.y * 12);
    this.yawRate = 0;
    this.lateral = 0;
    this.resetCombo();
  }

  update(dt: number, input: InputState, track: Track, wetness: number, canDrive: boolean): PlayerStepEvents {
    const ev: PlayerStepEvents = { collisionImpact: 0, bankedPoints: 0, bankedNitro: 0, comboBroken: 0, nitroStarted: false };
    const throttle = canDrive ? input.throttle : 0;
    const brake = canDrive ? input.brake : 0;
    const steer = canDrive ? input.steer : 0; // +1 left, -1 right
    const hb = canDrive && input.handbrake;

    const speedBefore = Math.hypot(this.vel.x, this.vel.y);
    const vFInit = this.vel.x * (-Math.sin(this.yaw)) + this.vel.y * (-Math.cos(this.yaw));

    // Nitro
    const wantNitro = canDrive && input.nitro && this.nitro > 2 && vFInit > 3;
    if (wantNitro && !this.nitroActive) ev.nitroStarted = true;
    this.nitroActive = wantNitro;
    if (this.nitroActive) {
      this.nitro = Math.max(0, this.nitro - 27 * dt);
      this.nitroTimeTotal += dt;
    }

    // Steering dynamics
    const smoothSteerRate = 7.5;
    this.steerVisual = THREE.MathUtils.lerp(this.steerVisual, steer, 1 - Math.exp(-dt * smoothSteerRate));
    const speedFactor = THREE.MathUtils.clamp(speedBefore / 7.5, 0, 1) * (1 - 0.24 * THREE.MathUtils.smoothstep(speedBefore, 38, 78));
    const hbBoost = hb && speedBefore > 10 ? 1.52 : 1.0;
    let targetYawRate = this.steerVisual * 1.92 * speedFactor * hbBoost * (vFInit < -1 ? -1 : 1);

    if (Math.abs(this.slipAngle) > 0.88) {
      // Anti-spin self-alignment torque so big drifts stay catchable
      targetYawRate -= Math.sign(this.slipAngle) * (Math.abs(this.slipAngle) - 0.88) * 4.6;
    }
    targetYawRate = THREE.MathUtils.clamp(targetYawRate, -3.4, 3.4);
    const yawResponse = hb ? 9.5 : 8.0;
    this.yawRate = THREE.MathUtils.lerp(this.yawRate, targetYawRate, 1 - Math.exp(-dt * yawResponse));
    if (!canDrive) this.yawRate *= Math.exp(-dt * 8);
    this.yaw += this.yawRate * dt;

    // Recompute basis AFTER yaw rotation, THEN project world velocity onto the new car frame.
    // Keeping velocity in world space while yaw rotates naturally produces lateral slip (drift!).
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
    let vF = this.vel.x * fx + this.vel.y * fz;
    let vR = this.vel.x * rx + this.vel.y * rz;
    let speed = speedBefore;

    // Longitudinal acceleration
    const baseMaxSpeed = 59.5; // m/s -> ~214 km/h
    const maxSpeed = this.nitroActive ? 78.5 : baseMaxSpeed; // nitro -> ~283 km/h
    if (throttle > 0) {
      const ratio = Math.max(0, vF) / maxSpeed;
      let accel = (this.nitroActive ? 50 : 34) * Math.max(0, 1 - Math.pow(Math.min(1.35, ratio), 1.8));
      vF += accel * throttle * dt;
    }
    if (brake > 0) {
      if (vF > 1.0) {
        vF -= 46 * brake * dt;
      } else {
        vF -= 14 * brake * dt; // reverse
        vF = Math.max(vF, -13);
      }
    }
    // Nitro active forward push even if coasting throttle
    if (this.nitroActive) {
      vF = Math.min(vF + 18 * dt, maxSpeed);
    }

    // Drift state & lateral grip
    const slipAngle = vF > 0.5 ? Math.atan2(vR, vF) : 0;
    const absSlipDeg = Math.abs(slipAngle) * 180 / Math.PI;
    const wasDrifting = this.isDrifting;
    const enterDrift = (Math.abs(slipAngle) > 0.19 && Math.abs(vR) > 2.8) || (hb && speed > 13.5 && Math.abs(slipAngle) > 0.11);
    const stayDrift = Math.abs(slipAngle) > 0.115;
    this.isDrifting = canDrive && speed > 10.5 && ((wasDrifting && stayDrift) || (speed > 11.5 && enterDrift));

    // Lateral grip tuning (1/s exponential decay rate of lateral velocity)
    let gripLat: number;
    if (hb && speed > 8) {
      gripLat = THREE.MathUtils.lerp(2.05, 1.45, wetness);
    } else if (this.isDrifting || Math.abs(slipAngle) > 0.17) {
      gripLat = throttle > 0.35
        ? THREE.MathUtils.lerp(2.35, 1.85, wetness)
        : THREE.MathUtils.lerp(3.4, 2.5, wetness);
    } else {
      gripLat = THREE.MathUtils.lerp(9.4, 5.6, wetness);
    }
    // Anti-spin grip floor at extreme angles
    if (Math.abs(slipAngle) > 0.92) gripLat += (Math.abs(slipAngle) - 0.92) * 14;

    // Handbrake longitudinal drag
    if (hb && vF > 0) vF = Math.max(0, vF - 3.8 * dt);
    // Drift scrub slows car mildly in proportion to slip angle (rewards clean exits)
    vF -= vF * Math.abs(Math.sin(slipAngle)) * 0.26 * dt;
    // Rolling resistance & aero drag
    vF -= (vF * 0.045 + Math.sign(vF) * vF * vF * 0.00072) * dt;
    if (!canDrive) {
      vF *= Math.exp(-dt * 2.5);
    }

    vR *= Math.exp(-gripLat * dt);
    this.vel.set(fx * vF + rx * vR, fz * vF + rz * vR);

    // Integrate position
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.y * dt;

    // Track projection & continuous barrier collision
    const q = track.queryNearest(this.pos.x, this.pos.z, this.trackIndex);
    this.trackIndex = q.index;
    this.lateral = q.lateral;
    const maxLat = 11.45 - 1.08;
    if (Math.abs(q.lateral) > maxLat) {
      const s = track.samples[q.index];
      const rxT = s.rightXZ.x, rzT = s.rightXZ.y;
      const sideSign = q.lateral > 0 ? 1 : -1;
      // Inward normal points toward centerline
      const nx = -rxT * sideSign, nz = -rzT * sideSign;
      const penetration = Math.abs(q.lateral) - maxLat;
      this.pos.x += nx * penetration;
      this.pos.z += nz * penetration;
      const vIntoWall = -(this.vel.x * nx + this.vel.y * nz); // positive when moving into wall
      if (vIntoWall > 0) {
        ev.collisionImpact = Math.max(ev.collisionImpact, vIntoWall);
        // Remove inward normal velocity (+ small 10% bounce). Never compound tangential speed loss per frame!
        this.vel.x += nx * vIntoWall * 1.1;
        this.vel.y += nz * vIntoWall * 1.1;
        // Time-based barrier friction (~0.55/s of speed while scraping hard, gentle on light rubs)
        const friction = Math.exp(-0.55 * dt * Math.min(1.5, vIntoWall / 6));
        this.vel.multiplyScalar(friction);
        // Gently align yaw with wall to prevent head-on grinding
        const trackYaw = Math.atan2(-q.tangentX, -q.tangentZ);
        let dy = trackYaw - this.yaw;
        dy = Math.atan2(Math.sin(dy), Math.cos(dy));
        this.yaw += dy * Math.min(1, dt * 2.5) * 0.35;
      }
    }

    this.pos.y = q.posY;
    let dsUnwrap = q.s - this.wrappedS;
    if (dsUnwrap > track.length * 0.5) dsUnwrap -= track.length;
    if (dsUnwrap < -track.length * 0.5) dsUnwrap += track.length;
    this.unwrappedS += dsUnwrap;
    this.wrappedS = q.s;

    // Speed, slip, wrong-way
    speed = Math.hypot(this.vel.x, this.vel.y);
    this.speed = speed;
    vF = this.vel.x * fx + this.vel.y * fz;
    vR = this.vel.x * rx + this.vel.y * rz;
    this.vForward = vF;
    this.vRight = vR;
    this.slipAngle = vF > 0.5 ? Math.atan2(vR, vF) : 0;
    this.topSpeedKmh = Math.max(this.topSpeedKmh, speed * 3.6);

    const relHeading = Math.atan2(Math.sin(this.yaw - Math.atan2(-q.tangentX, -q.tangentZ)), Math.cos(this.yaw - Math.atan2(-q.tangentX, -q.tangentZ)));
    this.headingRelTrack = relHeading;
    const fwdAlongTrack = this.vel.x * q.tangentX + this.vel.y * q.tangentZ;
    if (fwdAlongTrack < -6 && canDrive) {
      this.wrongWayTimer += dt;
    } else {
      this.wrongWayTimer = Math.max(0, this.wrongWayTimer - dt * 2);
    }
    this.wrongWay = this.wrongWayTimer > 1.2;

    // Drift combo bookkeeping
    if (this.isDrifting) {
      this.driftAccum += dt;
      this.multiplier = Math.min(8, 1 + Math.floor(this.driftAccum / 1.05));
      this.graceTimer = this.graceMax;
      const pointsPerSec = speed * (0.65 + absSlipDeg / 26) * 24;
      this.unbankedPoints += pointsPerSec * this.multiplier * dt;
      this.unbankedBase = this.unbankedPoints / this.multiplier;
    } else if (this.unbankedPoints > 0) {
      this.graceTimer -= dt;
      if (this.graceTimer <= 0 || speed < 6) {
        // Clean bank!
        ev.bankedPoints = Math.round(this.unbankedPoints);
        ev.bankedNitro = Math.round(THREE.MathUtils.clamp(ev.bankedPoints / 240, 8, 45));
        this.driftScore += ev.bankedPoints;
        this.bestCombo = Math.max(this.bestCombo, ev.bankedPoints);
        this.nitro = Math.min(100, this.nitro + ev.bankedNitro);
        this.lastBankedPoints = ev.bankedPoints;
        this.lastBankedNitro = ev.bankedNitro;
        this.lastBankTimer = 2.6;
        this.bankedPopupId++;
        this.resetCombo();
      }
    }
    // Heavy wall impact breaks unbanked combo; lighter scrapes forfeit a small share
    if (ev.collisionImpact > 14.0 && this.unbankedPoints > 1) {
      ev.comboBroken = Math.round(this.unbankedPoints);
      this.lastBrokenPoints = ev.comboBroken;
      this.brokenTimer = 2.0;
      this.resetCombo();
    } else if (ev.collisionImpact > 9.5 && this.unbankedPoints > 0) {
      const lost = Math.round(this.unbankedPoints * 0.22);
      ev.comboBroken = lost;
      this.lastBrokenPoints = lost;
      this.unbankedPoints *= 0.6;
      this.graceTimer = Math.min(this.graceTimer, 1.2);
      this.brokenTimer = 1.5;
    }
    this.lastBankTimer = Math.max(0, this.lastBankTimer - dt);
    this.brokenTimer = Math.max(0, this.brokenTimer - dt);
    void wasDrifting;

    // Apply transform & suspension animation
    const t = track.samples[this.trackIndex].tangent;
    const horizSpeed = Math.hypot(fx, fz);
    const grade = (t.y / Math.max(0.1, Math.hypot(t.x, t.z))) * horizSpeed;
    const targetPitch = Math.atan(grade) + throttle * 0.012 - (brake > 0 ? 0.018 : 0);
    this.bodyPitch = THREE.MathUtils.lerp(this.bodyPitch, targetPitch, 1 - Math.exp(-dt * 8));
    // Lateral acceleration body roll
    const targetRoll = THREE.MathUtils.clamp(this.vRight * 0.0045, -0.095, 0.095);
    this.bodyRoll = THREE.MathUtils.lerp(this.bodyRoll, targetRoll, 1 - Math.exp(-dt * 7));
    this.bouncePhase += dt * (12 + speed * 0.45);
    const bounce = Math.sin(this.bouncePhase) * 0.008 * THREE.MathUtils.clamp(speed / 30, 0, 1);

    this.visual.root.position.copy(this.pos);
    this.visual.root.rotation.set(this.bodyPitch, this.yaw, 0, 'YXZ');
    this.visual.bodyGroup.rotation.set(0, 0, this.bodyRoll);
    this.visual.bodyGroup.position.y = bounce;

    // Wheels spin & front steer
    const spinAngle = -vF / 0.36 * dt;
    for (const w of this.visual.wheels) {
      w.spin.rotation.x += spinAngle;
      if (w.front) w.pivot.rotation.y = this.steerVisual * 0.46;
    }

    // Brake light glow
    const braking = brake > 0.1 || hb;
    this.visual.brakeMat.color.set(braking ? '#ff223c' : '#9e1020').multiplyScalar(braking ? 2.8 : 1.25);
    this.visual.caliperMat.emissiveIntensity = braking ? 1.6 : 0.2;

    // Nitro flame flicker
    this.visual.flameGroup.visible = this.nitroActive;
    if (this.nitroActive) {
      for (let i = 0; i < this.visual.flameOuter.length; i++) {
        const flick = 0.82 + Math.sin(performance.now() * 0.045 + i * 2.1) * 0.18 + Math.random() * 0.18;
        this.visual.flameOuter[i].scale.set(1, 1, flick * 1.35);
        this.visual.flameInner[i].scale.set(1, 1, flick);
      }
    }

    return ev;
  }

  getRearWheelWorldPositions(outL: THREE.Vector3, outR: THREE.Vector3): void {
    this.visual.root.updateMatrixWorld();
    outL.set(-0.86, 0, 1.3).applyMatrix4(this.visual.root.matrixWorld);
    outR.set(0.86, 0, 1.3).applyMatrix4(this.visual.root.matrixWorld);
  }

  getTelemetry(): DriftTelemetry {
    return {
      active: this.isDrifting,
      inGrace: !this.isDrifting && this.unbankedPoints > 0 && this.graceTimer > 0,
      graceRatio: this.graceTimer / this.graceMax,
      points: Math.round(this.unbankedPoints),
      basePoints: this.unbankedBase,
      multiplier: this.multiplier,
      comboProgress: (this.driftAccum % 1.05) / 1.05,
      slipAngleDeg: Math.abs(this.slipAngle * 180 / Math.PI),
      lastBankedPoints: this.lastBankTimer > 0 ? this.lastBankedPoints : 0,
      lastBankedNitro: this.lastBankTimer > 0 ? this.lastBankedNitro : 0,
      lastBankTimer: this.lastBankTimer,
      brokenTimer: this.brokenTimer,
      lastBrokenPoints: this.lastBrokenPoints,
      bankedPopupId: this.bankedPopupId,
    };
  }
}
