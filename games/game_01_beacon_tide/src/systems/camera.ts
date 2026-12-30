import * as THREE from 'three';

/**
 * 相机：标题页双主体策展构图（船 + 灯塔完整入画，避开左侧标题面板）；
 * 航行时为右后 3/4 跟拍（侧向偏置使主帆面与视线保持夹角，杜绝侧看消失）+ 速度 FOV + 转向侧偏 + 受击微震。
 */
export class CameraRig {
  camera: THREE.PerspectiveCamera;
  private pos = new THREE.Vector3();
  private lookAt = new THREE.Vector3();
  private shake = 0;
  private shakeVec = new THREE.Vector3();
  private baseFov = 62;
  titleMode = true;
  private titleTime = 0;
  private titleShip = new THREE.Vector3(0, 0, 0);
  private titleLh = new THREE.Vector3(-420, 10, -300);
  /** 跟拍侧向：始终偏向主帆桁的另一侧，保证视线横穿鼓风帆面 */
  private camSide = 1;

  constructor(aspect: number) {
    this.camera = new THREE.PerspectiveCamera(this.baseFov, aspect, 0.5, 3200);
    this.camera.position.set(0, 18, 40);
  }

  impact(strength = 1): void {
    this.shake = Math.min(this.shake + strength * 0.9, 1.4);
  }

  /** 设置标题页船与灯塔位置，并立即吸附到构图机位 */
  configureTitle(shipPos: THREE.Vector3, lighthouseBase: THREE.Vector3): void {
    this.titleShip.copy(shipPos);
    this.titleLh.copy(lighthouseBase);
    this.titleTime = 0;
    this.snapTitle();
  }

  private computeTitlePose(outPos: THREE.Vector3, outLook: THREE.Vector3): void {
    const S = this.titleShip, L = this.titleLh;
    // 船相对灯塔方向旋转 +24° 方向后退 29m 为机位：船与灯塔在画面中水平错开约 18°
    const phi = Math.atan2(S.z - L.z, S.x - L.x) + THREE.MathUtils.degToRad(24);
    const sway = Math.sin(this.titleTime * 0.18) * 0.024;
    const distS = 31;
    outPos.set(S.x + Math.cos(phi + sway) * distS, S.y + 13.2 + Math.sin(this.titleTime * 0.23) * 0.35, S.z + Math.sin(phi + sway) * distS);

    // 视线水平方位取 船→机位反向 与 灯塔→机位反向 的角平分线，再向左偏转把双主体推到右侧画面
    const dS = new THREE.Vector3(outPos.x - S.x, 0, outPos.z - S.z).normalize();
    const dL = new THREE.Vector3(outPos.x - L.x, 0, outPos.z - L.z).normalize();
    const bis = dS.clone().add(dL).normalize();
    const fwdHoriz = bis.clone().multiplyScalar(-1);
    const right = new THREE.Vector3().crossVectors(fwdHoriz, new THREE.Vector3(0, 1, 0)).normalize();
    // 向左偏移瞄准点 → 场景主体整体右移到右侧 2/3 画面
    const targetDist = 100;
    const pitch = THREE.MathUtils.degToRad(-5.5);
    outLook.copy(outPos)
      .addScaledVector(fwdHoriz, targetDist * Math.cos(pitch))
      .addScaledVector(right, -targetDist * Math.tan(THREE.MathUtils.degToRad(7.0)))
      .add(new THREE.Vector3(0, targetDist * Math.sin(pitch), 0));
  }

  snapTitle(): void {
    this.titleMode = true;
    this.computeTitlePose(this.pos, this.lookAt);
    this.camera.position.copy(this.pos);
    this.camera.lookAt(this.lookAt);
    this.camera.fov = 50;
    this.camera.updateProjectionMatrix();
  }

  /** 开局立即吸附到帆桁反侧 3/4 机位（避免从标题远景长距离飞入） */
  snapFollow(shipPos: THREE.Vector3, heading: number, boomAngle = -0.5): void {
    this.camSide = boomAngle >= 0 ? -1 : 1;
    const { target, look } = this.computeFollowTargets(shipPos, heading, 0, 16, this.camSide);
    this.pos.copy(target);
    this.lookAt.copy(look);
    this.camera.position.copy(this.pos);
    this.camera.lookAt(this.lookAt);
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
  }

  private computeFollowTargets(shipPos: THREE.Vector3, heading: number, speed: number, maxSpeed: number, camSide: number): { target: THREE.Vector3; look: THREE.Vector3 } {
    const back = new THREE.Vector3(Math.sin(heading), 0, Math.cos(heading)); // 船尾方向
    const side = new THREE.Vector3(Math.cos(heading), 0, -Math.sin(heading)); // 右舷方向
    const fwd = back.clone().multiplyScalar(-1);
    const speedT = THREE.MathUtils.clamp(maxSpeed > 0 ? speed / maxSpeed : 0, 0, 1.2);
    const dist = 23.5 + speedT * 4.0;
    // 横向偏置与帆桁偏转反号：视线索与帆弦夹角稳定在 50°~85°，绝不侧看消失
    const lateral = camSide * 12.4;
    const target = shipPos.clone()
      .addScaledVector(back, dist)
      .addScaledVector(side, lateral)
      .add(new THREE.Vector3(0, 13.4 + speedT * 1.6, 0));
    const look = shipPos.clone()
      .add(new THREE.Vector3(0, 7.6, 0))
      .addScaledVector(fwd, 3.2 + speedT * 3.2)
      .addScaledVector(side, -camSide * 1.2); // 视线略偏向鼓帆侧，船体与帆居中
    return { target, look };
  }

  update(dt: number, shipPos: THREE.Vector3, heading: number, speed: number, maxSpeed: number, _rudder: number, boomAngle = -0.5): void {
    if (this.titleMode) {
      this.titleTime += dt;
      const tmpP = new THREE.Vector3(), tmpL = new THREE.Vector3();
      this.computeTitlePose(tmpP, tmpL);
      const k = 1 - Math.exp(-dt * 4);
      this.pos.lerp(tmpP, k);
      this.lookAt.lerp(tmpL, k);
      this.camera.position.copy(this.pos);
      this.camera.lookAt(this.lookAt);
      this.camera.fov += (50 - this.camera.fov) * (1 - Math.exp(-dt * 3));
      this.camera.updateProjectionMatrix();
      return;
    }

    const desiredSide = boomAngle >= 0 ? -1 : 1;
    this.camSide += (desiredSide - this.camSide) * (1 - Math.exp(-dt * 1.2));
    const { target, look } = this.computeFollowTargets(shipPos, heading, speed, maxSpeed, this.camSide);
    this.pos.lerp(target, 1 - Math.exp(-dt * 4.2));

    if (this.shake > 0.001) {
      this.shake *= Math.exp(-dt * 5);
      this.shakeVec.set(Math.random() - 0.5, (Math.random() - 0.5) * 0.6, Math.random() - 0.5).multiplyScalar(this.shake * 0.9);
    } else {
      this.shakeVec.set(0, 0, 0);
    }
    this.camera.position.copy(this.pos).add(this.shakeVec);

    this.lookAt.lerp(look, 1 - Math.exp(-dt * 5.5));
    this.camera.lookAt(this.lookAt);

    const speedT = speed / maxSpeed;
    const targetFov = this.baseFov + speedT * 8;
    this.camera.fov += (targetFov - this.camera.fov) * (1 - Math.exp(-dt * 3));
    this.camera.updateProjectionMatrix();
  }

  setAspect(aspect: number): void {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }
}
