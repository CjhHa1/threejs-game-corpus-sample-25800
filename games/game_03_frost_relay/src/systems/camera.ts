import * as THREE from 'three';
import { Input } from './input';
import { AABB } from '../types';

// ---------------------------------------------------------------------------
// Third-person orbit-follow camera:
//  - Yaw-avoidance + radial raymarch occlusion against AABBs so containers and
//    towers push the lens around obstacles instead of into the character's back.
//  - Hard minimum safe distance (3.3m from player pivot) + lateral shoulder
//    offset + vertical lift when squeezed — never clips inside head/backpack.
//  - Dedicated hacking shot: smooth blend to a perpendicular three-quarter view
//    framing BOTH the operative's side profile and the console screen so the
//    character body never blocks the interaction.
// ---------------------------------------------------------------------------

const MIN_SAFE_DIST = 3.3;

export interface HackCameraFocus {
  consolePos: THREE.Vector3;
  towerPos: THREE.Vector3;
}

export class CameraRig {
  readonly camera: THREE.PerspectiveCamera;
  yaw = 0;
  pitch = 0.15;
  dist = 9.5;
  private targetDist = 9.5;
  private clearDist = 9.5;
  private shake = 0;
  private baseFov = 62;
  private smoothPos = new THREE.Vector3();
  private smoothLook = new THREE.Vector3();
  private initialized = false;
  private hackWeight = 0;
  private avoidYaw = 0;

  constructor(aspect: number) {
    this.camera = new THREE.PerspectiveCamera(this.baseFov, aspect, 0.1, 1200);
  }

  addShake(amount: number) { this.shake = Math.min(this.shake + amount, 0.8); }

  snapNext() { this.initialized = false; }

  /** Distance from camera along dir to first obstacle (AABB or snow plane). */
  private marchClear(origin: THREE.Vector3, dir: THREE.Vector3, maxDist: number, colliders?: AABB[]): number {
    if (!colliders) return maxDist;
    const STEPS = 48;
    for (let i = 1; i <= STEPS; i++) {
      const d = (i / STEPS) * maxDist;
      const px = origin.x + dir.x * d;
      const py = origin.y + dir.y * d;
      const pz = origin.z + dir.z * d;
      if (py < 0.2) return Math.max(0, d - 0.35);
      for (const c of colliders) {
        if (py > c.height) continue;
        if (px > c.minX - 0.35 && px < c.maxX + 0.35 && pz > c.minZ - 0.35 && pz < c.maxZ + 0.35) {
          return Math.max(0, d - 0.45);
        }
      }
    }
    return maxDist;
  }

  update(
    dt: number,
    input: Input,
    target: THREE.Vector3,
    sprinting: boolean,
    colliders?: AABB[],
    hackFocus?: HackCameraFocus | null,
  ) {
    this.yaw -= input.mouseDX * 0.0042;
    this.pitch = THREE.MathUtils.clamp(this.pitch + input.mouseDY * 0.0032, -0.12, 1.15);
    if (input.down('KeyQ')) this.yaw += dt * 2.2;
    this.targetDist = THREE.MathUtils.clamp(this.targetDist + input.wheel * 0.008, 5.5, 16);
    this.dist = THREE.MathUtils.damp(this.dist, this.targetDist, 8, dt);

    // smooth blend into/out of hacking shot
    this.hackWeight = THREE.MathUtils.damp(this.hackWeight, hackFocus ? 1 : 0, hackFocus ? 4.5 : 3.2, dt);

    // ---- 1. standard follow camera (with yaw avoidance + min safe distance) --
    const pivot = new THREE.Vector3(target.x, target.y + 1.55, target.z);
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    const offsetDirFor = (yaw: number) => new THREE.Vector3(Math.sin(yaw) * cp, sp, Math.cos(yaw) * cp);

    // find smallest yaw deviation from desired yaw that clears obstacles well
    let desiredAvoid = 0;
    if (colliders && this.dist > MIN_SAFE_DIST) {
      const offsets = [0, -0.32, 0.32, -0.65, 0.65, -1.05, 1.05, -1.55, 1.55, -2.2, 2.2, -2.8, 2.8, Math.PI];
      for (const off of offsets) {
        const dir = offsetDirFor(this.yaw + off);
        const clear = this.marchClear(pivot, dir, this.dist, colliders);
        if (clear >= Math.min(this.dist, 5.2)) { desiredAvoid = off; break; }
      }
    }
    this.avoidYaw = THREE.MathUtils.damp(this.avoidYaw, desiredAvoid, 5, dt);
    const camYaw = this.yaw + this.avoidYaw;
    const dir = offsetDirFor(camYaw);

    let effDist = this.marchClear(pivot, dir, this.dist, colliders);
    // never shrink closer than MIN_SAFE_DIST; compensate with height + side shift
    effDist = Math.max(MIN_SAFE_DIST, effDist);
    this.clearDist = effDist < this.clearDist
      ? effDist
      : THREE.MathUtils.damp(this.clearDist, effDist, 3.5, dt);
    effDist = Math.max(MIN_SAFE_DIST, Math.min(effDist, this.clearDist));

    const squeeze = 1 - THREE.MathUtils.clamp((effDist - MIN_SAFE_DIST) / (this.dist - MIN_SAFE_DIST), 0, 1);
    const right = new THREE.Vector3(Math.cos(camYaw), 0, -Math.sin(camYaw));
    const lateralShift = squeeze * 1.15;
    const verticalLift = squeeze * 1.9;

    const desiredPos = pivot.clone()
      .addScaledVector(dir, effDist)
      .addScaledVector(right, lateralShift);
    desiredPos.y = Math.max(desiredPos.y + verticalLift, 1.35);

    // keep look target above chest when camera gets close (never stare into backpack)
    const desiredLook = new THREE.Vector3(target.x, target.y + 1.55, target.z)
      .addScaledVector(right, -lateralShift * 0.35);

    // ---- 2. hacking cinematic framing: perpendicular three-quarter angle ----
    let finalPos = desiredPos;
    let finalLook = desiredLook;
    if (this.hackWeight > 0.002 && hackFocus) {
      const axis = new THREE.Vector3(
        target.x - hackFocus.towerPos.x, 0, target.z - hackFocus.towerPos.z,
      ).normalize();
      const side = new THREE.Vector3(-axis.z, 0, axis.x);
      const toCam = this.camera.position.clone().sub(target);
      if (side.dot(toCam) < 0) side.negate();

      const mid = target.clone().lerp(hackFocus.consolePos, 0.45);
      const hackLook = target.clone().setY(target.y + 1.35).lerp(hackFocus.consolePos, 0.5);
      // try heights & side distances until console->camera sightline is unobstructed
      let hackPos = mid.clone().addScaledVector(axis, 2.9).addScaledVector(side, 4.6).add(new THREE.Vector3(0, 3.0, 0));
      outer: for (const [sw, hOff] of [[4.6, 3.0], [4.2, 4.8], [3.8, 6.8], [4.5, 9.2], [5.5, 11.5]] as const) {
        const cand = mid.clone().addScaledVector(axis, 2.9).addScaledVector(side, sw).add(new THREE.Vector3(0, hOff, 0));
        const toCand = cand.clone().sub(hackLook);
        const distC = toCand.length();
        const clear = this.marchClear(hackLook, toCand.normalize(), distC, colliders);
        if (clear >= distC - 0.3) { hackPos = cand; break outer; }
      }

      const w = THREE.MathUtils.smoothstep(this.hackWeight, 0, 1);
      finalPos = desiredPos.clone().lerp(hackPos, w);
      finalLook = desiredLook.clone().lerp(hackLook, w);
    }

    // final hard safety: never closer than 2.8m to player's torso center
    const toFinal = finalPos.clone().sub(pivot);
    if (toFinal.length() < MIN_SAFE_DIST * 0.85) {
      toFinal.setLength(MIN_SAFE_DIST * 0.85);
      finalPos = pivot.clone().add(toFinal);
    }

    if (!this.initialized) {
      this.smoothPos.copy(finalPos);
      this.smoothLook.copy(finalLook);
      this.clearDist = effDist;
      this.initialized = true;
    } else {
      const k = 1 - Math.exp(-11 * dt);
      this.smoothPos.lerp(finalPos, k);
      this.smoothLook.lerp(finalLook, 1 - Math.exp(-12 * dt));
    }

    if (this.shake > 0.001) {
      this.smoothPos.x += (Math.random() - 0.5) * this.shake;
      this.smoothPos.y += (Math.random() - 0.5) * this.shake * 0.6;
      this.smoothPos.z += (Math.random() - 0.5) * this.shake;
      this.shake *= Math.exp(-7 * dt);
    }

    this.camera.position.copy(this.smoothPos);
    this.camera.lookAt(this.smoothLook);
    const fovTarget = sprinting ? this.baseFov + 7 : this.baseFov;
    this.camera.fov = THREE.MathUtils.damp(this.camera.fov, fovTarget, 5, dt);
    this.camera.updateProjectionMatrix();
  }

  /** Slow cinematic orbit for the title screen — keeps hero landmarks & cones framed. */
  orbitTitle(center: THREE.Vector3, radius: number, height: number, t: number) {
    const a = t * 0.06 + 1.95;
    this.camera.position.set(
      center.x + Math.cos(a) * radius,
      height,
      center.z + Math.sin(a) * radius,
    );
    this.camera.lookAt(center.x, 7.0, center.z - 4);
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
    this.initialized = false; // next gameplay start snaps cleanly to player
  }

  resize(aspect: number) {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }
}
