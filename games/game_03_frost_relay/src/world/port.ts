import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { WORLD, AABB } from '../types';
import {
  containerSideSet, containerDoorSet, concreteTexture, metalTexture,
  asphaltTexture, hazardTexture, paintedSteelSet, softDotTexture,
} from './textures';
import { GeoBatch, mergeDirectMeshes } from './kit';

// ---------------------------------------------------------------------------
// Industrial port: ISO container yard with corner castings, 3D frame rails,
// locking-bar door ends & snow-capped roofs; detailed gantry cranes (A-frame
// lattice legs, bogie wheels on rails, twin truss girders, railed catwalks,
// operator cabin, 4-cable hoist + spreader with twistlocks, suspended cargo);
// warehouse, perimeter fence, floodlight masts with volumetric cones, pier + boat.
// Also owns the static collider set for movement & line-of-sight checks.
// ---------------------------------------------------------------------------

export interface ContainerSpec { x: number; z: number; rot: number; stacked: boolean; }

const CONTAINER_COLORS: Array<[string, string]> = [
  ['#a63e2c', 'rgba(72,28,16,1)'],    // rust red
  ['#2f6e99', 'rgba(20,38,52,1)'],    // sea blue
  ['#738a42', 'rgba(48,56,22,1)'],    // army green
  ['#bf8b32', 'rgba(78,52,18,1)'],    // ochre
  ['#647282', 'rgba(30,34,42,1)'],    // gunmetal
];

export class Port {
  readonly group = new THREE.Group();
  readonly colliders: AABB[] = [];
  readonly containerRects: Array<{ x: number; z: number; w: number; d: number }> = [];
  readonly boatPos = new THREE.Vector3(8, 0, WORLD.dockZ - 7);
  readonly spawnPos = new THREE.Vector3(0, 0, 48);
  readonly dockGateX = 8;
  private boatBeacon!: THREE.Mesh;
  private boatBeaconLight!: THREE.PointLight;
  private boatGroup!: THREE.Group;
  escaped = false;
  departing = false;
  departSpeed = 0;
  private time = 0;

  // cached container materials + frame template (avoids regenerating 80 canvases)
  private containerMats: (THREE.Material | null)[] = [];
  private frameGeoTemplate: THREE.BufferGeometry | null = null;
  private frameMat = new THREE.MeshStandardMaterial({ color: 0x2b333e, roughness: 0.52, metalness: 0.75 });
  private snowMat = new THREE.MeshStandardMaterial({ color: 0xe8f0fa, roughness: 0.9, metalness: 0.02 });

  constructor(scene: THREE.Scene) {
    this.buildGround();
    this.buildContainers();
    this.buildWarehouse();
    this.buildCranes();
    this.buildFence();
    this.buildFloodlights();
    this.buildPierAndBoat();
    scene.add(this.group);
  }

  // -------------------------------------------------------------- ground ---
  private buildGround() {
    const tex = asphaltTexture();
    tex.repeat.set(6, 2);
    const apron = new THREE.Mesh(
      new THREE.PlaneGeometry(160, 18),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.78 }),
    );
    apron.rotation.x = -Math.PI / 2;
    apron.position.set(0, 0.02, WORLD.dockZ + 6);
    apron.receiveShadow = true;
    this.group.add(apron);
  }

  // ---------------------------------------------------------- containers ---
  private containerGeo: THREE.BoxGeometry | null = null;

  /** Single-UV-atlas box so each color renders all its containers in 1 InstancedMesh. */
  private getContainerGeo(): THREE.BoxGeometry {
    if (this.containerGeo) return this.containerGeo;
    const g = new THREE.BoxGeometry(12, 3, 2.8);
    g.translate(0, 1.5, 0);
    // faces: 0:+x door, 1:-x door, 2:+y roof, 3:-y under, 4:+z side, 5:-z side
    const rects: Array<[number, number, number, number]> = [
      [0, 0, 0.25, 0.5], [0, 0, 0.25, 0.5],
      [0.5, 0, 1, 0.5], [0.25, 0, 0.5, 0.5],
      [0, 0.5, 1, 1], [0, 0.5, 1, 1],
    ];
    const uv = g.attributes.uv as THREE.BufferAttribute;
    for (let f = 0; f < 6; f++) {
      const [u0, v0, u1, v1] = rects[f];
      for (let i = 0; i < 4; i++) {
        const k = f * 4 + i;
        const u = uv.getX(k), v = uv.getY(k);
        uv.setXY(k, u0 + u * (u1 - u0), v0 + v * (v1 - v0));
      }
    }
    uv.needsUpdate = true;
    this.containerGeo = g;
    return g;
  }

  private getContainerMats(idx: number): THREE.Material {
    if (this.containerMats[idx]) return this.containerMats[idx]!;
    const [base, rust] = CONTAINER_COLORS[idx];
    const code = `FR-${4820 + idx * 137}`;
    const side = containerSideSet(base, rust, code);
    const door = containerDoorSet(base, rust, code);
    const drawLayer = (srcSide: HTMLCanvasElement, srcDoor: HTMLCanvasElement, isColor: boolean) => {
      const c = document.createElement('canvas');
      c.width = 1024; c.height = 512;
      const ctx = c.getContext('2d')!;
      ctx.drawImage(srcSide, 0, 0, 1024, 256);
      ctx.drawImage(srcDoor, 0, 256, 256, 256);
      // roof section (512..1024, 256..512): corrugated roof ribs + snow dust
      ctx.fillStyle = isColor ? base : '#808080';
      ctx.fillRect(512, 256, 512, 256);
      for (let x = 512; x < 1024; x += 20) {
        ctx.fillStyle = isColor ? 'rgba(0,0,0,0.22)' : '#484848';
        ctx.fillRect(x, 256, 5, 256);
        ctx.fillStyle = isColor ? 'rgba(255,255,255,0.09)' : '#c8c8c8';
        ctx.fillRect(x + 5, 256, 4, 256);
      }
      // underbelly dark patch (256..512)
      ctx.fillStyle = isColor ? '#181e26' : '#404040';
      ctx.fillRect(256, 256, 256, 256);
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 4;
      if (isColor) t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };
    const map = drawLayer(side.map.image as HTMLCanvasElement, door.map.image as HTMLCanvasElement, true);
    const bump = drawLayer(side.bumpMap.image as HTMLCanvasElement, door.bumpMap.image as HTMLCanvasElement, false);
    const rough = drawLayer(side.roughnessMap.image as HTMLCanvasElement, door.roughnessMap.image as HTMLCanvasElement, false);
    const mat = new THREE.MeshStandardMaterial({
      map, bumpMap: bump, bumpScale: 0.04, roughnessMap: rough, roughness: 0.68, metalness: 0.08,
    });
    this.containerMats[idx] = mat;
    return mat;
  }

  /** One ISO frame shell (corner castings + 4 posts + top/bottom side rails). */
  private getFrameTemplate(): THREE.BufferGeometry {
    if (this.frameGeoTemplate) return this.frameGeoTemplate;
    const parts: THREE.BufferGeometry[] = [];
    const pushBox = (w: number, h: number, d: number, x: number, y: number, z: number) => {
      const g = new THREE.BoxGeometry(w, h, d);
      g.translate(x, y, z);
      parts.push(g);
    };
    // 8 corner castings (protrude slightly)
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        for (const y of [0.14, 2.86]) {
          pushBox(0.36, 0.28, 0.28, sx * 5.92, y, sz * 1.3);
        }
        // 4 corner posts
        pushBox(0.22, 2.7, 0.22, sx * 5.9, 1.5, sz * 1.3);
      }
    }
    // side top & bottom rails + end threshold beams
    for (const sz of [-1, 1]) {
      pushBox(11.8, 0.16, 0.16, 0, 0.08, sz * 1.36);
      pushBox(11.8, 0.16, 0.16, 0, 2.92, sz * 1.36);
    }
    for (const sx of [-1, 1]) {
      pushBox(0.16, 0.16, 2.7, sx * 5.92, 0.08, 0);
      pushBox(0.16, 0.16, 2.7, sx * 5.92, 2.92, 0);
    }
    this.frameGeoTemplate = mergeGeometries(parts, false)!;
    parts.forEach((g) => g.dispose());
    return this.frameGeoTemplate;
  }

  private buildContainers() {
    const specs: ContainerSpec[] = [];
    const rows: Array<{ z: number; xs: number[]; skip?: number[] }> = [
      { z: 44, xs: [-58, -42, -26, -10, 6, 22, 42, 58], skip: [3, 4] },
      { z: 36, xs: [-50, -34, -18, 14, 30, 54], skip: [] },
      { z: 18, xs: [-62, -46, -14, 2, 26, 50, 62], skip: [2] },
      { z: 10, xs: [-30, 18, 38, 58], skip: [] },
      { z: -12, xs: [-56, -40, -24, 8, 24, 44, 60], skip: [3] },
      { z: -22, xs: [-14, 2, 40], skip: [] },
      { z: -44, xs: [-58, -26, -10, 22, 38, 58], skip: [1] },
      { z: -54, xs: [-42, 6, 46], skip: [] },
      { z: -70, xs: [-54, -34, -14, 26, 50], skip: [] },
    ];
    for (const row of rows) {
      row.xs.forEach((x, i) => {
        if (row.skip?.includes(i)) return;
        specs.push({ x, z: row.z, rot: 0, stacked: Math.random() < 0.35 });
      });
    }
    const perp: Array<[number, number]> = [
      [-34, 27], [14, 30], [-6, 3], [34, -2], [-48, -18], [20, -33],
      [-20, -52], [32, -62], [-38, -62], [56, 30],
    ];
    for (const [x, z] of perp) specs.push({ x, z, rot: Math.PI / 2, stacked: false });

    const capGeo = new THREE.BoxGeometry(12.12, 0.2, 2.9);
    const lumpGeo = new THREE.SphereGeometry(0.55, 10, 8);

    const matricesByColor: THREE.Matrix4[][] = CONTAINER_COLORS.map(() => []);
    const frameMatrices: THREE.Matrix4[] = [];
    const capMatrices: THREE.Matrix4[] = [];
    const lumpMatrices: THREE.Matrix4[] = [];
    const icicleMatrices: THREE.Matrix4[] = [];

    specs.forEach((s, idx) => {
      const colorIdx = (idx * 7 + Math.floor(Math.random() * 5)) % CONTAINER_COLORS.length;
      const placeBox = (baseY: number, yawJitter = 0, recordIcicles = false) => {
        const m = new THREE.Matrix4().compose(
          new THREE.Vector3(s.x, baseY, s.z),
          new THREE.Quaternion().setFromEuler(new THREE.Euler(0, s.rot + yawJitter, 0)),
          new THREE.Vector3(1, 1, 1),
        );
        matricesByColor[colorIdx].push(m);
        frameMatrices.push(m);
        if (recordIcicles) {
          for (let k = 0; k < 10; k++) {
            const along = -5.2 + k * 1.15 + (Math.random() - 0.5) * 0.3;
            const len = 0.25 + Math.random() * 0.45;
            const cs = Math.cos(s.rot), sn = Math.sin(s.rot);
            const across = 1.48;
            icicleMatrices.push(new THREE.Matrix4().compose(
              new THREE.Vector3(s.x + along * cs + across * sn, baseY + 3 - len * 0.5, s.z - along * sn + across * cs),
              new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI, 0, 0)),
              new THREE.Vector3(0.028, len, 0.028),
            ));
          }
        }
      };
      placeBox(0, 0, !s.stacked);
      let topY = 3;
      if (s.stacked) {
        placeBox(3, (Math.random() - 0.5) * 0.06, true);
        topY = 6;
      }
      const capM = new THREE.Matrix4().compose(
        new THREE.Vector3(s.x, topY + 0.08, s.z),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0, s.rot, 0)),
        new THREE.Vector3(1, 1, 1),
      );
      capMatrices.push(capM);
      for (let l = 0; l < 3; l++) {
        const along = (Math.random() - 0.5) * 10;
        const across = (Math.random() - 0.5) * 1.7;
        const cs = Math.cos(s.rot), sn = Math.sin(s.rot);
        const lm = new THREE.Matrix4().compose(
          new THREE.Vector3(s.x + along * cs + across * sn, topY + 0.16, s.z - along * sn + across * cs),
          new THREE.Quaternion().setFromEuler(new THREE.Euler(0, s.rot, 0)),
          new THREE.Vector3(1 + Math.random() * 1.8, 0.26 + Math.random() * 0.16, 0.7 + Math.random() * 0.6),
        );
        lumpMatrices.push(lm);
      }

      const w = s.rot === 0 ? 12 : 2.8;
      const d = s.rot === 0 ? 2.8 : 12;
      const h = s.stacked ? 6 : 3;
      this.colliders.push({ minX: s.x - w / 2, maxX: s.x + w / 2, minZ: s.z - d / 2, maxZ: s.z + d / 2, height: h });
      this.containerRects.push({ x: s.x, z: s.z, w, d });
    });

    const addIM = (geo: THREE.BufferGeometry, mat: THREE.Material, mats: THREE.Matrix4[], shadow = true, frustum = true) => {
      if (!mats.length) return;
      const im = new THREE.InstancedMesh(geo, mat, mats.length);
      mats.forEach((m, i) => im.setMatrixAt(i, m));
      im.instanceMatrix.needsUpdate = true;
      im.castShadow = shadow;
      im.receiveShadow = true;
      im.frustumCulled = frustum;
      this.group.add(im);
    };

    // 5 instanced draws for all container bodies; 4 more for frames, caps, lumps, icicles
    const cgeo = this.getContainerGeo();
    matricesByColor.forEach((mats, ci) => addIM(cgeo, this.getContainerMats(ci), mats, true, true));
    addIM(this.getFrameTemplate(), this.frameMat, frameMatrices, true, false);
    addIM(capGeo, this.snowMat, capMatrices, false, true);
    addIM(lumpGeo, this.snowMat, lumpMatrices, false, true);
    const iceGeo = new THREE.ConeGeometry(1, 1, 5);
    const iceMat = new THREE.MeshStandardMaterial({ color: 0xe6f3ff, emissive: 0x6d9fd0, emissiveIntensity: 0.55, roughness: 0.2, metalness: 0.05, transparent: true, opacity: 0.85 });
    addIM(iceGeo, iceMat, icicleMatrices, false, false);
  }

  // ----------------------------------------------------------- warehouse ---
  private buildWarehouse() {
    const tex = concreteTexture();
    tex.repeat.set(4, 1.5);
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(22, 9, 34), mat);
    body.position.set(-64, 4.5, 0);
    body.castShadow = true; body.receiveShadow = true;
    this.group.add(body);
    const roof = new THREE.Mesh(
      new THREE.CylinderGeometry(12.5, 12.5, 22.6, 3, 1),
      new THREE.MeshStandardMaterial({ color: 0x39424e, roughness: 0.85 }),
    );
    roof.rotation.z = Math.PI / 2;
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1, 1, 0.5);
    roof.position.set(-64, 9.6, 0);
    roof.castShadow = true;
    this.group.add(roof);
    const door = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 5),
      new THREE.MeshStandardMaterial({ color: 0x223040, emissive: 0x3a5a7a, emissiveIntensity: 0.7 }),
    );
    door.position.set(-52.9, 2.5, 0);
    door.rotation.y = Math.PI / 2;
    this.group.add(door);

    // roof ventilation turbines + loading dock awning detail
    const steel = new THREE.MeshStandardMaterial({ map: metalTexture(), roughness: 0.5, metalness: 0.7 });
    const batch = new GeoBatch();
    for (const vz of [-10, -3, 4, 11]) {
      batch.box('steel', steel, 1.4, 1.2, 1.4, -64, 12.4, vz);
      batch.box('snowCap', this.snowMat, 1.5, 0.12, 1.5, -64, 13.05, vz, 0, 0, 0, false);
    }
    // dock canopy lip on east face
    batch.box('steel', steel, 2.6, 0.22, 26, -51.8, 5.6, 0);
    for (let z = -12; z <= 12; z += 4) {
      batch.strut('steel', steel, new THREE.Vector3(-53, 6.6, z), new THREE.Vector3(-50.7, 5.65, z), 0.08, false);
    }
    batch.build(this.group, 'wh_');
    this.colliders.push({ minX: -75, maxX: -53, minZ: -17, maxZ: 17, height: 9 });
  }

  // --------------------------------------------------------------- cranes ---
  private buildCranes() {
    // safety-orange structural steel with rivet/panel texture + hazard bands
    const craneSteelSet = paintedSteelSet('#c95328');
    const cranePaint = new THREE.MeshStandardMaterial({
      map: craneSteelSet.map, bumpMap: craneSteelSet.bumpMap, bumpScale: 0.02,
      roughnessMap: craneSteelSet.roughnessMap, roughness: 0.48, metalness: 0.55,
    });
    const darkSteel = new THREE.MeshStandardMaterial({ map: metalTexture(), roughness: 0.45, metalness: 0.8 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xb8c6d4, roughness: 0.25, metalness: 0.95 });
    const hazard = new THREE.MeshStandardMaterial({ map: hazardTexture(), roughness: 0.6, metalness: 0.2 });
    const concrete = new THREE.MeshStandardMaterial({ color: 0x5c6672, roughness: 0.9 });
    const cabWhite = new THREE.MeshStandardMaterial({ color: 0xd9e2ec, roughness: 0.45, metalness: 0.3 });
    const cabGlass = new THREE.MeshStandardMaterial({
      color: 0x1a2c3a, emissive: 0xffd59a, emissiveIntensity: 0.85, roughness: 0.12, metalness: 0.6,
    });
    const cableMat = new THREE.MeshStandardMaterial({ color: 0x161c24, roughness: 0.4, metalness: 0.85 });
    const spreaderMat = new THREE.MeshStandardMaterial({ color: 0xe2b02a, roughness: 0.5, metalness: 0.45 });

    const warnTex = softDotTexture();

    for (const [ci, cz] of [-58, 14].entries()) {
      const crane = new THREE.Group();
      const batch = new GeoBatch();
      const spanX = 46;               // leg x positions ±46
      const legZ = 6;                 // rail z offset ±6

      // ---- ground rails + concrete sleepers + bogie trucks -----------------
      for (const sz of [-1, 1]) {
        const rz = sz * legZ;
        batch.box('dark', darkSteel, 122, 0.22, 0.22, 0, 0.11, rz, 0, 0, 0, false);
        for (let x = -60; x <= 60; x += 3) {
          batch.box('concrete', concrete, 0.8, 0.08, 1.1, x, 0.04, rz, 0, 0, 0, false);
        }
      }

      // ---- 4 A-frame lattice legs with cross-bracing + bogies --------------
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const bx = sx * spanX, bz = sz * legZ;
          // bogie truck box + 4 steel wheels on the rail
          batch.box('dark', darkSteel, 4.4, 0.85, 1.6, bx, 0.78, bz);
          batch.box('hazard', hazard, 4.46, 0.22, 1.66, bx, 1.0, bz, 0, 0, 0, false);
          for (const wx of [-1.5, -0.5, 0.5, 1.5]) {
            const wheelPos = new THREE.Vector3(bx + wx, 0.45, bz);
            // cylinder oriented along Z: rotate around X by PI/2
            const wg = new THREE.CylinderGeometry(0.42, 0.42, 0.22, 14);
            wg.rotateX(Math.PI / 2);
            wg.translate(wheelPos.x, wheelPos.y, wheelPos.z);
            batch.add('chrome', chrome, wg);
            wg.dispose();
          }

          // tapered leg chord corners: base (±0.95 x, ±0.7 z) -> top pulled slightly inward
          const topX = sx * (spanX - 2.2);
          const chordOffset = (y: number) => THREE.MathUtils.lerp(0.85, 0.58, y / 23);
          const legPt = (cx: number, cz2: number, y: number) => {
            const cxPos = THREE.MathUtils.lerp(bx, topX, (y - 1.2) / (23 - 1.2));
            return new THREE.Vector3(cxPos + cx * chordOffset(y), y, bz + cz2 * 0.72);
          };
          const legSigns = [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const;
          for (let c = 0; c < 4; c++) {
            const [lx, lz] = legSigns[c];
            const [nx, nz] = legSigns[(c + 1) % 4];
            batch.strut('paint', cranePaint, legPt(lx, lz, 1.2), legPt(lx, lz, 22.6), 0.22, false);
            // cross bracing per level
            for (let lv = 0; lv < 7; lv++) {
              const y0 = 1.4 + lv * 3.0, y1 = y0 + 3.0;
              batch.strut('paint', cranePaint, legPt(lx, lz, y0), legPt(nx, nz, y0), 0.11, false);
              batch.strut('paint', cranePaint, legPt(lx, lz, y0), legPt(nx, nz, y1), 0.09, false);
            }
          }
          // caged ladder & conduit up leg (vertical detail lines)
          batch.strut('dark', darkSteel, new THREE.Vector3(bx - 0.95, 1.3, bz), new THREE.Vector3(topX - 0.75, 22, bz), 0.09, true, false);
        }

        // portal cross-tie between the two legs on each side (z=-6..+6) at y=4 and y=21.5
        for (const y of [4.2, 21.4]) {
          batch.box('paint', cranePaint, 1.2, 1.0, 13, sx * (spanX - (y / 22.6) * 2.2), y, 0);
        }
        // diagonal knee braces across portal opening top corners
        for (const sz of [-1, 1]) {
          batch.strut('paint', cranePaint,
            new THREE.Vector3(sx * (spanX - 0.5), 16, sz * 5.8),
            new THREE.Vector3(sx * (spanX - 1.6), 21.2, sz * 2.5), 0.24, false);
        }
      }

      // ---- twin box girders + upper truss chords (overhanging boom) --------
      const girderZ = [-3.6, 3.6];
      const BOOM_HALF = 58;
      for (const gz of girderZ) {
        // main lower box girder
        batch.box('paint', cranePaint, BOOM_HALF * 2, 1.7, 1.35, 0, 23.2, gz);
        // top chord truss rail
        batch.box('paint', cranePaint, BOOM_HALF * 2, 0.45, 0.5, 0, 26.4, gz);
        // vertical posts + diagonal Warren truss web between girder & top chord
        for (let x = -BOOM_HALF; x < BOOM_HALF; x += 5.8) {
          batch.strut('paint', cranePaint, new THREE.Vector3(x, 23.8, gz), new THREE.Vector3(x, 26.3, gz), 0.18, false);
          const nx = Math.min(x + 5.8, BOOM_HALF);
          const flip = Math.round((x + BOOM_HALF) / 5.8) % 2 === 0;
          batch.strut('paint', cranePaint,
            new THREE.Vector3(flip ? x : nx, flip ? 23.9 : 26.2, gz),
            new THREE.Vector3(flip ? nx : x, flip ? 26.2 : 23.9, gz), 0.16, false);
        }
        // trolley running rails on top of girders
        batch.box('chrome', chrome, BOOM_HALF * 2 - 4, 0.14, 0.16, 0, 24.1, gz, 0, 0, 0, false);
      }
      // cross ties between twin girders
      for (let x = -54; x <= 54; x += 12) {
        batch.box('paint', cranePaint, 0.7, 0.7, 7.4, x, 23.2, 0);
      }
      // truss end portal frames above boom tips + hazard tips
      for (const sx of [-1, 1]) {
        batch.box('hazard', hazard, 1.2, 1.8, 7.6, sx * (BOOM_HALF - 0.4), 23.3, 0);
      }

      // ---- maintenance catwalk with railings along outer girder ------------
      const cwZ = 4.95;
      batch.box('dark', darkSteel, BOOM_HALF * 2 - 4, 0.08, 1.2, 0, 22.45, cwZ, 0, 0, 0, false);
      for (let x = -BOOM_HALF + 2; x <= BOOM_HALF - 2; x += 3) {
        batch.box('chrome', chrome, 0.05, 1.1, 0.05, x, 23.0, cwZ + 0.55, 0, 0, 0, false);
      }
      for (const ry of [22.95, 23.5]) {
        batch.box('chrome', chrome, BOOM_HALF * 2 - 4, 0.05, 0.05, 0, ry, cwZ + 0.55, 0, 0, 0, false);
      }

      // ---- operator cabin suspended below outer girder ---------------------
      const cabX = -28;
      const cabG = new THREE.Group();
      cabG.position.set(cabX, 19.4, 5.4);
      const cabBody = new THREE.Mesh(new RoundedBoxGeometry(3.2, 2.6, 2.5, 3, 0.14), cabWhite);
      cabBody.castShadow = true;
      cabG.add(cabBody);
      const cabRoof = new THREE.Mesh(new RoundedBoxGeometry(3.5, 0.18, 2.8, 2, 0.06), darkSteel);
      cabRoof.position.y = 1.38;
      cabG.add(cabRoof);
      // panoramic tilted glass windows (front, bottom, sides)
      const frontWin = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.6), cabGlass);
      frontWin.position.set(0, -0.1, 1.26);
      cabG.add(frontWin);
      const sideWinL = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.5), cabGlass);
      sideWinL.position.set(-1.61, -0.05, 0);
      sideWinL.rotation.y = -Math.PI / 2;
      cabG.add(sideWinL);
      const sideWinR = sideWinL.clone();
      sideWinR.position.x = 1.61;
      sideWinR.rotation.y = Math.PI / 2;
      cabG.add(sideWinR);
      // window mullion bars
      for (const mx of [-0.7, 0, 0.7]) {
        const mull = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.7, 0.05), darkSteel);
        mull.position.set(mx, -0.1, 1.28);
        cabG.add(mull);
      }
      // cabin hanger struts to girder
      for (const hx of [-1.2, 1.2]) {
        batch.strut('dark', darkSteel, new THREE.Vector3(cabX + hx, 20.7, 5.0), new THREE.Vector3(cabX + hx, 22.5, 4.1), 0.14, false);
      }
      mergeDirectMeshes(cabG);
      crane.add(cabG);

      // ---- trolley + 4 hoist cables + detailed spreader --------------------
      const tx = ci === 0 ? -12 : 17;
      const spreadY = ci === 0 ? 11.5 : 12.8;
      const trolley = new THREE.Group();
      trolley.position.set(tx, 24.6, 0);
      const tFrame = new THREE.Mesh(new RoundedBoxGeometry(5.6, 1.0, 7.6, 2, 0.12), darkSteel);
      tFrame.castShadow = true;
      trolley.add(tFrame);
      for (const dz of [-1.8, 1.8]) {
        const winch = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 3.6, 18), cranePaint);
        winch.rotation.z = Math.PI / 2;
        winch.position.set(0, 0.8, dz);
        trolley.add(winch);
        for (let k = -4; k <= 4; k++) {
          const groove = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.025, 6, 20), darkSteel);
          groove.rotation.y = Math.PI / 2;
          groove.position.set(k * 0.36, 0.8, dz);
          trolley.add(groove);
        }
      }
      mergeDirectMeshes(trolley);
      crane.add(trolley);

      // 4 vertical hoist cables from trolley down to spreader pulley block
      for (const dx of [-2.4, 2.4]) {
        for (const dz of [-1.25, 1.25]) {
          const len = 23.9 - spreadY;
          const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, len, 6), cableMat);
          cable.position.set(tx + dx * 0.8, spreadY + len / 2 + 0.2, dz);
          crane.add(cable);
        }
      }
      // spreader frame with twistlock end beams & flipper guides
      const spread = new THREE.Group();
      spread.position.set(tx, spreadY, 0);
      const spMain = new THREE.Mesh(new RoundedBoxGeometry(11.8, 0.6, 2.2, 2, 0.08), spreaderMat);
      spMain.castShadow = true;
      spread.add(spMain);
      for (const sx of [-1, 1]) {
        const endBeam = new THREE.Mesh(new RoundedBoxGeometry(0.7, 0.85, 2.6, 2, 0.08), spreaderMat);
        endBeam.position.set(sx * 5.65, -0.05, 0);
        spread.add(endBeam);
        for (const sz of [-1, 1]) {
          // angled corner flippers
          const flip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.1, 0.75), spreaderMat);
          flip.position.set(sx * 6.05, -0.75, sz * 1.2);
          flip.rotation.z = sx * 0.32;
          spread.add(flip);
          // twistlock pin
          const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.35, 8), chrome);
          pin.position.set(sx * 5.65, -0.55, sz * 1.05);
          spread.add(pin);
        }
      }
      mergeDirectMeshes(spread);
      crane.add(spread);

      // crane 2 carries a suspended container mid-air on its spreader
      if (ci === 1) {
        const hangGeo = this.getContainerGeo().clone();
        hangGeo.translate(0, -1.5, 0); // center vertically for spreader hang
        const hang = new THREE.Mesh(
          hangGeo,
          this.getContainerMats(1),
        );
        hang.position.set(tx, spreadY - 1.95, 0);
        hang.castShadow = true;
        crane.add(hang);
        const hangSnow = new THREE.Mesh(new THREE.BoxGeometry(12.05, 0.14, 2.85), this.snowMat);
        hangSnow.position.set(tx, spreadY - 0.42, 0);
        crane.add(hangSnow);
      }

      batch.build(crane, `crane${ci}_`);

      // ---- aviation warning beacons + glow sprites on boom tips -----------
      for (const lx of [-BOOM_HALF + 0.5, BOOM_HALF - 0.5]) {
        const warn = new THREE.Mesh(
          new THREE.SphereGeometry(0.32, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0xff2a3a }),
        );
        warn.position.set(lx, 27.0, 0);
        crane.add(warn);
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({
          map: warnTex, color: 0xff2a3a, transparent: true, opacity: 0.8,
          blending: THREE.AdditiveBlending, depthWrite: false,
        }));
        glow.scale.setScalar(4.2);
        glow.position.copy(warn.position);
        crane.add(glow);
      }

      crane.position.z = cz;
      this.group.add(crane);

      // leg colliders (keep original footprint so gameplay cover is unchanged)
      for (const lx of [-46, 46]) {
        for (const lz of [-6, 6]) {
          this.colliders.push({ minX: lx - 1.1, maxX: lx + 1.1, minZ: cz + lz - 1.1, maxZ: cz + lz + 1.1, height: 22 });
        }
      }
    }
  }

  // ---------------------------------------------------------------- fence ---
  private buildFence() {
    const mat = new THREE.MeshStandardMaterial({ color: 0x323d4a, roughness: 0.65, metalness: 0.6 });
    const batch = new GeoBatch();
    const mkRun = (x0: number, z0: number, x1: number, z1: number) => {
      const len = Math.hypot(x1 - x0, z1 - z0);
      const ang = -Math.atan2(z1 - z0, x1 - x0);
      batch.box('fence', mat, len, 2.6, 0.14, (x0 + x1) / 2, 1.6, (z0 + z1) / 2, 0, ang, 0, false);
      const n = Math.floor(len / 6);
      for (let i = 0; i <= n; i++) {
        const t = i / Math.max(n, 1);
        batch.box('fence', mat, 0.2, 3.4, 0.2, x0 + (x1 - x0) * t, 1.7, z0 + (z1 - z0) * t, 0, 0, 0, false);
      }
    };
    const B = 76;
    const ZN = WORLD.dockZ + 12;
    mkRun(-B, 60, B, 60);
    mkRun(-B, 60, -B, ZN);
    mkRun(B, 60, B, ZN);
    mkRun(-B, ZN, this.dockGateX - 6, ZN);
    mkRun(this.dockGateX + 6, ZN, B, ZN);
    batch.build(this.group, 'fence_');
  }

  // ---------------------------------------------------------- floodlights ---
  private buildFloodlights() {
    const poleMat = new THREE.MeshStandardMaterial({ map: metalTexture(), roughness: 0.55, metalness: 0.65 });
    const housingMat = new THREE.MeshStandardMaterial({ color: 0x232d38, roughness: 0.4, metalness: 0.7 });
    const lensMat = new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffcf88, emissiveIntensity: 2.4, roughness: 0.2 });
    const glowMap = softDotTexture();
    const spots: Array<[number, number]> = [[-20, 46], [30, -20], [-44, -36], [14, -66]];
    for (const [x, z] of spots) {
      const g = new THREE.Group();
      const batch = new GeoBatch();
      batch.strut('pole', poleMat, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 11, 0), 0.24, true);
      batch.box('pole', poleMat, 3.6, 0.16, 0.24, 0, 10.8, 0); // crossbar
      batch.box('pole', poleMat, 0.9, 0.5, 0.9, 0, 0.25, 0);   // base cabinet
      // 4 individual floodlight fixtures on crossbar (lenses batched into 1 mesh)
      const lensBatch = new GeoBatch();
      for (const fx of [-1.35, -0.45, 0.45, 1.35]) {
        batch.box('housing', housingMat, 0.72, 0.52, 0.45, fx, 11.15, 0.12, 0.35, 0, 0);
        const lg = new THREE.PlaneGeometry(0.62, 0.42);
        const m4 = new THREE.Matrix4().compose(
          new THREE.Vector3(fx, 11.08, 0.36),
          new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.35, 0, 0)),
          new THREE.Vector3(1, 1, 1),
        );
        lensBatch.add('lens', lensMat, lg, m4, false, false);
        lg.dispose();
      }
      batch.build(g, 'fl_');
      lensBatch.build(g, 'flLens_');
      for (const fx of [-0.9, 0.9]) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({
          map: glowMap, color: 0xffdca0, transparent: true, opacity: 0.6,
          blending: THREE.AdditiveBlending, depthWrite: false,
        }));
        sp.scale.setScalar(4.0);
        sp.position.set(fx, 11.05, 0.45);
        g.add(sp);
      }
      // warm pool of light on the snow
      const glow = new THREE.Mesh(
        new THREE.CircleGeometry(8, 28),
        new THREE.MeshBasicMaterial({ map: glowMap, color: 0xffd9a0, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false }),
      );
      glow.rotation.x = -Math.PI / 2;
      glow.position.set(0, 0.06, -2);
      g.add(glow);
      g.position.set(x, 0, z);
      this.group.add(g);
      this.colliders.push({ minX: x - 0.3, maxX: x + 0.3, minZ: z - 0.3, maxZ: z + 0.3, height: 11 });
    }
  }

  // --------------------------------------------------------- pier + boat ---
  private buildPierAndBoat() {
    const wood = new THREE.MeshStandardMaterial({ color: 0x4a3d2e, roughness: 0.85 });
    const pier = new THREE.Mesh(new THREE.BoxGeometry(10, 1, 22), wood);
    pier.position.set(this.dockGateX, 0.2, WORLD.dockZ - 5);
    pier.castShadow = true; pier.receiveShadow = true;
    this.group.add(pier);
    const bolMat = new THREE.MeshStandardMaterial({ color: 0x1f262e, roughness: 0.5, metalness: 0.7 });
    for (const dx of [-4, 4]) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.9), bolMat);
      b.position.set(this.dockGateX + dx, 1.1, WORLD.dockZ - 14);
      this.group.add(b);
    }

    // --- escape boat ---------------------------------------------------------
    const boat = new THREE.Group();
    const hullMat = new THREE.MeshStandardMaterial({ color: 0x27384a, roughness: 0.55, metalness: 0.35 });
    const hull = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 1.6, 9, 8, 1), hullMat);
    hull.rotation.z = Math.PI / 2;
    hull.rotation.y = Math.PI / 2;
    hull.scale.set(1, 1, 0.62);
    hull.castShadow = true;
    boat.add(hull);
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.62, 3.4, 8), hullMat);
    bow.rotation.x = -Math.PI / 2;
    bow.scale.set(1, 0.62, 1);
    bow.position.set(0, 0, -6.2);
    boat.add(bow);
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 1.9, 3),
      new THREE.MeshStandardMaterial({ color: 0xdde6ee, roughness: 0.6 }),
    );
    cabin.position.set(0, 1.7, 0.8);
    cabin.castShadow = true;
    boat.add(cabin);
    const winMat = new THREE.MeshStandardMaterial({ color: 0x101820, emissive: 0x6fb7ff, emissiveIntensity: 0.9 });
    const win = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.7, 2.2), winMat);
    win.position.set(0, 2, 0.6);
    boat.add(win);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.6), hullMat);
    mast.position.set(0, 3.6, 0.8);
    boat.add(mast);
    this.boatBeacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xff2233 }),
    );
    this.boatBeacon.position.set(0, 5, 0.8);
    boat.add(this.boatBeacon);
    this.boatBeaconLight = new THREE.PointLight(0xff2233, 8, 26);
    this.boatBeaconLight.position.copy(this.boatBeacon.position);
    boat.add(this.boatBeaconLight);

    boat.position.set(this.boatPos.x, 0.35, this.boatPos.z);
    boat.rotation.y = 0;
    this.boatGroup = boat;
    this.group.add(boat);
  }

  get deckPos(): THREE.Vector3 {
    return new THREE.Vector3(
      this.boatGroup.position.x,
      this.boatGroup.position.y + 1.35,
      this.boatGroup.position.z - 1.6,
    );
  }

  get sternPos(): THREE.Vector3 {
    return new THREE.Vector3(
      this.boatGroup.position.x,
      0.1,
      this.boatGroup.position.z + 4.6,
    );
  }

  beginDeparture() {
    this.departing = true;
    this.departSpeed = 0;
  }

  setExtractionReady() {
    this.escaped = false;
    (this.boatBeacon.material as THREE.MeshBasicMaterial).color.set(0x33ff77);
    this.boatBeaconLight.color.set(0x33ff77);
  }

  reset() {
    this.escaped = false;
    this.departing = false;
    this.departSpeed = 0;
    this.boatGroup.position.set(this.boatPos.x, 0.35, this.boatPos.z);
    this.boatGroup.rotation.set(0, 0, 0);
    (this.boatBeacon.material as THREE.MeshBasicMaterial).color.set(0xff2233);
    this.boatBeaconLight.color.set(0xff2233);
  }

  update(dt: number) {
    this.time += dt;
    this.boatGroup.position.y = 0.35 + Math.sin(this.time * 1.3) * 0.14;
    this.boatGroup.rotation.z = Math.sin(this.time * 0.9) * 0.03;
    const pulse = 0.6 + Math.sin(this.time * 4) * 0.4;
    this.boatBeaconLight.intensity = 6 + pulse * 6;
    const s = 0.85 + pulse * 0.3;
    this.boatBeacon.scale.setScalar(s);
    if (this.departing) {
      this.departSpeed = Math.min(17, this.departSpeed + 4.5 * dt);
      this.boatGroup.position.z -= this.departSpeed * dt;
      this.boatGroup.position.x += Math.sin(this.time * 0.5) * 0.25 * dt * this.departSpeed * 0.1;
      this.boatGroup.rotation.z = Math.sin(this.time * 0.9) * 0.03 + this.departSpeed * 0.004;
      this.boatGroup.rotation.x = -this.departSpeed * 0.006;
    }
  }
}
