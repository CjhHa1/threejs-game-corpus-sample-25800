import * as THREE from 'three';
import { IslandDef, LighthouseState, ROCKS } from '../types';
import {
  rockTexture, rockBumpTexture, lighthouseTexture, masonryTexture, stoneBumpTexture,
  glowSpriteTexture, woodTexture, beamFadeTexture,
} from './textures';
import { beamBetween, tubeThrough, seededRandom } from './geo';

/** 岛屿灯塔基座所在平台海拔 */
export const PLATEAU_Y = 10.5;

function radialMod(a: number, seed: number): number {
  return 1
    + 0.085 * Math.sin(a * 3 + seed)
    + 0.055 * Math.sin(a * 5 + seed * 1.7)
    + 0.035 * Math.cos(a * 9 + seed * 2.3)
    + 0.02 * Math.sin(a * 14 - seed * 0.7);
}

/** 不规则多面体礁石几何（压扁 + 顶点扰动 + 平面法线） */
function makeRockGeo(seed: number, detail = 1): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(1, detail);
  const rand = seededRandom(seed);
  const p = geo.getAttribute('position');
  // 按方向哈希保持相邻面共享顶点一致（先归一化方向再查表）
  const cache = new Map<string, number>();
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    let f = cache.get(key);
    if (f === undefined) { f = 0.76 + rand() * 0.44; cache.set(key, f); }
    p.setXYZ(i, p.getX(i) * f, p.getY(i) * f * 0.78, p.getZ(i) * f);
  }
  const flat = geo.toNonIndexed();
  flat.computeVertexNormals();
  geo.dispose();
  return flat;
}

/** 阶梯状层理石柱（有沉积层高度的七边形棱台） */
function makeStrataSlabGeo(seed: number): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(0.62, 1, 1, 7, 5);
  const rand = seededRandom(seed);
  const p = geo.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) + 0.5;
    const stepJitter = 0.88 + rand() * 0.24;
    const taper = 1 - y * 0.18;
    p.setX(i, p.getX(i) * stepJitter * taper);
    p.setZ(i, p.getZ(i) * (0.9 + rand() * 0.2) * taper);
  }
  const flat = geo.toNonIndexed();
  flat.computeVertexNormals();
  geo.dispose();
  return flat;
}

/**
 * 岛屿群：多层沉积阶地岩岸 + 碎石滩 + 草顶平台 + 守塔人石屋；
 * 灯塔：石砌基座、石砖环带塔身、悬挑栏杆平台、玻璃灯室（铜框竖梃 + 菲涅尔透镜组 + 铜穹顶）、
 * 双层旋转光束；礁石为多块叠层棱角岩组合并带白沫圈；补给桶木桶化。
 */
export class Islands {
  group = new THREE.Group();
  lighthouses: LighthouseState[] = [];
  rocks: { pos: THREE.Vector3; radius: number; mesh: THREE.Mesh }[] = [];
  barrels: Barrel[] = [];
  private rockTex = rockTexture();
  private rockBump = rockBumpTexture();

  constructor(islandDefs: IslandDef[]) {
    const boulderMatrices: THREE.Matrix4[][] = [[], [], []];
    for (let idx = 0; idx < islandDefs.length; idx++) {
      const def = islandDefs[idx];
      const { group, boulders } = this.buildIsland(def, idx + 1);
      this.group.add(group);
      for (const b of boulders) boulderMatrices[b.variant].push(b.matrix);
    }
    this.buildBouldersInstanced(boulderMatrices);
    this.buildRocks();
    this.buildBarrels();
  }

  private buildIsland(def: IslandDef, seed: number): { group: THREE.Group; boulders: { variant: number; matrix: THREE.Matrix4 }[] } {
    const g = new THREE.Group();
    g.position.copy(def.pos);
    const R = def.radius;
    const rockMat = new THREE.MeshStandardMaterial({
      map: this.rockTex, bumpMap: this.rockBump, bumpScale: 0.5,
      roughness: 0.96, flatShading: true, vertexColors: true,
    });

    // 10 层窄檐陡崖（陡直岩壁 + 薄岩沿挑出），避免宽平台呈“圆盘阶梯”感
    const levels = [
      { y: -5.2, r: 1.16, tint: [0.32, 0.36, 0.4] },
      { y: -0.6, r: 1.04, tint: [0.42, 0.45, 0.48] },
      { y: 1.3, r: 0.99, tint: [0.55, 0.56, 0.55] },
      { y: 2.25, r: 0.97, tint: [0.84, 0.78, 0.66] }, // 第一层理挑檐
      { y: 4.75, r: 0.9, tint: [0.6, 0.59, 0.56] },
      { y: 5.45, r: 0.87, tint: [0.88, 0.81, 0.68] },  // 第二层理挑檐
      { y: 7.75, r: 0.8, tint: [0.62, 0.61, 0.57] },
      { y: 8.4, r: 0.77, tint: [0.85, 0.79, 0.66] },   // 第三层理挑檐
      { y: PLATEAU_Y - 0.2, r: 0.69, tint: [0.62, 0.7, 0.5] },
    ];
    const SEG = 64;
    const ringPoint = (li: number, si: number): THREE.Vector3 => {
      const lv = levels[li];
      const a = (si / SEG) * Math.PI * 2;
      // 主噪声跨层纵向连续（岩柱垂直贯通）+ 极薄的水平岩理错落，避免斜拉扭面黑三角
      const colCrag = Math.sin(si * 2.399 + seed * 5.1) * 0.028 + Math.sin(si * 5.7 + seed) * 0.016;
      const m = radialMod(a, seed * 3.1) * (1 + colCrag + 0.012 * Math.sin(a * 13 + li * 2.6));
      const y = lv.y + (li > 0 ? 0.16 * Math.sin(a * 9 + seed) : 0);
      return new THREE.Vector3(Math.cos(a) * R * lv.r * m, y, Math.sin(a) * R * lv.r * m);
    };

    for (let li = 0; li < levels.length - 1; li++) {
      const pos: number[] = [], uv: number[] = [], col: number[] = [], idx: number[] = [];
      const tint = levels[li].tint;
      for (let s = 0; s <= SEG; s++) {
        const p0 = ringPoint(li, s % SEG), p1 = ringPoint(li + 1, s % SEG);
        pos.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
        uv.push((s / SEG) * 14, p0.y * 0.22, (s / SEG) * 14, p1.y * 0.22);
        col.push(...tint, ...tint);
        if (s < SEG) {
          const a = s * 2;
          idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      g.add(new THREE.Mesh(geo, rockMat));
    }
    // 顶部草地平台（扇形三角网，带轻微起伏）
    const topPos: number[] = [0, PLATEAU_Y + 0.05, 0];
    const topUv: number[] = [0.5, 0.5];
    const topCol: number[] = [1, 1, 1];
    const topIdx: number[] = [];
    const topMat = new THREE.MeshStandardMaterial({
      map: this.rockTex, color: 0x536f38, roughness: 0.98, bumpMap: this.rockBump, bumpScale: 0.45,
    });
    for (let s = 0; s <= SEG; s++) {
      const p = ringPoint(levels.length - 1, s % SEG);
      topPos.push(p.x, p.y + 0.03, p.z);
      topUv.push(0.5 + p.x / (R * 1.2), 0.5 + p.z / (R * 1.2));
      topCol.push(1, 1, 1);
      if (s < SEG) topIdx.push(0, s + 2, s + 1);
    }
    const topGeo = new THREE.BufferGeometry();
    topGeo.setAttribute('position', new THREE.Float32BufferAttribute(topPos, 3));
    topGeo.setAttribute('uv', new THREE.Float32BufferAttribute(topUv, 2));
    topGeo.setAttribute('color', new THREE.Float32BufferAttribute(topCol, 3));
    topGeo.setIndex(topIdx);
    topGeo.computeVertexNormals();
    g.add(new THREE.Mesh(topGeo, topMat));

    // 岸滩与崖棱碎石实例（加大棱角碎石体量，打破平滑台缘）
    const boulders: { variant: number; matrix: THREE.Matrix4 }[] = [];
    const rand = seededRandom(seed * 997 + 13);
    const tmpObj = new THREE.Object3D();
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2 + rand() * 0.08;
      const onShore = i % 3 !== 0;
      const rr = onShore ? R * (0.93 + rand() * 0.14) : R * (0.74 + rand() * 0.15);
      const s = onShore ? 3.2 + rand() * 4.5 : 2.2 + rand() * 3.4;
      const yy = onShore ? 0.2 + rand() * 1.6 : 4.4 + rand() * 4.2;
      tmpObj.position.set(Math.cos(a) * rr, yy, Math.sin(a) * rr);
      tmpObj.rotation.set(rand() * 0.9, rand() * Math.PI * 2, rand() * 0.9);
      tmpObj.scale.set(s * (0.75 + rand() * 0.5), s * (0.7 + rand() * 0.65), s);
      tmpObj.updateMatrix();
      boulders.push({ variant: i % 3, matrix: tmpObj.matrix.clone() });
    }

    // 灯塔位于平台中心
    const lh = this.buildLighthouse(def);
    lh.group.position.set(0, PLATEAU_Y - 0.2, 0);
    g.add(lh.group);
    this.lighthouses.push(lh);

    // 守塔人石屋 + 石板小广场 + 油桶
    this.buildKeeperCottage(g, seed);
    return { group: g, boulders };
  }

  private buildKeeperCottage(parent: THREE.Group, seed: number): void {
    const cg = new THREE.Group();
    cg.position.set(13.5, PLATEAU_Y - 0.2, 7.5);
    cg.rotation.y = -0.72;
    const stoneMat = new THREE.MeshStandardMaterial({ map: masonryTexture(), bumpMap: stoneBumpTexture(), bumpScale: 0.12, roughness: 0.92 });
    const slateMat = new THREE.MeshStandardMaterial({ color: 0x353e4b, roughness: 0.78, metalness: 0.12 });
    const woodMat = new THREE.MeshStandardMaterial({ map: woodTexture(), color: 0x8b6848, roughness: 0.85 });

    const walls = new THREE.Mesh(new THREE.BoxGeometry(6.6, 3.6, 5.2), stoneMat);    walls.position.y = 1.8;
    cg.add(walls);
    // 双坡石板屋顶（三角截面拉伸）
    const tri = new THREE.Shape();
    tri.moveTo(-3.85, 0); tri.lineTo(3.85, 0); tri.lineTo(0, 2.5); tri.closePath();
    const roofGeo = new THREE.ExtrudeGeometry(tri, { depth: 6.1, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 1 });
    roofGeo.translate(0, 0, -3.05);
    const roof = new THREE.Mesh(roofGeo, slateMat);
    roof.position.y = 3.6;
    cg.add(roof);
    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.5, 0.95), stoneMat);
    chimney.position.set(1.8, 5.3, -1.1);
    cg.add(chimney);
    const chimneyCap = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.2, 1.2), slateMat);
    chimneyCap.position.set(1.8, 6.58, -1.1);
    cg.add(chimneyCap);
    // 木门与暖窗
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, 0.14), woodMat);
    door.position.set(-0.8, 1.1, 2.63);
    cg.add(door);
    const winMat = new THREE.MeshStandardMaterial({ color: 0xffe2a8, emissive: 0xffb24a, emissiveIntensity: 0.85 });
    for (const wx of [1.35, -0.8]) {
      const wz = wx < 0 ? -2.63 : 2.63;
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.95, 0.12), winMat);
      win.position.set(wx, 2.05, wz);
      cg.add(win);
      const sill = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.14, 0.3), stoneMat);
      sill.position.set(wx, 1.5, wz);
      cg.add(sill);
    }
    // 屋旁油桶与木箱
    for (let i = 0; i < 2; i++) {
      const cask = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.42, 1.05, 10), woodMat);
      cask.position.set(3.8 + i * 1.05, 0.53, 1.2);
      cg.add(cask);
    }
    // 门前石板台阶与环岛广场
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 8.6, 0.3, 24), stoneMat);
    plaza.position.set(0, 0.08, -4.8);
    cg.add(plaza);
    for (let st = 0; st < 3; st++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.18, 0.55), stoneMat);
      step.position.set(-0.8, 0.1 + st * 0.02, 2.95 + st * 0.5);
      cg.add(step);
    }
    cg.position.y = PLATEAU_Y - 0.2 + (seed % 2) * 0.0;
    parent.add(cg);
  }

  private buildLighthouse(def: IslandDef): LighthouseState {
    const group = new THREE.Group();
    const height = 24;
    const tex = lighthouseTexture();
    const bump = tex.clone();
    bump.colorSpace = THREE.NoColorSpace;
    bump.needsUpdate = true;
    const towerMat = new THREE.MeshStandardMaterial({
      map: tex, bumpMap: bump, bumpScale: 0.16, roughness: 0.86,
    });
    const stoneMat = new THREE.MeshStandardMaterial({
      map: masonryTexture(), bumpMap: stoneBumpTexture(), bumpScale: 0.12, roughness: 0.9,
    });
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x222a32, roughness: 0.45, metalness: 0.68 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xb98f45, roughness: 0.35, metalness: 0.75 });
    const copperMat = new THREE.MeshStandardMaterial({ color: 0x3f756c, roughness: 0.5, metalness: 0.5 });

    // 1. 三层八角石砌基座与塔门台阶
    const tiers = [
      { rTop: 5.4, rBot: 5.8, h: 0.9, y: 0.45 },
      { rTop: 4.55, rBot: 4.95, h: 0.7, y: 1.22 },
      { rTop: 3.85, rBot: 4.25, h: 0.65, y: 1.88 },
    ];
    for (const t of tiers) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(t.rTop, t.rBot, t.h, 8), stoneMat);
      m.position.y = t.y;
      m.rotation.y = Math.PI / 8;
      group.add(m);
    }
    for (let s = 0; s < 4; s++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.28, 0.85), stoneMat);
      step.position.set(0, 1.65 - s * 0.42, 4.1 + s * 0.72);
      group.add(step);
    }
    // 拱形木门与石拱框
    const doorShape = new THREE.Shape();
    doorShape.moveTo(-0.85, 0); doorShape.lineTo(0.85, 0); doorShape.lineTo(0.85, 1.8);
    doorShape.absarc(0, 1.8, 0.85, 0, Math.PI, false);
    doorShape.lineTo(-0.85, 0);
    const doorMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(doorShape, { depth: 0.2, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: 0x332215, roughness: 0.85 }));
    doorMesh.position.set(0, 1.7, 3.15);
    group.add(doorMesh);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.17, 8, 18, Math.PI), stoneMat);
    arch.position.set(0, 3.5, 3.28);
    group.add(arch);

    // 2. 石砌锥形塔身 + 挑腰线 + 窄窗（点亮后透暖光）
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 3.35, height, 32, 8), towerMat);
    tower.position.y = 2.2 + height / 2;
    group.add(tower);
    const towerBaseY = 2.2;
    const towerTopY = towerBaseY + height; // 26.2
    for (let y = 5.6; y < towerTopY - 0.5; y += 4.1) {
      const f = (y - towerBaseY) / height;
      const rr = THREE.MathUtils.lerp(3.35, 2.15, f) + 0.06;
      const band = new THREE.Mesh(new THREE.CylinderGeometry(rr - 0.04, rr + 0.02, 0.2, 32), stoneMat);
      band.position.y = y;
      group.add(band);
    }
    const lampWindows: THREE.Mesh[] = [];
    const winAngles = [0.55, 2.55, 4.55, 1.55];
    winAngles.forEach((ang, i) => {
      const wy = 7.2 + i * 4.4;
      const f = (wy - towerBaseY) / height;
      const rr = THREE.MathUtils.lerp(3.35, 2.15, f);
      const wg = new THREE.Group();
      wg.position.set(Math.sin(ang) * rr, wy, Math.cos(ang) * rr);
      wg.rotation.y = ang;
      const surround = new THREE.Mesh(new THREE.BoxGeometry(0.98, 1.55, 0.34), stoneMat);
      wg.add(surround);
      const wm = new THREE.MeshStandardMaterial({ color: 0x202b35, emissive: 0x000000, emissiveIntensity: 0, roughness: 0.3 });
      const pane = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.12, 0.38), wm);
      wg.add(pane);
      group.add(wg);
      lampWindows.push(pane);
    });

    // 3. 牛腿挑台、圆盘走廊与铁艺护栏
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const corbel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.85, 1.15), stoneMat);
      corbel.position.set(Math.sin(a) * 2.55, towerTopY - 0.35, Math.cos(a) * 2.55);
      corbel.rotation.y = a;
      corbel.rotation.x = -0.35;
      group.add(corbel);
    }
    const galleryDeck = new THREE.Mesh(new THREE.CylinderGeometry(3.7, 3.15, 0.42, 32), stoneMat);
    galleryDeck.position.y = towerTopY + 0.2;
    group.add(galleryDeck);
    const galleryFloorY = towerTopY + 0.42;
    const topRail = new THREE.Mesh(new THREE.TorusGeometry(3.48, 0.05, 8, 40), ironMat);
    topRail.rotation.x = Math.PI / 2;
    topRail.position.y = galleryFloorY + 1.12;
    group.add(topRail);
    const midRail = new THREE.Mesh(new THREE.TorusGeometry(3.48, 0.032, 6, 40), ironMat);
    midRail.rotation.x = Math.PI / 2;
    midRail.position.y = galleryFloorY + 0.58;
    group.add(midRail);
    const stanchions = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.032, 0.032, 1.12, 5), ironMat, 28);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      dummy.position.set(Math.sin(a) * 3.48, galleryFloorY + 0.56, Math.cos(a) * 3.48);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      stanchions.setMatrixAt(i, dummy.matrix);
    }
    group.add(stanchions);

    // 4. 石砌/铜箍灯室：玻璃圆柱 + 竖向铜梃 + 横梁环 + 菲涅尔光学组 + 铜穹顶
    const lampY = towerTopY + 2.35;
    const sillRing = new THREE.Mesh(new THREE.CylinderGeometry(2.72, 2.9, 0.5, 24), stoneMat);
    sillRing.position.y = galleryFloorY + 0.25;
    group.add(sillRing);

    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(2.18, 2.18, 3.3, 24, 1, true),
      new THREE.MeshStandardMaterial({
        color: 0xc8ecff, transparent: true, opacity: 0.2, roughness: 0.08, metalness: 0.25,
        side: THREE.DoubleSide, depthWrite: false,
      }),
    );
    glass.position.y = lampY;
    group.add(glass);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      group.add(beamBetween(
        new THREE.Vector3(Math.sin(a) * 2.2, lampY - 1.68, Math.cos(a) * 2.2),
        new THREE.Vector3(Math.sin(a) * 2.2, lampY + 1.68, Math.cos(a) * 2.2),
        0.05, brassMat, 6,
      ));
    }
    for (const dy of [-1.0, 0, 1.0, 1.68, -1.68]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2, dy === 0 ? 0.03 : 0.06, 8, 32), dy === 0 ? brassMat : ironMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = lampY + dy;
      group.add(ring);
    }
    // 菲涅尔透镜旋转组：灯芯球 + 同心棱镜环 + 铜框
    const optic = new THREE.Group();
    optic.position.y = lampY;
    const lampMat = new THREE.MeshStandardMaterial({
      color: 0x3b3a34, emissive: 0x000000, emissiveIntensity: 0, roughness: 0.25,
    });
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.95, 20, 16), lampMat);
    lamp.name = 'lampCore';
    optic.add(lamp);
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0xd8f2ff, transparent: true, opacity: 0.45, roughness: 0.12, metalness: 0.3, emissive: 0x443a20, emissiveIntensity: 0.2,
    });
    for (const lr of [1.08, 1.22, 1.36]) {
      const fresnel = new THREE.Mesh(new THREE.TorusGeometry(lr, 0.075, 8, 28), lensMat);
      fresnel.rotation.x = Math.PI / 2;
      optic.add(fresnel);
    }
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
      optic.add(beamBetween(
        new THREE.Vector3(Math.sin(a) * 1.42, -1.5, Math.cos(a) * 1.42),
        new THREE.Vector3(Math.sin(a) * 1.42, 1.5, Math.cos(a) * 1.42),
        0.04, brassMat, 6,
      ));
    }
    group.add(optic);

    const cornice = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 2.55, 0.38, 24), copperMat);
    cornice.position.y = lampY + 1.88;
    group.add(cornice);
    // 铜穹顶 Lathe 曲面 + 8 条穹棱 + 铜顶球与避雷针
    const profile: THREE.Vector2[] = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const a = t * Math.PI * 0.5;
      profile.push(new THREE.Vector2(Math.cos(a) * 2.72, Math.sin(a) * 2.05));
    }
    const dome = new THREE.Mesh(new THREE.LatheGeometry(profile, 24), copperMat);
    dome.position.y = lampY + 2.06;
    group.add(dome);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const pts: THREE.Vector3[] = [];
      for (let k = 0; k <= 6; k++) {
        const ang = (k / 6) * Math.PI * 0.5;
        const rr = Math.cos(ang) * 2.74;
        pts.push(new THREE.Vector3(Math.sin(a) * rr, lampY + 2.06 + Math.sin(ang) * 2.07, Math.cos(a) * rr));
      }
      group.add(tubeThrough(pts, 0.035, brassMat, false, 12));
    }
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), brassMat);
    finial.position.y = lampY + 4.22;
    group.add(finial);
    group.add(beamBetween(new THREE.Vector3(0, lampY + 4.3, 0), new THREE.Vector3(0, lampY + 5.6, 0), 0.035, ironMat, 6));

    // 5. 旋转光束（宽晕 + 窄亮芯 双层）与辉光
    const beamGroup = new THREE.Group();
    beamGroup.position.y = lampY;
    beamGroup.visible = false;
    const fade = beamFadeTexture();
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xffe9a8, alphaMap: fade, transparent: true, opacity: 0.32,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xfff6d8, alphaMap: fade, transparent: true, opacity: 0.62,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    for (const dir of [1, -1]) {
      const beam = new THREE.Mesh(new THREE.ConeGeometry(8, 110, 16, 1, true), beamMat);
      beam.rotation.z = dir * Math.PI / 2;
      beam.position.x = dir * 55;
      beamGroup.add(beam);
      const core = new THREE.Mesh(new THREE.ConeGeometry(2.8, 130, 12, 1, true), coreMat);
      core.rotation.z = dir * Math.PI / 2;
      core.position.x = dir * 65;
      core.name = 'beamCore';
      beamGroup.add(core);
    }
    const lampGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowSpriteTexture(), color: 0xffe9b0, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    lampGlow.scale.set(20, 20, 1);
    lampGlow.name = 'lampGlow';
    beamGroup.add(lampGlow);
    group.add(beamGroup);

    const lampLight = new THREE.PointLight(0xffd987, 0, 240, 1.7);
    lampLight.position.y = lampY;
    group.add(lampLight);

    // 未点亮指示：顶端微弱红闪
    const warn = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowSpriteTexture(), color: 0xff4433, transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    warn.scale.set(6.5, 6.5, 1);
    warn.position.y = lampY + 5.7;
    warn.name = 'warn';
    group.add(warn);

    return { def, lit: false, group, beam: beamGroup, lampLight, lampMesh: lamp, optic, lampWindows };
  }

  private buildBouldersInstanced(matrices: THREE.Matrix4[][]): void {
    const mat = new THREE.MeshStandardMaterial({
      map: this.rockTex, bumpMap: this.rockBump, bumpScale: 0.35, roughness: 0.95, flatShading: true, color: 0xa6adb4,
    });
    matrices.forEach((list, variant) => {
      if (!list.length) return;
      const im = new THREE.InstancedMesh(makeRockGeo(100 + variant * 17, 1), mat, list.length);
      list.forEach((m, i) => im.setMatrixAt(i, m));
      im.instanceMatrix.needsUpdate = true;
      this.group.add(im);
    });
  }

  private buildRocks(): void {
    const mat = new THREE.MeshStandardMaterial({
      map: this.rockTex, bumpMap: this.rockBump, bumpScale: 0.4, roughness: 0.95, flatShading: true,
    });
    const wetMat = new THREE.MeshStandardMaterial({
      map: this.rockTex, color: 0x6f7d85, roughness: 0.65, flatShading: true,
    });
    const foamMat = new THREE.MeshBasicMaterial({ color: 0xcfe9f5, transparent: true, opacity: 0.2, depthWrite: false });
    ROCKS.forEach((rd, ri) => {
      const rg = new THREE.Group();
      rg.position.set(rd.pos.x, 0, rd.pos.z);
      const rand = seededRandom(500 + ri * 31);
      const s = rd.radius;
      let primary: THREE.Mesh | null = null;
      // 主礁柱 + 环绕 4 块倾斜层理副礁 + 水底暗礁
      for (let k = 0; k < 5; k++) {
        const geo = makeStrataSlabGeo(ri * 10 + k + 1);
        const m = new THREE.Mesh(geo, k === 0 ? mat : mat);
        const ang = (k / 4) * Math.PI * 2 + rand();
        const dist = k === 0 ? 0 : s * (0.36 + rand() * 0.22);
        const h = k === 0 ? s * 0.95 : s * (0.45 + rand() * 0.32);
        const rad = k === 0 ? s * 0.48 : s * (0.24 + rand() * 0.12);
        m.scale.set(rad, h, rad * (0.85 + rand() * 0.3));
        m.position.set(Math.cos(ang) * dist, h * 0.5 - 1.6, Math.sin(ang) * dist);
        m.rotation.set((rand() - 0.5) * 0.45, rand() * Math.PI, (rand() - 0.5) * 0.45);
        rg.add(m);
        if (k === 0) primary = m;
      }
      for (let k = 0; k < 4; k++) {
        const b = new THREE.Mesh(makeRockGeo(ri * 40 + k + 300, 0), wetMat);
        const a = rand() * Math.PI * 2;
        b.position.set(Math.cos(a) * s * 0.78, -0.2 + rand() * 0.6, Math.sin(a) * s * 0.78);
        b.scale.setScalar(s * (0.18 + rand() * 0.12));
        rg.add(b);
      }
      const foam = new THREE.Mesh(new THREE.TorusGeometry(s * 0.82, 0.65, 6, 32), foamMat);
      foam.rotation.x = Math.PI / 2;
      foam.position.y = 0.15;
      foam.scale.set(1, 0.88, 1);
      rg.add(foam);
      this.group.add(rg);
      this.rocks.push({ pos: rd.pos.clone(), radius: rd.radius, mesh: primary! });
    });
  }

  private buildBarrels(): void {
    // 桶池由 spawnBarrels 注入
  }

  spawnBarrels(positions: THREE.Vector3[]): void {
    const tex = glowSpriteTexture();
    for (const p of positions) {
      const b = new Barrel(p, tex);
      this.barrels.push(b);
      this.group.add(b.group);
    }
  }

  private applyLampVisual(lh: LighthouseState, lit: boolean): void {
    if (lh.beam) lh.beam.visible = lit;
    if (lh.lampLight) lh.lampLight.intensity = lit ? 680 : 0;
    if (lh.lampMesh) {
      const m = lh.lampMesh.material as THREE.MeshStandardMaterial;
      m.emissive = new THREE.Color(lit ? 0xffd987 : 0x000000);
      m.emissiveIntensity = lit ? 2.6 : 0;
      m.color = new THREE.Color(lit ? 0xfff3cf : 0x3b3a34);
    }
    if (lh.lampWindows) {
      for (const w of lh.lampWindows) {
        const m = w.material as THREE.MeshStandardMaterial;
        m.emissive = new THREE.Color(lit ? 0xffb347 : 0x000000);
        m.emissiveIntensity = lit ? 1.5 : 0;
        m.color = new THREE.Color(lit ? 0xffe6b8 : 0x202b35);
      }
    }
    const warn = lh.group.getObjectByName('warn') as THREE.Sprite | undefined;
    if (warn) warn.visible = !lit;
  }

  /** 点亮灯塔 */
  light(lh: LighthouseState): void {
    lh.lit = true;
    this.applyLampVisual(lh, true);
  }

  /** 复位全部灯塔（重开或离开标题展示场景时） */
  resetLighthouses(): void {
    for (const lh of this.lighthouses) {
      lh.lit = false;
      this.applyLampVisual(lh, false);
    }
  }

  update(dt: number, t: number, oceanH: (x: number, z: number) => number): void {
    for (const lh of this.lighthouses) {
      if (lh.optic) lh.optic.rotation.y += dt * (lh.lit ? 1.7 : 0.2);
      if (lh.lit && lh.beam) {
        lh.beam.rotation.y += dt * 0.9;
        const pulse = 0.9 + Math.sin(t * 3.1 + lh.def.pos.x) * 0.12;
        for (const c of lh.beam.children) {
          if (c instanceof THREE.Mesh) {
            const m = c.material as THREE.MeshBasicMaterial;
            m.opacity = (c.name === 'beamCore' ? 0.62 : 0.32) * pulse;
          } else if (c instanceof THREE.Sprite) {
            (c.material as THREE.SpriteMaterial).opacity = 0.6 * pulse;
          }
        }
      }
      if (!lh.lit) {
        const warn = lh.group.getObjectByName('warn') as THREE.Sprite | undefined;
        if (warn) (warn.material as THREE.SpriteMaterial).opacity = 0.4 + Math.abs(Math.sin(t * 2.2)) * 0.5;
      }
    }
    for (const b of this.barrels) b.update(t, oceanH);
  }
}

/** 漂浮补给木桶（鼓腹 Lathe 桶身 + 三道铁箍 + 软木塞 + 油灯标记光） */
export class Barrel {
  group = new THREE.Group();
  collected = false;
  pos: THREE.Vector3;
  private phase: number;

  constructor(pos: THREE.Vector3, glowTex: THREE.Texture) {
    this.pos = pos.clone();
    this.phase = Math.random() * Math.PI * 2;

    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 10; i++) {
      const f = i / 10;
      pts.push(new THREE.Vector2(0.86 + Math.sin(f * Math.PI) * 0.26, (f - 0.5) * 2.2));
    }
    const body = new THREE.Mesh(
      new THREE.LatheGeometry(pts, 14),
      new THREE.MeshStandardMaterial({ map: woodTexture(), color: 0xb08655, roughness: 0.82 }),
    );
    body.rotation.z = Math.PI / 2;
    this.group.add(body);

    const bandMat = new THREE.MeshStandardMaterial({ color: 0x343a42, roughness: 0.45, metalness: 0.72 });
    for (const off of [-0.78, -0.28, 0.28, 0.78]) {
      const r = 0.86 + Math.cos((off / 1.1) * (Math.PI / 2)) * 0.26 + 0.02;
      const band = new THREE.Mesh(new THREE.TorusGeometry(r, 0.045, 6, 18), bandMat);
      band.rotation.y = Math.PI / 2;
      band.position.x = off;
      this.group.add(band);
    }

    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex, color: 0xffc766, transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    glow.scale.set(7, 7, 1);
    glow.position.y = 2.2;
    this.group.add(glow);

    this.group.position.copy(pos);
  }

  update(t: number, oceanH: (x: number, z: number) => number): void {
    if (this.collected) return;
    const h = oceanH(this.pos.x, this.pos.z);
    this.group.position.set(this.pos.x, h + 0.3, this.pos.z);
    this.group.rotation.z = Math.sin(t * 1.3 + this.phase) * 0.18;
    this.group.rotation.x = Math.cos(t * 1.1 + this.phase) * 0.14;
    this.group.rotation.y = t * 0.4 + this.phase;
  }

  collect(): void {
    this.collected = true;
    this.group.visible = false;
  }
}
