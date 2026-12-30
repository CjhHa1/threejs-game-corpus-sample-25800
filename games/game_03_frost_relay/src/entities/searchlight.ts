import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { AABB } from '../types';
import { metalTexture, softDotTexture, hazardTexture, paintedSteelSet } from '../world/textures';
import { GeoBatch, makeBeamMesh, beamHitDistance, mergeDirectMeshes } from '../world/kit';

// ---------------------------------------------------------------------------
// Searchlight mast: lattice tripod base, bolted concrete plinth, cable conduit,
// rotating drum housing on a trunnion yoke with cooling fins & lens flare. One
// shared optical axis (+Z inside `optics`) drives lamp mesh, SpotLight, soft
// volumetric shader cone, ground pool and detection — zero orientation drift.
// EMP disables it (head droops, light dies).
// ---------------------------------------------------------------------------

const RANGE = 32;
const HALF_ANGLE = 0.115;
const BEAM_TILT = 0.42;           // optical axis pitch below horizontal (rad)
const MAST_H = 9;
const CONE_GEO_LEN = 1;

export interface SearchlightSpec {
  x: number; z: number;
  baseYaw: number;      // center of sweep arc (yaw 0 = +Z south, PI/2 = +X east)
  arc: number;          // total sweep (rad)
  period: number;       // seconds per full sweep
  activeFromPhase: number;
}

export const SEARCHLIGHT_SPECS: SearchlightSpec[] = [
  // SL0 is staged in the central foreground so the opening shot shows a sweeping
  // volumetric beam + bright snow pool right ahead of the player.
  { x: -20, z: 18, baseYaw: 1.7, arc: 1.1, period: 11, activeFromPhase: 0 },
  { x: 26, z: 6, baseYaw: -1.25, arc: 1.2, period: 13, activeFromPhase: 0 },
  { x: -6, z: -62, baseYaw: Math.PI * 0.15, arc: Math.PI * 1.1, period: 9, activeFromPhase: 2 },
];

export class Searchlight {
  readonly group = new THREE.Group();
  readonly spec: SearchlightSpec;
  enabled = true;
  disabledTimer = 0;
  speedMul = 1;
  spark = 0;
  private t = 0;
  private head: THREE.Group;
  private optics: THREE.Group;
  private spot: THREE.SpotLight;
  private cone: THREE.Mesh;
  private coneMat: THREE.ShaderMaterial;
  private lampMat: THREE.MeshBasicMaterial;
  private flare: THREE.Sprite;
  readonly pool: THREE.Mesh;
  private poolMat: THREE.MeshBasicMaterial;
  private yaw = 0;

  constructor(spec: SearchlightSpec) {
    this.spec = spec;
    this.t = 0; // deterministic phase at start/reset so opening framing is stable

    const poleMat = new THREE.MeshStandardMaterial({ map: metalTexture(), roughness: 0.45, metalness: 0.75 });
    const steelSet = paintedSteelSet('#4b5868');
    const headMat = new THREE.MeshStandardMaterial({
      map: steelSet.map, bumpMap: steelSet.bumpMap, bumpScale: 0.02,
      roughness: 0.38, metalness: 0.65,
    });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xc5d2e0, roughness: 0.2, metalness: 0.95 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1b232d, roughness: 0.5, metalness: 0.7 });
    const hazardMat = new THREE.MeshStandardMaterial({ map: hazardTexture(), roughness: 0.6, metalness: 0.2 });
    const concrete = new THREE.MeshStandardMaterial({ color: 0x68727e, roughness: 0.9 });

    // --- static base & mast (merged) ----------------------------------------
    const batch = new GeoBatch();
    batch.box('concrete', concrete, 2.2, 0.42, 2.2, 0, 0.21, 0);
    // hazard collar band around plinth
    batch.box('hazard', hazardMat, 2.24, 0.16, 2.24, 0, 0.34, 0, 0, 0, 0, false);
    // anchor bolts
    for (const bx of [-0.85, 0.85]) {
      for (const bz of [-0.85, 0.85]) {
        batch.box('chrome', chrome, 0.14, 0.16, 0.14, bx, 0.48, bz);
      }
    }
    // main mast + tapered guy struts forming a tripod cradle
    batch.strut('pole', poleMat, new THREE.Vector3(0, 0.4, 0), new THREE.Vector3(0, MAST_H, 0), 0.3, true);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.5;
      const foot = new THREE.Vector3(Math.cos(a) * 1.35, 0.42, Math.sin(a) * 1.35);
      const top = new THREE.Vector3(Math.cos(a) * 0.2, MAST_H * 0.55, Math.sin(a) * 0.2);
      batch.strut('pole', poleMat, foot, top, 0.11, true);
      batch.box('dark', darkMetal, 0.32, 0.08, 0.32, foot.x, 0.44, foot.z);
    }
    // horizontal collar rings + maintenance rungs up the pole
    for (let i = 1; i <= 4; i++) {
      batch.strut('pole', poleMat, new THREE.Vector3(-0.32, i * 2, -0.32), new THREE.Vector3(0.32, i * 2, -0.32), 0.06, false);
    }
    // ladder rungs on the back (-Z)
    for (let y = 1.0; y < MAST_H - 0.4; y += 0.38) {
      batch.box('dark', darkMetal, 0.42, 0.035, 0.035, 0, y, -0.34, 0, 0, 0, false);
    }
    // cable conduit + junction box with indicator LED
    batch.strut('dark', darkMetal, new THREE.Vector3(0.34, 0.45, 0.1), new THREE.Vector3(0.31, MAST_H, 0.1), 0.05, true, false);
    batch.box('dark', darkMetal, 0.42, 0.6, 0.3, 0.46, 1.5, 0.1);
    batch.build(this.group, 'slMast_');

    // --- rotating yaw platform & yoke ---------------------------------------
    this.head = new THREE.Group();
    this.head.position.y = MAST_H + 0.12;
    mergeDirectMeshes(this.head);
    this.group.add(this.head);

    const slewRing = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.62, 0.22, 24), chrome);
    this.head.add(slewRing);
    const platform = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.14, 1.2, 2, 0.04), darkMetal);
    platform.position.y = 0.16;
    this.head.add(platform);
    // U-shaped trunnion yoke arms
    for (const sx of [-1, 1]) {
      const arm = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.95, 0.3, 2, 0.04), headMat);
      arm.position.set(sx * 0.82, 0.62, 0);
      arm.castShadow = true;
      this.head.add(arm);
      const trunnion = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.16, 16), chrome);
      trunnion.rotation.z = Math.PI / 2;
      trunnion.position.set(sx * 0.88, 1.0, 0);
      this.head.add(trunnion);
    }

    // --- optics group: local +Z is THE beam direction ------------------------
    this.optics = new THREE.Group();
    this.optics.position.set(0, 1.0, 0);
    this.optics.rotation.x = BEAM_TILT; // tilts +Z downward by BEAM_TILT
    this.head.add(this.optics);

    // cylindrical drum housing along Z (front at +Z)
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.74, 1.32, 28), headMat);
    drum.rotation.x = Math.PI / 2;
    drum.castShadow = true;
    this.optics.add(drum);
    // rear heat-sink fins
    for (let i = 0; i < 6; i++) {
      const fin = new THREE.Mesh(new THREE.TorusGeometry(0.69, 0.025, 8, 28), darkMetal);
      fin.position.z = -0.62 + i * 0.08;
      this.optics.add(fin);
    }
    // rear cap & lifting eye
    const rearCap = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.66, 0.12, 24), darkMetal);
    rearCap.rotation.x = Math.PI / 2;
    rearCap.position.z = -0.7;
    this.optics.add(rearCap);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 16, Math.PI), chrome);
    handle.position.set(0, 0.7, -0.25);
    this.optics.add(handle);

    // chrome front bezel + emissive lamp lens + inner reflector ring
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.67, 0.06, 12, 32), chrome);
    bezel.position.z = 0.67;
    this.optics.add(bezel);
    this.lampMat = new THREE.MeshBasicMaterial({ color: 0xfff4d6 });
    const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.62, 28), this.lampMat);
    lamp.position.z = 0.668;
    this.optics.add(lamp);
    // bright core hotspot disc slightly in front
    const core = new THREE.Mesh(new THREE.CircleGeometry(0.34, 20), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    core.position.z = 0.675;
    this.optics.add(core);

    // real spotlight from lens along +Z
    this.spot = new THREE.SpotLight(0xfff0c8, 520, RANGE + 14, HALF_ANGLE + 0.04, 0.45, 1.35);
    this.spot.position.set(0, 0, 0.75);
    this.spot.target.position.set(0, 0, 24);
    this.optics.add(this.spot);
    this.optics.add(this.spot.target);

    // soft volumetric beam cone sharing +Z axis
    const { mesh, mat } = makeBeamMesh(CONE_GEO_LEN, HALF_ANGLE, 0xffe8b8, 0.56, 32);
    mesh.position.z = 0.68;
    this.optics.add(mesh);
    this.cone = mesh;
    this.coneMat = mat;

    // large source lens flare sprite so beam origin blooms clearly from distance
    this.flare = new THREE.Sprite(new THREE.SpriteMaterial({
      map: softDotTexture(), color: 0xfff0cc, transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    this.flare.scale.setScalar(5.2);
    this.flare.position.set(0, 0, 0.9);
    this.optics.add(this.flare);

    // bright pool where the beam lands on snow or container roofs (world space)
    this.poolMat = new THREE.MeshBasicMaterial({
      map: softDotTexture(), color: 0xffe9bb, transparent: true, opacity: 0.58,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const poolGeo = new THREE.CircleGeometry(1, 28);
    poolGeo.rotateX(-Math.PI / 2);
    this.pool = new THREE.Mesh(poolGeo, this.poolMat);
    this.pool.position.set(spec.x, 0.09, spec.z);

    mergeDirectMeshes(this.optics);
    this.group.position.set(spec.x, 0, spec.z);
    this.update(0);
  }

  get active(): boolean {
    return this.enabled && this.disabledTimer <= 0;
  }

  radarInfo(): { x: number; z: number; yaw: number; active: boolean } {
    return { x: this.spec.x, z: this.spec.z, yaw: this.yaw, active: this.active };
  }

  /** Beam axis in world space (local +Z tilted by BEAM_TILT, yawed around Y). */
  private beamAxis(): THREE.Vector3 {
    const axis = new THREE.Vector3(0, -Math.sin(BEAM_TILT), Math.cos(BEAM_TILT));
    axis.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.yaw);
    return axis.normalize();
  }

  /** Optical origin at lamp front in world coordinates. */
  private beamOrigin(): THREE.Vector3 {
    const local = new THREE.Vector3(0, 1.0, 0.72);
    // apply BEAM_TILT inside head then yaw
    local.y = MAST_H + 0.12 + 1.0 - Math.sin(BEAM_TILT) * 0.72;
    local.z = Math.cos(BEAM_TILT) * 0.72;
    local.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.yaw);
    return local.add(new THREE.Vector3(this.spec.x, 0, this.spec.z));
  }

  visibilityOf(p: THREE.Vector3): number {
    if (!this.active) return 0;
    const origin = this.beamOrigin();
    const to = p.clone().sub(origin);
    const dist = to.length();
    if (dist > RANGE) return 0;
    to.normalize();
    const cos = to.dot(this.beamAxis());
    const ang = Math.acos(THREE.MathUtils.clamp(cos, -1, 1));
    if (ang > HALF_ANGLE) return 0;
    return 1 - ang / HALF_ANGLE;
  }

  private setLampOn(on: boolean) {
    this.lampMat.color.set(on ? 0xfff4d6 : 0x2a2f36);
    this.flare.visible = on;
    this.spot.intensity = on ? 520 : 0;
    this.spot.visible = on;
    this.cone.visible = on;
    this.pool.visible = on;
  }

  hitByEMP(duration: number) {
    if (this.disabledTimer > 0) return;
    this.disabledTimer = duration;
    this.spark = 1;
    this.setLampOn(false);
    this.head.rotation.x = 0.18; // droop of yaw housing mount
    this.optics.rotation.x = BEAM_TILT + 0.35;
  }

  reset() {
    this.disabledTimer = 0;
    this.spark = 0;
    this.t = 0;
    this.head.rotation.set(0, 0, 0);
    this.optics.rotation.x = BEAM_TILT;
    this.setLampOn(this.enabled);
  }

  update(dt: number, colliders?: AABB[]) {
    if (this.disabledTimer > 0) {
      this.disabledTimer -= dt;
      this.spark = Math.random() < dt * 8 ? 1 : 0;
      if (this.disabledTimer <= 0) {
        this.head.rotation.x = 0;
        this.optics.rotation.x = BEAM_TILT;
        this.setLampOn(this.enabled);
      }
      return;
    }
    if (!this.enabled) {
      this.setLampOn(false);
      return;
    }
    this.t += dt * this.speedMul;
    const s = Math.sin((this.t / this.spec.period) * Math.PI * 2);
    this.yaw = this.spec.baseYaw + s * this.spec.arc * 0.5;
    this.head.rotation.y = this.yaw;
    const shimmer = 0.92 + Math.sin(this.t * 5.3) * 0.08;
    this.coneMat.uniforms.uOpacity.value = 0.62 * shimmer;
    this.coneMat.uniforms.uTime.value = this.t;

    // ground / container-roof light pool at exact ray intersection
    const axis = this.beamAxis();
    const origin = this.beamOrigin();
    const tHit = beamHitDistance(origin, axis, RANGE, colliders);
    const r = Math.tan(HALF_ANGLE + 0.04) * tHit;
    this.pool.visible = true;
    const hit = origin.clone().addScaledVector(axis, tHit);
    this.pool.position.set(hit.x, hit.y + 0.07, hit.z);
    this.pool.scale.set(r, 1, r * 1.45);
    this.pool.rotation.y = Math.atan2(axis.x, axis.z);
    this.poolMat.opacity = 0.58 * shimmer;
    // terminate volumetric cone at the exact surface hit so it never buries underground
    this.cone.scale.setScalar(THREE.MathUtils.clamp(tHit, 1, RANGE + 4));
  }
}
