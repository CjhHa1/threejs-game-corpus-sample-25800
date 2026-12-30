import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createGlowTexture } from '../world/textures';

export interface CarVisual {
  root: THREE.Group;        // world placement at road surface, rotation order YXZ
  bodyGroup: THREE.Group;   // suspension pitch/roll & bounce
  wheels: { pivot: THREE.Group; spin: THREE.Group; front: boolean }[];
  brakeMat: THREE.MeshBasicMaterial;
  caliperMat: THREE.MeshStandardMaterial;
  flameGroup: THREE.Group;
  flameOuter: THREE.Mesh[];
  flameInner: THREE.Mesh[];
  underglow: THREE.Mesh;
  beamGroup: THREE.Group;
}

export interface CarStyle {
  color: string;
  accent: string;
  number: string;
  isPlayer: boolean;
  underglowColor: string;
}

// Normalizes & merges static parts sharing a material to cut draw calls by ~3x.
function mergeParts(parts: THREE.BufferGeometry[], material: THREE.Material, castShadow = false): THREE.Mesh {
  const norm = parts.map((g) => {
    const ng = g.index !== null ? g.toNonIndexed() : g;
    // Strip any non-standard attributes so merge never fails
    for (const key of Object.keys(ng.attributes)) {
      if (key !== 'position' && key !== 'normal' && key !== 'uv') {
        ng.deleteAttribute(key);
      }
    }
    if (!ng.getAttribute('normal')) ng.computeVertexNormals();
    if (!ng.getAttribute('uv')) {
      const count = ng.getAttribute('position').count;
      ng.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
    }
    return ng;
  });
  const merged = mergeGeometries(norm, false)!;
  const mesh = new THREE.Mesh(merged, material);
  mesh.castShadow = castShadow;
  return mesh;
}

function placed(geo: THREE.BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1): THREE.BufferGeometry {
  const g = geo.clone();
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(sx, sy, sz),
  );
  g.applyMatrix4(m);
  return g;
}

function makeLiveryTexture(number: string, accent: string, isPlayer: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 160;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 160);
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.moveTo(0, 118); ctx.lineTo(512, 76); ctx.lineTo(512, 102); ctx.lineTo(0, 144);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = isPlayer ? '#f4f8ff' : 'rgba(16,20,30,0.85)';
  ctx.fillRect(24, 22, 124, 86);
  ctx.fillStyle = isPlayer ? '#101522' : accent;
  ctx.font = 'italic bold 64px "SF Mono", Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(number, 86, 68);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold italic 40px "PingFang SC", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('湾岸', 170, 56);
  ctx.font = 'bold 22px Menlo, monospace';
  ctx.fillStyle = accent;
  ctx.fillText(isPlayer ? 'WANGAN DRIFT · 02' : 'MIDNIGHT EXPWY', 172, 96);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCarModel(style: CarStyle): CarVisual {
  const root = new THREE.Group();
  root.rotation.order = 'YXZ';
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: style.color,
    metalness: 0.62,
    roughness: 0.26,
    clearcoat: 1.0,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.35,
  });
  const carbonMat = new THREE.MeshStandardMaterial({ color: '#151922', metalness: 0.4, roughness: 0.55 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#0b1522', metalness: 0.85, roughness: 0.07, clearcoat: 1, envMapIntensity: 2.2,
  });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#cfd8e6', metalness: 0.95, roughness: 0.2 });
  const accentMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(style.accent).multiplyScalar(1.3), toneMapped: false });

  const unitBox = new THREE.BoxGeometry(1, 1, 1);

  // --- Merged painted body shell + roof + flares + mirrors ---
  const s = new THREE.Shape();
  s.moveTo(-2.08, 0.32);
  s.lineTo(2.08, 0.30);
  s.lineTo(2.14, 0.52);
  s.lineTo(2.02, 0.67);
  s.lineTo(1.12, 0.80);
  s.lineTo(-0.40, 0.87);
  s.lineTo(-1.95, 0.88);
  s.lineTo(-2.13, 0.72);
  s.closePath();
  const bodyGeo = new THREE.ExtrudeGeometry(s, { depth: 1.78, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.07, bevelSegments: 3, curveSegments: 8 });
  bodyGeo.rotateY(Math.PI / 2);
  bodyGeo.translate(-0.89, 0, 0);

  const archGeo = new THREE.TorusGeometry(0.41, 0.105, 8, 16, Math.PI);
  archGeo.rotateY(Math.PI / 2);
  const paintParts: THREE.BufferGeometry[] = [
    bodyGeo,
    placed(unitBox, 0, 1.26, 0.14, 0, 0, 0, 1.48, 0.06, 0.86),
  ];
  for (const zPos of [-1.3, 1.3]) {
    for (const sx of [-1, 1]) {
      paintParts.push(placed(archGeo, sx * 0.92, 0.38, zPos));
    }
  }
  for (const sx of [-1, 1]) {
    paintParts.push(placed(unitBox, sx * 0.98, 0.9, -0.78, 0, 0, 0, 0.2, 0.1, 0.14));
  }
  bodyGroup.add(mergeParts(paintParts, paintMat, true));

  // --- Glass canopy ---
  const c = new THREE.Shape();
  c.moveTo(-1.12, 0.85);
  c.lineTo(0.88, 0.79);
  c.lineTo(0.26, 1.22);
  c.lineTo(-0.56, 1.25);
  c.closePath();
  const cabinGeo = new THREE.ExtrudeGeometry(c, { depth: 1.44, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2 });
  cabinGeo.rotateY(Math.PI / 2);
  cabinGeo.translate(-0.72, 0, 0);
  bodyGroup.add(mergeParts([cabinGeo], glassMat));

  // --- Carbon aero parts ---
  const carbonParts: THREE.BufferGeometry[] = [
    placed(unitBox, 0, 0.795, -1.22, 0.14, 0, 0, 0.86, 0.03, 0.24), // hood vent
    placed(unitBox, 0, 0.23, -2.06, 0, 0, 0, 1.96, 0.06, 0.34),      // splitter
    placed(unitBox, 0, 0.43, -2.11, 0, 0, 0, 1.1, 0.22, 0.06),       // grille
    placed(unitBox, 0, 0.28, 2.12, 0, 0, 0, 1.72, 0.16, 0.18),       // diffuser
    placed(unitBox, 0, 1.3, 1.88, -0.1, 0, 0, 1.8, 0.05, 0.34),      // GT wing
  ];
  for (const sx of [-1, 1]) {
    carbonParts.push(placed(unitBox, sx * 0.97, 0.25, 0, 0, 0, 0, 0.2, 0.11, 1.75)); // side skirt
    carbonParts.push(placed(unitBox, sx * 0.58, 1.06, 1.88, 0, 0, 0, 0.06, 0.42, 0.22)); // wing strut
    carbonParts.push(placed(unitBox, sx * 0.88, 1.29, 1.88, 0, 0, 0, 0.035, 0.24, 0.42)); // endplate
  }
  for (const fx of [-0.6, -0.2, 0.2, 0.6]) {
    carbonParts.push(placed(unitBox, fx, 0.27, 2.12, 0, 0, 0, 0.02, 0.18, 0.22));
  }
  bodyGroup.add(mergeParts(carbonParts, carbonMat));

  // --- Chrome parts (intercooler + dual exhausts) ---
  const exhaustGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.26, 14);
  exhaustGeo.rotateX(Math.PI / 2);
  bodyGroup.add(mergeParts([
    placed(unitBox, 0, 0.41, -2.12, 0, 0, 0, 0.78, 0.16, 0.04),
    placed(exhaustGeo, -0.62, 0.31, 2.25),
    placed(exhaustGeo, 0.62, 0.31, 2.25),
  ], chromeMat));

  // --- Accent neon strips & turn signals ---
  const accentParts: THREE.BufferGeometry[] = [
    placed(unitBox, 0, 0.79, -1.48, 0.14, 0, 0, 0.34, 0.015, 1.05),
  ];
  for (const sx of [-1, 1]) {
    accentParts.push(placed(unitBox, sx * 1.05, 0.21, 0, 0, 0, 0, 0.03, 0.025, 1.7));
    accentParts.push(placed(unitBox, sx * 0.9, 0.59, -2.04, 0, 0, 0, 0.1, 0.09, 0.06));
  }
  bodyGroup.add(mergeParts(accentParts, accentMat));

  // --- Headlights ---
  const headMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#dff6ff').multiplyScalar(2.2), toneMapped: false });
  bodyGroup.add(mergeParts([
    placed(unitBox, -0.64, 0.60, -2.06, 0, 0, 0, 0.42, 0.11, 0.06),
    placed(unitBox, 0.64, 0.60, -2.06, 0, 0, 0, 0.42, 0.11, 0.06),
  ], headMat));

  // --- Taillights (brake-responsive material) ---
  const brakeMat = new THREE.MeshBasicMaterial({ color: '#b31226', toneMapped: false });
  const brakeParts: THREE.BufferGeometry[] = [placed(unitBox, 0, 0.71, 2.19, 0, 0, 0, 1.62, 0.09, 0.05)];
  const ringGeo = new THREE.TorusGeometry(0.065, 0.018, 6, 16);
  for (const lx of [-0.74, -0.54, 0.54, 0.74]) {
    brakeParts.push(placed(ringGeo, lx, 0.71, 2.21));
  }
  bodyGroup.add(mergeParts(brakeParts, brakeMat));

  // --- Door livery decals ---
  const decalTex = makeLiveryTexture(style.number, style.accent, style.isPlayer);
  const decalMat = new THREE.MeshBasicMaterial({ map: decalTex, transparent: true, depthWrite: false });
  for (const sx of [-1, 1]) {
    const decal = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 0.48), decalMat);
    decal.position.set(sx * 0.995, 0.57, 0.0);
    decal.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
    bodyGroup.add(decal);
  }

  // --- Nitro flames + plasma glow sprites (visible from rear chase camera) ---
  const flameGroup = new THREE.Group();
  bodyGroup.add(flameGroup);
  const glowTex = createGlowTexture();
  const flameOuter: THREE.Mesh[] = [];
  const flameInner: THREE.Mesh[] = [];
  const outerGeo = new THREE.ConeGeometry(0.17, 2.2, 12, 1, true);
  outerGeo.translate(0, -2.2 / 2, 0);
  outerGeo.rotateX(-Math.PI / 2);
  const innerGeo = new THREE.ConeGeometry(0.1, 1.5, 10, 1, true);
  innerGeo.translate(0, -1.5 / 2, 0);
  innerGeo.rotateX(-Math.PI / 2);
  const outerMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#2488ff').multiplyScalar(2.0), transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const innerMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#b5fbff').multiplyScalar(2.4), transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const plasmaSpriteMat = new THREE.SpriteMaterial({ map: glowTex, color: '#3ec8ff', transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  for (const ex of [-0.62, 0.62]) {
    const fo = new THREE.Mesh(outerGeo, outerMat);
    fo.position.set(ex, 0.31, 2.38);
    const fi = new THREE.Mesh(innerGeo, innerMat);
    fi.position.set(ex, 0.31, 2.38);
    const glowSprite = new THREE.Sprite(plasmaSpriteMat);
    glowSprite.position.set(ex, 0.32, 2.5);
    glowSprite.scale.set(2.3, 2.3, 1);
    flameGroup.add(fo, fi, glowSprite);
    flameOuter.push(fo);
    flameInner.push(fi);
  }
  flameGroup.visible = false;

  // --- Underglow halo ---
  const underglow = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 5.8), new THREE.MeshBasicMaterial({
    map: glowTex, color: style.underglowColor, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  }));
  underglow.rotation.x = -Math.PI / 2;
  underglow.position.y = 0.05;
  root.add(underglow);

  // --- Merged headlight beam cones ---
  const beamGroup = new THREE.Group();
  const beamLen = 22;
  const beamGeo = new THREE.ConeGeometry(3.6, beamLen, 18, 1, true);
  beamGeo.translate(0, -beamLen / 2, 0);
  beamGeo.rotateX(Math.PI / 2);
  const beamMat = new THREE.MeshBasicMaterial({ color: '#aee6ff', transparent: true, opacity: 0.042, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  beamGroup.add(mergeParts([
    placed(beamGeo, -0.62, 0.58, -2.08, -0.045, 0, 0),
    placed(beamGeo, 0.62, 0.58, -2.08, -0.045, 0, 0),
  ], beamMat));
  bodyGroup.add(beamGroup);

  // --- Wheels with pre-merged spoked rims ---
  const wheels: CarVisual['wheels'] = [];
  const tireMat = new THREE.MeshStandardMaterial({ color: '#16181d', roughness: 0.88, metalness: 0.05 });
  const rimMat = new THREE.MeshStandardMaterial({ color: '#c4cdd9', metalness: 0.9, roughness: 0.24 });
  const caliperMat = new THREE.MeshStandardMaterial({ color: '#d92b2b', emissive: '#ff2a1a', emissiveIntensity: 0.2, metalness: 0.4, roughness: 0.4 });
  const tireGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.29, 24);
  tireGeo.rotateZ(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.31, 12);
  hubGeo.rotateZ(Math.PI / 2);
  const rimBarrelGeo = new THREE.TorusGeometry(0.25, 0.032, 8, 24);
  rimBarrelGeo.rotateY(Math.PI / 2);
  const spokeGeo = new THREE.BoxGeometry(0.03, 0.46, 0.045);

  for (const zPos of [-1.3, 1.3]) {
    const front = zPos < 0;
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * 0.86, 0.36, zPos);
      const spin = new THREE.Group();
      pivot.add(spin);

      spin.add(new THREE.Mesh(tireGeo, tireMat));
      const rimParts: THREE.BufferGeometry[] = [hubGeo.clone(), placed(rimBarrelGeo, sx * 0.135, 0, 0)];
      for (let k = 0; k < 6; k++) {
        rimParts.push(placed(spokeGeo, sx * 0.135, 0, 0, (k / 6) * Math.PI, 0, 0));
      }
      spin.add(mergeParts(rimParts, rimMat));

      const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.17, 0.11), caliperMat);
      caliper.position.set(sx * 0.08, 0.05, 0.14);
      pivot.add(caliper);

      root.add(pivot);
      wheels.push({ pivot, spin, front });
    }
  }

  return { root, bodyGroup, wheels, brakeMat, caliperMat, flameGroup, flameOuter, flameInner, underglow, beamGroup };
}
