import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { PLAYER, AABB } from '../types';
import { Input } from '../systems/input';
import { parkaFabricSet, consoleScreenTexture } from '../world/textures';
import { makeBeamMesh, mergeDirectMeshes } from '../world/kit';

// ---------------------------------------------------------------------------
// Player: camera-relative movement with sprint / crouch stances, AABB push-out
// collision, and a detailed arctic infiltrator model — baffle-quilted ripstop
// parka, fur-trimmed hood + balaclava + twin-lens goggles, headlamp with housing
// & strap, MOLLE chest rig + radio with coiled cord, hard-shell shoulder pads &
// knee pads, modular backpack (lidar/status LED patch, MOLLE straps, thermos,
// bedroll, radio whip antenna), and articulated hip/knee/arm joints.
// ---------------------------------------------------------------------------

export type Stance = 'stand' | 'crouch';

const HIP_Y = 0.92;

export class Player {
  readonly group = new THREE.Group();
  readonly pos = new THREE.Vector3();
  vel = new THREE.Vector3();
  heading = 0;
  stance: Stance = 'stand';
  sprinting = false;
  moving = false;
  speedNorm = 0;
  hacking = false;            // set by Game while E is held on a console

  private upper!: THREE.Group;
  private headG!: THREE.Group;
  private legL!: THREE.Group;
  private legR!: THREE.Group;
  private shinL!: THREE.Group;
  private shinR!: THREE.Group;
  private armL!: THREE.Group;
  private armR!: THREE.Group;
  private foreL!: THREE.Group;
  private foreR!: THREE.Group;
  private packLedMat!: THREE.MeshBasicMaterial;
  private wristMat!: THREE.MeshStandardMaterial;
  private headlamp!: THREE.SpotLight;
  private antennaTip!: THREE.Mesh;
  private handAnchor = new THREE.Object3D();
  private blinkT = 0;
  private walkCycle = 0;
  private hackBlend = 0;
  private stepCallback: ((intensity: number) => void) | null = null;
  private lastStepPhase = 0;

  constructor(spawn: THREE.Vector3) {
    this.pos.copy(spawn);
    this.buildModel();
    this.group.position.copy(this.pos);
  }

  onStep(cb: (intensity: number) => void) { this.stepCallback = cb; }

  get eyeHeight(): number {
    return this.stance === 'crouch' ? PLAYER.crouchEyeHeight : PLAYER.eyeHeight;
  }

  /** World-space position of the hacking hand (for data-tether VFX). */
  handWorldPos(target: THREE.Vector3): THREE.Vector3 {
    return this.handAnchor.getWorldPosition(target);
  }

  private buildModel() {
    const pSet = parkaFabricSet('#d45c28');
    const parka = new THREE.MeshStandardMaterial({
      map: pSet.map, bumpMap: pSet.bumpMap, bumpScale: 0.016,
      roughnessMap: pSet.roughnessMap, roughness: 0.78, metalness: 0.04,
    });
    const pDarkSet = parkaFabricSet('#9a3e18');
    const parkaDark = new THREE.MeshStandardMaterial({
      map: pDarkSet.map, bumpMap: pDarkSet.bumpMap, bumpScale: 0.014,
      roughness: 0.82, metalness: 0.04,
    });
    const dark = new THREE.MeshStandardMaterial({ color: 0x26303d, roughness: 0.86, metalness: 0.05 });
    const webbing = new THREE.MeshStandardMaterial({ color: 0x182029, roughness: 0.82, metalness: 0.12 });
    const hardShell = new THREE.MeshStandardMaterial({ color: 0x222c37, roughness: 0.38, metalness: 0.35 });
    const fabric = new THREE.MeshStandardMaterial({ color: 0x3c4b59, roughness: 0.88, metalness: 0.06 });
    const metal = new THREE.MeshStandardMaterial({ color: 0x9aa8b8, roughness: 0.28, metalness: 0.9 });
    const skin = new THREE.MeshStandardMaterial({ color: 0xd4a884, roughness: 0.65 });
    const fur = new THREE.MeshStandardMaterial({ color: 0xe0d9c8, roughness: 1, flatShading: true });
    const goggleMat = new THREE.MeshStandardMaterial({
      color: 0x0b1a22, emissive: 0x5eeeff, emissiveIntensity: 2.4, roughness: 0.12, metalness: 0.6,
    });
    const lensGlass = new THREE.MeshStandardMaterial({
      color: 0x9be8ff, emissive: 0x2aa8c8, emissiveIntensity: 0.6, roughness: 0.05, metalness: 0.95,
    });

    const rbox = (w: number, h: number, d: number, r = 0.04) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w * 0.45, h * 0.45, d * 0.45));

    // ---- upper body pivots at hips -----------------------------------------
    this.upper = new THREE.Group();
    this.upper.position.y = HIP_Y;
    this.group.add(this.upper);

    // pelvis & utility belt with pouches
    const pelvis = new THREE.Mesh(rbox(0.54, 0.24, 0.38, 0.08), dark);
    pelvis.position.y = 0.94 - HIP_Y;
    pelvis.castShadow = true;
    this.upper.add(pelvis);
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.09, 16), webbing);
    belt.scale.set(1.02, 1, 0.78);
    belt.position.y = 0.98 - HIP_Y;
    this.upper.add(belt);
    const buckle = new THREE.Mesh(rbox(0.11, 0.07, 0.04, 0.01), metal);
    buckle.position.set(0, 0.98 - HIP_Y, 0.245);
    this.upper.add(buckle);
    for (const [px, pz, py] of [[-0.28, 0.1, 0.86], [0.28, 0.08, 0.86], [0.18, -0.22, 0.86], [-0.18, -0.22, 0.86]] as const) {
      const pouch = new THREE.Mesh(rbox(0.13, 0.17, 0.1, 0.03), fabric);
      pouch.position.set(px, py - HIP_Y, pz);
      pouch.rotation.y = Math.atan2(px, pz);
      this.upper.add(pouch);
    }

    // torso: layered tapered parka shell + storm flap + collar + yoke
    const torso = new THREE.Mesh(rbox(0.66, 0.62, 0.44, 0.13), parka);
    torso.position.y = 1.2 - HIP_Y;
    torso.castShadow = true;
    torso.receiveShadow = true;
    this.upper.add(torso);
    const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.37, 0.2, 18), parkaDark);
    hem.scale.set(1.05, 1, 0.75);
    hem.position.y = 0.94 - HIP_Y;
    this.upper.add(hem);
    const stormFlap = new THREE.Mesh(rbox(0.08, 0.56, 0.05, 0.015), parkaDark);
    stormFlap.position.set(0, 1.2 - HIP_Y, 0.235);
    this.upper.add(stormFlap);
    const zipPull = new THREE.Mesh(rbox(0.025, 0.06, 0.015, 0.005), metal);
    zipPull.position.set(0.03, 1.36 - HIP_Y, 0.265);
    this.upper.add(zipPull);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.16, 16), parkaDark);
    collar.position.y = 1.5 - HIP_Y;
    this.upper.add(collar);

    // MOLLE chest rig with mag pouches, radio & status LED bar
    const vest = new THREE.Mesh(rbox(0.52, 0.38, 0.12, 0.04), webbing);
    vest.position.set(0, 1.2 - HIP_Y, 0.24);
    this.upper.add(vest);
    for (let i = -1; i <= 1; i++) {
      const mag = new THREE.Mesh(rbox(0.12, 0.2, 0.07, 0.02), fabric);
      mag.position.set(i * 0.145, 1.12 - HIP_Y, 0.31);
      this.upper.add(mag);
      const tab = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.025, 0.075), webbing);
      tab.position.set(i * 0.145, 1.22 - HIP_Y, 0.31);
      this.upper.add(tab);
    }
    const radio = new THREE.Mesh(rbox(0.11, 0.17, 0.08, 0.02), hardShell);
    radio.position.set(-0.27, 1.34 - HIP_Y, 0.25);
    this.upper.add(radio);
    const radioAnt = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.22, 6), webbing);
    radioAnt.position.set(-0.3, 1.52 - HIP_Y, 0.25);
    this.upper.add(radioAnt);
    // coiled radio cord curving up toward left shoulder
    const cordCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.25, 1.4 - HIP_Y, 0.29),
      new THREE.Vector3(-0.36, 1.48 - HIP_Y, 0.31),
      new THREE.Vector3(-0.33, 1.58 - HIP_Y, 0.2),
      new THREE.Vector3(-0.24, 1.56 - HIP_Y, 0.1),
    ]);
    const cord = new THREE.Mesh(new THREE.TubeGeometry(cordCurve, 16, 0.012, 6, false), webbing);
    this.upper.add(cord);
    this.wristMat = new THREE.MeshStandardMaterial({
      color: 0x10282c, emissive: 0x3cf5d4, emissiveMap: consoleScreenTexture(), emissiveIntensity: 0.9, roughness: 0.3,
    });
    const chestLed = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.025, 0.015), this.wristMat);
    chestLed.position.set(0.15, 1.37 - HIP_Y, 0.265);
    this.upper.add(chestLed);

    // shoulder harness straps running over shoulders to backpack
    for (const sx of [-1, 1]) {
      const strap = new THREE.Mesh(rbox(0.085, 0.5, 0.05, 0.015), webbing);
      strap.position.set(sx * 0.19, 1.3 - HIP_Y, 0.22);
      strap.rotation.x = 0.14;
      this.upper.add(strap);
      const strapBack = new THREE.Mesh(rbox(0.085, 0.48, 0.05, 0.015), webbing);
      strapBack.position.set(sx * 0.19, 1.3 - HIP_Y, -0.23);
      strapBack.rotation.x = -0.14;
      this.upper.add(strapBack);

      // hard-shell shoulder pad on an articulated arm group
      const armPivot = new THREE.Group();
      armPivot.position.set(sx * 0.43, 1.4 - HIP_Y, 0);
      this.upper.add(armPivot);
      const pad = new THREE.Mesh(rbox(0.24, 0.2, 0.3, 0.08), parkaDark);
      pad.position.set(sx * 0.02, -0.02, 0);
      pad.castShadow = true;
      armPivot.add(pad);
      const padCap = new THREE.Mesh(rbox(0.22, 0.07, 0.26, 0.03), hardShell);
      padCap.position.set(sx * 0.03, 0.08, 0);
      armPivot.add(padCap);

      // upper sleeve
      const upperSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.24, 6, 12), parka);
      upperSleeve.position.y = -0.19;
      upperSleeve.castShadow = true;
      armPivot.add(upperSleeve);

      // forearm group hinged at elbow
      const fore = new THREE.Group();
      fore.position.y = -0.36;
      armPivot.add(fore);
      const elbowPad = new THREE.Mesh(rbox(0.15, 0.12, 0.14, 0.04), hardShell);
      elbowPad.position.set(0, 0, -0.04);
      fore.add(elbowPad);
      const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.092, 0.22, 6, 12), parka);
      sleeve.position.y = -0.15;
      sleeve.castShadow = true;
      fore.add(sleeve);
      // reflective cuff band
      const cuffBand = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.035, 12), metal);
      cuffBand.position.y = -0.25;
      fore.add(cuffBand);
      // insulated glove with thumb
      const mitt = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), hardShell);
      mitt.scale.set(0.95, 1.2, 1.1);
      mitt.position.set(0, -0.34, 0.01);
      fore.add(mitt);
      const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.05, 4, 6), hardShell);
      thumb.position.set(-sx * 0.08, -0.32, 0.05);
      thumb.rotation.z = sx * 0.5;
      fore.add(thumb);

      if (sx === 1) {
        // wrist tactical computer on right forearm + hand anchor for tether FX
        const wristBody = new THREE.Mesh(rbox(0.09, 0.05, 0.12, 0.015), hardShell);
        wristBody.position.set(0, -0.22, 0.09);
        fore.add(wristBody);
        const wristScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.065, 0.085), this.wristMat);
        wristScreen.rotation.x = -Math.PI / 2;
        wristScreen.position.set(0, -0.192, 0.09);
        fore.add(wristScreen);
        this.handAnchor.position.set(0, -0.36, 0.06);
        fore.add(this.handAnchor);
        this.foreR = fore;
        this.armR = armPivot;
      } else {
        this.foreL = fore;
        this.armL = armPivot;
      }
    }

    // ---- head: hood shell, fur tufts, balaclava, goggles, headlamp ----------
    this.headG = new THREE.Group();
    this.headG.position.y = 1.67 - HIP_Y;
    this.upper.add(this.headG);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.225, 16, 14), dark);
    head.scale.set(0.94, 1.06, 1.0);
    head.castShadow = true;
    this.headG.add(head);
    // exposed forehead/nose bridge sliver + dark balaclava face covering
    const facePatch = new THREE.Mesh(new THREE.SphereGeometry(0.185, 12, 10), skin);
    facePatch.position.set(0, 0.015, 0.09);
    facePatch.scale.set(0.82, 0.6, 0.65);
    this.headG.add(facePatch);
    const gaiter = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 10), fabric);
    gaiter.scale.set(1, 0.82, 1);
    gaiter.position.set(0, -0.1, 0.04);
    this.headG.add(gaiter);

    // outer hood dome with longer back drape over collar
    const hood = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 20, 14, 0, Math.PI * 2, 0, Math.PI / 1.55),
      parka,
    );
    hood.position.set(0, 0.02, -0.025);
    hood.rotation.x = -0.34;
    hood.scale.set(1.02, 1.06, 1.12);
    hood.castShadow = true;
    this.headG.add(hood);
    const hoodDrape = new THREE.Mesh(rbox(0.5, 0.26, 0.24, 0.09), parkaDark);
    hoodDrape.position.set(0, -0.15, -0.16);
    hoodDrape.rotation.x = 0.35;
    this.headG.add(hoodDrape);

    // fur ruff ring: torus + overlapping soft tufts around face opening
    const ruffAngle = -0.24;
    const ruffCenter = new THREE.Vector3(0, -0.01, 0.13);
    const trim = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.045, 10, 24), fur);
    trim.position.copy(ruffCenter);
    trim.rotation.x = ruffAngle;
    this.headG.add(trim);
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2;
      const tuft = new THREE.Mesh(new THREE.DodecahedronGeometry(0.045 + (i % 3) * 0.008, 0), fur);
      // place around torus in its tilted plane
      const lx = Math.cos(a) * 0.235, ly = Math.sin(a) * 0.235;
      const local = new THREE.Vector3(lx, ly, 0).applyAxisAngle(new THREE.Vector3(1, 0, 0), ruffAngle);
      tuft.position.copy(ruffCenter).add(local);
      tuft.scale.set(1, 1, 0.85);
      this.headG.add(tuft);
    }

    // tactical goggle frame + strap + twin cyan lenses + bridge
    const gogFrame = new THREE.Mesh(rbox(0.34, 0.12, 0.1, 0.035), hardShell);
    gogFrame.position.set(0, 0.035, 0.185);
    this.headG.add(gogFrame);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.228, 0.022, 6, 24), webbing);
    band.rotation.x = Math.PI / 2 - 0.08;
    band.scale.set(1.0, 1.0, 1);
    band.position.set(0, 0.04, -0.01);
    band.scale.set(1, 1, 0.9);
    // orient strap around head horizontally: torus lies in XY by default -> rotate around X 90°
    band.rotation.set(Math.PI / 2, 0, 0);
    band.scale.set(1.0, 0.96, 1);
    this.headG.add(band);
    for (const sx of [-1, 1]) {
      const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.07, 0.045, 16), hardShell);
      bezel.rotation.x = Math.PI / 2;
      bezel.position.set(sx * 0.085, 0.035, 0.235);
      this.headG.add(bezel);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.053, 0.053, 0.05, 16), goggleMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(sx * 0.085, 0.035, 0.24);
      this.headG.add(lens);
      const glass = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), lensGlass);
      glass.rotation.x = Math.PI / 2;
      glass.position.set(sx * 0.085, 0.035, 0.258);
      glass.scale.set(1, 1, 0.35);
      this.headG.add(glass);
    }

    // headlamp: hard-mount bracket + cylindrical bezel + emissive lens + light
    const lampMount = new THREE.Mesh(rbox(0.13, 0.1, 0.06, 0.02), webbing);
    lampMount.position.set(0, 0.165, 0.235);
    this.headG.add(lampMount);
    const lampHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.11, 14), hardShell);
    lampHousing.rotation.x = Math.PI / 2 + 0.32;
    lampHousing.position.set(0, 0.172, 0.285);
    this.headG.add(lampHousing);
    const lampDot = new THREE.Mesh(
      new THREE.CircleGeometry(0.044, 14),
      new THREE.MeshBasicMaterial({ color: 0xfff4d2 }),
    );
    lampDot.position.set(0, 0.153, 0.34);
    lampDot.rotation.x = -0.32;
    this.headG.add(lampDot);
    this.headlamp = new THREE.SpotLight(0xffe9bb, 32, 24, 0.5, 0.55, 1.3);
    this.headlamp.position.set(0, 0.15, 0.35);
    this.headlamp.target.position.set(0, -0.85, 6);
    this.headG.add(this.headlamp);
    this.headG.add(this.headlamp.target);
    // faint headlamp volumetric haze beam aligned with the spotlight direction
    const lampCone = makeBeamMesh(7.5, 0.3, 0xffe9bb, 0.06, 20);
    lampCone.mesh.position.set(0, 0.15, 0.36);
    lampCone.mesh.lookAt(lampCone.mesh.position.clone().add(new THREE.Vector3(0, -1.0, 6)));
    this.headG.add(lampCone.mesh);

    // ---- modular backpack (hero view from follow camera) --------------------
    const pack = new THREE.Group();
    pack.position.set(0, 1.15 - HIP_Y, -0.33);
    this.upper.add(pack);
    const packBody = new THREE.Mesh(rbox(0.48, 0.62, 0.27, 0.07), fabric);
    packBody.castShadow = true;
    pack.add(packBody);
    // top lid + buckled compression straps
    const lid = new THREE.Mesh(rbox(0.5, 0.17, 0.29, 0.06), parkaDark);
    lid.position.y = 0.3;
    pack.add(lid);
    const snowDust = new THREE.Mesh(rbox(0.42, 0.035, 0.23, 0.015), new THREE.MeshStandardMaterial({ color: 0xe6eef8, roughness: 0.95 }));
    snowDust.position.set(0, 0.39, -0.01);
    pack.add(snowDust);
    for (const sx of [-1, 1]) {
      const vStrap = new THREE.Mesh(rbox(0.055, 0.6, 0.02, 0.008), webbing);
      vStrap.position.set(sx * 0.15, 0.0, -0.145);
      pack.add(vStrap);
      const buckleP = new THREE.Mesh(rbox(0.07, 0.06, 0.03, 0.01), metal);
      buckleP.position.set(sx * 0.15, 0.12, -0.155);
      pack.add(buckleP);
      // side pouches / thermos flask
      if (sx === -1) {
        const flask = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.32, 14), metal);
        flask.position.set(-0.29, -0.05, -0.02);
        pack.add(flask);
        const flaskCap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 12), hardShell);
        flaskCap.position.set(-0.29, 0.13, -0.02);
        pack.add(flaskCap);
      } else {
        const sidePouch = new THREE.Mesh(rbox(0.13, 0.3, 0.19, 0.04), webbing);
        sidePouch.position.set(0.29, -0.08, 0);
        pack.add(sidePouch);
      }
    }
    // horizontal MOLLE webbing bars on back face
    for (let i = 0; i < 4; i++) {
      const bar = new THREE.Mesh(rbox(0.34, 0.032, 0.022, 0.008), webbing);
      bar.position.set(0, -0.2 + i * 0.11, -0.146);
      pack.add(bar);
    }
    // glowing IFF / decrypt status patch on pack back
    this.packLedMat = new THREE.MeshBasicMaterial({ color: 0x53e8ff });
    const ledPatch = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.035, 0.012), this.packLedMat);
    ledPatch.position.set(0, 0.225, -0.152);
    pack.add(ledPatch);
    // metal carabiner clipped to lid loop
    const carabiner = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.009, 6, 14), metal);
    carabiner.position.set(0.17, 0.24, -0.155);
    carabiner.scale.set(0.7, 1.2, 1);
    pack.add(carabiner);
    // bottom bedroll with cinch straps
    const bedroll = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.56, 14), fur);
    bedroll.rotation.z = Math.PI / 2;
    bedroll.position.set(0, -0.39, -0.03);
    bedroll.castShadow = true;
    pack.add(bedroll);
    for (const sx of [-1, 1]) {
      const cinch = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.012, 6, 14), webbing);
      cinch.rotation.y = Math.PI / 2;
      cinch.position.set(sx * 0.16, -0.39, -0.03);
      pack.add(cinch);
    }
    // radio block + tall whip antenna + blinking strobe
    const packRadio = new THREE.Mesh(rbox(0.12, 0.24, 0.12, 0.025), hardShell);
    packRadio.position.set(-0.26, 0.16, -0.12);
    pack.add(packRadio);
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.018, 0.82, 6), webbing);
    antenna.position.set(-0.26, 0.68, -0.12);
    antenna.rotation.z = 0.08;
    pack.add(antenna);
    this.antennaTip = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xff5544 }),
    );
    this.antennaTip.position.set(-0.293, 1.09, -0.12);
    pack.add(this.antennaTip);

    // ---- legs: hip pivots -> thigh + knee pad -> shin group -> arctic boot ---
    const buildLeg = (sx: number) => {
      const hip = new THREE.Group();
      hip.position.set(sx * 0.155, 0.86, 0);
      this.group.add(hip);
      const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.22, 6, 12), dark);
      thigh.position.y = -0.16;
      thigh.castShadow = true;
      hip.add(thigh);

      const shin = new THREE.Group();
      shin.position.y = -0.36;
      hip.add(shin);
      // hard-shell knee pad with strap
      const knee = new THREE.Mesh(rbox(0.16, 0.15, 0.11, 0.04), hardShell);
      knee.position.set(0, 0.01, 0.1);
      shin.add(knee);
      const shinMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.2, 6, 12), dark);
      shinMesh.position.y = -0.15;
      shinMesh.castShadow = true;
      shin.add(shinMesh);
      // gaiter strap over boot cuff
      const gaiterStrap = new THREE.Mesh(new THREE.CylinderGeometry(0.112, 0.115, 0.05, 12), webbing);
      gaiterStrap.position.y = -0.24;
      shin.add(gaiterStrap);

      // lugged snow boot
      const bootUpper = new THREE.Mesh(rbox(0.19, 0.15, 0.31, 0.05), fabric);
      bootUpper.position.set(0, -0.29, 0.045);
      bootUpper.castShadow = true;
      shin.add(bootUpper);
      const toeCap = new THREE.Mesh(rbox(0.185, 0.09, 0.1, 0.035), hardShell);
      toeCap.position.set(0, -0.32, 0.16);
      shin.add(toeCap);
      const sole = new THREE.Mesh(rbox(0.205, 0.055, 0.34, 0.018), webbing);
      sole.position.set(0, -0.375, 0.045);
      shin.add(sole);
      for (let i = 0; i < 3; i++) {
        const lug = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.018, 0.03), hardShell);
        lug.position.set(0, -0.405, -0.06 + i * 0.09);
        shin.add(lug);
      }
      return { hip, shin };
    };
    const L = buildLeg(-1), R = buildLeg(1);
    this.legL = L.hip; this.shinL = L.shin;
    this.legR = R.hip; this.shinR = R.shin;

    // batch static parts inside each articulation group (Groups/lights untouched)
    this.antennaTip.userData.dynamic = true;
    for (const g of [this.upper, this.headG, pack, this.armL, this.armR, this.foreL, this.foreR, this.legL, this.legR, this.shinL, this.shinR]) {
      mergeDirectMeshes(g);
    }
  }

  /** Returns true if the player actually moved this frame. */
  update(dt: number, input: Input, camYaw: number, colliders: AABB[], bounds: number): boolean {
    if (input.pressed('KeyC')) this.stance = this.stance === 'stand' ? 'crouch' : 'stand';
    this.sprinting = input.down('ShiftLeft') && this.stance === 'stand';

    let mx = 0, mz = 0;
    if (input.down('KeyW')) mz -= 1;
    if (input.down('KeyS')) mz += 1;
    if (input.down('KeyA')) mx -= 1;
    if (input.down('KeyD')) mx += 1;
    const hasInput = mx !== 0 || mz !== 0;

    const targetSpeed = !hasInput ? 0
      : this.stance === 'crouch' ? PLAYER.crouchSpeed
      : this.sprinting ? PLAYER.sprintSpeed : PLAYER.walkSpeed;

    let dir = new THREE.Vector3();
    if (hasInput) {
      dir.set(mx, 0, mz).normalize();
      dir.applyMatrix4(new THREE.Matrix4().makeRotationY(camYaw));
    }

    const targetVel = dir.multiplyScalar(targetSpeed);
    const k = 1 - Math.exp(-PLAYER.accel * dt / 6);
    this.vel.x += (targetVel.x - this.vel.x) * k;
    this.vel.z += (targetVel.z - this.vel.z) * k;

    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;
    this.resolveCollisions(colliders);
    this.pos.x = THREE.MathUtils.clamp(this.pos.x, -bounds, bounds);
    this.pos.z = THREE.MathUtils.clamp(this.pos.z, -bounds - 20, bounds);

    const speed = Math.hypot(this.vel.x, this.vel.z);
    this.moving = speed > 0.4;
    this.speedNorm = THREE.MathUtils.clamp(speed / PLAYER.sprintSpeed, 0, 1);

    if (this.moving) {
      const targetHeading = Math.atan2(this.vel.x, this.vel.z);
      let d = targetHeading - this.heading;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      this.heading += d * (1 - Math.exp(-12 * dt));
    }

    // ---- articulated animation ----------------------------------------------
    this.walkCycle += dt * (4 + this.speedNorm * 9);
    const swing = this.moving ? (0.35 + this.speedNorm * 0.55) : 0;
    const crouch = this.stance === 'crouch' ? 1 : 0;
    this.hackBlend = THREE.MathUtils.damp(this.hackBlend, this.hacking ? 1 : 0, 8, dt);

    // legs: hip swing + knee bend on swing-through + crouch tuck
    const sL = Math.sin(this.walkCycle), sR = -sL;
    const hipLBase = sL * swing - crouch * 0.45;
    const hipRBase = sR * swing - crouch * 0.45;
    this.legL.rotation.x = hipLBase * (1 - this.hackBlend * 0.7) + this.hackBlend * -0.1;
    this.legR.rotation.x = hipRBase * (1 - this.hackBlend * 0.7) + this.hackBlend * 0.12;
    this.shinL.rotation.x = Math.max(0, -sL) * swing * 0.7 + crouch * 0.7;
    this.shinR.rotation.x = Math.max(0, -sR) * swing * 0.7 + crouch * 0.7;

    // arms: walk swing + elbow flex; hacking raises right arm with wrist deck
    const armSwingL = -sL * swing * 0.75;
    const armSwingR = -sR * swing * 0.75;
    const idleArmX = -0.08 + (this.moving ? 0 : Math.sin(this.blinkT * 1.8) * 0.025);
    this.armL.rotation.x = THREE.MathUtils.lerp(idleArmX + armSwingL, -0.72, this.hackBlend);
    this.armR.rotation.x = THREE.MathUtils.lerp(idleArmX + armSwingR, -1.22, this.hackBlend);
    this.armL.rotation.z = THREE.MathUtils.lerp(-0.1, -0.22, this.hackBlend);
    this.armR.rotation.z = THREE.MathUtils.lerp(0.1, 0.14, this.hackBlend);
    this.foreL.rotation.x = THREE.MathUtils.lerp(-0.22 - Math.max(0, armSwingL) * 0.4, -0.55, this.hackBlend);
    this.foreR.rotation.x = THREE.MathUtils.lerp(-0.3 - Math.max(0, armSwingR) * 0.5, -0.18, this.hackBlend);

    const bob = this.moving ? Math.abs(Math.sin(this.walkCycle)) * 0.045 * this.speedNorm : 0;
    this.group.position.set(this.pos.x, this.pos.y, this.pos.z);
    this.group.rotation.y = this.heading;
    this.upper.position.y = HIP_Y - crouch * 0.28 + bob;
    this.upper.rotation.x = (this.stance === 'crouch' ? 0.38 : this.speedNorm * 0.14) + this.hackBlend * 0.12;
    this.headG.rotation.x = THREE.MathUtils.lerp(0, 0.24, this.hackBlend);
    this.wristMat.emissiveIntensity = 0.9 + this.hackBlend * (1.6 + Math.sin(this.blinkT * 16) * 0.5);

    // antenna strobe & pack IFF pulse
    this.blinkT += dt;
    this.antennaTip.visible = (this.blinkT % 1.4) < 0.2;
    const pulse = 0.65 + 0.35 * Math.sin(this.blinkT * 3.5);
    this.packLedMat.color.setRGB(0.32 * pulse, 0.91 * pulse, pulse);

    // footstep cadence
    if (this.moving && this.stepCallback) {
      const phase = Math.sin(this.walkCycle);
      if (this.lastStepPhase > 0 && phase <= 0) {
        this.stepCallback(this.stance === 'crouch' ? 0.25 : this.sprinting ? 1 : 0.55);
      }
      this.lastStepPhase = phase;
    }

    return this.moving;
  }

  private resolveCollisions(colliders: AABB[]) {
    const r = PLAYER.radius;
    for (const c of colliders) {
      const nx = THREE.MathUtils.clamp(this.pos.x, c.minX, c.maxX);
      const nz = THREE.MathUtils.clamp(this.pos.z, c.minZ, c.maxZ);
      const dx = this.pos.x - nx;
      const dz = this.pos.z - nz;
      const distSq = dx * dx + dz * dz;
      if (distSq >= r * r) continue;
      if (distSq > 1e-9) {
        const dist = Math.sqrt(distSq);
        const push = (r - dist) / dist;
        this.pos.x += dx * push;
        this.pos.z += dz * push;
      } else {
        const outL = this.pos.x - c.minX + r;
        const outR = c.maxX - this.pos.x + r;
        const outB = this.pos.z - c.minZ + r;
        const outF = c.maxZ - this.pos.z + r;
        const min = Math.min(outL, outR, outB, outF);
        if (min === outL) this.pos.x = c.minX - r;
        else if (min === outR) this.pos.x = c.maxX + r;
        else if (min === outB) this.pos.z = c.minZ - r;
        else this.pos.z = c.maxZ + r;
      }
    }
  }
}
