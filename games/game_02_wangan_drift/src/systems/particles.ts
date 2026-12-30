import * as THREE from 'three';
import { createSmokeTexture } from '../world/textures';

class ParticlePool {
  points: THREE.Points;
  private pos: Float32Array;
  private vel: Float32Array;
  private col: Float32Array;
  private sizeAttr: Float32Array;
  private alphaAttr: Float32Array;
  private life: Float32Array;
  private maxLife: Float32Array;
  private baseSize: Float32Array;
  private baseAlpha: Float32Array;
  private gravity: Float32Array;
  private cursor = 0;
  private count: number;

  constructor(count: number, additive: boolean, tex: THREE.Texture) {
    this.count = count;
    this.pos = new Float32Array(count * 3);
    this.vel = new Float32Array(count * 3);
    this.col = new Float32Array(count * 3);
    this.sizeAttr = new Float32Array(count);
    this.alphaAttr = new Float32Array(count);
    this.life = new Float32Array(count);
    this.maxLife = new Float32Array(count);
    this.baseSize = new Float32Array(count);
    this.baseAlpha = new Float32Array(count);
    this.gravity = new Float32Array(count);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.sizeAttr, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alphaAttr, 1).setUsage(THREE.DynamicDrawUsage));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10000);

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: {
        uMap: { value: tex },
        uScale: { value: 360 },
      },
      vertexShader: `
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aAlpha;
        varying vec3 vColor;
        varying float vAlpha;
        uniform float uScale;
        void main() {
          vColor = aColor;
          vAlpha = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * uScale / max(1.0, -mv.z), 0.0, 92.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          if (vAlpha < 0.004) discard;
          vec4 t = texture2D(uMap, gl_PointCoord);
          gl_FragColor = vec4(vColor, t.a * vAlpha);
        }
      `,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = additive ? 6 : 4;
  }

  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, alpha: number, color: THREE.Color, gravity = 0): void {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.count;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.life[i] = life;
    this.maxLife[i] = life;
    this.baseSize[i] = size;
    this.baseAlpha[i] = alpha;
    this.gravity[i] = gravity;
    this.col[i * 3] = color.r; this.col[i * 3 + 1] = color.g; this.col[i * 3 + 2] = color.b;
  }

  update(dt: number, drag: number): void {
    const dragFactor = Math.exp(-drag * dt);
    for (let i = 0; i < this.count; i++) {
      if (this.life[i] <= 0) {
        this.alphaAttr[i] = 0;
        this.sizeAttr[i] = 0;
        continue;
      }
      this.life[i] -= dt;
      if (this.life[i] < 0) this.life[i] = 0;
      const t = 1 - this.life[i] / Math.max(0.001, this.maxLife[i]); // 0..1 age progress
      this.vel[i * 3] *= dragFactor;
      this.vel[i * 3 + 1] = this.vel[i * 3 + 1] * dragFactor + this.gravity[i] * dt;
      this.vel[i * 3 + 2] *= dragFactor;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      this.sizeAttr[i] = this.baseSize[i] * (1 + t * 2.2);
      this.alphaAttr[i] = this.baseAlpha[i] * (1 - t) * Math.min(1, t * 8 + 0.2);
    }
    const g = this.points.geometry;
    (g.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (g.getAttribute('aColor') as THREE.BufferAttribute).needsUpdate = true;
    (g.getAttribute('aSize') as THREE.BufferAttribute).needsUpdate = true;
    (g.getAttribute('aAlpha') as THREE.BufferAttribute).needsUpdate = true;
  }

  clear(): void {
    this.life.fill(0);
    this.alphaAttr.fill(0);
    this.sizeAttr.fill(0);
  }
}

export class ParticleEffects {
  group = new THREE.Group();
  private smoke: ParticlePool;
  private sparks: ParticlePool;
  private smokeColor = new THREE.Color('#cfd8e6');
  private sprayColor = new THREE.Color('#a9c8e4');
  private sparkColor = new THREE.Color('#ffb640');
  private cyanSpark = new THREE.Color('#6ef5ff');
  private accum = 0;

  constructor() {
    const smokeTex = createSmokeTexture();
    this.smoke = new ParticlePool(900, false, smokeTex);
    this.sparks = new ParticlePool(320, true, smokeTex);
    this.group.add(this.smoke.points, this.sparks.points);
  }

  emitTireSmoke(x: number, y: number, z: number, speed: number, wetness: number): void {
    // Mix dry white-grey tire smoke with fine wet mist when raining
    const color = wetness > 0.5 ? this.sprayColor : this.smokeColor;
    this.smoke.emit(
      x + (Math.random() - 0.5) * 0.4,
      y + 0.22,
      z + (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * 2.4,
      0.9 + Math.random() * 1.4,
      (Math.random() - 0.5) * 2.4,
      0.85 + Math.random() * 0.6,
      1.6 + Math.random() * 1.1,
      0.36 + wetness * 0.1,
      color,
      0.5,
    );
  }

  emitWaterSpray(x: number, y: number, z: number, vx: number, vz: number): void {
    this.smoke.emit(
      x, y + 0.18, z,
      -vx * 0.18 + (Math.random() - 0.5) * 2,
      1.6 + Math.random() * 2.2,
      -vz * 0.18 + (Math.random() - 0.5) * 2,
      0.55 + Math.random() * 0.35,
      1.2 + Math.random() * 0.8,
      0.28,
      this.sprayColor,
      -2.2,
    );
  }

  emitWallSparks(x: number, y: number, z: number, count: number, blue = false): void {
    for (let i = 0; i < count; i++) {
      this.sparks.emit(
        x, y + 0.5 + Math.random() * 0.4, z,
        (Math.random() - 0.5) * 16,
        2 + Math.random() * 8,
        (Math.random() - 0.5) * 16,
        0.28 + Math.random() * 0.35,
        0.32 + Math.random() * 0.22,
        0.95,
        blue && i % 2 === 0 ? this.cyanSpark : this.sparkColor,
        -18,
      );
    }
  }

  emitNitroBurstTrail(x: number, y: number, z: number): void {
    this.smoke.emit(x, y, z, 0, 0.6, 0, 0.4, 0.9, 0.4, this.cyanSpark, 0);
  }

  update(dt: number): void {
    this.smoke.update(dt, 2.1);
    this.sparks.update(dt, 1.2);
    void this.accum;
  }

  clear(): void {
    this.smoke.clear();
    this.sparks.clear();
  }
}
