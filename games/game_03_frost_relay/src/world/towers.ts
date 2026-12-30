import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TowerInfo, AABB } from '../types';
import { metalTexture, consoleScreenTexture, hazardTexture, paintedSteelSet, softDotTexture } from './textures';
import { GeoBatch, makeBeamMesh, mergeDirectMeshes } from './kit';

// ---------------------------------------------------------------------------
// Signal relay towers: 4-leg tapered lattice mast with X-bracing on all faces,
// bolted concrete plinth + hazard skirt, parabolic dish arrays with feed horns
// (LatheGeometry dish profile), sector panel antennas, cable risers, microwave
// drum link, lightning rod & caged red aviation beacon. At the base: a detailed
// hack console (sloped desk, keypad, toggle LEDs, E-stop button, backlit tactical
// screen texture, cable bundle, cyan task light) + holographic uplink rings
// while hacking + soft volumetric red sky-beam objective marker.
// ---------------------------------------------------------------------------

const TOWER_POSITIONS: Array<[number, number]> = [
  [-46, -52],   // west, deep in the yard
  [54, -30],    // east mid-field
  [4, -18],     // center — most exposed
];
const MAST_H = 22;

interface TowerVisual {
  beacon: THREE.Mesh;
  beaconGlow: THREE.Sprite;
  beaconLight: THREE.PointLight;
  strips: THREE.MeshStandardMaterial[];
  shaft: THREE.Group;
  shaftMats: THREE.ShaderMaterial[];
  consoleScreen: THREE.MeshStandardMaterial;
  consoleGlow: THREE.SpriteMaterial;
  spillMat: THREE.MeshBasicMaterial;
  holo: THREE.Group;
  holoMat: THREE.MeshBasicMaterial;
  mast: THREE.Group;
}

export class RelayTowers {
  readonly group = new THREE.Group();
  readonly towers: TowerInfo[] = [];
  private visuals: TowerVisual[] = [];
  private time = 0;
  private consoleTex = consoleScreenTexture();

  constructor(scene: THREE.Scene, colliders: AABB[]) {
    const steelSet = paintedSteelSet('#8a99ab');
    const metal = new THREE.MeshStandardMaterial({
      map: steelSet.map, bumpMap: steelSet.bumpMap, bumpScale: 0.02,
      roughnessMap: steelSet.roughnessMap, roughness: 0.42, metalness: 0.78,
    });
    const darkSteel = new THREE.MeshStandardMaterial({ map: metalTexture(), color: 0x7a8898, roughness: 0.48, metalness: 0.8 });
    const dishWhite = new THREE.MeshStandardMaterial({ color: 0xd5dee8, roughness: 0.36, metalness: 0.35, side: THREE.DoubleSide });
    const panelMat = new THREE.MeshStandardMaterial({ color: 0xc3cedb, roughness: 0.4, metalness: 0.45 });
    const concrete = new THREE.MeshStandardMaterial({ color: 0x6d7885, roughness: 0.92, metalness: 0.05 });
    const hazard = new THREE.MeshStandardMaterial({ map: hazardTexture(), roughness: 0.62, metalness: 0.15 });
    const consoleShell = new THREE.MeshStandardMaterial({ color: 0x263240, roughness: 0.38, metalness: 0.65 });
    const rubberDark = new THREE.MeshStandardMaterial({ color: 0x151b22, roughness: 0.8, metalness: 0.2 });

    // paraboloid dish geometry (unit radius -> scaled per dish)
    const dishProfile: THREE.Vector2[] = [];
    for (let i = 0; i <= 8; i++) {
      const r = (i / 8) * 1.0;
      dishProfile.push(new THREE.Vector2(r, r * r * 0.32));
    }
    const dishGeo = new THREE.LatheGeometry(dishProfile, 24);
    // LatheGeometry rotates around Y: dish opens toward +Y. Rim circle at r=1,y=0.32.

    TOWER_POSITIONS.forEach(([x, z], id) => {
      const mast = new THREE.Group();
      const batch = new GeoBatch();

      // ---- foundation plinth, hazard skirt & gusseted leg shoes -------------
      batch.box('concrete', concrete, 4.2, 0.5, 4.2, 0, 0.25, 0);
      // hazard band as 4 thin strips around plinth (clean UV scale)
      for (const s of [-1, 1]) {
        batch.box('hazard', hazard, 4.24, 0.18, 0.05, 0, 0.36, s * 2.11, 0, 0, 0, false);
        batch.box('hazard', hazard, 0.05, 0.18, 4.24, s * 2.11, 0.36, 0, 0, 0, 0, false);
      }

      // ---- tapered 4-leg lattice with X-bracing on all 4 faces --------------
      const halfAt = (y: number) => THREE.MathUtils.lerp(1.22, 0.56, y / MAST_H);
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const;
      const pt = (ci: number, y: number) => {
        const [sx, sz] = corners[ci];
        const h = halfAt(y);
        return new THREE.Vector3(sx * h, y, sz * h);
      };
      // corner leg shoes
      for (let c = 0; c < 4; c++) {
        const p = pt(c, 0.5);
        batch.box('darkSteel', darkSteel, 0.48, 0.12, 0.48, p.x, 0.54, p.z);
        for (const bx of [-0.17, 0.17]) {
          batch.box('chrome', panelMat, 0.06, 0.14, 0.06, p.x + bx, 0.64, p.z + 0.16, 0, 0, 0, false);
        }
      }
      // 4 main tapered legs
      for (let c = 0; c < 4; c++) {
        batch.strut('metal', metal, pt(c, 0.5), pt(c, MAST_H), 0.17, true);
      }
      // horizontal rings + X diagonal braces per bay
      const LEVELS = 9;
      for (let l = 0; l < LEVELS; l++) {
        const y0 = 0.6 + (l / LEVELS) * (MAST_H - 0.6);
        const y1 = 0.6 + ((l + 1) / LEVELS) * (MAST_H - 0.6);
        for (let c = 0; c < 4; c++) {
          const nc = (c + 1) % 4;
          batch.strut('metal', metal, pt(c, y0), pt(nc, y0), 0.095, false);
          // X-brace pair on each face
          batch.strut('darkSteel', darkSteel, pt(c, y0), pt(nc, y1), 0.065, false);
          batch.strut('darkSteel', darkSteel, pt(nc, y0), pt(c, y1), 0.065, false);
          // node gusset plate
          const gp = pt(c, y0);
          batch.box('metal', metal, 0.24, 0.24, 0.24, gp.x, gp.y, gp.z, 0, 0, 0, false);
        }
      }
      // internal ladder + twin cable risers up one face
      for (let y = 0.8; y < MAST_H - 0.5; y += 0.42) {
        const w = halfAt(y) * 0.5;
        batch.box('darkSteel', darkSteel, w * 2, 0.03, 0.03, 0, y, -halfAt(y) * 0.45, 0, 0, 0, false);
      }
      for (const rx of [-0.22, 0.22]) {
        batch.strut('cable', rubberDark, new THREE.Vector3(rx, 0.5, 0.35), new THREE.Vector3(rx * 0.6, MAST_H - 1, 0.18), 0.06, true, false);
      }

      // ---- upper equipment rack: 3 sector panel antennas + microwave drum ----
      const rackY = MAST_H - 6.2;
      for (let k = 0; k < 3; k++) {
        const a = id * 0.8 + (k / 3) * Math.PI * 2;
        const px = Math.cos(a) * 1.15, pz = Math.sin(a) * 1.15;
        batch.box('darkSteel', darkSteel, 0.08, 2.4, 0.08, px, rackY, pz);
        batch.box('panel', panelMat, 0.48, 1.9, 0.2, Math.cos(a) * 1.38, rackY + 0.25, Math.sin(a) * 1.38, 0, -a + Math.PI / 2, 0);
        batch.box('darkSteel', darkSteel, 0.42, 0.06, 0.22, Math.cos(a) * 1.3, rackY + 1.22, Math.sin(a) * 1.3, 0, -a + Math.PI / 2, 0, false);
      }
      // microwave link drum with radome cap
      const mwAngle = id * 1.7 + 1.2;
      batch.box('darkSteel', darkSteel, 0.7, 0.12, 0.12, Math.cos(mwAngle) * 0.9, rackY - 2.4, Math.sin(mwAngle) * 0.9, 0, -mwAngle, 0);
      batch.build(mast, 'towerMast_');

      const mwDrum = new THREE.Group();
      mwDrum.position.set(Math.cos(mwAngle) * 1.5, rackY - 2.4, Math.sin(mwAngle) * 1.5);
      mwDrum.rotation.y = -mwAngle + Math.PI / 2;
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.34, 24), panelMat);
      drum.rotation.z = Math.PI / 2;
      drum.castShadow = true;
      mwDrum.add(drum);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.06, 24), dishWhite);
      cap.rotation.z = Math.PI / 2;
      cap.position.x = 0.2;
      mwDrum.add(cap);
      mast.add(mwDrum);

      // ---- parabolic dishes with rim ring + feed horn tripod ----------------
      const addDish = (pos: THREE.Vector3, yaw: number, pitch: number, scale: number) => {
        const dg = new THREE.Group();
        dg.position.copy(pos);
        // dish +Y opens along aim direction
        const dir = new THREE.Vector3(Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), Math.cos(pitch) * Math.cos(yaw));
        dg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

        const dish = new THREE.Mesh(dishGeo, dishWhite);
        dish.scale.setScalar(scale);
        dish.castShadow = true;
        dg.add(dish);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(scale, 0.025 * scale, 6, 24), metal);
        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.32 * scale;
        dg.add(rim);
        // feed horn struts converging from rim to focal point
        for (let s = 0; s < 3; s++) {
          const a = (s / 3) * Math.PI * 2;
          const rimPt = new THREE.Vector3(Math.cos(a) * scale * 0.92, 0.29 * scale, Math.sin(a) * scale * 0.92);
          const focus = new THREE.Vector3(0, scale * 0.95, 0);
          const len = rimPt.distanceTo(focus);
          const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.016 * scale, 0.016 * scale, len, 6), darkSteel);
          rod.position.lerpVectors(rimPt, focus, 0.5);
          rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), focus.clone().sub(rimPt).normalize());
          dg.add(rod);
        }
        const feedHorn = new THREE.Mesh(new THREE.CylinderGeometry(0.06 * scale, 0.11 * scale, 0.26 * scale, 12), darkSteel);
        feedHorn.position.y = scale * 0.9;
        dg.add(feedHorn);
        // rear mount strut from mast
        mergeDirectMeshes(dg);
        mast.add(dg);
        const mastPt = new THREE.Vector3(0, pos.y - 0.5, 0);
        const len = mastPt.distanceTo(pos);
        const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, len, 8), darkSteel);
        strut.position.lerpVectors(mastPt, pos, 0.5);
        strut.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pos.clone().sub(mastPt).normalize());
        mast.add(strut);
      };
      addDish(new THREE.Vector3(0.7, MAST_H - 2.6, 0.5), 0.6 + id * 1.9, 0.28, 1.55);
      addDish(new THREE.Vector3(-0.8, MAST_H - 4.5, -0.4), -2.1 + id * 1.3, 0.12, 1.05);

      // ---- emissive power strips up the mast --------------------------------
      const strips: THREE.MeshStandardMaterial[] = [];
      for (const ang of [Math.PI * 0.25, Math.PI * 1.25]) {
        const sm = new THREE.MeshStandardMaterial({
          color: 0x1a1012, emissive: 0xff4433, emissiveIntensity: 2.6, roughness: 0.4,
        });
        const sg = new THREE.Group();
        for (let seg = 0; seg < 7; seg++) {
          const y0 = 1.4 + seg * 2.6, y1 = y0 + 2.15;
          const h0 = halfAt(y0) * 0.82, h1 = halfAt(y1) * 0.82;
          const a = new THREE.Vector3(Math.cos(ang) * h0, y0, Math.sin(ang) * h0);
          const b = new THREE.Vector3(Math.cos(ang) * h1, y1, Math.sin(ang) * h1);
          const m = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, a.distanceTo(b), 6), sm);
          m.position.lerpVectors(a, b, 0.5);
          m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
          sg.add(m);
        }
        mergeDirectMeshes(sg);
        mast.add(sg);
        strips.push(sm);
      }

      // ---- top lightning rod + caged aviation beacon + lens flare ------------
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.06, 2.4, 8), metal);
      rod.position.y = MAST_H + 1.2;
      mast.add(rod);
      const beaconBase = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.32, 0.22, 16), darkSteel);
      beaconBase.position.y = MAST_H + 0.15;
      mast.add(beaconBase);
      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.34, 16, 14),
        new THREE.MeshBasicMaterial({ color: 0xff2233 }),
      );
      beacon.position.y = MAST_H + 0.45;
      mast.add(beacon);
      // protective beacon cage bars (merged into 1 mesh)
      const cageBatch = new GeoBatch();
      for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        const barGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.75, 6);
        const m4 = new THREE.Matrix4().makeTranslation(Math.cos(a) * 0.38, MAST_H + 0.45, Math.sin(a) * 0.38);
        cageBatch.add('m', metal, barGeo, m4);
        barGeo.dispose();
      }
      cageBatch.build(mast, 'cage_');
      const beaconGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: softDotTexture(), color: 0xff3344, transparent: true, opacity: 0.85,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      beaconGlow.scale.setScalar(4.5);
      beaconGlow.position.y = MAST_H + 0.45;
      mast.add(beaconGlow);

      const beaconLight = new THREE.PointLight(0xff2233, 28, 46, 1.6);
      beaconLight.position.y = MAST_H + 0.5;
      mast.add(beaconLight);

      // ---- detailed hack console facing +X (front = local +Z after yaw) ------
      const conGroup = new THREE.Group();
      conGroup.position.set(2.1, 0.5, 0);
      conGroup.rotation.y = Math.PI / 2; // local +Z points along world +X
      mergeDirectMeshes(conGroup);
      mast.add(conGroup);

      // concrete console footing sits on ground (offset y from plinth top 0.5)
      const footing = new THREE.Mesh(new RoundedBoxGeometry(1.55, 0.52, 1.15, 2, 0.04), concrete);
      footing.position.set(0, -0.25, 0);
      conGroup.add(footing);
      const ped = new THREE.Mesh(new RoundedBoxGeometry(1.2, 0.72, 0.7, 2, 0.04), consoleShell);
      ped.position.set(0, 0.36, -0.04);
      ped.castShadow = true;
      conGroup.add(ped);
      // hazard stripe kick plate on console front
      const kick = new THREE.Mesh(new THREE.BoxGeometry(1.21, 0.14, 0.02), hazard);
      kick.position.set(0, 0.09, 0.32);
      conGroup.add(kick);

      // sloped upper console housing tilted toward operator
      const deskG = new THREE.Group();
      deskG.position.set(0, 0.92, 0.02);
      deskG.rotation.x = 0.32;
      conGroup.add(deskG);
      const deskBody = new THREE.Mesh(new RoundedBoxGeometry(1.48, 0.24, 1.05, 3, 0.05), consoleShell);
      deskBody.castShadow = true;
      deskG.add(deskBody);
      // recessed screen bezel + glowing tactical screen (basis: X=right, Y=up, Z=normal)
      const N = new THREE.Vector3(0, 0.86, 0.51).normalize();
      const U = new THREE.Vector3(0, N.z, -N.y).normalize();
      const screenQ = new THREE.Quaternion().setFromRotationMatrix(
        new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), U, N),
      );
      const screenC = new THREE.Vector3(0, 0.44, -0.24);
      const bezel = new THREE.Mesh(new RoundedBoxGeometry(1.22, 0.88, 0.07, 2, 0.025), rubberDark);
      bezel.position.copy(screenC);
      bezel.quaternion.copy(screenQ);
      deskG.add(bezel);
      const consoleScreenMat = new THREE.MeshStandardMaterial({
        color: 0x0a1418, map: this.consoleTex, emissive: 0xffffff,
        emissiveMap: this.consoleTex, emissiveIntensity: 1.35, roughness: 0.2,
      });
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.72), consoleScreenMat);
      screen.position.copy(screenC).addScaledVector(N, 0.038);
      screen.quaternion.copy(screenQ);
      deskG.add(screen);
      // sun visor hood above screen lip
      const visor = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.035, 0.24), consoleShell);
      visor.position.copy(screenC).addScaledVector(U, 0.45).addScaledVector(N, 0.07);
      visor.quaternion.copy(screenQ);
      visor.rotateX(0.28);
      deskG.add(visor);

      // keyboard keypad with individual key blocks + trackball + toggle LED row + E-stop
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 10; c++) {
          const key = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.025, 0.06), c === 9 ? rubberDark : panelMat);
          key.position.set(-0.45 + c * 0.085, 0.135, 0.24 + r * 0.075);
          deskG.add(key);
        }
      }
      const trackball = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), rubberDark);
      trackball.position.set(0.52, 0.14, 0.3);
      deskG.add(trackball);
      const ledColors = [0x33ffaa, 0x33ffaa, 0xffc933, 0xff4444, 0x44ddff];
      ledColors.forEach((hex, i) => {
        const led = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), new THREE.MeshBasicMaterial({ color: hex }));
        led.position.set(-0.36 + i * 0.11, 0.13, 0.08);
        deskG.add(led);
      });
      const estopBase = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.04, 14), accentYellow());
      estopBase.position.set(0.56, 0.13, 0.08);
      deskG.add(estopBase);
      const estop = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.06, 14), new THREE.MeshStandardMaterial({ color: 0xd92b2b, roughness: 0.35 }));
      estop.position.set(0.56, 0.17, 0.08);
      deskG.add(estop);
      // coiled handset + mic on left side of console
      const handset = new THREE.Mesh(new RoundedBoxGeometry(0.08, 0.26, 0.09, 2, 0.025), rubberDark);
      handset.position.set(-0.8, 0.05, 0.12);
      deskG.add(handset);
      mergeDirectMeshes(deskG);

      // cable bundle from console into tower footing
      const cableBatch = new GeoBatch();
      for (let c = 0; c < 3; c++) {
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(2.05 - c * 0.1, 1.2, 0.42 - c * 0.12),
          new THREE.Vector3(1.5 - c * 0.08, 0.75, 0.5 - c * 0.12),
          new THREE.Vector3(0.6, 0.58, 0.3 - c * 0.08),
        ]);
        const cable = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.035, 6, false), rubberDark);
        cable.updateMatrix();
        cableBatch.add('c', rubberDark, cable.geometry, cable.matrix);
        cable.geometry.dispose();
      }
      cableBatch.build(mast, 'cables_');

      // cyan task glow: additive halo at screen + spill pool on plinth (no extra
      // per-fragment PointLight so mobile/software GPUs stay fast)
      const consoleGlowSprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: softDotTexture(), color: 0x38ffd4, transparent: true, opacity: 0.32,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      consoleGlowSprite.scale.set(4.2, 3.0, 1);
      consoleGlowSprite.position.set(2.45, 1.7, 0);
      mast.add(consoleGlowSprite);
      const spillMat = new THREE.MeshBasicMaterial({
        map: softDotTexture(), color: 0x38ffd4, transparent: true, opacity: 0.22,
        blending: THREE.AdditiveBlending, depthWrite: false,
      });
      const spill = new THREE.Mesh(new THREE.CircleGeometry(3.4, 24), spillMat);
      spill.rotation.x = -Math.PI / 2;
      spill.position.set(3.3, 0.53, 0);
      mast.add(spill);

      // ---- holographic uplink rings (visible while hacking / partial) -------
      const holo = new THREE.Group();
      holo.position.set(2.1, 2.5, 0);
      holo.visible = false;
      const holoMat = new THREE.MeshBasicMaterial({
        color: 0x45ffd5, transparent: true, opacity: 0.75,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      });
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.018, 8, 48), holoMat);
      ring1.rotation.x = Math.PI / 2;
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.014, 8, 6), holoMat);
      ring2.rotation.x = Math.PI / 2;
      ring2.position.y = 0.25;
      holo.add(ring1, ring2);
      // vertical data motes cylinder shell (faint additive)
      const moteCyl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 0.95, 1.6, 24, 1, true),
        new THREE.MeshBasicMaterial({ color: 0x2affc8, transparent: true, opacity: 0.06, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
      );
      moteCyl.position.y = -0.6;
      holo.add(moteCyl);
      mast.add(holo);

      // ---- soft volumetric objective sky-beam (outer + inner core) ----------
      const shaft = new THREE.Group();
      const outer = makeBeamMesh(65, 0.042, 0xff4433, 0.22, 20);
      outer.mesh.rotation.x = -Math.PI / 2; // +Z -> +Y
      outer.mesh.position.y = 0.6;
      const inner = makeBeamMesh(65, 0.016, 0xff8877, 0.28, 12);
      inner.mesh.rotation.x = -Math.PI / 2;
      inner.mesh.position.y = 0.6;
      shaft.add(outer.mesh, inner.mesh);
      shaft.position.y = MAST_H + 0.5;
      mast.add(shaft);

      mast.position.set(x, 0, z);
      this.group.add(mast);
      this.visuals.push({
        beacon, beaconGlow, beaconLight, strips, shaft,
        shaftMats: [outer.mat, inner.mat],
        consoleScreen: consoleScreenMat, consoleGlow: consoleGlowSprite.material as THREE.SpriteMaterial, spillMat,
        holo, holoMat, mast,
      });
      this.towers.push({ id, pos: new THREE.Vector3(x, 0, z), disabled: false, hackProgress: 0 });
      colliders.push({ minX: x - 1.35, maxX: x + 2.85, minZ: z - 1.25, maxZ: z + 1.25, height: MAST_H });
    });

    scene.add(this.group);
  }

  get remaining(): number {
    return this.towers.filter(t => !t.disabled).length;
  }

  /** World position of the hack screen (for camera framing & uplink tether FX). */
  consoleWorldPos(id: number, target = new THREE.Vector3()): THREE.Vector3 {
    const t = this.towers[id];
    return target.set(t.pos.x + 2.15, 1.48, t.pos.z);
  }

  disable(id: number) {
    const t = this.towers[id];
    if (t.disabled) return;
    t.disabled = true;
    t.hackProgress = 1;
    const v = this.visuals[id];
    (v.beacon.material as THREE.MeshBasicMaterial).color.set(0x222222);
    v.beaconGlow.visible = false;
    v.beaconLight.intensity = 0;
    for (const s of v.strips) { s.emissive.set(0x111111); s.emissiveIntensity = 0; }
    v.shaft.visible = false;
    v.consoleScreen.emissive.set(0x33ffcc);
    v.consoleScreen.emissiveIntensity = 0.25;
    v.consoleGlow.color.set(0x66ffaa);
    v.spillMat.color.set(0x66ffaa);
    v.holo.visible = false;
  }

  resetAll() {
    this.towers.forEach((t, i) => {
      t.disabled = false;
      t.hackProgress = 0;
      const v = this.visuals[i];
      (v.beacon.material as THREE.MeshBasicMaterial).color.set(0xff2233);
      v.beaconGlow.visible = true;
      for (const s of v.strips) { s.emissive.set(0xff4433); s.emissiveIntensity = 2.6; }
      v.shaft.visible = true;
      v.consoleScreen.emissive.set(0xffffff);
      v.consoleScreen.emissiveIntensity = 1.35;
      v.consoleGlow.color.set(0x38ffd4);
      v.spillMat.color.set(0x38ffd4);
      v.holo.visible = false;
    });
  }

  update(dt: number) {
    this.time += dt;
    this.towers.forEach((t, i) => {
      const v = this.visuals[i];
      if (t.disabled) return;
      const blink = Math.sin(this.time * 3.2 + i * 2.1) > 0 ? 1 : 0.18;
      v.beaconLight.intensity = 24 * blink;
      (v.beacon.material as THREE.MeshBasicMaterial).color.setRGB(1.1 * blink + 0.08, 0.14 * blink, 0.2 * blink);
      (v.beaconGlow.material as THREE.SpriteMaterial).opacity = 0.25 + 0.65 * blink;
      for (const m of v.shaftMats) {
        m.uniforms.uOpacity.value = (m === v.shaftMats[0] ? 0.2 : 0.26) * (0.85 + Math.sin(this.time * 1.4 + i) * 0.15);
        m.uniforms.uTime.value = this.time;
      }

      // holographic uplink rings appear while hacking (or partial progress)
      const activeHack = t.hackProgress > 0.005;
      v.holo.visible = activeHack;
      if (activeHack) {
        v.holo.rotation.y += dt * (1.8 + t.hackProgress * 4);
        v.holo.children[1].rotation.z -= dt * 3.5;
        const s = 0.85 + t.hackProgress * 0.3 + Math.sin(this.time * 12) * 0.02;
        v.holo.scale.set(s, 1 + t.hackProgress * 0.6, s);
        v.holoMat.opacity = 0.4 + 0.45 * t.hackProgress;
        v.holoMat.color.setHSL(0.45 - t.hackProgress * 0.1, 1, 0.62);
        v.consoleScreen.emissiveIntensity = 1.5 + t.hackProgress * 1.4 + Math.sin(this.time * 25) * 0.25;
        v.consoleGlow.opacity = 0.35 + t.hackProgress * 0.45;
        v.spillMat.opacity = 0.22 + t.hackProgress * 0.3;
      } else {
        v.consoleScreen.emissiveIntensity = 1.35;
        v.consoleGlow.opacity = 0.3;
        v.spillMat.opacity = 0.22;
      }
    });
  }
}

function accentYellow(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color: 0xe0aa28, roughness: 0.5 });
}
