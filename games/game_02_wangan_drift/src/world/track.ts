import * as THREE from 'three';
import { TrackQueryResult, TrackSample, GAME_CONFIG } from '../types';
import { createAsphaltTextures, createConcreteTexture, createRockTexture, createSignTexture, createGlowTexture, seededRandom } from './textures';

export const TRACK_HALF_WIDTH = 11.0;
export const TUNNEL_U_START = 0.54;
export const TUNNEL_U_END = 0.605;

// Star-shaped, non-self-intersecting control polygon (degrees monotonic around 360°).
const TRACK_SPEC: [number, number, number][] = [
  [0, 470, 16],       // start line on elevated bay expressway (heading +Z)
  [16, 470, 16],
  [34, 505, 20],
  [54, 575, 28],
  [74, 645, 40],
  [96, 665, 52],      // bay bridge apex
  [116, 635, 68],
  [132, 605, 86],     // foothill climb
  [148, 655, 100],
  [163, 685, 112],
  [178, 655, 118],
  [192, 600, 120],    // hairpin zone
  [206, 640, 118],
  [222, 700, 112],
  [238, 725, 102],    // north ridge crest
  [256, 655, 86],
  [272, 575, 68],     // switchback descent
  [288, 590, 52],
  [302, 640, 38],     // coastal descent
  [314, 545, 26],
  [326, 495, 20],
  [344, 470, 16],     // approach straight (-16°)
];

export interface SampleAtSResult {
  pos: THREE.Vector3;
  right: THREE.Vector2;   // (-fz, fx)
  forward: THREE.Vector2; // (fx, fz)
  yaw: number;
  curvature: number;
  s: number;              // wrapped 0..L
}

export interface GlowPointData {
  position: THREE.Vector3;
  color: THREE.Color;
  size: number;
}

// Batched additive halo points in a single draw call (lamps, beacons, neon signs, tunnel lights).
export function createGlowPoints(points: GlowPointData[], opacity = 0.85): THREE.Points {
  const n = points.length;
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const size = new Float32Array(n);
  points.forEach((p, i) => {
    pos[i * 3] = p.position.x;
    pos[i * 3 + 1] = p.position.y;
    pos[i * 3 + 2] = p.position.z;
    col[i * 3] = p.color.r;
    col[i * 3 + 1] = p.color.g;
    col[i * 3 + 2] = p.color.b;
    size[i] = p.size;
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uOpacity: { value: opacity },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    },
    vertexShader: `
      attribute vec3 aColor;
      attribute float aSize;
      varying vec3 vColor;
      uniform float uPixelRatio;
      void main() {
        vColor = aColor;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(1.0, -mv.z);
        gl_PointSize = clamp(aSize * 420.0 * uPixelRatio / dist, 2.0, 150.0);
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      uniform float uOpacity;
      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv) * 2.0;
        if (d > 1.0) discard;
        float a = pow(1.0 - d, 2.4) * uOpacity;
        gl_FragColor = vec4(vColor, a);
      }
    `,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  return pts;
}

export class Track {
  curve: THREE.CatmullRomCurve3;
  length: number;
  samples: TrackSample[] = [];
  readonly N = 1800;
  ds: number;
  group = new THREE.Group();
  asphaltMat: THREE.MeshStandardMaterial;
  startLightMats: THREE.MeshBasicMaterial[] = [];
  private skidMesh: THREE.Mesh;
  private skidPos: Float32Array;
  private skidAlpha: Float32Array;
  private skidCursor = 0;
  private readonly maxSkidQuads = 2600;
  private lastSkidL: Map<number, THREE.Vector3> = new Map();
  private lastSkidR: Map<number, THREE.Vector3> = new Map();

  constructor() {
    // Start spline at the straightaway (theta = 0)
    const spec = TRACK_SPEC;
    const pts = spec.map(([deg, r, y]) => {
      const t = (deg * Math.PI) / 180;
      return new THREE.Vector3(Math.cos(t) * r * 0.85, y, Math.sin(t) * r * 0.85);
    });
    this.curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal', 0.5);
    this.curve.arcLengthDivisions = 8000;
    this.curve.updateArcLengths();
    this.length = this.curve.getLength();
    this.ds = this.length / this.N;

    for (let i = 0; i < this.N; i++) {
      const u = i / this.N;
      const pos = this.curve.getPointAt(u);
      const next = this.curve.getPointAt(((i + 1) % this.N) / this.N);
      const prev = this.curve.getPointAt(((i - 1 + this.N) % this.N) / this.N);
      const tangent = next.clone().sub(prev).normalize();
      const fx = tangent.x;
      const fz = tangent.z;
      const lenXZ = Math.hypot(fx, fz) || 1;
      const nfx = fx / lenXZ;
      const nfz = fz / lenXZ;
      // Convention: car model faces local -Z. At rotation.y = yaw:
      //   forward = (-sin(yaw), -cos(yaw)), right (local +X) = (cos(yaw), -sin(yaw)) = cross(forward, up).
      // For track tangent (fx, fz): right = (-fz, fx), yaw = atan2(-fx, -fz).
      const right = new THREE.Vector2(-nfz, nfx);
      const yaw = Math.atan2(-nfx, -nfz);
      this.samples.push({
        pos,
        tangent,
        forwardXZ: new THREE.Vector2(nfx, nfz),
        rightXZ: right,
        yaw,
        curvature: 0,
        s: i * this.ds,
        u,
      });
    }
    // Signed curvature: cross = a.x*b.y - a.y*b.x; positive curvature = right turn (yaw decreasing).
    for (let i = 0; i < this.N; i++) {
      const a = this.samples[(i - 4 + this.N) % this.N].forwardXZ;
      const b = this.samples[(i + 4) % this.N].forwardXZ;
      const cross = a.x * b.y - a.y * b.x;
      const dot = THREE.MathUtils.clamp(a.dot(b), -1, 1);
      const angle = Math.atan2(cross, dot);
      this.samples[i].curvature = angle / (8 * this.ds);
    }
    // Smooth curvature slightly
    const rawCurv = this.samples.map((s) => s.curvature);
    for (let i = 0; i < this.N; i++) {
      let sum = 0;
      for (let k = -3; k <= 3; k++) sum += rawCurv[(i + k + this.N) % this.N];
      this.samples[i].curvature = sum / 7;
    }

    const { map, roughnessMap } = createAsphaltTextures();
    this.asphaltMat = new THREE.MeshStandardMaterial({
      map,
      roughnessMap,
      roughness: 0.85,
      metalness: 0.08,
      envMapIntensity: 0.7,
    });

    this.buildRoadSurface();
    this.buildMarkings();
    this.buildBarriers();
    this.buildStreetFurniture();
    this.buildGantries();
    this.buildTunnel();
    this.buildCornerChevrons();

    // Skid mark dynamic mesh
    this.skidPos = new Float32Array(this.maxSkidQuads * 4 * 3);
    this.skidAlpha = new Float32Array(this.maxSkidQuads * 4);
    const indices = new Uint32Array(this.maxSkidQuads * 6);
    for (let q = 0; q < this.maxSkidQuads; q++) {
      const v = q * 4;
      indices[q * 6] = v;
      indices[q * 6 + 1] = v + 1;
      indices[q * 6 + 2] = v + 2;
      indices[q * 6 + 3] = v;
      indices[q * 6 + 4] = v + 2;
      indices[q * 6 + 5] = v + 3;
    }
    const skidGeo = new THREE.BufferGeometry();
    skidGeo.setAttribute('position', new THREE.BufferAttribute(this.skidPos, 3).setUsage(THREE.DynamicDrawUsage));
    skidGeo.setAttribute('aAlpha', new THREE.BufferAttribute(this.skidAlpha, 1).setUsage(THREE.DynamicDrawUsage));
    skidGeo.setIndex(new THREE.BufferAttribute(indices, 1));
    skidGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 5000);
    const skidMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      uniforms: {},
      vertexShader: `
        attribute float aAlpha;
        varying float vAlpha;
        void main() {
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.001) discard;
          gl_FragColor = vec4(0.03, 0.03, 0.04, vAlpha);
        }
      `,
    });
    this.skidMesh = new THREE.Mesh(skidGeo, skidMat);
    this.skidMesh.frustumCulled = false;
    this.group.add(this.skidMesh);
  }

  isMountain(u: number): boolean {
    return u >= 0.355 && u <= 0.805;
  }

  isTunnel(u: number): boolean {
    return u >= TUNNEL_U_START && u <= TUNNEL_U_END;
  }

  // Builds a ribbon strip between lateral offsets l0..l1 and height offset yOff.
  private buildRibbon(
    l0: number,
    l1: number,
    yOff: number,
    material: THREE.Material,
    step = 1,
    uRepeatMeters = 24,
    vSpan = 1,
    uStartOffset = 0,
  ): THREE.Mesh {
    const count = Math.floor(this.N / step);
    const positions = new Float32Array((count + 1) * 2 * 3);
    const uvs = new Float32Array((count + 1) * 2 * 2);
    const indices: number[] = [];
    for (let k = 0; k <= count; k++) {
      const idx = (k * step) % this.N;
      const s = this.samples[idx];
      const base = k * 6;
      positions[base] = s.pos.x + s.rightXZ.x * l0;
      positions[base + 1] = s.pos.y + yOff;
      positions[base + 2] = s.pos.z + s.rightXZ.y * l0;
      positions[base + 3] = s.pos.x + s.rightXZ.x * l1;
      positions[base + 4] = s.pos.y + yOff;
      positions[base + 5] = s.pos.z + s.rightXZ.y * l1;
      const v = (uStartOffset + (k * step * this.ds)) / uRepeatMeters;
      const uvb = k * 4;
      uvs[uvb] = v;
      uvs[uvb + 1] = 0;
      uvs[uvb + 2] = v;
      uvs[uvb + 3] = vSpan;
      if (k < count) {
        const a = k * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, material);
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    return mesh;
  }

  // Ribbon along a vertical face (guardrail profile) at lateral offset lat, from h0 to h1.
  private buildSideRibbon(lat: number, h0: number, h1: number, material: THREE.Material, step = 2): THREE.Mesh {
    const count = Math.floor(this.N / step);
    const positions = new Float32Array((count + 1) * 2 * 3);
    const uvs = new Float32Array((count + 1) * 2 * 2);
    const indices: number[] = [];
    for (let k = 0; k <= count; k++) {
      const s = this.samples[(k * step) % this.N];
      const base = k * 6;
      positions[base] = s.pos.x + s.rightXZ.x * lat;
      positions[base + 1] = s.pos.y + h0;
      positions[base + 2] = s.pos.z + s.rightXZ.y * lat;
      positions[base + 3] = s.pos.x + s.rightXZ.x * lat;
      positions[base + 4] = s.pos.y + h1;
      positions[base + 5] = s.pos.z + s.rightXZ.y * lat;
      const uvb = k * 4;
      uvs[uvb] = (k * step * this.ds) / 8;
      uvs[uvb + 1] = 0;
      uvs[uvb + 2] = (k * step * this.ds) / 8;
      uvs[uvb + 3] = 1;
      if (k < count) {
        const a = k * 2;
        indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, material);
    mesh.frustumCulled = false;
    return mesh;
  }

  private buildRoadSurface(): void {
    // Slightly thicker shoulder road bed + asphalt
    const road = this.buildRibbon(-11.6, 11.6, 0, this.asphaltMat, 1, 23, 1);
    road.name = 'roadSurface';
    this.group.add(road);

    // Sub-structure concrete deck underside for elevated viaduct look
    const concrete = createConcreteTexture();
    concrete.repeat.set(1, 1);
    const deckMat = new THREE.MeshStandardMaterial({
      map: concrete,
      color: '#5d6470',
      roughness: 0.85,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    // Fascia side beams along both edges of deck (gives 3D thickness to viaduct)
    this.group.add(this.buildSideRibbon(-11.6, -1.35, 0.02, deckMat, 2));
    this.group.add(this.buildSideRibbon(11.6, -1.35, 0.02, deckMat, 2));
    this.group.add(this.buildRibbon(-11.65, 11.65, -1.35, deckMat, 3, 10, 1));

    // Red/white rumble curbs at road edges
    const curbCanvas = document.createElement('canvas');
    curbCanvas.width = 64;
    curbCanvas.height = 128;
    const cctx = curbCanvas.getContext('2d')!;
    cctx.fillStyle = '#d63b3b';
    cctx.fillRect(0, 0, 64, 64);
    cctx.fillStyle = '#f0f2f5';
    cctx.fillRect(0, 64, 64, 64);
    const curbTex = new THREE.CanvasTexture(curbCanvas);
    curbTex.wrapS = curbTex.wrapT = THREE.RepeatWrapping;
    curbTex.colorSpace = THREE.SRGBColorSpace;
    const curbMat = new THREE.MeshStandardMaterial({ map: curbTex, roughness: 0.55, metalness: 0.05, emissive: '#441111', emissiveMap: curbTex, emissiveIntensity: 0.18 });
    this.group.add(this.buildRibbon(-11.55, -10.95, 0.025, curbMat, 1, 4, 1));
    this.group.add(this.buildRibbon(10.95, 11.55, 0.025, curbMat, 1, 4, 1));
  }

  private buildMarkings(): void {
    const white = new THREE.MeshBasicMaterial({ color: '#d9e6f2', toneMapped: false });
    const yellow = new THREE.MeshBasicMaterial({ color: '#ffbf36', toneMapped: false });
    const pink = new THREE.MeshBasicMaterial({ color: '#ff3d8b', toneMapped: false });
    // Solid edge lines
    this.group.add(this.buildRibbon(-10.65, -10.4, 0.035, white, 2));
    this.group.add(this.buildRibbon(10.4, 10.65, 0.035, white, 2));
    // Double amber center lines
    this.group.add(this.buildRibbon(-0.32, -0.14, 0.035, yellow, 2));
    this.group.add(this.buildRibbon(0.14, 0.32, 0.035, yellow, 2));

    // Dashed lane lines at +/-5.5m (dash 7m, gap 9m) + start/finish checker line
    const positions: number[] = [];
    for (let s = 0; s < this.length - 8; s += 16) {
      if (this.isTunnel(s / this.length) && false) continue;
      for (const lat of [-5.5, 5.5]) {
        const halfW = 0.12;
        const s0 = s, s1 = s + 7;
        const i0 = Math.floor(s0 / this.ds) % this.N;
        const i1 = Math.floor(s1 / this.ds) % this.N;
        const a = this.samples[i0], b = this.samples[i1];
        const ax = a.pos.x + a.rightXZ.x * (lat - halfW), az = a.pos.z + a.rightXZ.y * (lat - halfW);
        const bx = a.pos.x + a.rightXZ.x * (lat + halfW), bz = a.pos.z + a.rightXZ.y * (lat + halfW);
        const cx = b.pos.x + b.rightXZ.x * (lat + halfW), cz = b.pos.z + b.rightXZ.y * (lat + halfW);
        const dx = b.pos.x + b.rightXZ.x * (lat - halfW), dz = b.pos.z + b.rightXZ.y * (lat - halfW);
        const ay = a.pos.y + 0.036, by = b.pos.y + 0.036;
        positions.push(ax, ay, az, bx, ay, bz, cx, by, cz, ax, ay, az, cx, by, cz, dx, by, dz);
      }
    }
    const dashGeo = new THREE.BufferGeometry();
    dashGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    dashGeo.computeVertexNormals();
    const dashMesh = new THREE.Mesh(dashGeo, white);
    dashMesh.frustumCulled = false;
    this.group.add(dashMesh);

    // Checkered start/finish strip (3.4m deep)
    const cc = document.createElement('canvas');
    cc.width = 256; cc.height = 64;
    const cctx = cc.getContext('2d')!;
    for (let x = 0; x < 16; x++) {
      for (let y = 0; y < 4; y++) {
        cctx.fillStyle = (x + y) % 2 === 0 ? '#f4f7ff' : '#141821';
        cctx.fillRect(x * 16, y * 16, 16, 16);
      }
    }
    const checkerTex = new THREE.CanvasTexture(cc);
    checkerTex.colorSpace = THREE.SRGBColorSpace;
    const s0 = this.samples[0];
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(21.6, 3.6), new THREE.MeshBasicMaterial({ map: checkerTex }));
    // Build quad in road plane manually to align exactly with s0 right & forward
    const g = new THREE.BufferGeometry();
    const hw = 10.8, hd = 1.8;
    const fx = s0.forwardXZ.x, fz = s0.forwardXZ.y, rx = s0.rightXZ.x, rz = s0.rightXZ.y;
    const y = s0.pos.y + 0.045;
    const px = s0.pos.x, pz = s0.pos.z;
    const corners = [
      [-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd],
    ].map(([r, f]) => [px + rx * r + fx * f, y, pz + rz * r + fz * f]);
    g.setAttribute('position', new THREE.Float32BufferAttribute([...corners[0], ...corners[1], ...corners[2], ...corners[0], ...corners[2], ...corners[3]], 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0], 2));
    g.computeVertexNormals();
    void strip;
    this.group.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: checkerTex })));
    void pink;
  }

  private buildBarriers(): void {
    const concreteTex = createConcreteTexture();
    const wallMat = new THREE.MeshStandardMaterial({ map: concreteTex, color: '#7d8594', roughness: 0.72, metalness: 0.1, side: THREE.DoubleSide });
    const railMat = new THREE.MeshStandardMaterial({ color: '#9aa8bc', roughness: 0.34, metalness: 0.78, side: THREE.DoubleSide });
    this.group.add(this.buildSideRibbon(-11.45, 0, 0.62, wallMat, 2));
    this.group.add(this.buildSideRibbon(11.45, 0, 0.62, wallMat, 2));
    this.group.add(this.buildSideRibbon(-11.45, 0.62, 1.0, railMat, 2));
    this.group.add(this.buildSideRibbon(11.45, 0.62, 1.0, railMat, 2));
    // Red neon-ish safety accent strip on top of barriers (improves night corner legibility)
    const neonCyan = new THREE.MeshBasicMaterial({ color: '#1c6f8c', toneMapped: false, side: THREE.DoubleSide });
    const neonPink = new THREE.MeshBasicMaterial({ color: '#7c2050', toneMapped: false, side: THREE.DoubleSide });
    this.group.add(this.buildSideRibbon(-11.44, 0.99, 1.05, neonPink, 2));
    this.group.add(this.buildSideRibbon(11.44, 0.99, 1.05, neonCyan, 2));

    // Instanced guardrail posts
    const postGeo = new THREE.BoxGeometry(0.14, 1.05, 0.14);
    const postPositions: THREE.Vector3[] = [];
    for (let s = 0; s < this.length; s += 7) {
      const f = this.sampleAtS(s);
      for (const side of [-1, 1]) {
        postPositions.push(new THREE.Vector3(
          f.pos.x + f.right.x * side * 11.5,
          f.pos.y + 0.52,
          f.pos.z + f.right.y * side * 11.5,
        ));
      }
    }
    const posts = new THREE.InstancedMesh(postGeo, railMat, postPositions.length);
    const m = new THREE.Matrix4();
    postPositions.forEach((p, i) => {
      m.makeTranslation(p.x, p.y, p.z);
      posts.setMatrixAt(i, m);
    });
    posts.instanceMatrix.needsUpdate = true;
    posts.frustumCulled = false;
    this.group.add(posts);

    // Bridge piers on elevated sections (concrete columns + crossbeams)
    const pierMat = new THREE.MeshStandardMaterial({ map: concreteTex, color: '#6a7280', roughness: 0.86 });
    const pierTransforms: THREE.Matrix4[] = [];
    const beamTransforms: THREE.Matrix4[] = [];
    for (let s = 0; s < this.length; s += 28) {
      const f = this.sampleAtS(s);
      if (this.isMountain(s / this.length)) continue;
      const h = f.pos.y + 1.4;
      for (const off of [-6.8, 6.8]) {
        const px = f.pos.x + f.right.x * off;
        const pz = f.pos.z + f.right.y * off;
        const mat4 = new THREE.Matrix4().compose(
          new THREE.Vector3(px, (f.pos.y - 1.35) / 2, pz),
          new THREE.Quaternion(),
          new THREE.Vector3(1.7, f.pos.y - 1.35 + 1, 2.4),
        );
        pierTransforms.push(mat4);
        void h;
      }
      const beamQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(f.right.x, f.right.y));
      beamTransforms.push(new THREE.Matrix4().compose(
        new THREE.Vector3(f.pos.x, f.pos.y - 2.3, f.pos.z),
        beamQ,
        new THREE.Vector3(2.2, 2.0, 21.0),
      ));
    }
    const pierGeo = new THREE.BoxGeometry(1, 1, 1);
    const piers = new THREE.InstancedMesh(pierGeo, pierMat, pierTransforms.length);
    pierTransforms.forEach((t, i) => piers.setMatrixAt(i, t));
    piers.instanceMatrix.needsUpdate = true;
    piers.frustumCulled = false;
    this.group.add(piers);
    const beams = new THREE.InstancedMesh(pierGeo, pierMat, beamTransforms.length);
    beamTransforms.forEach((t, i) => beams.setMatrixAt(i, t));
    beams.instanceMatrix.needsUpdate = true;
    beams.frustumCulled = false;
    this.group.add(beams);
  }

  private buildStreetFurniture(): void {
    const glowPoints: GlowPointData[] = [];
    const poleMat = new THREE.MeshStandardMaterial({ color: '#4c5666', metalness: 0.65, roughness: 0.4 });
    const lampHeadMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#d8f4ff').multiplyScalar(1.5), toneMapped: false });

    const polePositions: THREE.Matrix4[] = [];
    const armPositions: THREE.Matrix4[] = [];
    const headPositions: THREE.Matrix4[] = [];
    const poolMatrices: THREE.Matrix4[] = [];

    for (let s = 18; s < this.length; s += 34) {
      if (this.isTunnel(s / this.length)) continue;
      const f = this.sampleAtS(s);
      const side = (Math.floor(s / 34) % 2 === 0) ? 1 : -1;
      const lx = f.pos.x + f.right.x * side * 12.1;
      const lz = f.pos.z + f.right.y * side * 12.1;
      const yaw = Math.atan2(f.right.x * -side, f.right.y * -side); // arm points inward
      const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
      polePositions.push(new THREE.Matrix4().compose(new THREE.Vector3(lx, f.pos.y + 4.2, lz), q, new THREE.Vector3(1, 1, 1)));
      // arm extends inward 2.2m along local -Z? build arm along Z and rotate
      const inwardX = f.right.x * -side, inwardZ = f.right.y * -side;
      armPositions.push(new THREE.Matrix4().compose(
        new THREE.Vector3(lx + inwardX * 1.1, f.pos.y + 8.25, lz + inwardZ * 1.1),
        new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(inwardX, inwardZ)),
        new THREE.Vector3(0.12, 0.12, 2.4),
      ));
      headPositions.push(new THREE.Matrix4().compose(
        new THREE.Vector3(lx + inwardX * 2.2, f.pos.y + 8.2, lz + inwardZ * 2.2),
        new THREE.Quaternion(),
        new THREE.Vector3(0.55, 0.16, 1.1),
      ));
      glowPoints.push({ position: new THREE.Vector3(lx + inwardX * 2.2, f.pos.y + 8.0, lz + inwardZ * 2.2), color: new THREE.Color('#9fe6ff'), size: 4.2 });
      // Warm pool of light on asphalt
      poolMatrices.push(new THREE.Matrix4().compose(
        new THREE.Vector3(lx + inwardX * 3.2, f.pos.y + 0.06, lz + inwardZ * 3.2),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)),
        new THREE.Vector3(22, 22, 1),
      ));
    }
    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    const poleCyl = new THREE.CylinderGeometry(0.09, 0.16, 8.4, 6);
    const poleInst = new THREE.InstancedMesh(poleCyl, poleMat, polePositions.length);
    polePositions.forEach((m, i) => {
      const pos = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
      m.decompose(pos, q, sc);
      poleInst.setMatrixAt(i, new THREE.Matrix4().compose(pos, new THREE.Quaternion(), new THREE.Vector3(1, 1, 1)));
    });
    poleInst.instanceMatrix.needsUpdate = true;
    poleInst.frustumCulled = false;
    this.group.add(poleInst);

    const arms = new THREE.InstancedMesh(unitBox, poleMat, armPositions.length);
    armPositions.forEach((m, i) => arms.setMatrixAt(i, m));
    arms.instanceMatrix.needsUpdate = true;
    arms.frustumCulled = false;
    this.group.add(arms);

    const heads = new THREE.InstancedMesh(unitBox, lampHeadMat, headPositions.length);
    headPositions.forEach((m, i) => heads.setMatrixAt(i, m));
    heads.instanceMatrix.needsUpdate = true;
    heads.frustumCulled = false;
    this.group.add(heads);

    // Reflective road studs / rail reflectors (emissive red & cyan) every 18m
    const studGeo = new THREE.BoxGeometry(0.22, 0.16, 0.08);
    const studMats: THREE.Matrix4[] = [];
    const studColors: THREE.Color[] = [];
    for (let s = 0; s < this.length; s += 18) {
      const f = this.sampleAtS(s);
      for (const side of [-1, 1]) {
        studMats.push(new THREE.Matrix4().compose(
          new THREE.Vector3(f.pos.x + f.right.x * side * 11.36, f.pos.y + 0.85, f.pos.z + f.right.y * side * 11.36),
          new THREE.Quaternion(),
          new THREE.Vector3(1, 1, 1),
        ));
        studColors.push(new THREE.Color(side > 0 ? '#ff5b4d' : '#3ff2ff'));
      }
    }
    const studMat = new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false });
    const studs = new THREE.InstancedMesh(studGeo, studMat, studMats.length);
    studMats.forEach((m, i) => {
      studs.setMatrixAt(i, m);
      studs.setColorAt(i, studColors[i]);
    });
    studs.instanceMatrix.needsUpdate = true;
    studs.frustumCulled = false;
    this.group.add(studs);

    this.group.add(createGlowPoints(glowPoints, 0.8));

    // Light pools additive decals
    const poolTex = createGlowTexture();
    const poolMat = new THREE.MeshBasicMaterial({
      map: poolTex,
      color: '#6bb8d8',
      transparent: true,
      opacity: 0.13,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pools = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), poolMat, poolMatrices.length);
    poolMatrices.forEach((m, i) => pools.setMatrixAt(i, m));
    pools.instanceMatrix.needsUpdate = true;
    pools.frustumCulled = false;
    this.group.add(pools);
  }

  private buildGantries(): void {
    const steelMat = new THREE.MeshStandardMaterial({ color: '#3a4352', metalness: 0.7, roughness: 0.38 });
    const signDefs: [string, string, string][] = [
      ['湾岸高速', 'WANGAN BAYSIDE EXPWY', '#3ff2ff'],
      ['漂移特区', 'DRIFT SECTOR 01', '#ff3d8b'],
      ['海岸峠道', 'COASTAL PASS AHEAD', '#ffb347'],
      ['全車減速', 'CAUTION · TIGHT CORNER', '#ffe14d'],
      ['首都夜景', 'NEON HARBOR LINE', '#7b8cff'],
      ['山腹隧道', 'TUNNEL · LIGHTS ON', '#3ff2ff'],
    ];
    const gantrySList = [12, 190, 420, 690, 940, 1180, 1420, 1690, 1980, 2220, 2520, 2780, 3040, 3260];
    const glowPoints: GlowPointData[] = [];
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const steelMatrices: THREE.Matrix4[] = [];
    const collectSteel = (group: THREE.Group, x: number, y: number, z: number, sx: number, sy: number, sz: number) => {
      const local = new THREE.Matrix4().compose(
        new THREE.Vector3(x, y, z),
        new THREE.Quaternion(),
        new THREE.Vector3(sx, sy, sz),
      );
      steelMatrices.push(new THREE.Matrix4().multiplyMatrices(group.matrixWorld, local));
    };

    gantrySList.forEach((sPos, gi) => {
      const s = sPos % this.length;
      const f = this.sampleAtS(s);
      if (this.isTunnel(s / this.length)) return;
      const gGroup = new THREE.Group();
      const yaw = Math.atan2(-f.forward.x, -f.forward.y); // car yaw along forward
      gGroup.position.set(f.pos.x, f.pos.y, f.pos.z);
      gGroup.rotation.y = yaw;
      gGroup.updateMatrixWorld(true);

      for (const side of [-1, 1]) {
        collectSteel(gGroup, side * 12.0, 4.5, 0, 0.65, 9.0, 0.65);
      }
      collectSteel(gGroup, 0, 8.7, 0, 24.8, 0.85, 0.85);

      const def = signDefs[gi % signDefs.length];
      const tex = createSignTexture(def[0], def[1], def[2], '#0b1122', gi % 3 === 1);
      const signMat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, side: THREE.DoubleSide });
      // Sign faces oncoming traffic (oncoming driver looks along +forward = local -Z, so plane normal should be +Z -> default PlaneGeometry normal is +Z! Since local forward is -Z, oncoming drivers behind look along -Z and see +Z face. Correct!)
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 3.94), signMat);
      sign.position.set(0, 10.5, 0.55);
      gGroup.add(sign);

      // Neon accent strip across beam
      const neonColor = new THREE.Color(def[2]).multiplyScalar(1.8);
      const strip = new THREE.Mesh(boxGeo, new THREE.MeshBasicMaterial({ color: neonColor, toneMapped: false }));
      strip.position.set(0, 8.15, 0.52);
      strip.scale.set(23.4, 0.14, 0.12);
      gGroup.add(strip);

      // Halo points in world space
      for (const off of [-9, -3, 3, 9]) {
        const wx = f.pos.x + f.right.x * off;
        const wz = f.pos.z + f.right.y * off;
        glowPoints.push({ position: new THREE.Vector3(wx, f.pos.y + 8.15, wz), color: new THREE.Color(def[2]), size: 5.0 });
      }

      this.group.add(gGroup);
    });

    // Dedicated START/FINISH arch right at s = 0 (gantrySList[0]=12 is 12m ahead; place lights at s=0 too)
    const sf = this.sampleAtS(0);
    const arch = new THREE.Group();
    arch.position.set(sf.pos.x, sf.pos.y, sf.pos.z);
    arch.rotation.y = Math.atan2(-sf.forward.x, -sf.forward.y);
    arch.updateMatrixWorld(true);
    collectSteel(arch, 0, 8.9, 0, 25.5, 1.4, 1.2);
    const bannerTex = createSignTexture('湾岸漂移', 'WANGAN DRIFT · FINISH / START', '#ff3d8b');
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(12.5, 4.68), new THREE.MeshBasicMaterial({ map: bannerTex, toneMapped: false }));
    banner.position.set(0, 11.2, 0.65);
    arch.add(banner);
    // Traffic signal bar with 4 lights facing drivers (driver behind arch looking forward -Z sees +Z face)
    const signalBox = new THREE.Mesh(boxGeo, steelMat);
    signalBox.position.set(0, 8.2, 0.75);
    signalBox.scale.set(5.6, 1.0, 0.4);
    arch.add(signalBox);
    this.startLightMats = [];
    for (let i = 0; i < 4; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: '#3a0d14', toneMapped: false });
      this.startLightMats.push(mat);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 8), mat);
      lamp.position.set(-1.8 + i * 1.2, 8.2, 1.02);
      arch.add(lamp);
    }
    for (const side of [-1, 1]) {
      collectSteel(arch, side * 12.2, 4.5, 0, 0.7, 9, 0.7);
    }
    this.group.add(arch);

    const steelInst = new THREE.InstancedMesh(boxGeo, steelMat, steelMatrices.length);
    steelMatrices.forEach((m, i) => steelInst.setMatrixAt(i, m));
    steelInst.instanceMatrix.needsUpdate = true;
    steelInst.frustumCulled = false;
    this.group.add(steelInst);

    this.group.add(createGlowPoints(glowPoints, 0.75));
  }

  private buildTunnel(): void {
    const rockTex = createRockTexture();
    const wallMat = new THREE.MeshStandardMaterial({ map: rockTex, color: '#7c8494', roughness: 0.7, metalness: 0.1, side: THREE.DoubleSide });
    const ceilingMat = new THREE.MeshStandardMaterial({ color: '#262b36', roughness: 0.8, metalness: 0.2, side: THREE.DoubleSide });
    const ribMat = new THREE.MeshStandardMaterial({ color: '#4c5668', metalness: 0.72, roughness: 0.36 });

    // Inner wall ribbons only within tunnel u range
    const buildTunnelBand = (rInner: number, a0: number, a1: number, hOffset: number, mat: THREE.Material) => {
      // Parametric arch band over cross-section angle a in [a0, a1] measured from right horizontal around tunnel
      const steps = 110;
      const archSteps = 10;
      const positions: number[] = [];
      const uvs: number[] = [];
      const indices: number[] = [];
      for (let i = 0; i <= steps; i++) {
        const u = THREE.MathUtils.lerp(TUNNEL_U_START, TUNNEL_U_END, i / steps);
        const f = this.sampleAtS(u * this.length);
        for (let j = 0; j <= archSteps; j++) {
          const a = THREE.MathUtils.lerp(a0, a1, j / archSteps);
          const lat = Math.cos(a) * rInner;
          const h = Math.sin(a) * hOffset + 1.0;
          positions.push(f.pos.x + f.right.x * lat, f.pos.y + h, f.pos.z + f.right.y * lat);
          uvs.push(i * 1.2, j / archSteps);
          if (i < steps && j < archSteps) {
            const row = archSteps + 1;
            const v = i * row + j;
            indices.push(v, v + 1, v + row, v + 1, v + row + 1, v + row);
          }
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      this.group.add(mesh);
    };
    // Semicircular arch from left (angle PI) to right (angle 0) with radius ~12.8m and vertical scale 8.5m
    buildTunnelBand(12.8, 0, Math.PI, 8.2, wallMat);
    buildTunnelBand(12.95, 0, Math.PI, 8.5, ceilingMat); // outer shell

    // Instanced steel arch ribs + orange ceiling strip lights + portals
    const ribGeo = new THREE.TorusGeometry(12.3, 0.28, 6, 28, Math.PI);
    // Torus arc lies in XY plane from +X around to -X; scale Y by 0.67 to flatten to tunnel profile
    const ribCount = Math.floor((TUNNEL_U_END - TUNNEL_U_START) * this.length / 9);
    const ribs = new THREE.InstancedMesh(ribGeo, ribMat, ribCount);
    const stripMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffaa44').multiplyScalar(2.0), toneMapped: false });
    const stripGeo = new THREE.BoxGeometry(0.5, 0.14, 6.5);
    const strips = new THREE.InstancedMesh(stripGeo, stripMat, ribCount * 2);
    const glowPoints: GlowPointData[] = [];

    for (let i = 0; i < ribCount; i++) {
      const s = (TUNNEL_U_START * this.length) + (i + 0.5) * 9;
      const f = this.sampleAtS(s);
      const yaw = Math.atan2(-f.forward.x, -f.forward.y);
      const baseQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
      // Flatten torus in local Y (vertical)
      const ribM = new THREE.Matrix4().compose(new THREE.Vector3(f.pos.x, f.pos.y + 1.0, f.pos.z), baseQ, new THREE.Vector3(1, 0.66, 1));
      ribs.setMatrixAt(i, ribM);
      for (const [k, lat] of [[0, -3.2], [1, 3.2]] as const) {
        const pos = new THREE.Vector3(f.pos.x + f.right.x * lat, f.pos.y + 7.5, f.pos.z + f.right.y * lat);
        strips.setMatrixAt(i * 2 + k, new THREE.Matrix4().compose(pos, baseQ, new THREE.Vector3(1, 1, 1)));
        glowPoints.push({ position: new THREE.Vector3(pos.x, pos.y - 0.3, pos.z), color: new THREE.Color('#ff9b33'), size: 4.0 });
      }
    }
    ribs.instanceMatrix.needsUpdate = true;
    ribs.frustumCulled = false;
    this.group.add(ribs);
    strips.instanceMatrix.needsUpdate = true;
    strips.frustumCulled = false;
    this.group.add(strips);

    // Tunnel portals with hazard signage
    const portalMat = new THREE.MeshStandardMaterial({ color: '#39414f', roughness: 0.7, metalness: 0.2 });
    for (const u of [TUNNEL_U_START, TUNNEL_U_END]) {
      const f = this.sampleAtS(u * this.length);
      const yaw = Math.atan2(-f.forward.x, -f.forward.y);
      const pg = new THREE.Group();
      pg.position.set(f.pos.x, f.pos.y, f.pos.z);
      pg.rotation.y = yaw;
      const top = new THREE.Mesh(new THREE.BoxGeometry(28, 2.6, 2.4), portalMat);
      top.position.set(0, 9.2, 0);
      pg.add(top);
      for (const side of [-1, 1]) {
        const sideCol = new THREE.Mesh(new THREE.BoxGeometry(1.6, 9, 2.4), portalMat);
        sideCol.position.set(side * 13.0, 4.5, 0);
        pg.add(sideCol);
      }
      const tex = createSignTexture('海岸隧道', 'COASTAL TUNNEL · 全車点灯', '#ff9f2e');
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 3.56), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, side: THREE.DoubleSide }));
      sign.position.set(0, 10.2, 1.3);
      pg.add(sign);
      const sign2 = sign.clone();
      sign2.position.set(0, 10.2, -1.3);
      sign2.rotation.y = Math.PI;
      pg.add(sign2);
      this.group.add(pg);
    }

    this.group.add(createGlowPoints(glowPoints, 0.85));
  }

  private buildCornerChevrons(): void {
    const cc = document.createElement('canvas');
    cc.width = 256; cc.height = 128;
    const cctx = cc.getContext('2d')!;
    cctx.fillStyle = '#141414';
    cctx.fillRect(0, 0, 256, 128);
    cctx.fillStyle = '#ffd21f';
    for (let k = 0; k < 3; k++) {
      const x = k * 82 + 8;
      cctx.beginPath();
      cctx.moveTo(x, 18);
      cctx.lineTo(x + 42, 64);
      cctx.lineTo(x, 110);
      cctx.lineTo(x + 28, 110);
      cctx.lineTo(x + 70, 64);
      cctx.lineTo(x + 28, 18);
      cctx.closePath();
      cctx.fill();
    }
    const tex = new THREE.CanvasTexture(cc);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false });

    const boardGeo = new THREE.PlaneGeometry(4.2, 2.1);
    const transforms: { m: THREE.Matrix4; flip: boolean }[] = [];
    for (let i = 0; i < this.N; i += 14) {
      const s = this.samples[i];
      if (Math.abs(s.curvature) < 0.0052) continue; // radius < ~190m
      if (this.isTunnel(s.u)) continue;
      // place on outside of turn
      const outside = s.curvature > 0 ? -1 : 1; // curvature > 0 = left turn -> outside is right (+right)
      const lat = outside * 12.5;
      const pos = new THREE.Vector3(s.pos.x + s.rightXZ.x * lat, s.pos.y + 2.2, s.pos.z + s.rightXZ.y * lat);
      // board normal faces approaching traffic (i.e. -forwardXZ)
      const faceYaw = Math.atan2(-s.forwardXZ.x, -s.forwardXZ.y) + Math.PI;
      // Simpler: make plane normal point along -forwardXZ: normal = (sin(yaw), cos(yaw)) -> yaw = atan2(-fx, -fz)
      const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(-s.forwardXZ.x, -s.forwardXZ.y));
      transforms.push({ m: new THREE.Matrix4().compose(pos, q, new THREE.Vector3(1, 1, 1)), flip: outside > 0 });
      void faceYaw;
    }
    const inst = new THREE.InstancedMesh(boardGeo, mat, transforms.length);
    const m = new THREE.Matrix4();
    transforms.forEach((t, i) => {
      if (t.flip) {
        // mirror horizontal UVs by negative X scale so chevrons point correct direction
        m.copy(t.m).scale(new THREE.Vector3(-1, 1, 1));
      } else {
        m.copy(t.m);
      }
      inst.setMatrixAt(i, m);
    });
    inst.instanceMatrix.needsUpdate = true;
    inst.frustumCulled = false;
    this.group.add(inst);
    void seededRandom;
  }

  addSkidMark(carKey: number, leftWorld: THREE.Vector3, rightWorld: THREE.Vector3, strength: number): void {
    const prevL = this.lastSkidL.get(carKey);
    const prevR = this.lastSkidR.get(carKey);
    this.lastSkidL.set(carKey, leftWorld.clone());
    this.lastSkidR.set(carKey, rightWorld.clone());
    if (!prevL || !prevR) return;
    if (prevL.distanceToSquared(leftWorld) < 0.06 || prevL.distanceToSquared(leftWorld) > 25) return;

    for (const [prev, curr] of [[prevL, leftWorld], [prevR, rightWorld]] as const) {
      const q = this.skidCursor;
      this.skidCursor = (this.skidCursor + 1) % this.maxSkidQuads;
      const dir = curr.clone().sub(prev);
      const side = new THREE.Vector3(-dir.z, 0, dir.x).normalize().multiplyScalar(0.13);
      const yOff = 0.05;
      const base = q * 12;
      this.skidPos[base] = prev.x - side.x; this.skidPos[base + 1] = prev.y + yOff; this.skidPos[base + 2] = prev.z - side.z;
      this.skidPos[base + 3] = prev.x + side.x; this.skidPos[base + 4] = prev.y + yOff; this.skidPos[base + 5] = prev.z + side.z;
      this.skidPos[base + 6] = curr.x + side.x; this.skidPos[base + 7] = curr.y + yOff; this.skidPos[base + 8] = curr.z + side.z;
      this.skidPos[base + 9] = curr.x - side.x; this.skidPos[base + 10] = curr.y + yOff; this.skidPos[base + 11] = curr.z - side.z;
      const aBase = q * 4;
      const a = THREE.MathUtils.clamp(strength * 0.62, 0, 0.7);
      this.skidAlpha[aBase] = a;
      this.skidAlpha[aBase + 1] = a;
      this.skidAlpha[aBase + 2] = a;
      this.skidAlpha[aBase + 3] = a;
    }
    (this.skidMesh.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.skidMesh.geometry.getAttribute('aAlpha') as THREE.BufferAttribute).needsUpdate = true;
  }

  breakSkidSegment(carKey: number): void {
    this.lastSkidL.delete(carKey);
    this.lastSkidR.delete(carKey);
  }

  clearSkids(): void {
    this.skidAlpha.fill(0);
    this.lastSkidL.clear();
    this.lastSkidR.clear();
    (this.skidMesh.geometry.getAttribute('aAlpha') as THREE.BufferAttribute).needsUpdate = true;
  }

  setWetness(wet: number): void {
    // Dry roughness ~0.88; rain-soaked mirror sheen ~0.2
    this.asphaltMat.roughness = THREE.MathUtils.lerp(0.88, 0.21, wet);
    this.asphaltMat.metalness = THREE.MathUtils.lerp(0.08, 0.38, wet);
    this.asphaltMat.color.setRGB(
      THREE.MathUtils.lerp(1, 0.72, wet),
      THREE.MathUtils.lerp(1, 0.75, wet),
      THREE.MathUtils.lerp(1, 0.82, wet),
    );
    this.asphaltMat.envMapIntensity = THREE.MathUtils.lerp(0.65, 1.9, wet);
  }

  sampleAtS(s: number): SampleAtSResult {
    const wrapped = ((s % this.length) + this.length) % this.length;
    const fIdx = (wrapped / this.length) * this.N;
    const i0 = Math.floor(fIdx) % this.N;
    const i1 = (i0 + 1) % this.N;
    const t = fIdx - Math.floor(fIdx);
    const a = this.samples[i0], b = this.samples[i1];
    const pos = new THREE.Vector3().lerpVectors(a.pos, b.pos, t);
    const forward = new THREE.Vector2().lerpVectors(a.forwardXZ, b.forwardXZ, t).normalize();
    const right = new THREE.Vector2(-forward.y, forward.x);
    const yaw = Math.atan2(-forward.x, -forward.y);
    const curvature = THREE.MathUtils.lerp(a.curvature, b.curvature, t);
    return { pos, right, forward, yaw, curvature, s: wrapped };
  }

  queryNearest(x: number, z: number, hintIndex = -1): TrackQueryResult {
    let bestIdx = 0;
    let bestD2 = Infinity;
    if (hintIndex >= 0) {
      const span = 70;
      for (let k = -span; k <= span; k++) {
        const i = (hintIndex + k + this.N) % this.N;
        const s = this.samples[i];
        const dx = x - s.pos.x, dz = z - s.pos.z;
        const d2 = dx * dx + dz * dz;
        if (d2 < bestD2) { bestD2 = d2; bestIdx = i; }
      }
      if (bestD2 > 35 * 35) bestIdx = this.globalSearch(x, z);
    } else {
      bestIdx = this.globalSearch(x, z);
    }

    // Project onto segment bestIdx -> bestIdx+1 (and prev segment) for smooth continuous lateral offset
    let outS = 0, outLat = 0, outY = 0, outKappa = 0, outIdx = bestIdx, outTx = 0, outTz = 0, bestProjD2 = Infinity;
    for (const idx of [(bestIdx - 1 + this.N) % this.N, bestIdx, (bestIdx + 1) % this.N]) {
      const a = this.samples[idx];
      const b = this.samples[(idx + 1) % this.N];
      const ax = a.pos.x, az = a.pos.z;
      const dx = b.pos.x - ax, dz = b.pos.z - az;
      const segLen2 = dx * dx + dz * dz || 1;
      const t = THREE.MathUtils.clamp(((x - ax) * dx + (z - az) * dz) / segLen2, 0, 1);
      const px = ax + dx * t, pz = az + dz * t;
      const ddx = x - px, ddz = z - pz;
      const d2 = ddx * ddx + ddz * ddz;
      if (d2 < bestProjD2) {
        bestProjD2 = d2;
        outIdx = idx;
        outS = (idx + t) * this.ds;
        const rx = THREE.MathUtils.lerp(a.rightXZ.x, b.rightXZ.x, t);
        const rz = THREE.MathUtils.lerp(a.rightXZ.y, b.rightXZ.y, t);
        outLat = ddx * rx + ddz * rz;
        outY = THREE.MathUtils.lerp(a.pos.y, b.pos.y, t);
        outKappa = THREE.MathUtils.lerp(a.curvature, b.curvature, t);
        outTx = a.forwardXZ.x; outTz = a.forwardXZ.y;
      }
    }
    return { index: outIdx, s: outS, frac: bestProjD2, lateral: outLat, posY: outY, tangentX: outTx, tangentZ: outTz, curvature: outKappa };
  }

  private globalSearch(x: number, z: number): number {
    let best = 0, bestD2 = Infinity;
    for (let i = 0; i < this.N; i += 12) {
      const s = this.samples[i];
      const d2 = (x - s.pos.x) ** 2 + (z - s.pos.z) ** 2;
      if (d2 < bestD2) { bestD2 = d2; best = i; }
    }
    let fine = best, fineD2 = bestD2;
    for (let k = -12; k <= 12; k++) {
      const i = (best + k + this.N) % this.N;
      const s = this.samples[i];
      const d2 = (x - s.pos.x) ** 2 + (z - s.pos.z) ** 2;
      if (d2 < fineD2) { fineD2 = d2; fine = i; }
    }
    return fine;
  }

}

