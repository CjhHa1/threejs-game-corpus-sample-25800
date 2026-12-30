import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { AABB } from '../types';
import { softDotTexture, carbonFiberSet, paintedSteelSet, scanPoolTexture } from '../world/textures';
import { makeBeamMesh, beamHitDistance, GeoBatch, mergeDirectMeshes } from '../world/kit';

// ---------------------------------------------------------------------------
// Patrol drone: heavy quad-ducted security UAV — carbon-fiber fuselage with
// beveled armor cowling & cooling vents, 4 diagonal booms with accent sleeves,
// ducted shrouds with stator struts + 3-blade rotors + motion-blur discs, chrome
// motor bells, landing skids, gimbaled sensor eye aligned with the vision cone,
// nav strobes and a soft volumetric scan cone + tech-ring ground pool.
// State machine: PATROL -> SUSPICIOUS -> HUNT, plus DISABLED after EMP.
// ---------------------------------------------------------------------------

export type DroneState = 'patrol' | 'suspicious' | 'hunt' | 'disabled';

export interface DroneSpec {
  waypoints: Array<[number, number]>;
  altitude: number;
}

const RANGE = 17;
const HALF_ANGLE = 0.46;
const AXIS_TILT = 0.56;           // cone axis pitch below horizontal (radians)
const CONE_GEO_LEN = 1;           // unit-length cone; scale.setScalar(hitT) preserves half-angle

export class Drone {
  readonly group = new THREE.Group();
  state: DroneState = 'patrol';
  disabledTimer = 0;
  lastKnown = new THREE.Vector3();
  private waypoints: THREE.Vector3[];
  private wpIndex = 0;
  private baseSpeed = 5.2;
  speedMul = 1;
  private rotors: THREE.Group[] = [];
  private eyeMat: THREE.MeshBasicMaterial;
  private irisMat: THREE.MeshBasicMaterial;
  private eyeGlow: THREE.Sprite;
  private cone: THREE.Mesh;
  private coneMat: THREE.ShaderMaterial;
  private gimbal!: THREE.Group;
  private bodyTilt = new THREE.Group();
  private strobe!: THREE.Mesh;
  private strobeGlow!: THREE.Sprite;
  private navGlows: THREE.Sprite[] = [];
  private groundPool!: THREE.Mesh;
  private groundPoolMat!: THREE.MeshBasicMaterial;
  private axis = new THREE.Vector3(0, -Math.sin(AXIS_TILT), Math.cos(AXIS_TILT)).normalize();
  private heading = 0;
  private initialHeading = 0;
  private desiredHeading = 0;
  private altitude: number;
  private bobPhase = Math.random() * Math.PI * 2;
  private suspicion = 0;
  spark = 0;

  constructor(spec: DroneSpec) {
    this.altitude = spec.altitude;
    this.waypoints = spec.waypoints.map(([x, z]) => new THREE.Vector3(x, spec.altitude, z));
    this.group.position.copy(this.waypoints[0]);
    if (this.waypoints[1]) {
      const dx = this.waypoints[1].x - this.waypoints[0].x, dz = this.waypoints[1].z - this.waypoints[0].z;
      this.heading = this.desiredHeading = this.initialHeading = Math.atan2(dx, dz);
      this.group.rotation.y = this.heading;
    }
    this.group.add(this.bodyTilt);

    // --- materials -----------------------------------------------------------
    const carbonSet = carbonFiberSet();
    const carbon = new THREE.MeshStandardMaterial({
      map: carbonSet.map, bumpMap: carbonSet.bumpMap, bumpScale: 0.012,
      roughness: 0.36, metalness: 0.45,
    });
    const steelSet = paintedSteelSet('#44576e');
    const armor = new THREE.MeshStandardMaterial({
      map: steelSet.map, bumpMap: steelSet.bumpMap, bumpScale: 0.015,
      roughnessMap: steelSet.roughnessMap, roughness: 0.42, metalness: 0.62,
    });
    const accent = new THREE.MeshStandardMaterial({ color: 0xe0862a, roughness: 0.4, metalness: 0.35 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xb8c6d6, roughness: 0.22, metalness: 0.95 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1c2430, roughness: 0.5, metalness: 0.7 });
    const shroudInner = new THREE.MeshStandardMaterial({ color: 0x141b24, roughness: 0.65, metalness: 0.5, side: THREE.DoubleSide });
    const glowSpriteMat = (hex: number, scale: number, opacity = 0.7) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: softDotTexture(), color: hex, transparent: true, opacity,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      sp.scale.setScalar(scale);
      return sp;
    };

    // --- static body parts (built flat on bodyTilt, then merged per material) --
    const rb = new RoundedBoxGeometry(1.32, 0.48, 1.66, 2, 0.16);
    rb.translate(0, 0, 0);
    const hull = new THREE.Mesh(rb, carbon);
    hull.castShadow = true;
    this.bodyTilt.add(hull);
    const cowling = new THREE.Mesh(new RoundedBoxGeometry(0.98, 0.24, 1.34, 2, 0.09), armor);
    cowling.position.set(0, 0.29, -0.05);
    cowling.castShadow = true;
    this.bodyTilt.add(cowling);
    for (let i = 0; i < 6; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.07, 0.03), darkMetal);
      fin.position.set(0, 0.44, -0.32 + i * 0.1);
      this.bodyTilt.add(fin);
    }
    for (const sx of [-1, 1]) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.07, 0.92), accent);
      stripe.position.set(sx * 0.5, 0.29, -0.02);
      this.bodyTilt.add(stripe);
    }
    const nose = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.12, 0.52, 3, 0.04), armor);
    nose.position.set(0, -0.05, 0.92);
    nose.rotation.x = 0.42;
    this.bodyTilt.add(nose);
    const tailAnt = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.022, 0.65, 6), darkMetal);
    tailAnt.position.set(-0.28, 0.68, -0.62);
    tailAnt.rotation.x = -0.25;
    this.bodyTilt.add(tailAnt);

    const shroudWallMat = new THREE.MeshStandardMaterial({
      map: steelSet.map, roughness: 0.42, metalness: 0.6, side: THREE.DoubleSide,
    });
    const navRedMat = new THREE.MeshBasicMaterial({ color: 0xff3344 });
    const navGrnMat = new THREE.MeshBasicMaterial({ color: 0x44ff88 });
    const blurMat = new THREE.MeshBasicMaterial({ color: 0x8ea4bc, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide });
    const blurGeo = new THREE.CircleGeometry(0.6, 28);
    blurGeo.rotateX(-Math.PI / 2);

    const corners: Array<[number, number]> = [[-1.24, -1.24], [1.24, -1.24], [-1.24, 1.24], [1.24, 1.24]];
    for (const [cx, cz] of corners) {
      const a = new THREE.Vector3(Math.sign(cx) * 0.45, 0.05, Math.sign(cz) * 0.5);
      const b = new THREE.Vector3(cx, 0.08, cz);
      const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
      const boomLen = a.distanceTo(b);
      const yaw = Math.atan2(cx, cz);
      const boom = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.14, boomLen, 2, 0.05), carbon);
      boom.position.copy(mid);
      boom.rotation.y = yaw;
      boom.castShadow = true;
      this.bodyTilt.add(boom);
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 0.22), accent);
      band.position.lerpVectors(a, b, 0.72);
      band.rotation.y = yaw;
      this.bodyTilt.add(band);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.18, 12), chrome);
      collar.position.set(cx * 0.88, 0.08, cz * 0.88);
      this.bodyTilt.add(collar);

      const dy = 0.1; // duct center height relative to bodyTilt
      const wallGeo = new THREE.CylinderGeometry(0.7, 0.67, 0.22, 24, 1, true);
      const wall = new THREE.Mesh(wallGeo, shroudWallMat);
      wall.position.set(cx, dy, cz);
      wall.castShadow = true;
      this.bodyTilt.add(wall);
      const liner = new THREE.Mesh(new THREE.CylinderGeometry(0.63, 0.63, 0.2, 24, 1, true), shroudInner);
      liner.position.set(cx, dy, cz);
      this.bodyTilt.add(liner);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(0.665, 0.03, 6, 20), accent);
      lip.rotation.x = Math.PI / 2;
      lip.position.set(cx, dy + 0.11, cz);
      this.bodyTilt.add(lip);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.675, 0.02, 5, 20), chrome);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(cx, dy - 0.11, cz);
      this.bodyTilt.add(rim);
      for (let s = 0; s < 3; s++) {
        const st = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.025, 0.06), darkMetal);
        st.position.set(cx, dy - 0.06, cz);
        st.rotation.y = (s / 3) * Math.PI;
        this.bodyTilt.add(st);
      }
      const motorBell = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.2, 16), chrome);
      motorBell.position.set(cx, dy + 0.2, cz);
      this.bodyTilt.add(motorBell);
      const motorCap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.05, 16), accent);
      motorCap.position.set(cx, dy + 0.32, cz);
      this.bodyTilt.add(motorCap);

      // spinning rotor (hub + 3 blades merged into a single mesh)
      const rotor = new THREE.Group();
      rotor.position.set(cx, dy + 0.06, cz);
      const bladeGeos: THREE.BufferGeometry[] = [];
      const hubG = new THREE.CylinderGeometry(0.09, 0.11, 0.08, 12);
      hubG.translate(0, 0, 0);
      const rBatch = new GeoBatch();
      rBatch.add('chrome', chrome, hubG);
      hubG.dispose();
      for (let bl = 0; bl < 3; bl++) {
        const ang = (bl / 3) * Math.PI * 2;
        rBatch.box('blade', darkMetal, 0.52, 0.016, 0.115, Math.cos(ang) * 0.3, 0, -Math.sin(ang) * 0.3, 0, ang, 0);
      }
      void bladeGeos;
      rBatch.build(rotor);
      this.bodyTilt.add(rotor);
      this.rotors.push(rotor);

      const blur = new THREE.Mesh(blurGeo, blurMat);
      blur.position.set(cx, dy + 0.06, cz);
      this.bodyTilt.add(blur);

      const navMat = cx < 0 ? navRedMat : navGrnMat;
      const navDot = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), navMat);
      navDot.position.set(cx + Math.sign(cx) * 0.69, dy + 0.02, cz);
      this.bodyTilt.add(navDot);
      const ng = glowSpriteMat(cx < 0 ? 0xff3344 : 0x44ff88, 0.9, 0.85);
      ng.position.copy(navDot.position);
      this.bodyTilt.add(ng);
      this.navGlows.push(ng);
    }

    // --- landing skids (static on bodyTilt) -----------------------------------
    for (const sx of [-1, 1]) {
      const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.8, 8), chrome);
      skid.rotation.x = Math.PI / 2;
      skid.position.set(sx * 0.62, -0.78, -0.05);
      this.bodyTilt.add(skid);
      const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.02, 0.3, 8), chrome);
      tip.position.set(sx * 0.62, -0.7, 0.9);
      tip.rotation.x = Math.PI / 2 + 0.6;
      this.bodyTilt.add(tip);
      for (const sz of [-0.52, 0.48]) {
        const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.52, 6), darkMetal);
        strut.position.set(sx * 0.54, -0.5, sz);
        strut.rotation.z = sx * 0.24;
        this.bodyTilt.add(strut);
      }
    }

    // merge all static drone body geometry into ~10 material batches
    mergeDirectMeshes(this.bodyTilt);

    // --- gimbaled sensor pod aligned with the vision cone axis (+Z tilted) ----
    const gimbalMount = new THREE.Group();
    gimbalMount.position.set(0, -0.34, 0.42);
    this.group.add(gimbalMount);
    const yokeBar = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.16), darkMetal);
    yokeBar.position.y = -0.12;
    gimbalMount.add(yokeBar);
    for (const sx of [-1, 1]) {
      const fork = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.32, 0.14), chrome);
      fork.position.set(sx * 0.3, -0.26, 0);
      gimbalMount.add(fork);
    }

    this.gimbal = new THREE.Group();
    this.gimbal.position.set(0, -0.3, 0);
    this.gimbal.rotation.x = AXIS_TILT;
    gimbalMount.add(this.gimbal);

    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.27, 20, 16),
      new THREE.MeshStandardMaterial({ color: 0x283547, roughness: 0.22, metalness: 0.8 }),
    );
    ball.castShadow = true;
    this.gimbal.add(ball);
    const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.09, 24), chrome);
    bezel.rotation.x = Math.PI / 2;
    bezel.position.set(0, 0, 0.23);
    this.gimbal.add(bezel);
    const lensHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.04, 24), darkMetal);
    lensHousing.rotation.x = Math.PI / 2;
    lensHousing.position.set(0, 0, 0.275);
    this.gimbal.add(lensHousing);
    this.eyeMat = new THREE.MeshBasicMaterial({ color: 0xffd080 });
    const eye = new THREE.Mesh(new THREE.CircleGeometry(0.125, 24), this.eyeMat);
    eye.position.set(0, 0, 0.297);
    this.gimbal.add(eye);
    this.irisMat = new THREE.MeshBasicMaterial({ color: 0xffe6b0 });
    const iris = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.012, 8, 28), this.irisMat);
    iris.position.set(0, 0, 0.3);
    this.gimbal.add(iris);

    this.eyeGlow = glowSpriteMat(0xffc86b, 2.4, 0.75);
    this.eyeGlow.position.set(0, 0, 0.36);
    this.gimbal.add(this.eyeGlow);

    // white belly strobe + glow
    this.strobe = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
    );
    this.strobe.position.set(0, -0.32, -0.72);
    this.group.add(this.strobe);
    this.strobeGlow = glowSpriteMat(0xdff2ff, 1.6, 0.9);
    this.strobeGlow.position.copy(this.strobe.position);
    this.group.add(this.strobeGlow);

    // --- volumetric vision cone (opens along gimbal local +Z = cone axis) -----
    const { mesh: coneMesh, mat: coneMat } = makeBeamMesh(CONE_GEO_LEN, HALF_ANGLE, 0xffcf70, 0.44, 32);
    coneMesh.position.set(0, 0, 0.3);
    this.gimbal.add(coneMesh);
    this.cone = coneMesh;
    this.coneMat = coneMat;
    mergeDirectMeshes(this.gimbal);

    // --- ground scan pool with tech rings (world space) -----------------------
    this.groundPoolMat = new THREE.MeshBasicMaterial({
      map: scanPoolTexture(), color: 0xffcf70, transparent: true, opacity: 0.45,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    const poolGeo = new THREE.CircleGeometry(1, 32);
    poolGeo.rotateX(-Math.PI / 2);
    this.groundPool = new THREE.Mesh(poolGeo, this.groundPoolMat);
    this.groundPool.position.y = 0.08;
    this.groundPool.visible = false;
  }

  get sensorPos(): THREE.Vector3 {
    return this.group.position;
  }

  get groundPoolMesh(): THREE.Mesh {
    return this.groundPool;
  }

  visibilityOf(p: THREE.Vector3): number {
    if (this.state === 'disabled') return 0;
    const to = p.clone().sub(this.group.position);
    const dist = to.length();
    if (dist > RANGE) return 0;
    to.normalize();
    const axis = this.axis.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), this.heading);
    const cos = to.dot(axis);
    const ang = Math.acos(THREE.MathUtils.clamp(cos, -1, 1));
    if (ang > HALF_ANGLE) return 0;
    const angFactor = 1 - ang / HALF_ANGLE;
    const distFactor = 1 - dist / RANGE;
    return 0.35 + 0.65 * angFactor * (0.4 + 0.6 * distFactor);
  }

  hitByEMP(duration: number) {
    if (this.state === 'disabled') return;
    this.state = 'disabled';
    this.disabledTimer = duration;
    this.spark = 1;
    this.eyeMat.color.set(0x222222);
    this.irisMat.color.set(0x222222);
    this.eyeGlow.visible = false;
    this.cone.visible = false;
    this.groundPool.visible = false;
    for (const g of this.navGlows) g.visible = false;
  }

  setAlertVisual(level: 'calm' | 'suspicious' | 'hunt') {
    if (this.state === 'disabled') return;
    if (level === 'hunt') {
      this.eyeMat.color.set(0xff2e1e);
      this.irisMat.color.set(0xffb0a0);
      this.setConeColor(0xff3322, 0.85);
      this.glowColor(0xff3322, 0.95, 0.45);
    } else if (level === 'suspicious') {
      this.eyeMat.color.set(0xffb330);
      this.irisMat.color.set(0xffe29a);
      this.setConeColor(0xffb330, 0.74);
      this.glowColor(0xffb330, 0.85, 0.4);
    } else {
      this.eyeMat.color.set(0xffd27a);
      this.irisMat.color.set(0xfff0cc);
      this.setConeColor(0xffcf70, 0.78);
      this.glowColor(0xffd080, 0.8, 0.5);
    }
  }

  private setConeColor(hex: number, opacity: number) {
    (this.coneMat.uniforms.uColor.value as THREE.Color).set(hex);
    this.coneMat.uniforms.uOpacity.value = opacity;
  }

  private glowColor(hex: number, glowOpacity: number, poolOpacity: number) {
    (this.eyeGlow.material as THREE.SpriteMaterial).color.set(hex);
    (this.eyeGlow.material as THREE.SpriteMaterial).opacity = glowOpacity;
    this.groundPoolMat.color.set(hex);
    this.groundPoolMat.opacity = poolOpacity;
  }

  update(dt: number, time: number, playerPos: THREE.Vector3, hasLOS: boolean, colliders?: AABB[]) {
    // rotor spin
    const rotorSpeed = this.state === 'disabled' ? 2 : 38;
    for (const r of this.rotors) r.rotation.y += rotorSpeed * dt;
    // white tail strobe blink
    const strobeOn = this.state !== 'disabled' && ((time * 1.7 + this.bobPhase) % 1) < 0.12;
    this.strobe.visible = strobeOn;
    this.strobeGlow.visible = strobeOn;

    if (this.state === 'disabled') {
      this.disabledTimer -= dt;
      const floorY = 0.85;
      this.group.position.y = Math.max(floorY, this.group.position.y - 9 * dt);
      this.bodyTilt.rotation.z = THREE.MathUtils.damp(this.bodyTilt.rotation.z, 0.45, 4, dt);
      this.bodyTilt.rotation.x = THREE.MathUtils.damp(this.bodyTilt.rotation.x, 0.3, 4, dt);
      this.gimbal.rotation.x = THREE.MathUtils.damp(this.gimbal.rotation.x, 0.2, 3, dt);
      this.spark = Math.random() < dt * 8 ? 1 : 0;
      if (this.disabledTimer <= 0) {
        this.state = 'patrol';
        this.eyeGlow.visible = true;
        this.cone.visible = true;
        this.gimbal.rotation.x = AXIS_TILT;
        this.bodyTilt.rotation.set(0, 0, 0);
        for (const g of this.navGlows) g.visible = true;
        this.setAlertVisual('calm');
      }
      return;
    }

    // altitude bob
    const bob = Math.sin(time * 2.1 + this.bobPhase) * 0.22;
    const targetY = this.altitude + bob;
    this.group.position.y = THREE.MathUtils.damp(this.group.position.y, targetY, 3, dt);

    if (this.state === 'hunt') {
      if (hasLOS) this.lastKnown.copy(playerPos);
      const to = this.lastKnown.clone().sub(this.group.position);
      to.y = 0;
      const d = to.length();
      const speed = this.baseSpeed * 1.6 * this.speedMul;
      if (d > 1.2) {
        to.normalize().multiplyScalar(Math.min(speed * dt, d));
        this.group.position.add(to);
        this.desiredHeading = Math.atan2(to.x, to.z);
      }
    } else if (this.state === 'suspicious') {
      this.suspicion -= dt;
      const to = this.lastKnown.clone().sub(this.group.position);
      if (to.lengthSq() > 0.5) this.desiredHeading = Math.atan2(to.x, to.z);
      if (this.suspicion <= 0) this.state = 'patrol';
    } else {
      const wp = this.waypoints[this.wpIndex];
      const to = wp.clone().sub(this.group.position);
      to.y = 0;
      const d = to.length();
      const speed = this.baseSpeed * this.speedMul;
      if (d < 1.5) {
        this.wpIndex = (this.wpIndex + 1) % this.waypoints.length;
      } else {
        to.normalize().multiplyScalar(Math.min(speed * dt, d));
        this.group.position.add(to);
        this.desiredHeading = Math.atan2(to.x, to.z);
      }
    }

    // smooth turn
    let dh = this.desiredHeading - this.heading;
    while (dh > Math.PI) dh -= Math.PI * 2;
    while (dh < -Math.PI) dh += Math.PI * 2;
    this.heading += dh * (1 - Math.exp(-6 * dt));
    this.group.rotation.y = this.heading;
    this.bodyTilt.rotation.z = THREE.MathUtils.damp(this.bodyTilt.rotation.z, -dh * 0.65, 5, dt);
    this.bodyTilt.rotation.x = THREE.MathUtils.damp(this.bodyTilt.rotation.x, this.state === 'hunt' ? 0.14 : 0.05, 5, dt);

    // cone length & ground scan pool terminate on real surfaces (snow or roofs)
    this.group.updateMatrixWorld(true);
    const origin = new THREE.Vector3();
    this.cone.getWorldPosition(origin);
    const axisW = this.axis.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), this.heading);
    const hitT = beamHitDistance(origin, axisW, RANGE, colliders);
    this.cone.scale.setScalar(THREE.MathUtils.clamp(hitT, 1.0, RANGE));

    const hitPoint = origin.clone().addScaledVector(axisW, hitT);
    this.groundPool.visible = true;
    this.groundPool.position.set(hitPoint.x, hitPoint.y + 0.06, hitPoint.z);
    const radius = Math.max(1.2, Math.tan(HALF_ANGLE) * Math.min(hitT, RANGE));
    this.groundPool.scale.set(radius, 1, radius * 1.1);
    this.groundPool.rotation.y = this.heading;
    // slowly spin pool rings via texture offset-free rotation (world rotation fine)
    
  }

  investigate(p: THREE.Vector3, holdTime = 3.5) {
    if (this.state === 'disabled' || this.state === 'hunt') return;
    this.state = 'suspicious';
    this.lastKnown.copy(p);
    this.suspicion = holdTime;
  }

  reset() {
    this.group.position.copy(this.waypoints[0]);
    this.wpIndex = 0;
    this.state = 'patrol';
    this.disabledTimer = 0;
    this.suspicion = 0;
    this.spark = 0;
    this.heading = this.desiredHeading = this.initialHeading;
    this.group.rotation.set(0, this.heading, 0);
    this.bodyTilt.rotation.set(0, 0, 0);
    this.gimbal.rotation.x = AXIS_TILT;
    this.eyeGlow.visible = true;
    this.cone.visible = true;
    for (const g of this.navGlows) g.visible = true;
    this.setAlertVisual('calm');
  }
}

// ---------------------------------------------------------------------------
// Fleet manager: activates more drones as phases escalate.
// ---------------------------------------------------------------------------

export const DRONE_SPECS: DroneSpec[] = [
  // D0 patrols the central lane ahead of spawn so opening view shows it clearly.
  { altitude: 5.4, waypoints: [[-6, 27], [8, 24], [6, 16], [-6, 20]] },
  { altitude: 7.5, waypoints: [[34, 36], [54, 20], [54, -24], [34, -38]] },
  { altitude: 6.5, waypoints: [[0, 22], [-14, -4], [12, -34], [22, -4]] },
  { altitude: 8,   waypoints: [[-28, -68], [28, -68], [28, -48], [-28, -48]] },
];

export class DroneFleet {
  readonly drones: Drone[] = [];
  activeCount = 2;

  constructor(scene: THREE.Scene) {
    for (const spec of DRONE_SPECS) {
      const d = new Drone(spec);
      this.drones.push(d);
      scene.add(d.group);
      scene.add(d.groundPoolMesh);
    }
    this.setActive(2);
  }

  setActive(n: number) {
    this.activeCount = n;
    this.drones.forEach((d, i) => {
      d.group.visible = i < n;
      d.groundPoolMesh.visible = false;
    });
  }

  get active(): Drone[] {
    return this.drones.slice(0, this.activeCount);
  }

  resetAll() {
    for (const d of this.drones) d.reset();
    this.setActive(2);
  }
}

// ---------------------------------------------------------------------------
// Line-of-sight helper shared by drones + searchlights: 2D segment vs AABBs.
// ---------------------------------------------------------------------------

export function losBlocked(ax: number, az: number, bx: number, bz: number, colliders: AABB[]): boolean {
  for (const c of colliders) {
    if (c.height < 2.5) continue;
    const dx = bx - ax, dz = bz - az;
    let t0 = 0, t1 = 1;
    let ok = true;
    for (const [p, d, mn, mx] of [[ax, dx, c.minX, c.maxX], [az, dz, c.minZ, c.maxZ]] as const) {
      if (Math.abs(d) < 1e-9) {
        if (p < mn || p > mx) { ok = false; break; }
      } else {
        let tA = (mn - p) / d, tB = (mx - p) / d;
        if (tA > tB) [tA, tB] = [tB, tA];
        t0 = Math.max(t0, tA);
        t1 = Math.min(t1, tB);
        if (t0 > t1) { ok = false; break; }
      }
    }
    if (ok && t0 < 1 && t1 > 0) return true;
  }
  return false;
}
