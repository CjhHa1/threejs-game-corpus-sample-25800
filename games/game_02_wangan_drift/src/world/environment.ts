import * as THREE from 'three';
import { Track } from './track';
import { createGlowPoints } from './track';
import { createBuildingTextures, createConcreteTexture, createRockTexture, createSignTexture, seededRandom } from './textures';

export class Environment {
  group = new THREE.Group();
  skyMat!: THREE.ShaderMaterial;
  stars!: THREE.Points;
  moonLight: THREE.DirectionalLight;
  hemiLight: THREE.HemisphereLight;
  rimLight: THREE.DirectionalLight;
  flashLight: THREE.DirectionalLight;
  waterNormalTex: THREE.CanvasTexture;
  glowMat: THREE.PointsMaterial | null = null;
  private skyUniforms: Record<string, THREE.IUniform>;

  constructor(private scene: THREE.Scene, private track: Track) {
    // Lighting layers for readable night scenes (never crushed black)
    this.hemiLight = new THREE.HemisphereLight('#5f83b8', '#262339', 1.15);
    scene.add(this.hemiLight);

    this.moonLight = new THREE.DirectionalLight('#a9c8ff', 1.35);
    this.moonLight.position.set(-380, 620, -260);
    this.moonLight.castShadow = false;
    scene.add(this.moonLight);

    this.rimLight = new THREE.DirectionalLight('#ff6bb5', 0.55);
    this.rimLight.position.set(520, 220, 480);
    scene.add(this.rimLight);

    this.flashLight = new THREE.DirectionalLight('#d8ecff', 0);
    this.flashLight.position.set(200, 800, -100);
    scene.add(this.flashLight);

    // Sky dome
    this.skyUniforms = {
      uZenith: { value: new THREE.Color('#070d22') },
      uHorizon: { value: new THREE.Color('#24486e') },
      uGlowA: { value: new THREE.Color('#ff3d8b') },
      uGlowB: { value: new THREE.Color('#29e6ff') },
      uFlash: { value: 0 },
      uStarFade: { value: 1 },
    };
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: this.skyUniforms,
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = position;
          vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_Position = p.xyww;
        }
      `,
      fragmentShader: `
        varying vec3 vDir;
        uniform vec3 uZenith;
        uniform vec3 uHorizon;
        uniform vec3 uGlowA;
        uniform vec3 uGlowB;
        uniform float uFlash;
        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, -0.1, 1.0);
          vec3 base = mix(uHorizon, uZenith, smoothstep(0.0, 0.55, h));
          float az = atan(d.z, d.x);
          float glowA = exp(-pow((az - 0.7) * 1.6, 2.0)) * exp(-h * 6.0);
          float glowB = exp(-pow((az + 2.2) * 1.8, 2.0)) * exp(-h * 5.0);
          base += uGlowA * glowA * 0.42 + uGlowB * glowB * 0.32;
          // Subtle cloud band variation
          float band = sin(d.x * 14.0 + d.z * 9.0) * sin(d.z * 17.0 - d.x * 7.0);
          base += vec3(0.03, 0.04, 0.07) * band * (1.0 - h);
          base += vec3(0.55, 0.68, 0.95) * uFlash;
          gl_FragColor = vec4(base, 1.0);
        }
      `,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(4200, 32, 20), this.skyMat);
    sky.renderOrder = -10;
    sky.frustumCulled = false;
    this.group.add(sky);

    // Stars
    const rand = seededRandom(12345);
    const starPos: number[] = [];
    for (let i = 0; i < 900; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(0.08 + rand() * 0.88);
      const r = 3900;
      starPos.push(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
    this.stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: '#cfe2ff', size: 6, sizeAttenuation: true, transparent: true, opacity: 0.75, fog: false, depthWrite: false }));
    this.stars.frustumCulled = false;
    this.group.add(this.stars);

    // Moon disc + halo
    const moonPos = new THREE.Vector3(-2600, 2200, -1800);
    const moon = new THREE.Mesh(new THREE.CircleGeometry(105, 32), new THREE.MeshBasicMaterial({ color: '#e8f1ff', fog: false, toneMapped: false }));
    moon.position.copy(moonPos);
    moon.lookAt(0, 0, 0);
    this.group.add(moon);
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(620, 620), new THREE.MeshBasicMaterial({
      color: '#7fa8ff', transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
    }));
    halo.position.copy(moonPos).multiplyScalar(0.995);
    halo.lookAt(0, 0, 0);
    this.group.add(halo);

    // Water normal texture for ocean
    this.waterNormalTex = this.createWaterNormalTexture();
    const waterMat = new THREE.MeshStandardMaterial({
      color: '#0d283c',
      roughness: 0.16,
      metalness: 0.62,
      normalMap: this.waterNormalTex,
      normalScale: new THREE.Vector2(0.85, 0.85),
      envMapIntensity: 1.4,
    });
    const ocean = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), waterMat);
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -1.2;
    ocean.receiveShadow = false;
    this.group.add(ocean);

    this.buildCityIsland();
    this.buildTerrain();
    this.buildSkyline();
    this.buildHarborAndShips();
    this.buildBayBridgeTowers();
    this.buildCliffsAndTrees();
    this.buildBillboards();

    scene.add(this.group);
  }

  private createWaterNormalTexture(): THREE.CanvasTexture {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const img = ctx.createImageData(size, size);
    // Periodic wave height field -> normals
    const heights = new Float32Array(size * size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = (x / size) * Math.PI * 2;
        const v = (y / size) * Math.PI * 2;
        heights[y * size + x] =
          Math.sin(u * 4 + v * 2) * 0.45 +
          Math.sin(u * 7 - v * 5) * 0.28 +
          Math.sin(u * 13 + v * 11) * 0.16 +
          Math.sin(u * 23 - v * 19) * 0.08;
      }
    }
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const l = heights[y * size + ((x - 1 + size) % size)];
        const r = heights[y * size + ((x + 1) % size)];
        const u = heights[((y - 1 + size) % size) * size + x];
        const d = heights[((y + 1) % size) * size + x];
        const nx = (l - r) * 1.4, ny = (u - d) * 1.4, nz = 1;
        const len = Math.hypot(nx, ny, nz);
        const idx = (y * size + x) * 4;
        img.data[idx] = ((nx / len) * 0.5 + 0.5) * 255;
        img.data[idx + 1] = ((ny / len) * 0.5 + 0.5) * 255;
        img.data[idx + 2] = ((nz / len) * 0.5 + 0.5) * 255;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(70, 70);
    return tex;
  }

  private buildCityIsland(): void {
    // Dark urban ground island inside the loop (loop center near origin)
    const concrete = createConcreteTexture();
    concrete.repeat.set(30, 30);
    const islandMat = new THREE.MeshStandardMaterial({ map: concrete, color: '#1f2530', roughness: 0.85, metalness: 0.1 });
    const island = new THREE.Mesh(new THREE.CylinderGeometry(295, 310, 8, 48), islandMat);
    island.position.set(0, -2.6, 0);
    this.group.add(island);

    // Inner harbor seawall ring + neon promenade ring lights
    const ringGeo = new THREE.RingGeometry(296, 297.2, 96);
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: '#2be3ff', toneMapped: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 1.45, 0);
    this.group.add(ring);
  }

  private buildTerrain(): void {
    // Carved mountain terrain along the western/northern mountain pass sector.
    // Track right points inward (toward loop center), track left points outward to open ocean.
    const minX = -1550, maxX = 900, minZ = -1450, maxZ = 1250;
    const nx = 150, nz = 165;
    const positions = new Float32Array((nx + 1) * (nz + 1) * 3);
    const colors = new Float32Array((nx + 1) * (nz + 1) * 3);
    const indices: number[] = [];
    const rand = seededRandom(5150);
    void rand;
    const noise = (x: number, z: number) =>
      Math.sin(x * 0.011 + 1.3) * Math.cos(z * 0.013 - 0.7) * 18 +
      Math.sin(x * 0.027 - z * 0.019) * 8 +
      Math.cos(x * 0.053 + z * 0.041) * 3;

    const samples = this.track.samples;
    for (let iz = 0; iz <= nz; iz++) {
      for (let ix = 0; ix <= nx; ix++) {
        const x = minX + (maxX - minX) * (ix / nx);
        const z = minZ + (maxZ - minZ) * (iz / nz);
        // Nearest track sample
        let bestD2 = Infinity, bestI = 0;
        for (let i = 0; i < samples.length; i += 3) {
          const sx = samples[i].pos.x, sz = samples[i].pos.z;
          const d2 = (x - sx) * (x - sx) + (z - sz) * (z - sz);
          if (d2 < bestD2) { bestD2 = d2; bestI = i; }
        }
        const s = samples[bestI];
        const d = Math.sqrt(bestD2);
        const lat = (x - s.pos.x) * s.rightXZ.x + (z - s.pos.z) * s.rightXZ.y;
        // Mountain sector weight (smooth in u)
        const u = s.u;
        const wU = smoothstep(0.33, 0.37, u) * (1 - smoothstep(0.79, 0.83, u));
        // Proximity corridor weight
        const wD = 1 - smoothstep(16, 95, d);

        // Outer/radial falloff toward coastline (left side of track is outward)
        const outward = lat < 0;
        let mountainH: number;
        if (outward) {
          // Drop from road shoulder down toward shoreline & ocean
          const drop = Math.max(0, -lat - 12) * 0.72;
          mountainH = s.pos.y - 1.4 - drop + noise(x, z) * smoothstep(24, 90, -lat) * 0.5;
        } else {
          // Inland mountainside rising to right of road
          const rise = Math.max(0, lat - 13) * 0.55;
          mountainH = s.pos.y - 1.2 + rise + Math.abs(noise(x, z)) * smoothstep(14, 60, lat) * 1.6;
        }
        const baseH = -5.0; // underwater seabed elsewhere
        const corridorH = s.pos.y - 1.35 + (outward ? 0 : Math.max(0, lat - 11.5) * 0.35);
        let targetH = THREE.MathUtils.lerp(baseH, mountainH, wU);
        // Near the corridor on mountain sector, blend toward exact shoulder height
        targetH = THREE.MathUtils.lerp(targetH, corridorH, wD * wU);

        const v = (iz * (nx + 1) + ix) * 3;
        positions[v] = x;
        positions[v + 1] = targetH;
        positions[v + 2] = z;

        // Vertex colors: dark pine-slate lowlands, slate rock higher
        const hNorm = THREE.MathUtils.clamp((targetH + 2) / 150, 0, 1);
        colors[v] = THREE.MathUtils.lerp(0.10, 0.24, hNorm);
        colors[v + 1] = THREE.MathUtils.lerp(0.15, 0.25, hNorm);
        colors[v + 2] = THREE.MathUtils.lerp(0.15, 0.29, hNorm);
      }
    }
    for (let iz = 0; iz < nz; iz++) {
      for (let ix = 0; ix < nx; ix++) {
        const a = iz * (nx + 1) + ix;
        const b = a + 1;
        const c = a + (nx + 1);
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, emissive: '#13243a', emissiveIntensity: 0.65, roughness: 0.92, metalness: 0.02, flatShading: false });
    const terrain = new THREE.Mesh(geo, mat);
    terrain.receiveShadow = true;
    terrain.frustumCulled = false;
    this.group.add(terrain);
  }

  private buildSkyline(): void {
    const rand = seededRandom(2026);
    const { map, emissiveMap } = createBuildingTextures(77);
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const mat = new THREE.MeshStandardMaterial({
      map,
      emissiveMap,
      emissive: '#ffffff',
      emissiveIntensity: 1.05,
      color: '#9aa8c0',
      roughness: 0.6,
      metalness: 0.35,
    });

    const matrices: THREE.Matrix4[] = [];
    const colors: THREE.Color[] = [];
    const roofGlows: { position: THREE.Vector3; color: THREE.Color; size: number }[] = [];

    // Infield city island buildings
    for (let i = 0; i < 230; i++) {
      const ang = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * 268;
      const x = Math.cos(ang) * r;
      const z = Math.sin(ang) * r;
      // Keep center plaza clear
      if (r < 42) continue;
      const w = 16 + rand() * 24;
      const d = 16 + rand() * 24;
      const h = 24 + Math.pow(rand(), 1.7) * 115;
      const m = new THREE.Matrix4().compose(
        new THREE.Vector3(x, 1.4 + h / 2, z),
        new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.floor(rand() * 4) * (Math.PI / 2)),
        new THREE.Vector3(w, h, d),
      );
      matrices.push(m);
      const tint = 0.65 + rand() * 0.35;
      colors.push(new THREE.Color(tint, tint * (0.96 + rand() * 0.08), tint * (1.05)));
      if (h > 95 && rand() < 0.6) {
        roofGlows.push({ position: new THREE.Vector3(x, 1.4 + h + 1.5, z), color: new THREE.Color('#ff3b4e'), size: 4.5 });
      }
    }

    // Distant shore skyline ring across the bay (silhouettes behind horizon glow)
    for (let i = 0; i < 380; i++) {
      const ang = rand() * Math.PI * 2;
      const r = 1280 + rand() * 650;
      // Skip sector where far mountain peaks dominate? Keep low-rise there
      const deg = ((ang * 180) / Math.PI) % 360;
      const isMountainShore = deg > 115 && deg < 250;
      const x = Math.cos(ang) * r;
      const z = Math.sin(ang) * r;
      const w = 22 + rand() * 36;
      const d = 22 + rand() * 36;
      const h = isMountainShore ? 15 + rand() * 35 : 35 + Math.pow(rand(), 1.5) * 165;
      matrices.push(new THREE.Matrix4().compose(
        new THREE.Vector3(x, h / 2 - 1, z),
        new THREE.Quaternion(),
        new THREE.Vector3(w, h, d),
      ));
      colors.push(new THREE.Color(0.55, 0.6, 0.7));
      if (h > 140) roofGlows.push({ position: new THREE.Vector3(x, h + 2, z), color: new THREE.Color('#ff3b4e'), size: 6 });
    }

    const inst = new THREE.InstancedMesh(boxGeo, mat, matrices.length);
    matrices.forEach((m, i) => {
      inst.setMatrixAt(i, m);
      inst.setColorAt(i, colors[i]);
    });
    inst.instanceMatrix.needsUpdate = true;
    inst.frustumCulled = false;
    this.group.add(inst);
    this.group.add(createGlowPoints(roofGlows, 0.85));

    // Neon rooftop signs inside city island
    const signSpecs: [string, string, string][] = [
      ['東京湾岸', 'TOKYO BAY MIDNIGHT', '#3ff2ff'],
      ['NIGHT DRIFT', '夜間走行会', '#ff3d8b'],
      ['AERO TUNE', 'SINCE 1996', '#ffb347'],
      ['首都高', 'EXPWY 24H', '#7b8cff'],
    ];
    signSpecs.forEach(([t, sub, col], idx) => {
      const ang = idx * 1.5 + 0.3;
      const r = 175;
      const tex = createSignTexture(t, sub, col);
      const board = new THREE.Mesh(new THREE.PlaneGeometry(46, 17), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, side: THREE.DoubleSide }));
      board.position.set(Math.cos(ang) * r, 118 + idx * 7, Math.sin(ang) * r);
      board.lookAt(Math.cos(ang) * 800, board.position.y - 8, Math.sin(ang) * 800);
      this.group.add(board);
    });
  }

  private buildHarborAndShips(): void {
    // Container terminals & gantry cranes on outer harbor pads — batched with InstancedMesh for draw-call efficiency
    const rand = seededRandom(31415);
    const craneRedMat = new THREE.MeshStandardMaterial({ color: '#a8323b', metalness: 0.45, roughness: 0.5 });
    const steelMat = new THREE.MeshStandardMaterial({ color: '#2e5b73', metalness: 0.65, roughness: 0.42 });
    const craneRedMatrices: THREE.Matrix4[] = [];
    const cabinMatrices: THREE.Matrix4[] = [];
    const containerColors = ['#b33b3b', '#2e6f9e', '#c78c2b', '#367d5b', '#6b4f8f'];
    const contMats: THREE.Matrix4[] = [];
    const contCols: THREE.Color[] = [];
    const glows: { position: THREE.Vector3; color: THREE.Color; size: number }[] = [];

    const padPositions = [
      new THREE.Vector3(760, 0, -180),
      new THREE.Vector3(820, 0, 120),
      new THREE.Vector3(520, 0, 780),
      new THREE.Vector3(180, 0, 880),
    ];
    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    padPositions.forEach((center, pi) => {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(220, 4, 150), new THREE.MeshStandardMaterial({ color: '#252b35', roughness: 0.9 }));
      pad.position.set(center.x, -0.4, center.z);
      this.group.add(pad);

      for (let c = 0; c < 2; c++) {
        const baseM = new THREE.Matrix4().compose(
          new THREE.Vector3(center.x - 60 + c * 110, 1.6, center.z - 35),
          new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), pi * 0.7),
          new THREE.Vector3(1, 1, 1),
        );
        const pushLocal = (arr: THREE.Matrix4[], x: number, y: number, z: number, sx: number, sy: number, sz: number, rx = 0) => {
          const local = new THREE.Matrix4().compose(
            new THREE.Vector3(x, y, z),
            new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, 0, 0)),
            new THREE.Vector3(sx, sy, sz),
          );
          arr.push(new THREE.Matrix4().multiplyMatrices(baseM, local));
        };
        for (const lx of [-12, 12]) {
          for (const lz of [-10, 10]) pushLocal(craneRedMatrices, lx, 29, lz, 2.2, 58, 2.2);
        }
        pushLocal(craneRedMatrices, 0, 58, 0, 28, 4, 24);
        pushLocal(craneRedMatrices, 0, 64, 28, 4, 3, 95, -0.12);
        pushLocal(cabinMatrices, 0, 53, 14, 10, 6, 10);
        glows.push({ position: new THREE.Vector3(center.x - 60 + c * 110, 72, center.z - 35), color: new THREE.Color('#ff4d4d'), size: 5.5 });
      }

      for (let i = 0; i < 85; i++) {
        const lx = (rand() - 0.5) * 190;
        const lz = (rand() - 0.5) * 115;
        const layers = 1 + Math.floor(rand() * 4);
        for (let l = 0; l < layers; l++) {
          contMats.push(new THREE.Matrix4().compose(
            new THREE.Vector3(center.x + lx, 3.4 + l * 2.7, center.z + lz),
            new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.floor(rand() * 2) * Math.PI / 2),
            new THREE.Vector3(12, 2.6, 5.2),
          ));
          contCols.push(new THREE.Color(containerColors[Math.floor(rand() * containerColors.length)]));
        }
      }
    });

    // Cargo container ships moored in bay (containers instanced into shared batch)
    const shipSpecs: [number, number, number][] = [
      [960, -40, 0.3], [420, 980, 1.4], [980, 560, -0.5], [660, -760, 2.2],
    ];
    const hullMat = new THREE.MeshStandardMaterial({ color: '#28313f', roughness: 0.5, metalness: 0.5 });
    const bridgeMat = new THREE.MeshStandardMaterial({ color: '#d7dee8', roughness: 0.5 });
    shipSpecs.forEach(([sx, sz, rot]) => {
      const sg = new THREE.Group();
      sg.position.set(sx, -1.2, sz);
      sg.rotation.y = rot;
      sg.updateMatrixWorld(true);

      const hullShape = new THREE.Shape();
      hullShape.moveTo(-16, -60);
      hullShape.lineTo(16, -60);
      hullShape.lineTo(18, 38);
      hullShape.lineTo(0, 68);
      hullShape.lineTo(-18, 38);
      hullShape.closePath();
      const hullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 11, bevelEnabled: true, bevelSize: 1.2, bevelThickness: 1.5, bevelSegments: 1 });
      hullGeo.rotateX(Math.PI / 2);
      const hull = new THREE.Mesh(hullGeo, hullMat);
      hull.position.y = 9;
      sg.add(hull);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(26, 16, 12), bridgeMat);
      bridge.position.set(0, 20, -46);
      sg.add(bridge);

      for (let r = 0; r < 7; r++) {
        for (let l = 0; l < 3; l++) {
          const local = new THREE.Matrix4().compose(
            new THREE.Vector3((l - 1) * 12.5, 12.5 + (r % 2) * 5.2, -26 + r * 10),
            new THREE.Quaternion(),
            new THREE.Vector3(12, 5, 9),
          );
          contMats.push(new THREE.Matrix4().multiplyMatrices(sg.matrixWorld, local));
          contCols.push(new THREE.Color(containerColors[(r + l) % containerColors.length]));
        }
      }
      this.group.add(sg);
      glows.push({ position: new THREE.Vector3(sx, 30, sz), color: new THREE.Color('#ffd98a'), size: 7 });
    });

    const craneRedInst = new THREE.InstancedMesh(unitBox, craneRedMat, craneRedMatrices.length);
    craneRedMatrices.forEach((m, i) => craneRedInst.setMatrixAt(i, m));
    craneRedInst.instanceMatrix.needsUpdate = true;
    craneRedInst.frustumCulled = false;
    this.group.add(craneRedInst);

    const cabinInst = new THREE.InstancedMesh(unitBox, steelMat, cabinMatrices.length);
    cabinMatrices.forEach((m, i) => cabinInst.setMatrixAt(i, m));
    cabinInst.instanceMatrix.needsUpdate = true;
    cabinInst.frustumCulled = false;
    this.group.add(cabinInst);

    const contInst = new THREE.InstancedMesh(unitBox, new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0.35 }), contMats.length);
    contMats.forEach((m, i) => {
      contInst.setMatrixAt(i, m);
      contInst.setColorAt(i, contCols[i]);
    });
    contInst.instanceMatrix.needsUpdate = true;
    contInst.frustumCulled = false;
    this.group.add(contInst);

    this.group.add(createGlowPoints(glows, 0.8));
  }

  private buildBayBridgeTowers(): void {
    // Twin cable-stayed bridge towers along the bay bridge sweep (u ~ 0.12 and u ~ 0.24)
    const towerMat = new THREE.MeshStandardMaterial({ color: '#c8d3e3', roughness: 0.45, metalness: 0.3 });
    const stayMat = new THREE.LineBasicMaterial({ color: '#7fd8ff', transparent: true, opacity: 0.55 });
    const glows: { position: THREE.Vector3; color: THREE.Color; size: number }[] = [];

    for (const u of [0.115, 0.235]) {
      const f = this.track.sampleAtS(u * this.track.length);
      const g = new THREE.Group();
      g.position.set(f.pos.x, f.pos.y - 2, f.pos.z);
      g.rotation.y = Math.atan2(-f.forward.x, -f.forward.y);

      // Two inverted-Y / H legs rising from below water past deck to 72m above deck
      for (const side of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(3.2, 120, 3.2), towerMat);
        leg.position.set(side * 12.8, 45, 0);
        g.add(leg);
        // Neon vertical accent strip on tower leg
        const neon = new THREE.Mesh(new THREE.BoxGeometry(0.45, 96, 0.45), new THREE.MeshBasicMaterial({ color: side > 0 ? '#3ff2ff' : '#ff3d8b', toneMapped: false }));
        neon.position.set(side * 11.0, 48, 1.65);
        g.add(neon);
      }
      // Crossbeam below and above deck
      for (const cy of [-8, 84]) {
        const cross = new THREE.Mesh(new THREE.BoxGeometry(28.5, 3.4, 3.8), towerMat);
        cross.position.set(0, cy, 0);
        g.add(cross);
      }

      // Stay cables fanning along deck (both directions)
      const linePos: number[] = [];
      for (const dir of [-1, 1]) {
        for (let k = 1; k <= 9; k++) {
          for (const side of [-1, 1]) {
            const localZ = dir * k * 14;
            // World position via local offset along track forward (local -Z)
            linePos.push(side * 11.5, 83 - k * 1.6, 0);
            linePos.push(side * 10.6, 0.2, localZ);
          }
        }
      }
      const cableGeo = new THREE.BufferGeometry();
      cableGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePos, 3));
      g.add(new THREE.LineSegments(cableGeo, stayMat));

      this.group.add(g);
      glows.push({ position: new THREE.Vector3(f.pos.x, f.pos.y + 104, f.pos.z), color: new THREE.Color('#ff4d6a'), size: 7 });
      glows.push({ position: new THREE.Vector3(f.pos.x, f.pos.y + 82, f.pos.z), color: new THREE.Color('#3ff2ff'), size: 14 });
    }
    this.group.add(createGlowPoints(glows, 0.85));
  }

  private buildCliffsAndTrees(): void {
    const rockTex = createRockTexture();
    rockTex.repeat.set(40, 2);
    const rockMat = new THREE.MeshStandardMaterial({ map: rockTex, color: '#8f97a6', emissive: '#1d2f48', emissiveIntensity: 0.85, roughness: 0.88, metalness: 0.04, side: THREE.DoubleSide });

    // Rock cut wall along inner (right, +right) side of mountain pass (outside tunnel)
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];
    let row = 0;
    const idxMap = new Map<number, number>();
    for (let i = 0; i < this.track.N; i += 2) {
      const s = this.track.samples[i];
      if (!this.track.isMountain(s.u) || this.track.isTunnel(s.u)) continue;
      const jitter = Math.sin(i * 0.17) * 1.4 + Math.cos(i * 0.53) * 0.8;
      const lat = 12.4;
      const x0 = s.pos.x + s.rightXZ.x * lat;
      const z0 = s.pos.z + s.rightXZ.y * lat;
      const hTop = 11 + Math.abs(Math.sin(i * 0.031)) * 11 + jitter * 2.5;
      const base = row * 3;
      positions.push(x0, s.pos.y - 0.5, z0);
      positions.push(x0 + s.rightXZ.x * 1.5 + s.forwardXZ.x * 0.5, s.pos.y + hTop * 0.55, z0 + s.rightXZ.y * 1.5 + s.forwardXZ.y * 0.5);
      positions.push(x0 + s.rightXZ.x * 4.5, s.pos.y + hTop, z0 + s.rightXZ.y * 4.5);
      uvs.push(i * 0.06, 0, i * 0.06, 0.55, i * 0.06, 1);
      idxMap.set(i, row);
      if (row > 0 && idxMap.has(i - 2)) {
        const prev = (row - 1) * 3;
        indices.push(prev, base, prev + 1, base, base + 1, prev + 1);
        indices.push(prev + 1, base + 1, prev + 2, base + 1, base + 2, prev + 2);
      }
      row++;
    }
    void positions;
    // Simpler clean strip with sequential vertex indices (connect only consecutive kept samples)
    const stripPos: number[] = [];
    const stripUv: number[] = [];
    const stripIdx: number[] = [];
    let prevSampleIdx = -10;
    let count = 0;
    for (let i = 0; i < this.track.N; i += 2) {
      const s = this.track.samples[i];
      if (!this.track.isMountain(s.u) || this.track.isTunnel(s.u)) { prevSampleIdx = -10; continue; }
      const lat = 12.35;
      const hTop = 10 + Math.abs(Math.sin(i * 0.029)) * 10 + Math.sin(i * 0.21) * 1.8;
      const x0 = s.pos.x + s.rightXZ.x * lat, z0 = s.pos.z + s.rightXZ.y * lat;
      stripPos.push(x0, s.pos.y - 0.6, z0);
      stripPos.push(x0 + s.rightXZ.x * 1.2, s.pos.y + hTop * 0.55, z0 + s.rightXZ.y * 1.2);
      stripPos.push(x0 + s.rightXZ.x * 3.8, s.pos.y + hTop, z0 + s.rightXZ.y * 3.8);
      stripUv.push(count * 0.35, 0, count * 0.35, 0.5, count * 0.35, 1);
      if (prevSampleIdx === i - 2) {
        const p = (count - 1) * 3, b = count * 3;
        stripIdx.push(p, b, p + 1, b, b + 1, p + 1, p + 1, b + 1, p + 2, b + 1, b + 2, p + 2);
      }
      prevSampleIdx = i;
      count++;
    }
    const cliffGeo = new THREE.BufferGeometry();
    cliffGeo.setAttribute('position', new THREE.Float32BufferAttribute(stripPos, 3));
    cliffGeo.setAttribute('uv', new THREE.Float32BufferAttribute(stripUv, 2));
    cliffGeo.setIndex(stripIdx);
    cliffGeo.computeVertexNormals();
    const cliffs = new THREE.Mesh(cliffGeo, rockMat);
    cliffs.frustumCulled = false;
    this.group.add(cliffs);

    // Cyan reflective guide studs along the foot of the inner rock wall for mountain night legibility
    const guideMats: THREE.Matrix4[] = [];
    const guideGlows: { position: THREE.Vector3; color: THREE.Color; size: number }[] = [];
    for (let i = 0; i < this.track.N; i += 14) {
      const s = this.track.samples[i];
      if (!this.track.isMountain(s.u) || this.track.isTunnel(s.u)) continue;
      const x = s.pos.x + s.rightXZ.x * 12.0;
      const z = s.pos.z + s.rightXZ.y * 12.0;
      guideMats.push(new THREE.Matrix4().compose(
        new THREE.Vector3(x, s.pos.y + 1.35, z),
        new THREE.Quaternion(),
        new THREE.Vector3(0.32, 0.18, 0.32),
      ));
      guideGlows.push({ position: new THREE.Vector3(x, s.pos.y + 1.4, z), color: new THREE.Color('#38d8ff'), size: 2.8 });
    }
    const guides = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color('#5ce8ff').multiplyScalar(1.8), toneMapped: false }), guideMats.length);
    guideMats.forEach((m, i) => guides.setMatrixAt(i, m));
    guides.instanceMatrix.needsUpdate = true;
    guides.frustumCulled = false;
    this.group.add(guides);
    this.group.add(createGlowPoints(guideGlows, 0.85));

    // Instanced cedar trees on the inner mountain slope above the cliff (and scattered infield hills)
    const rand = seededRandom(8888);
    const treeCount = 700;
    const trunkGeo = new THREE.CylinderGeometry(0.28, 0.42, 3, 5);
    const crownGeo = new THREE.ConeGeometry(3.2, 11, 7);
    const crownGeo2 = new THREE.ConeGeometry(2.5, 8.5, 7);
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#2d2420', roughness: 0.9 });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#152b29', roughness: 0.88 });
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
    const crowns1 = new THREE.InstancedMesh(crownGeo, leafMat, treeCount);
    const crowns2 = new THREE.InstancedMesh(crownGeo2, leafMat, treeCount);

    let placed = 0, attempts = 0;
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    while (placed < treeCount && attempts < 12000) {
      attempts++;
      // Bias placement along mountain pass right-hand hillside
      const u = 0.33 + rand() * 0.5;
      const f = this.track.sampleAtS(u * this.track.length);
      const lat = 19 + rand() * 170;
      const x = f.pos.x + f.right.x * lat + (rand() - 0.5) * 20;
      const z = f.pos.z + f.right.y * lat + (rand() - 0.5) * 20;
      const approxY = f.pos.y + (lat - 12) * 0.52 - 1.5;
      const sc = 0.8 + rand() * 1.1;
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rand() * Math.PI * 2);
      trunks.setMatrixAt(placed, m4.compose(new THREE.Vector3(x, approxY + 1.5 * sc, z), q, new THREE.Vector3(sc, sc, sc)));
      crowns1.setMatrixAt(placed, m4.compose(new THREE.Vector3(x, approxY + (3 + 5.5) * sc, z), q, new THREE.Vector3(sc, sc, sc)));
      crowns2.setMatrixAt(placed, m4.compose(new THREE.Vector3(x, approxY + (7 + 4) * sc, z), q, new THREE.Vector3(sc, sc, sc)));
      placed++;
    }
    for (const inst of [trunks, crowns1, crowns2]) {
      inst.count = placed;
      inst.instanceMatrix.needsUpdate = true;
      inst.frustumCulled = false;
      this.group.add(inst);
    }
  }

  private buildBillboards(): void {
    // Neon roadside billboards near elevated straight for strong night vibe
    const specs: [number, number, string, string, string][] = [
      [0.965, -1, 'MIDNIGHT', 'CLUB BAYSIDE', '#ff3d8b'],
      [0.022, 1, 'NITRO ZONE', 'DRIFT TO CHARGE', '#3ff2ff'],
      [0.052, -1, '湾岸倶楽部', 'WANGAN SPECIAL', '#ffb347'],
      [0.86, -1, 'CAUTION', 'HAIRPIN · 減速', '#ffe14d'],
      [0.905, 1, '海霧注意', 'SEA FOG WARNING', '#7b8cff'],
    ];
    specs.forEach(([u, side, t, sub, col]) => {
      const f = this.track.sampleAtS(u * this.track.length);
      if (this.track.isTunnel(u)) return;
      const g = new THREE.Group();
      const lat = side * 21;
      g.position.set(f.pos.x + f.right.x * lat, f.pos.y, f.pos.z + f.right.y * lat);
      // Face toward oncoming traffic
      g.rotation.y = Math.atan2(-f.forward.x, -f.forward.y);
      const legsMat = new THREE.MeshStandardMaterial({ color: '#384152', metalness: 0.6, roughness: 0.4 });
      for (const lx of [-5, 5]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.5, 13, 0.5), legsMat);
        leg.position.set(lx, 6.5, 0);
        g.add(leg);
      }
      const tex = createSignTexture(t, sub, col);
      const board = new THREE.Mesh(new THREE.PlaneGeometry(13.5, 5.06), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, side: THREE.DoubleSide }));
      board.position.set(0, 14.2, 0);
      g.add(board);
      this.group.add(g);
    });
  }

  update(dt: number, fogColor: THREE.Color, fogDensity: number, wetness: number, lightning: number, elapsed: number): void {
    this.waterNormalTex.offset.x = elapsed * 0.012;
    this.waterNormalTex.offset.y = elapsed * 0.017;
    // Ocean shimmer intensifies with wet/rain ripples
    (this.waterNormalTex as THREE.CanvasTexture).needsUpdate = false;

    // Sky horizon blends with current fog color so distant world melts into atmosphere
    const horizon = this.skyUniforms.uHorizon.value as THREE.Color;
    horizon.copy(fogColor);
    const zenith = this.skyUniforms.uZenith.value as THREE.Color;
    zenith.set('#091226').lerp(new THREE.Color('#1c2f47'), Math.min(1, fogDensity * 55)).lerp(new THREE.Color('#314a68'), wetness * 0.72);
    (this.skyUniforms.uFlash.value as number) = lightning;

    (this.stars.material as THREE.PointsMaterial).opacity = THREE.MathUtils.clamp(0.8 - fogDensity * 65, 0.04, 0.8);

    // Lightning also drives brief directional flash & ambient fill
    this.flashLight.intensity = lightning * 3.2;
    this.hemiLight.intensity = THREE.MathUtils.lerp(1.15, 1.35, wetness) + lightning * 0.9;
    // Fog slightly cools and softens moon light
    this.moonLight.intensity = THREE.MathUtils.lerp(1.35, 0.95, wetness) + lightning * 1.2;
    void dt;
    void this.glowMat;
  }
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}
