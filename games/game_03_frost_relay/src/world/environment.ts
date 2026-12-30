import * as THREE from 'three';
import { WORLD } from '../types';
import { snowGroundTexture, waterTexture, softDotTexture } from './textures';

// ---------------------------------------------------------------------------
// Environment: night sky dome, stars, moon key light, hemisphere fill, fog,
// snow-dusted ground, animated water, falling-snow particle field.
// ---------------------------------------------------------------------------

export class Environment {
  readonly group = new THREE.Group();
  readonly snow: SnowField;
  readonly moonLight: THREE.DirectionalLight;
  private water: THREE.Mesh;
  private waterGeo: THREE.PlaneGeometry;
  private starMat: THREE.PointsMaterial;
  private skyMat: THREE.ShaderMaterial;
  private time = 0;

  constructor(scene: THREE.Scene, _renderer?: THREE.WebGLRenderer) {
    void _renderer;
    scene.fog = new THREE.FogExp2(0x0b1524, WORLD.fogDensity);
    scene.background = new THREE.Color(0x08101e);

    // Note: we deliberately skip PMREM scene.environment — on software WebGL
    // (headless swiftshader) per-pixel PMREM lookups cut FPS in half. Metallic
    // sheen is instead carried by the moon key + cool rim specular highlights.
    // -- Sky dome: vertical gradient night sky with faint horizon glow -------
    const skyGeo = new THREE.SphereGeometry(900, 24, 16);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        top: { value: new THREE.Color(0x040a17) },
        mid: { value: new THREE.Color(0x0d1e35) },
        horizon: { value: new THREE.Color(0x23405f) },
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vPos;
        void main() {
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 top; uniform vec3 mid; uniform vec3 horizon;
        uniform float uTime;
        varying vec3 vPos;
        void main() {
          vec3 n = normalize(vPos);
          float h = n.y;
          vec3 c = h > 0.25 ? mix(mid, top, smoothstep(0.25, 0.9, h))
                            : mix(horizon, mid, smoothstep(-0.05, 0.25, h));
          // soft aurora curtains over the northern harbor horizon
          float az = atan(n.x, -n.z); // 0 looking north
          float curtain = exp(-pow((az + 0.35) / 1.25, 2.0)) * smoothstep(0.03, 0.18, h) * (1.0 - smoothstep(0.28, 0.58, h));
          float wave = 0.5 + 0.5 * sin(az * 9.0 + uTime * 0.12 + sin(az * 4.0 - uTime * 0.07) * 1.6);
          float rays = 0.65 + 0.35 * sin(az * 46.0 + sin(az * 13.0 + uTime * 0.2) * 3.0);
          vec3 auroraCol = mix(vec3(0.08, 0.65, 0.48), vec3(0.16, 0.34, 0.72), smoothstep(0.15, 0.45, h));
          c += auroraCol * curtain * (0.35 + 0.65 * wave) * rays * 0.22;
          gl_FragColor = vec4(c, 1.0);
        }`,
    });
    this.skyMat = skyMat;
    const sky = new THREE.Mesh(skyGeo, skyMat);
    this.group.add(sky);

    // -- Stars ---------------------------------------------------------------
    const starCount = 700;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(1 - Math.random() * 0.75); // upper sky only
      const r = 850;
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi);
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this.starMat = new THREE.PointsMaterial({
      color: 0xcfe2ff, size: 1.6, sizeAttenuation: false,
      map: softDotTexture(), transparent: true, opacity: 0.85, depthWrite: false,
    });
    this.group.add(new THREE.Points(starGeo, this.starMat));

    // -- Lights: hemisphere fill + shadow moon + cool rim + warm sodium bounce ---
    const hemi = new THREE.HemisphereLight(0x6b8ec4, 0x233046, 1.08);
    this.group.add(hemi);

    this.moonLight = new THREE.DirectionalLight(0xb4d0ff, 1.95);
    this.moonLight.position.set(60, 90, 40);
    this.moonLight.castShadow = true;
    this.moonLight.shadow.mapSize.set(2048, 2048);
    const sc = this.moonLight.shadow.camera;
    sc.left = -120; sc.right = 120; sc.top = 120; sc.bottom = -120;
    sc.near = 10; sc.far = 260;
    this.moonLight.shadow.bias = -0.0004;
    this.group.add(this.moonLight);
    this.group.add(this.moonLight.target);

    const rim = new THREE.DirectionalLight(0x63d8ff, 0.72);
    rim.position.set(-70, 38, -85);
    this.group.add(rim);

    // -- Ground (ends at the dock line; water takes over beyond it) -----------
    const groundTex = snowGroundTexture();
    groundTex.repeat.set(28, 20);
    const groundDepth = WORLD.size * 2.4 - (WORLD.size * 1.2 + WORLD.dockZ); // spans [dockZ, +1.2*size]
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(WORLD.size * 2.4, groundDepth),
      new THREE.MeshStandardMaterial({ map: groundTex, color: 0x8698b5, roughness: 0.9, metalness: 0.02 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.z = (WORLD.size * 1.2 + WORLD.dockZ) / 2;
    ground.receiveShadow = true;
    this.group.add(ground);

    // -- Water (beyond the dock, -Z) ------------------------------------------
    this.waterGeo = new THREE.PlaneGeometry(WORLD.size * 2.4, 180, 48, 20);
    const waterMat = new THREE.MeshStandardMaterial({
      map: waterTexture(), roughness: 0.35, metalness: 0.55,
      color: 0x9fc4dd, transparent: true, opacity: 0.96,
    });
    this.water = new THREE.Mesh(this.waterGeo, waterMat);
    this.water.rotation.x = -Math.PI / 2;
    this.water.position.set(0, WORLD.waterLevel, WORLD.dockZ - 91);
    this.water.receiveShadow = true;
    this.group.add(this.water);

    this.snow = new SnowField();
    this.group.add(this.snow.points);

    scene.add(this.group);
  }

  update(dt: number, camPos: THREE.Vector3) {
    this.time += dt;
    this.skyMat.uniforms.uTime.value = this.time;
    // gentle vertex waves on the water
    const pos = this.waterGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      pos.setZ(i, Math.sin(x * 0.08 + this.time * 0.9) * 0.35 + Math.cos(y * 0.11 + this.time * 0.6) * 0.3);
    }
    pos.needsUpdate = true;
    if ((this.time * 60 | 0) % 6 === 0) this.waterGeo.computeVertexNormals();

    // twinkle stars
    this.starMat.opacity = 0.7 + Math.sin(this.time * 1.7) * 0.15;

    this.snow.update(dt, camPos);
  }

  setFogDensity(d: number) {
    const fog = (this.group.parent as THREE.Scene).fog as THREE.FogExp2;
    fog.density = d;
  }
}

// ---------------------------------------------------------------------------
// Snowfall: a Points cloud that wraps around the camera in a moving volume.
// ---------------------------------------------------------------------------
export class SnowField {
  readonly points: THREE.Points;
  private readonly count = 2600;
  private velocities: Float32Array;
  private readonly box = 90;
  private intensity = 0.45;
  private mat: THREE.PointsMaterial;

  constructor() {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(this.count * 3);
    this.velocities = new Float32Array(this.count * 3);
    for (let i = 0; i < this.count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * this.box;
      pos[i * 3 + 1] = Math.random() * 40;
      pos[i * 3 + 2] = (Math.random() - 0.5) * this.box;
      this.velocities[i * 3] = (Math.random() - 0.5) * 1.4;
      this.velocities[i * 3 + 1] = -(2.2 + Math.random() * 3.4);
      this.velocities[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.mat = new THREE.PointsMaterial({
      color: 0xe8f2ff, size: 0.32, map: softDotTexture(),
      transparent: true, opacity: 0.75, depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.points = new THREE.Points(geo, this.mat);
    this.points.frustumCulled = false;
  }

  setIntensity(v: number) {
    this.intensity = v;
    this.mat.opacity = 0.35 + v * 0.5;
  }

  update(dt: number, center: THREE.Vector3) {
    const pos = this.points.geometry.attributes.position as THREE.BufferAttribute;
    const half = this.box / 2;
    for (let i = 0; i < this.count; i++) {
      let x = pos.getX(i) + this.velocities[i * 3] * dt;
      let y = pos.getY(i) + this.velocities[i * 3 + 1] * dt * (0.6 + this.intensity * 0.7);
      let z = pos.getZ(i) + this.velocities[i * 3 + 2] * dt;
      // wrap in a box centered on the camera
      if (x - center.x > half) x -= this.box; else if (x - center.x < -half) x += this.box;
      if (z - center.z > half) z -= this.box; else if (z - center.z < -half) z += this.box;
      if (y < 0) y = 40;
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
  }
}
