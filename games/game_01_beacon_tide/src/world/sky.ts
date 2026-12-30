import * as THREE from 'three';
import { glowSpriteTexture } from './textures';

/**
 * 风暴天空：渐变穹顶 + 漂移乌云片 + 闪电整体增亮控制。
 */
export class StormSky {
  group = new THREE.Group();
  private dome: THREE.Mesh;
  private clouds: THREE.Sprite[] = [];
  private flash = 0;
  private domeMat: THREE.ShaderMaterial;

  constructor() {
    // 渐变穹顶（内表面）
    this.domeMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color(0x27384e) },
        uHorizon: { value: new THREE.Color(0x4a5c6e) },
        uFlash: { value: 0 },
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_Position = p.xyww; // 固定在远平面
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop;
        uniform vec3 uHorizon;
        uniform float uFlash;
        uniform float uTime;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uTop, pow(h, 0.6));
          // 缓慢流动的暗云纹
          float w = sin(vDir.x * 6.0 + uTime * 0.05) * sin(vDir.z * 5.0 - uTime * 0.04);
          col *= 0.9 + w * 0.12;
          col += uFlash * vec3(0.65, 0.7, 0.9);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1500, 24, 16), this.domeMat);
    this.dome.frustumCulled = false;
    this.group.add(this.dome);

    // 漂移乌云（大型半透明 sprite）
    const tex = glowSpriteTexture();
    for (let i = 0; i < 26; i++) {
      const mat = new THREE.SpriteMaterial({
        map: tex,
        color: new THREE.Color().setHSL(0.6, 0.08, 0.1 + Math.random() * 0.1),
        transparent: true,
        opacity: 0.5 + Math.random() * 0.35,
        depthWrite: false,
      });
      const s = new THREE.Sprite(mat);
      const ang = Math.random() * Math.PI * 2;
      const r = 300 + Math.random() * 700;
      s.position.set(Math.cos(ang) * r, 120 + Math.random() * 160, Math.sin(ang) * r);
      const scale = 280 + Math.random() * 380;
      s.scale.set(scale, scale * 0.42, 1);
      s.userData.drift = 2 + Math.random() * 5;
      this.clouds.push(s);
      this.group.add(s);
    }
  }

  /** 闪电时调用，flash 1 → 衰减 */
  triggerFlash(strength = 1): void {
    this.flash = Math.max(this.flash, strength);
  }

  update(dt: number, t: number): void {
    this.flash = Math.max(0, this.flash - dt * 3.2);
    this.domeMat.uniforms.uFlash.value = this.flash;
    this.domeMat.uniforms.uTime.value = t;
    for (const c of this.clouds) {
      c.position.x += c.userData.drift * dt;
      if (c.position.x > 1100) c.position.x = -1100;
    }
  }

  getFlash(): number { return this.flash; }
}
