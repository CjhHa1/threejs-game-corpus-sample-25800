import * as THREE from 'three';
import { CameraMode } from '../types';
import { PlayerCar } from '../entities/player';

export class CameraRig {
  camera: THREE.PerspectiveCamera;
  mode: CameraMode = 'chaseNear';
  private posSmooth = new THREE.Vector3();
  private targetSmooth = new THREE.Vector3();
  private fovSmooth = 62;
  private shake = 0;
  private initialized = false;

  constructor(aspect: number) {
    this.camera = new THREE.PerspectiveCamera(62, aspect, 0.25, 6000);
  }

  cycleMode(): string {
    if (this.mode === 'chaseNear') this.mode = 'chaseFar';
    else if (this.mode === 'chaseFar') this.mode = 'hood';
    else this.mode = 'chaseNear';
    return this.mode === 'chaseNear' ? '近景追尾' : this.mode === 'chaseFar' ? '远景追尾' : '引擎盖视角';
  }

  resetSmoothing(): void {
    this.initialized = false;
  }

  addShake(amount: number): void {
    this.shake = Math.min(1.6, this.shake + amount);
  }

  snapBehindCar(car: PlayerCar): void {
    const fx = -Math.sin(car.yaw), fz = -Math.cos(car.yaw);
    this.posSmooth.set(car.pos.x - fx * 8.2, car.pos.y + 3.1, car.pos.z - fz * 8.2);
    this.targetSmooth.set(car.pos.x + fx * 6, car.pos.y + 1.1, car.pos.z + fz * 6);
    this.initialized = true;
    this.camera.position.copy(this.posSmooth);
    this.camera.lookAt(this.targetSmooth);
  }

  update(dt: number, player: PlayerCar, titleMode: boolean, elapsed: number): void {
    this.shake = Math.max(0, this.shake - dt * 2.8);

    if (titleMode) {
      // Slow cinematic orbit around the hero car at starting grid
      const angle = elapsed * 0.14 + 0.6;
      const radius = 8.8 + Math.sin(elapsed * 0.25) * 1.2;
      const desiredPos = new THREE.Vector3(
        player.pos.x + Math.cos(angle) * radius,
        player.pos.y + 2.6 + Math.sin(elapsed * 0.2) * 0.5,
        player.pos.z + Math.sin(angle) * radius,
      );
      const desiredTarget = new THREE.Vector3(player.pos.x, player.pos.y + 0.85, player.pos.z);
      // Offset lookAt target toward camera-left so hero car sits on the right side of the title screen, clear of the left card
      const viewDir = new THREE.Vector3().subVectors(desiredTarget, desiredPos).normalize();
      const camRight = new THREE.Vector3().crossVectors(viewDir, new THREE.Vector3(0, 1, 0)).normalize();
      desiredTarget.addScaledVector(camRight, -2.7);
      if (!this.initialized) {
        this.posSmooth.copy(desiredPos);
        this.targetSmooth.copy(desiredTarget);
        this.initialized = true;
      } else {
        this.posSmooth.lerp(desiredPos, 1 - Math.exp(-dt * 2.2));
        this.targetSmooth.lerp(desiredTarget, 1 - Math.exp(-dt * 4));
      }
      this.camera.position.copy(this.posSmooth);
      this.camera.lookAt(this.targetSmooth);
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, 54, 1 - Math.exp(-dt * 3));
      this.camera.updateProjectionMatrix();
      return;
    }

    this.initialized = true;
    const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
    // Velocity direction blended in so drifts show the car's flank without pushing it out of frame
    let dirX = fx, dirZ = fz;
    const spd = Math.hypot(player.vel.x, player.vel.y);
    if (spd > 8) {
      const vx = player.vel.x / spd, vz = player.vel.y / spd;
      const blend = player.isDrifting ? 0.34 : 0.2;
      dirX = fx * (1 - blend) + vx * blend;
      dirZ = fz * (1 - blend) + vz * blend;
      const dl = Math.hypot(dirX, dirZ) || 1;
      dirX /= dl; dirZ /= dl;
    }

    let dist = this.mode === 'chaseFar' ? 11.0 : 7.8;
    let height = this.mode === 'chaseFar' ? 4.1 : 2.95;
    // Slight pullback with speed & nitro
    dist += (spd / 78) * 1.6 + (player.nitroActive ? 0.9 : 0);

    if (this.mode === 'hood') {
      // Hood camera attached near windshield, following heading
      const hx = player.pos.x - fx * 0.45, hz = player.pos.z - fz * 0.45;
      const desiredPos = new THREE.Vector3(hx, player.pos.y + 1.24, hz);
      const look = new THREE.Vector3(player.pos.x + fx * 28, player.pos.y + 1.05, player.pos.z + fz * 28);
      this.camera.position.lerp(desiredPos, 1 - Math.exp(-dt * 25));
      this.targetSmooth.lerp(look, 1 - Math.exp(-dt * 20));
      this.camera.position.copy(this.camera.position);
      this.camera.lookAt(this.targetSmooth);
    } else {
      const desiredPos = new THREE.Vector3(player.pos.x - dirX * dist, player.pos.y + height, player.pos.z - dirZ * dist);
      const desiredTarget = new THREE.Vector3(
        player.pos.x + fx * 5.5 + player.vel.x * 0.045,
        player.pos.y + 1.25,
        player.pos.z + fz * 5.5 + player.vel.y * 0.045,
      );
      this.posSmooth.lerp(desiredPos, 1 - Math.exp(-dt * 7.5));
      this.targetSmooth.lerp(desiredTarget, 1 - Math.exp(-dt * 13));

      // Micro-shake from nitro, collisions & high-speed rumble
      const nitroShake = player.nitroActive ? 0.06 : 0;
      const speedShake = (spd / 80) * 0.025;
      const totalShake = this.shake * 0.45 + nitroShake + speedShake;
      this.camera.position.set(
        this.posSmooth.x + (Math.random() - 0.5) * totalShake,
        this.posSmooth.y + (Math.random() - 0.5) * totalShake * 0.8,
        this.posSmooth.z + (Math.random() - 0.5) * totalShake,
      );
      this.camera.lookAt(this.targetSmooth);
      // Subtle drift roll
      this.camera.rotation.z += THREE.MathUtils.clamp(-player.slipAngle * 0.045, -0.025, 0.025);
    }

    const targetFov = 62 + (spd / 78) * 13 + (player.nitroActive ? 6.5 : 0);
    this.fovSmooth = THREE.MathUtils.lerp(this.fovSmooth, targetFov, 1 - Math.exp(-dt * 5));
    this.camera.fov = this.fovSmooth;
    this.camera.updateProjectionMatrix();
  }
}
