import * as THREE from 'three';
import { ShipState, HULL_MAX, OIL_START } from '../types';
import {
  woodTexture, woodBumpTexture, sailTexture, sailBumpTexture, glowSpriteTexture,
} from '../world/textures';
import { beamBetween, tubeThrough, lineSegments } from '../world/geo';

/** 角差归一化到 [-PI, PI] */
export function angDiff(a: number, b: number): number {
  let d = (a - b) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function roundedBox(w: number, h: number, d: number, radius: number, mat: THREE.Material): THREE.Mesh {
  const s = new THREE.Shape();
  const r = Math.min(radius, w * 0.45, d * 0.45);
  const x0 = -w / 2, x1 = w / 2, y0 = -d / 2, y1 = d / 2;
  s.moveTo(x0 + r, y0);
  s.lineTo(x1 - r, y0);
  s.quadraticCurveTo(x1, y0, x1, y0 + r);
  s.lineTo(x1, y1 - r);
  s.quadraticCurveTo(x1, y1, x1 - r, y1);
  s.lineTo(x0 + r, y1);
  s.quadraticCurveTo(x0, y1, x0, y1 - r);
  s.lineTo(x0, y0 + r);
  s.quadraticCurveTo(x0, y0, x0 + r, y0);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: Math.max(0.02, h - r * 1.2), bevelEnabled: true,
    bevelThickness: r * 0.6, bevelSize: r * 0.5, bevelSegments: 2, curveSegments: 4,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  return new THREE.Mesh(geo, mat);
}

/** 单位高度圆柱，运行时按两点拉伸（帆桁吊杆/斜桁随收放伸缩） */
function dynamicSpar(mat: THREE.Material, radiusTop: number, radiusBottom: number): THREE.Mesh {
  const geo = new THREE.CylinderGeometry(radiusTop, radiusBottom, 1, 10, 1);
  geo.translate(0, 0.5, 0);
  return new THREE.Mesh(geo, mat);
}

function placeSpar(mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3): void {
  const dir = new THREE.Vector3().subVectors(b, a);
  mesh.position.copy(a);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  mesh.scale.set(1, dir.length(), 1);
}

const HULL_LEN_STERN = 4.8;
const HULL_LEN_BOW = -6.8;

function hullHalfWidth(t: number): number {
  return 1.96 * Math.pow(Math.max(0.001, Math.sin(Math.PI * (0.11 + 0.89 * t))), 0.62);
}

function hullDeckY(t: number): number {
  return 1.3 + 0.34 * Math.pow(2 * t - 1, 2) + Math.max(0, t - 0.62) * 1.15;
}

function hullBottomY(t: number): number {
  return -1.05 + Math.pow(t, 3.2) * 0.95 + Math.pow(1 - t, 4) * 0.2;
}

/**
 * 玩家斜桁帆装帆船：曲面放样船体、木甲板与护舷木、舱室舷窗与舱灯、舵轮、
 * 首斜桁、静索/支索/横绳梯索具、曲面鼓风主帆与前帆。
 * 舷角系数 × 调帆系数 × 帆量决定推力；逆风 30° 内进入顶风停船区。
 */
export class Ship {
  group = new THREE.Group();
  state: ShipState;
  private boom = new THREE.Group();
  private hullMesh = new THREE.Group();
  private sailMesh: THREE.Mesh;
  private jibMesh: THREE.Mesh;
  private gaffSpar: THREE.Mesh;
  private sailLines: THREE.Line[] = [];
  private jibLines: THREE.Line[] = [];
  private boomSheetLine: THREE.Line;
  private helmWheel = new THREE.Group();
  private rudderMesh: THREE.Mesh;
  private flagMesh: THREE.Mesh;
  private lanternLight: THREE.PointLight;
  private lanternGlowMat: THREE.MeshStandardMaterial;
  private wakeTimer = 0;
  private boomAngle = 0.55;
  private sailVis = 0.65;
  private lastWindSpeed = 8;

  readonly maxSpeed = 16;

  constructor() {
    this.state = {
      pos: new THREE.Vector3(0, 0, 0),
      heading: Math.PI,
      speed: 0,
      rudder: 0,
      sailAmount: 0.4,
      sailTrim: 0,
      optimalTrim: 0,
      trimQuality: 0,
      pointFactor: 1,
      hull: HULL_MAX,
      oil: OIL_START,
      collisions: 0,
    };

    const wood = woodTexture();
    const woodBump = woodBumpTexture();
    const hullMat = new THREE.MeshStandardMaterial({
      map: wood, bumpMap: woodBump, bumpScale: 0.06, roughness: 0.74, vertexColors: true,
    });
    const deckMat = new THREE.MeshStandardMaterial({
      map: wood, bumpMap: woodBump, bumpScale: 0.05, roughness: 0.86, color: 0xd8c4a4,
    });
    const darkWoodMat = new THREE.MeshStandardMaterial({
      map: wood, color: 0x6e5038, roughness: 0.72, bumpMap: woodBump, bumpScale: 0.04,
    });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x2b1d13, roughness: 0.65 });
    const sparMat = new THREE.MeshStandardMaterial({
      map: wood, color: 0xc59f73, roughness: 0.62,
    });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xc59a45, roughness: 0.34, metalness: 0.78 });
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x2c3238, roughness: 0.52, metalness: 0.65 });
    const ropeMat = new THREE.MeshStandardMaterial({ color: 0x6a5b45, roughness: 0.95 });

    this.hullMesh = new THREE.Group();

    // ---------- 1. 放样曲面船壳（横向 18 段、纵向 26 站） ----------
    const NS = 26, NC = 18;
    const hPos: number[] = [], hUv: number[] = [], hCol: number[] = [], hIdx: number[] = [];
    for (let i = 0; i <= NS; i++) {
      const t = i / NS;
      const z = THREE.MathUtils.lerp(HULL_LEN_STERN, HULL_LEN_BOW, t);
      const w = hullHalfWidth(t), dy = hullDeckY(t), by = hullBottomY(t);
      for (let j = 0; j <= NC; j++) {
        const u = (j / NC) * 2 - 1; // -1 左舷 .. 0 龙骨 .. +1 右舷
        const x = w * Math.sin(u * Math.PI * 0.5);
        const y = dy - (dy - by) * Math.pow(Math.cos(u * Math.PI * 0.5), 0.62);
        hPos.push(x, y, z);
        hUv.push(t * 3.2, (j / NC) * 1.6);
        const below = y < 0.12;
        hCol.push(below ? 0.46 : 1, below ? 0.24 : 1, below ? 0.2 : 1);
      }
    }
    for (let i = 0; i < NS; i++) {
      for (let j = 0; j < NC; j++) {
        const a = i * (NC + 1) + j, b = a + NC + 1;
        hIdx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const hullGeo = new THREE.BufferGeometry();
    hullGeo.setAttribute('position', new THREE.Float32BufferAttribute(hPos, 3));
    hullGeo.setAttribute('uv', new THREE.Float32BufferAttribute(hUv, 2));
    hullGeo.setAttribute('color', new THREE.Float32BufferAttribute(hCol, 3));
    hullGeo.setIndex(hIdx);
    hullGeo.computeVertexNormals();
    const hullMeshObj = new THREE.Mesh(hullGeo, hullMat);
    this.hullMesh.add(hullMeshObj);

    // 甲板（随舷弧曲面贴合）
    const dPos: number[] = [], dUv: number[] = [], dIdx: number[] = [];
    for (let i = 0; i <= NS; i++) {
      const t = i / NS;
      const z = THREE.MathUtils.lerp(HULL_LEN_STERN, HULL_LEN_BOW, t);
      const w = hullHalfWidth(t) * 0.985, y = hullDeckY(t) + 0.02;
      dPos.push(-w, y, z, w, y, z);
      dUv.push(0, t * 4, 1.4, t * 4);
      if (i < NS) {
        const a = i * 2;
        dIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    const deckGeo = new THREE.BufferGeometry();
    deckGeo.setAttribute('position', new THREE.Float32BufferAttribute(dPos, 3));
    deckGeo.setAttribute('uv', new THREE.Float32BufferAttribute(dUv, 2));
    deckGeo.setIndex(dIdx);
    deckGeo.computeVertexNormals();
    this.hullMesh.add(new THREE.Mesh(deckGeo, deckMat));

    // 尾封板（船尾横板）
    const sternShape = new THREE.Shape();
    const sw = hullHalfWidth(0), sdy = hullDeckY(0), sby = hullBottomY(0);
    for (let j = 0; j <= 24; j++) {
      const u = (j / 24) * 2 - 1;
      const x = -sw * Math.sin(u * Math.PI * 0.5);
      const y = sdy - (sdy - sby) * Math.pow(Math.cos(u * Math.PI * 0.5), 0.62);
      if (j === 0) sternShape.moveTo(x, y); else sternShape.lineTo(x, y);
    }
    sternShape.closePath();
    const transom = new THREE.Mesh(new THREE.ShapeGeometry(sternShape), trimMat);
    transom.position.z = HULL_LEN_STERN + 0.01;
    this.hullMesh.add(transom);

    // 舷墙板 + 扶手栏杆 + 两道护舷木 + 铜水线
    for (const side of [-1, 1]) {
      const sheerPts: THREE.Vector3[] = [];
      const railTopPts: THREE.Vector3[] = [];
      const wale1: THREE.Vector3[] = [], wale2: THREE.Vector3[] = [];
      const wallPos: number[] = [], wallIdx: number[] = [];
      for (let i = 0; i <= 32; i++) {
        const t = i / 32;
        const z = THREE.MathUtils.lerp(HULL_LEN_STERN, HULL_LEN_BOW, t);
        const w = hullHalfWidth(t), y = hullDeckY(t);
        const x = side * (w + 0.02);
        sheerPts.push(new THREE.Vector3(x, y, z));
        railTopPts.push(new THREE.Vector3(x, y + 0.44, z));
        wale1.push(new THREE.Vector3(side * (w + 0.07), y - 0.3, z));
        wale2.push(new THREE.Vector3(side * (w * 0.94 + 0.07), y * 0.55, z));
        wallPos.push(x, y, z, x, y + 0.44, z);
        if (i < 32) {
          const a = i * 2;
          if (side > 0) wallIdx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
          else wallIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
      const wallGeo = new THREE.BufferGeometry();
      wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(wallPos, 3));
      wallGeo.setIndex(wallIdx);
      wallGeo.computeVertexNormals();
      const wallMat = new THREE.MeshStandardMaterial({ map: wood, color: 0x8c6647, roughness: 0.8, side: THREE.DoubleSide });
      this.hullMesh.add(new THREE.Mesh(wallGeo, wallMat));
      this.hullMesh.add(tubeThrough(railTopPts, 0.065, trimMat, false, 48));
      this.hullMesh.add(tubeThrough(wale1, 0.075, trimMat, false, 48));
      this.hullMesh.add(tubeThrough(wale2, 0.065, trimMat, false, 48));
      // 栏杆短柱
      for (let i = 2; i < 31; i += 3) {
        const p = sheerPts[i], q = railTopPts[i];
        this.hullMesh.add(beamBetween(p, q, 0.03, brassMat, 6));
      }
      // 舷侧铜圈舷窗（暖光）
      for (const zPos of [-3.4, -2.0, 1.6]) {
        const t = (zPos - HULL_LEN_BOW) / (HULL_LEN_STERN - HULL_LEN_BOW);
        const hw = hullHalfWidth(Math.max(0, Math.min(1, t)));
        const py = 0.92;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.035, 8, 16), brassMat);
        ring.rotation.y = Math.PI / 2;
        ring.position.set(side * (hw + 0.03), py, zPos);
        this.hullMesh.add(ring);
        const glass = new THREE.Mesh(
          new THREE.CircleGeometry(0.13, 12),
          new THREE.MeshStandardMaterial({ color: 0xffe1a6, emissive: 0xffb347, emissiveIntensity: 1.1 }),
        );
        glass.rotation.y = side * Math.PI / 2;
        glass.position.set(side * (hw + 0.025), py, zPos);
        this.hullMesh.add(glass);
      }
    }

    // 龙骨、舵叶与舵柄
    this.hullMesh.add(beamBetween(new THREE.Vector3(0, -0.95, 4.6), new THREE.Vector3(0, -0.85, -6.5), 0.14, trimMat, 6));
    this.rudderMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.65, 0.85), trimMat);
    this.rudderMesh.position.set(0, -0.15, 5.15);
    this.hullMesh.add(this.rudderMesh);

    // ---------- 2. 船尾舱室、暖窗、舱灯与舵轮 ----------
    const cabin = roundedBox(2.78, 1.12, 3.05, 0.08, new THREE.MeshStandardMaterial({ map: wood, color: 0xb99068, roughness: 0.75 }));
    cabin.position.set(0, 1.98, 2.88);
    this.hullMesh.add(cabin);
    const cabinRoof = roundedBox(3.02, 0.14, 3.3, 0.05, trimMat);
    cabinRoof.position.set(0, 2.6, 2.88);
    this.hullMesh.add(cabinRoof);
    const windowMat = new THREE.MeshStandardMaterial({
      color: 0xffe6b8, emissive: 0xffae42, emissiveIntensity: 1.5, roughness: 0.3,
    });
    for (const side of [-1, 1]) {
      for (const wz of [2.05, 3.55]) {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.62), brassMat);
        frame.position.set(side * 1.39, 2.08, wz);
        this.hullMesh.add(frame);
        const pane = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.32, 0.48), windowMat);
        pane.position.set(side * 1.395, 2.08, wz);
        this.hullMesh.add(pane);
      }
    }
    for (const wx of [-0.82, 0, 0.82]) {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.44, 0.08), brassMat);
      frame.position.set(wx, 2.08, 4.41);
      this.hullMesh.add(frame);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.1), windowMat);
      pane.position.set(wx, 2.08, 4.415);
      this.hullMesh.add(pane);
    }
    // 天窗与舱顶杂物
    const skylight = roundedBox(0.95, 0.22, 0.85, 0.03, brassMat);
    skylight.position.set(0.45, 2.76, 2.6);
    this.hullMesh.add(skylight);
    const skyGlass = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, 0.66), windowMat);
    skyGlass.position.set(0.45, 2.88, 2.6);
    this.hullMesh.add(skyGlass);
    // 前甲板货舱盖
    const foreHatch = roundedBox(1.15, 0.24, 1.35, 0.04, trimMat);
    foreHatch.position.set(0, 1.5, -3.3);
    this.hullMesh.add(foreHatch);

    // 舵轮（带 10 根辐条手柄、铜轮毂与基座）
    const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.95, 0.34), trimMat);
    pedestal.position.set(0, 1.92, 0.72);
    this.hullMesh.add(pedestal);
    this.helmWheel.position.set(0, 2.52, 0.5);
    const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.042, 8, 28), darkWoodMat);
    this.helmWheel.add(wheelRim);
    const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 10), brassMat);
    wheelHub.rotation.x = Math.PI / 2;
    this.helmWheel.add(wheelHub);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const p1 = new THREE.Vector3(Math.cos(a) * 0.08, Math.sin(a) * 0.08, 0);
      const p2 = new THREE.Vector3(Math.cos(a) * 0.82, Math.sin(a) * 0.82, 0);
      this.helmWheel.add(beamBetween(p1, p2, 0.025, darkWoodMat, 6));
    }
    this.hullMesh.add(this.helmWheel);
    // 罗经柜（暖色玻璃罩）
    const binnacle = roundedBox(0.36, 0.62, 0.36, 0.03, darkWoodMat);
    binnacle.position.set(0.65, 1.8, 0.85);
    this.hullMesh.add(binnacle);
    const compassDome = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), windowMat);
    compassDome.position.set(0.65, 2.15, 0.85);
    this.hullMesh.add(compassDome);

    // 甲板盘绳、木桶与系缆桩
    for (const [rx, rz] of [[-0.95, -2.0], [0.95, -2.1], [-0.9, 4.0]] as const) {
      for (let k = 0; k < 3; k++) {
        const coil = new THREE.Mesh(new THREE.TorusGeometry(0.26 - k * 0.05, 0.04, 6, 16), ropeMat);
        coil.rotation.x = Math.PI / 2;
        coil.position.set(rx, 1.48 + k * 0.045, rz);
        this.hullMesh.add(coil);
      }
    }
    for (const [bx, bz] of [[-1.05, -2.4], [1.0, 1.55]] as const) {
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.24, 0.62, 12), darkWoodMat);
      barrel.position.set(bx, 1.78, bz);
      this.hullMesh.add(barrel);
      for (const by of [-0.2, 0.2]) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.018, 6, 14), ironMat);
        band.rotation.x = Math.PI / 2;
        band.position.set(bx, 1.78 + by, bz);
        this.hullMesh.add(band);
      }
    }
    // 铁锚挂于右舷船首
    const anchorGroup = new THREE.Group();
    anchorGroup.position.set(1.32, 1.0, -5.0);
    const shank = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.05, 6), ironMat);
    anchorGroup.add(shank);
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.06), ironMat);
    stock.position.y = 0.36;
    anchorGroup.add(stock);
    const flukes = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.045, 6, 12, Math.PI), ironMat);
    flukes.position.y = -0.42;
    flukes.rotation.z = Math.PI;
    anchorGroup.add(flukes);
    anchorGroup.rotation.z = 0.22;
    this.hullMesh.add(anchorGroup);

    // 舷灯（左红右绿）与灯罩
    for (const side of [-1, 1]) {
      const navBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.24), brassMat);
      navBox.position.set(side * 1.88, 1.95, -2.8);
      this.hullMesh.add(navBox);
      const lens = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 8, 8),
        new THREE.MeshStandardMaterial({ color: side < 0 ? 0xff5555 : 0x66ff99, emissive: side < 0 ? 0xff2222 : 0x22ff77, emissiveIntensity: 1.8 }),
      );
      lens.position.set(side * 1.99, 1.95, -2.8);
      this.hullMesh.add(lens);
    }

    // 船尾舱灯（铜座玻璃风灯 + 光晕 + 暖点光）
    const lanternPos = new THREE.Vector3(0, 4.35, 4.68);
    this.hullMesh.add(beamBetween(new THREE.Vector3(0, 2.68, 4.32), new THREE.Vector3(0, 4.62, 4.48), 0.045, ironMat, 8));
    const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.12, 10), brassMat);
    lBase.position.copy(lanternPos).y -= 0.3;
    this.hullMesh.add(lBase);
    const lCap = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.24, 10), brassMat);
    lCap.position.copy(lanternPos).y += 0.34;
    this.hullMesh.add(lCap);
    this.lanternGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffedb8, emissive: 0xffc257, emissiveIntensity: 2.4, roughness: 0.2,
    });
    const lGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.19, 0.5, 10), this.lanternGlowMat);
    lGlass.position.copy(lanternPos);
    this.hullMesh.add(lGlass);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const off = new THREE.Vector3(Math.cos(a) * 0.21, 0, Math.sin(a) * 0.21);
      this.hullMesh.add(beamBetween(lanternPos.clone().add(off).add(new THREE.Vector3(0, -0.28, 0)), lanternPos.clone().add(off).add(new THREE.Vector3(0, 0.28, 0)), 0.016, brassMat, 5));
    }
    const lSprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowSpriteTexture(), color: 0xffc86b, transparent: true, opacity: 0.7,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    lSprite.scale.set(3.2, 3.2, 1);
    lSprite.position.copy(lanternPos);
    this.hullMesh.add(lSprite);
    this.lanternLight = new THREE.PointLight(0xffc766, 46, 30, 1.8);
    this.lanternLight.position.set(0, 4.1, 3.8);
    this.hullMesh.add(this.lanternLight);

    // 首斜桁 + 船首灯 + 牵索
    this.hullMesh.add(beamBetween(new THREE.Vector3(0, 2.02, -4.5), new THREE.Vector3(0, 3.22, -9.9), 0.13, sparMat, 10, 0.065));
    this.hullMesh.add(beamBetween(new THREE.Vector3(0, 0.35, -6.5), new THREE.Vector3(0, 3.18, -9.7), 0.025, ironMat, 5)); // bobstay

    // ---------- 3. 主桅、横撑与静索具 ----------
    const mastZ = -0.6;
    this.hullMesh.add(beamBetween(new THREE.Vector3(0, 1.25, mastZ), new THREE.Vector3(0, 16.7, mastZ), 0.22, sparMat, 14, 0.105));
    for (let y = 2.6; y < 15.8; y += 2.2) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.21 - (y - 2.6) * 0.006, 0.018, 6, 14), ironMat);
      band.rotation.x = Math.PI / 2;
      band.position.set(0, y, mastZ);
      this.hullMesh.add(band);
    }
    // 横撑木与桅楼托板
    const spreaderY = 11.1;
    this.hullMesh.add(beamBetween(new THREE.Vector3(-1.85, spreaderY, mastZ), new THREE.Vector3(1.85, spreaderY, mastZ), 0.055, sparMat, 8));
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.08, 12), trimMat);
    cap.position.set(0, spreaderY + 0.05, mastZ);
    this.hullMesh.add(cap);

    // 左右支索（shrouds）与绳梯横索（ratlines）
    const ratPts: THREE.Vector3[] = [];
    for (const side of [-1, 1]) {
      const chainZ = [-0.05, -0.58, -1.1];
      const tops: THREE.Vector3[] = [];
      chainZ.forEach((cz, idx) => {
        const bottom = new THREE.Vector3(side * 1.86, 1.72, cz);
        const top = new THREE.Vector3(side * (0.22 + idx * 0.08), spreaderY, mastZ + (idx - 1) * 0.08);
        this.hullMesh.add(beamBetween(bottom, top, 0.022, ironMat, 5));
        tops.push(top);
        // 桅顶副支索
        this.hullMesh.add(beamBetween(top, new THREE.Vector3(side * 0.08, 15.7, mastZ), 0.016, ironMat, 5));
      });
      // 绳梯：连接相邻 shroud 之间的水平细索（外侧两条 shroud 之间）
      for (let ry = 2.3; ry < spreaderY - 0.2; ry += 0.52) {
        for (let k = 0; k < 2; k++) {
          const aBot = new THREE.Vector3(side * 1.86, 1.72, chainZ[k]);
          const bBot = new THREE.Vector3(side * 1.86, 1.72, chainZ[k + 1]);
          const f = (ry - 1.72) / (spreaderY - 1.72);
          const p1 = aBot.clone().lerp(tops[k], f);
          const p2 = bBot.clone().lerp(tops[k + 1], f);
          ratPts.push(p1, p2);
        }
      }
      // 后支索（backstay）
      this.hullMesh.add(beamBetween(new THREE.Vector3(side * 0.08, 16.1, mastZ), new THREE.Vector3(side * 1.5, 2.35, 4.55), 0.02, ironMat, 5));
    }
    this.hullMesh.add(lineSegments(ratPts, 0x332a20, 0.95));
    // 前支索（forestay，前帆挂在其下段）
    const forestayTop = new THREE.Vector3(0, 15.95, mastZ);
    const forestayTack = new THREE.Vector3(0, 3.18, -9.65);
    this.hullMesh.add(beamBetween(forestayTop, forestayTack, 0.024, ironMat, 6));
    this.hullMesh.add(beamBetween(new THREE.Vector3(0, 13.2, mastZ), new THREE.Vector3(0, 2.28, -6.65), 0.02, ironMat, 5));

    // ---------- 4. 主帆桁（绕桅旋转）+ 曲面斜桁主帆 ----------
    this.boom.position.set(0, 2.62, mastZ);
    const boomRod = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 6.95, 10), sparMat);
    boomRod.rotation.x = Math.PI / 2;
    boomRod.position.set(0, 0, 3.4);
    this.boom.add(boomRod);
    // 帆桁根部的桅箍
    const jaws = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.03, 6, 14), darkWoodMat);
    jaws.rotation.x = Math.PI / 2;
    this.boom.add(jaws);

    this.gaffSpar = dynamicSpar(sparMat, 0.055, 0.075);
    this.boom.add(this.gaffSpar);

    const sailTex = sailTexture();
    const sailMat = new THREE.MeshStandardMaterial({
      map: sailTex, bumpMap: sailBumpTexture(), bumpScale: 0.045,
      side: THREE.DoubleSide, roughness: 0.88,
      emissive: new THREE.Color(0x4a3b22), emissiveIntensity: 0.22,
    });
    const SU = 18, SV = 22;
    const sailGeo = new THREE.BufferGeometry();
    const sPos = new Float32Array((SU + 1) * (SV + 1) * 3);
    const sUv = new Float32Array((SU + 1) * (SV + 1) * 2);
    const sIdx: number[] = [];
    for (let iv = 0; iv <= SV; iv++) {
      for (let iu = 0; iu <= SU; iu++) {
        const k = iv * (SU + 1) + iu;
        sUv[k * 2] = iu / SU;
        sUv[k * 2 + 1] = 1 - iv / SV;
        if (iu < SU && iv < SV) {
          const a = k, b = k + 1, c = k + SU + 1, d = c + 1;
          sIdx.push(a, c, b, b, c, d);
        }
      }
    }
    sailGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    sailGeo.setAttribute('uv', new THREE.BufferAttribute(sUv, 2));
    sailGeo.setIndex(sIdx);
    this.sailMesh = new THREE.Mesh(sailGeo, sailMat);
    this.sailMesh.frustumCulled = false;
    this.boom.add(this.sailMesh);
    this.hullMesh.add(this.boom);
    // 四条帆边绳索（luff/head/leech/foot 细绳线）
    const ropeLineMat = new THREE.LineBasicMaterial({ color: 0x6d593d });
    for (let i = 0; i < 4; i++) {
      const lg = new THREE.BufferGeometry();
      lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(40 * 3), 3));
      const line = new THREE.Line(lg, ropeLineMat);
      line.frustumCulled = false;
      this.sailLines.push(line);
      this.boom.add(line);
    }

    // ---------- 5. 曲面前三角帆（Jib） ----------
    const JU = 14, JV = 18;
    const jibGeo = new THREE.BufferGeometry();
    const jPos = new Float32Array((JU + 1) * (JV + 1) * 3);
    const jUv = new Float32Array((JU + 1) * (JV + 1) * 2);
    const jIdx: number[] = [];
    for (let iv = 0; iv <= JV; iv++) {
      for (let iu = 0; iu <= JU; iu++) {
        const k = iv * (JU + 1) + iu;
        jUv[k * 2] = iu / JU;
        jUv[k * 2 + 1] = 1 - iv / JV;
        if (iu < JU && iv < JV) {
          const a = k, b = k + 1, c = k + JU + 1, d = c + 1;
          jIdx.push(a, b, c, b, d, c);
        }
      }
    }
    jibGeo.setAttribute('position', new THREE.BufferAttribute(jPos, 3));
    jibGeo.setAttribute('uv', new THREE.BufferAttribute(jUv, 2));
    jibGeo.setIndex(jIdx);
    this.jibMesh = new THREE.Mesh(jibGeo, sailMat.clone());
    this.jibMesh.frustumCulled = false;
    this.hullMesh.add(this.jibMesh);
    for (let i = 0; i < 3; i++) {
      const lg = new THREE.BufferGeometry();
      lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(32 * 3), 3));
      const line = new THREE.Line(lg, ropeLineMat);
      line.frustumCulled = false;
      this.jibLines.push(line);
      this.hullMesh.add(line);
    }

    // 主帆后下角操纵索（sheet，随帆桁偏转实时更新）
    {
      const lg = new THREE.BufferGeometry();
      lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(4 * 3), 3));
      this.boomSheetLine = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: 0x8c7452 }));
      this.boomSheetLine.frustumCulled = false;
      this.hullMesh.add(this.boomSheetLine);
    }

    // 桅顶信号旗（细分网格，随风摆动）
    const flagGeo = new THREE.PlaneGeometry(2.2, 0.85, 14, 4);
    flagGeo.translate(1.1, 0, 0); // 左缘在 x=0
    flagGeo.rotateY(-Math.PI / 2); // 旗面沿船尾 +Z 方向展开
    this.flagMesh = new THREE.Mesh(flagGeo, new THREE.MeshStandardMaterial({
      color: 0xa6362c, roughness: 0.85, side: THREE.DoubleSide, emissive: 0x2a0805, emissiveIntensity: 0.4,
    }));
    this.flagMesh.position.set(0, 16.35, mastZ);
    this.hullMesh.add(this.flagMesh);
    // 桅顶铜球
    const truck = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), brassMat);
    truck.position.set(0, 16.78, mastZ);
    this.hullMesh.add(truck);

    // 船体轮廓补光（柔和冷光，避免背光面死黑）
    const rimFill = new THREE.PointLight(0x9cc4ff, 18, 36, 1.6);
    rimFill.position.set(-3.5, 9.5, 4.5);
    this.hullMesh.add(rimFill);

    this.group.add(this.hullMesh);

    // 初始化帆面顶点（贴附船体后按初始风况对齐一次）
    this.snapSails(Math.PI * 0.25, 8);
  }

  /** 计算舷角与最优调帆（航行与标题展示共用） */
  private computeAero(windDir: number, windSpeed: number): void {
    const s = this.state;
    this.lastWindSpeed = windSpeed;
    const upwindDir = windDir + Math.PI;
    const offWind = Math.abs(angDiff(s.heading, upwindDir));
    const noGo = THREE.MathUtils.degToRad(30);
    let pointFactor: number;
    if (offWind < noGo) {
      pointFactor = 0.12 + (offWind / noGo) * 0.1;
    } else {
      const t = (offWind - noGo) / (Math.PI - noGo);
      pointFactor = 0.55 + Math.sin(t * Math.PI) * 0.5 - t * 0.12;
    }
    s.pointFactor = pointFactor;
    const windSide = Math.sign(angDiff(s.heading, windDir)) || 1;
    const optimalTrim = -windSide * Math.min(offWind / Math.PI, 1) * 0.9;
    s.optimalTrim = optimalTrim;
    const trimErr = Math.abs(s.sailTrim - optimalTrim);
    s.trimQuality = THREE.MathUtils.clamp(1 - trimErr / 0.9, 0.15, 1);
  }

  /** 非航行状态下只更新受风姿态（供标题页船体随浪与鼓帆使用） */
  setWind(windDir: number, windSpeed: number): void {
    this.computeAero(windDir, windSpeed);
  }

  /** 立即对齐帆桁角/吃风面积到当前风况（开局、标题页就位，避免从初始值慢慢摆过零位） */
  snapSails(windDir: number, windSpeed: number): void {
    this.setWind(windDir, windSpeed);
    this.updateSailGeometry(0.016, true);
  }

  update(dt: number, windDir: number, windSpeed: number, input: { rudder: number; sailDelta: number; trimDelta: number }): void {
    const s = this.state;
    s.sailAmount = THREE.MathUtils.clamp(s.sailAmount + input.sailDelta * dt * 0.8, 0, 1);
    s.sailTrim = THREE.MathUtils.clamp(s.sailTrim + input.trimDelta * dt * 1.4, -1, 1);
    s.rudder = input.rudder;

    this.computeAero(windDir, windSpeed);

    const target = this.maxSpeed * (windSpeed / 15) * s.pointFactor * s.trimQuality * s.sailAmount;
    const accel = target > s.speed ? 2.2 : 3.2;
    s.speed += THREE.MathUtils.clamp(target - s.speed, -accel * dt, accel * dt * 0.8);

    const turnRate = s.rudder * (0.35 + (s.speed / this.maxSpeed) * 0.9);
    s.heading -= turnRate * dt;

    s.pos.x += Math.sin(s.heading) * s.speed * dt * -1;
    s.pos.z += Math.cos(s.heading) * s.speed * dt * -1;
  }

  /** 更新曲面鼓风主帆/前帆顶点与帆边绳索 */
  private updateSailGeometry(dt: number, snap = false): void {
    const s = this.state;
    // 帆桁目标偏角：结合最优帆位与玩家微调，并保留最小横倾角（>=28°）避免正对船尾侧看
    const trimSeed = Math.abs(s.optimalTrim) > 0.08 ? s.optimalTrim : (s.optimalTrim >= 0 ? 0.12 : -0.12);
    const sign = Math.sign(trimSeed);
    let targetBoom = trimSeed * 1.25 + sign * 0.28 - s.sailTrim * 0.45;
    targetBoom = THREE.MathUtils.clamp(targetBoom, -1.32, 1.32);
    if (Math.abs(targetBoom) < 0.5) targetBoom = (targetBoom >= 0 ? 1 : -1) * 0.5;
    this.boomAngle = snap ? targetBoom : this.boomAngle + (targetBoom - this.boomAngle) * (1 - Math.exp(-dt * 4.2));
    this.boom.rotation.y = this.boomAngle;

    const bellyDir = Math.abs(Math.tanh(this.boomAngle * 3)) < 0.08 ? sign : Math.sign(Math.tanh(this.boomAngle * 3));
    const smoothSide = Math.tanh(this.boomAngle * 3);

    const visTarget = 0.32 + 0.68 * s.sailAmount;
    this.sailVis = snap ? visTarget : this.sailVis + (visTarget - this.sailVis) * (1 - Math.exp(-dt * 5));
    const fs = 0.42 + 0.58 * this.sailVis; // 帆脚长度比例
    const hs = 0.48 + 0.52 * this.sailVis; // 帆高比例

    // 斜桁两端（随收放高度微降）
    const throat = new THREE.Vector3(0, 0.12 + 11.05 * hs, 0.06);
    const peak = new THREE.Vector3(0, throat.y + 1.95 * (0.7 + 0.3 * hs), 0.06 + 4.45 * (0.75 + 0.25 * fs));
    placeSpar(this.gaffSpar, throat, peak);

    const tack = new THREE.Vector3(0, 0.12, 0.1);
    const clew = new THREE.Vector3(0, 0.24, 6.55 * fs);
    const bellyAmp = (0.85 + 0.85 * s.sailAmount) * (0.78 + 0.32 * s.trimQuality) * (0.8 + 0.2 * Math.min(1.4, this.lastWindSpeed / 10));

    const SU = 18, SV = 22;
    const posAttr = this.sailMesh.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const samplePoint = (u: number, v: number, out: THREE.Vector3): THREE.Vector3 => {
      const fx = THREE.MathUtils.lerp(tack.x, clew.x, u);
      const fy = THREE.MathUtils.lerp(tack.y, clew.y, u);
      const fz = THREE.MathUtils.lerp(tack.z, clew.z, u);
      const hx = THREE.MathUtils.lerp(throat.x, peak.x, u);
      const hy = THREE.MathUtils.lerp(throat.y, peak.y, u);
      const hz = THREE.MathUtils.lerp(throat.z, peak.z, u);
      out.set(
        THREE.MathUtils.lerp(fx, hx, v),
        THREE.MathUtils.lerp(fy, hy, v),
        THREE.MathUtils.lerp(fz, hz, v),
      );
      // 外缘弧线（roach）让帆后缘饱满外鼓
      out.z += u * u * u * Math.sin(Math.PI * v) * 0.48 * fs;
      // 吃风鼓度：弦向中部饱满、上下边收束，即使接近侧看也有弧面体积
      const shape = Math.pow(Math.max(0, Math.sin(Math.PI * u)), 0.85) * Math.pow(Math.max(0, Math.sin(Math.PI * v)), 0.72);
      out.x += smoothSide * bellyAmp * shape;
      return out;
    };
    const tmp = new THREE.Vector3();
    for (let iv = 0; iv <= SV; iv++) {
      for (let iu = 0; iu <= SU; iu++) {
        const k = iv * (SU + 1) + iu;
        samplePoint(iu / SU, iv / SV, tmp);
        arr[k * 3] = tmp.x;
        arr[k * 3 + 1] = tmp.y;
        arr[k * 3 + 2] = tmp.z;
      }
    }
    posAttr.needsUpdate = true;
    this.sailMesh.geometry.computeVertexNormals();

    // 帆边绳索（0: 前缘 u=0, 1: 上缘 v=1, 2: 后缘 u=1, 3: 下缘 v=0）
    const writePolyline = (line: THREE.Line, pts: THREE.Vector3[]) => {
      const la = line.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < pts.length; i++) la.setXYZ(i, pts[i].x, pts[i].y, pts[i].z);
      la.needsUpdate = true;
      line.geometry.computeBoundingSphere();
    };
    for (let edge = 0; edge < 4; edge++) {
      const N = 24, pts: THREE.Vector3[] = [];
      for (let i = 0; i <= N; i++) {
        const f = i / N;
        let u = f, v = f;
        if (edge === 0) { u = 0; v = f; }
        if (edge === 1) { u = f; v = 1; }
        if (edge === 2) { u = 1; v = 1 - f; }
        if (edge === 3) { u = 1 - f; v = 0; }
        pts.push(samplePoint(u, v, new THREE.Vector3()));
      }
      writePolyline(this.sailLines[edge], pts);
    }

    // 前帆：挂在森林前支索上的曲面三角帆，后下角随帆桁侧向受风偏移
    const head = forestayLerp(0.73);
    const jTack = new THREE.Vector3(0, 3.14, -9.45);
    const jClew = new THREE.Vector3(smoothSide * 1.35, 3.05, THREE.MathUtils.lerp(-5.0, -2.15, this.sailVis));
    const jBelly = (0.55 + 0.75 * s.sailAmount) * (0.8 + 0.3 * s.trimQuality);
    const JU = 14, JV = 18;
    const jAttr = this.jibMesh.geometry.getAttribute('position') as THREE.BufferAttribute;
    const jArr = jAttr.array as Float32Array;
    const jSample = (u: number, v: number, out: THREE.Vector3): THREE.Vector3 => {
      const fxp = THREE.MathUtils.lerp(jTack.x, jClew.x, u);
      const fyp = THREE.MathUtils.lerp(jTack.y, jClew.y, u);
      const fzp = THREE.MathUtils.lerp(jTack.z, jClew.z, u);
      out.set(
        THREE.MathUtils.lerp(fxp, head.x, v),
        THREE.MathUtils.lerp(fyp, head.y, v),
        THREE.MathUtils.lerp(fzp, head.z, v),
      );
      const shape = Math.pow(Math.max(0, Math.sin(Math.PI * u)), 0.85) * Math.pow(Math.max(0, Math.sin(Math.PI * v)), 0.75);
      out.x += smoothSide * jBelly * shape + bellyDir * 0.001; // smoothSide 主导鼓风方向
      out.y -= shape * 0.18;
      return out;
    };
    for (let iv = 0; iv <= JV; iv++) {
      for (let iu = 0; iu <= JU; iu++) {
        const k = iv * (JU + 1) + iu;
        jSample(iu / JU, iv / JV, tmp);
        jArr[k * 3] = tmp.x;
        jArr[k * 3 + 1] = tmp.y;
        jArr[k * 3 + 2] = tmp.z;
      }
    }
    jAttr.needsUpdate = true;
    this.jibMesh.geometry.computeVertexNormals();
    for (let edge = 0; edge < 3; edge++) {
      const N = 20, pts: THREE.Vector3[] = [];
      for (let i = 0; i <= N; i++) {
        const f = i / N;
        let u = f, v = f;
        if (edge === 0) { u = 0; v = f; }
        if (edge === 1) { u = 1 - f; v = 1 - f; }
        if (edge === 2) { u = 1 - f; v = 0; }
        pts.push(jSample(u, v, new THREE.Vector3()));
      }
      writePolyline(this.jibLines[edge], pts);
    }

    // 后下角操纵索：帆桁末端 → 船尾左右绞盘
    const boomEndLocal = new THREE.Vector3(0, 0, 6.2 * fs).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.boomAngle);
    const mastLocal = this.boom.position.clone();
    const endInHull = mastLocal.clone().add(boomEndLocal);
    const cleatInHull = new THREE.Vector3(Math.sign(this.boomAngle) * 1.05, 1.72, 3.6);
    const bs = this.boomSheetLine.geometry.getAttribute('position') as THREE.BufferAttribute;
    bs.setXYZ(0, endInHull.x, endInHull.y, endInHull.z);
    bs.setXYZ(1, THREE.MathUtils.lerp(endInHull.x, cleatInHull.x, 0.5), Math.min(endInHull.y, cleatInHull.y) - 0.35, THREE.MathUtils.lerp(endInHull.z, cleatInHull.z, 0.5));
    bs.setXYZ(2, cleatInHull.x, cleatInHull.y, cleatInHull.z);
    bs.setXYZ(3, cleatInHull.x, cleatInHull.y, cleatInHull.z);
    bs.needsUpdate = true;

    const jMats = this.jibMesh.material as THREE.MeshStandardMaterial;
    jMats.emissive.setRGB(0.24, 0.19, 0.11);
    jMats.emissiveIntensity = 0.25 + 0.35 * s.trimQuality * s.sailAmount;
  }

  /** 根据波浪设置浮沉/侧倾，并驱动帆面鼓风、舵轮/舵叶/信号旗动画 */
  applyWaveMotion(oceanH: (x: number, z: number) => number, t: number, dt = 0.016): void {
    const s = this.state;
    const h = oceanH(s.pos.x, s.pos.z);
    const hAhead = oceanH(s.pos.x + Math.sin(s.heading) * -5, s.pos.z + Math.cos(s.heading) * -5);
    const hSide = oceanH(s.pos.x + Math.cos(s.heading) * 4, s.pos.z - Math.sin(s.heading) * 4);

    this.group.position.set(s.pos.x, h + 0.2, s.pos.z);
    this.group.rotation.set(0, s.heading, 0);

    const pitch = Math.atan2(hAhead - h, 5) * 0.85 + Math.sin(t * 0.9) * 0.012;
    const waveRoll = Math.atan2(hSide - h, 4) * 0.75;
    const rudderRoll = s.rudder * (s.speed / this.maxSpeed) * 0.2;
    this.hullMesh.rotation.x = pitch;
    this.hullMesh.rotation.z = waveRoll + rudderRoll;

    this.rudderMesh.rotation.y = s.rudder * 0.55;
    this.helmWheel.rotation.z = -s.rudder * 1.8;
    this.lanternGlowMat.emissiveIntensity = 2.2 + Math.sin(t * 7.3) * 0.22 + Math.sin(t * 13.1) * 0.12;
    this.lanternLight.intensity = 46 + Math.sin(t * 6.1) * 4;

    // 帆吃风暖透光反馈（受光且不透灰）
    const mat = this.sailMesh.material as THREE.MeshStandardMaterial;
    const q = s.trimQuality * s.sailAmount;
    mat.emissive.setRGB(0.24 + 0.18 * q, 0.2 + 0.14 * q, 0.12 + 0.06 * q);
    mat.emissiveIntensity = 0.45 + 0.35 * q;

    // 信号旗迎风抖动
    const fp = this.flagMesh.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < fp.count; i++) {
      const z = fp.getZ(i);
      const flutter = Math.sin(z * 3.2 - t * 9.5) * 0.16 * (z / 2.2) + Math.sin(z * 6.5 - t * 14) * 0.05 * (z / 2.2);
      fp.setX(i, flutter);
    }
    fp.needsUpdate = true;
    this.flagMesh.geometry.computeVertexNormals();

    this.updateSailGeometry(dt);
  }

  tickWake(dt: number): boolean {
    this.wakeTimer += dt * this.state.speed;
    if (this.wakeTimer > 0.9) {
      this.wakeTimer = 0;
      return true;
    }
    return false;
  }

  /** 当前主帆桁偏角（供跟拍相机选择反侧机位） */
  getBoomAngle(): number {
    return this.boomAngle;
  }

  getForward(): THREE.Vector3 {
    return new THREE.Vector3(Math.sin(this.state.heading) * -1, 0, Math.cos(this.state.heading) * -1);
  }

  /** QA 辅助：主帆在屏幕上的像素投影宽度与高度（验证侧看不会缩成细线） */
  getSailScreenBounds(camera: THREE.PerspectiveCamera): { width: number; height: number } {
    this.group.updateMatrixWorld(true);
    const attr = this.sailMesh.geometry.getAttribute('position') as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < attr.count; i += 3) {
      v.fromBufferAttribute(attr, i).applyMatrix4(this.sailMesh.matrixWorld).project(camera);
      const sx = (v.x * 0.5 + 0.5) * window.innerWidth;
      const sy = (0.5 - v.y * 0.5) * window.innerHeight;
      minX = Math.min(minX, sx); maxX = Math.max(maxX, sx);
      minY = Math.min(minY, sy); maxY = Math.max(maxY, sy);
    }
    return { width: +(maxX - minX).toFixed(1), height: +(maxY - minY).toFixed(1) };
  }
}

/** 前支索上的挂点插值（与船体局部坐标严格一致） */
function forestayLerp(f: number): THREE.Vector3 {
  return new THREE.Vector3(0, 3.18, -9.65).lerp(new THREE.Vector3(0, 15.95, -0.6), f);
}
