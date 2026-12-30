import * as THREE from 'three';
import { oceanNormalTexture } from './textures';

/**
 * 程序化风暴海面：顶点着色器叠加多组正弦波（类 Gerstner 简化），
 * 片元中做雾感 + 浪尖白沫。CPU 侧提供 getHeight() 供船体浮沉采样。
 */
export class Ocean {
  mesh: THREE.Mesh;
  private mat: THREE.ShaderMaterial;
  private time = 0;
  waveHeight = 0.9;

  // 与着色器一致的波浪参数（方向x, 方向z, 频率, 速度, 振幅比例）
  private waves = [
    { dx: 1.0, dz: 0.3, freq: 0.055, speed: 1.1, amp: 0.55 },
    { dx: -0.6, dz: 1.0, freq: 0.09, speed: 1.5, amp: 0.3 },
    { dx: 0.8, dz: -0.7, freq: 0.16, speed: 2.1, amp: 0.15 },
    { dx: 0.3, dz: -1.0, freq: 0.27, speed: 2.8, amp: 0.07 },
  ];

  constructor() {
    const geo = new THREE.PlaneGeometry(2200, 2200, 160, 160);
    geo.rotateX(-Math.PI / 2);

    this.mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uWaveHeight: { value: this.waveHeight },
        uFogColor: { value: new THREE.Color(0x141c26) },
        uFogDensity: { value: 0.005 },
        uDeep: { value: new THREE.Color(0x173a56) },
        uShallow: { value: new THREE.Color(0x2f7d9c) },
        uFoam: { value: new THREE.Color(0xdff0f5) },
        uNormalMap: { value: oceanNormalTexture() },
        uLightDir: { value: new THREE.Vector3(0.3, 0.8, 0.4).normalize() },
        uFlash: { value: 0 }, // 闪电瞬间增亮
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uWaveHeight;
        varying vec3 vWorldPos;
        varying float vCrest;

        float waveH(vec2 p, vec2 dir, float freq, float speed, float amp) {
          return sin(dot(p, dir) * freq + uTime * speed) * amp;
        }

        void main() {
          vec3 pos = position;
          vec2 p = pos.xz;
          float h = 0.0;
          h += waveH(p, vec2(1.0, 0.3), 0.055, 1.1, 0.55);
          h += waveH(p, vec2(-0.6, 1.0), 0.09, 1.5, 0.3);
          h += waveH(p, vec2(0.8, -0.7), 0.16, 2.1, 0.15);
          h += waveH(p, vec2(0.3, -1.0), 0.27, 2.8, 0.07);
          pos.y += h * uWaveHeight;
          vCrest = h; // 归一化前的累计波高（-1..1）
          vec4 wp = modelMatrix * vec4(pos, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uDeep;
        uniform vec3 uShallow;
        uniform vec3 uFoam;
        uniform vec3 uFogColor;
        uniform float uFogDensity;
        uniform float uTime;
        uniform float uFlash;
        uniform vec3 uLightDir;
        uniform sampler2D uNormalMap;
        varying vec3 vWorldPos;
        varying float vCrest;

        void main() {
          // 细节法线扰动（三层：中波 + 细纹 + 高频碎波）
          vec2 uv1 = vWorldPos.xz * 0.02 + vec2(uTime * 0.015, uTime * 0.01);
          vec2 uv2 = vWorldPos.xz * 0.045 - vec2(uTime * 0.02, -uTime * 0.012);
          vec2 uv3 = vWorldPos.xz * 0.11 + vec2(-uTime * 0.028, uTime * 0.022);
          vec3 n1 = texture2D(uNormalMap, uv1).rgb * 2.0 - 1.0;
          vec3 n2 = texture2D(uNormalMap, uv2).rgb * 2.0 - 1.0;
          vec3 n3 = texture2D(uNormalMap, uv3).rgb * 2.0 - 1.0;
          vec3 n = normalize(vec3(n1.x + n2.x + n3.x * 0.55, 3.0, n1.y + n2.y + n3.y * 0.55));

          float crest = smoothstep(0.25, 0.9, vCrest);
          vec3 col = mix(uDeep, uShallow, crest * 0.8 + 0.18);

          // 简单光照 + 高光（ sharper 主高光 + 宽阔次高光）
          float diff = max(dot(n, uLightDir), 0.0);
          col *= 0.72 + diff * 0.55;
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          vec3 hv = normalize(viewDir + uLightDir);
          float ndh = max(dot(n, hv), 0.0);
          float spec = pow(ndh, 90.0) * 1.3 + pow(ndh, 18.0) * 0.18;
          col += vec3(0.38, 0.48, 0.55) * spec;

          // 浪尖白沫（细泡沫噪声调边）
          float foam = smoothstep(0.52, 0.92, vCrest + (n1.x + n2.y + n3.x * 0.5) * 0.16);
          col = mix(col, uFoam, foam * 0.85);

          // 闪电增亮
          col += uFlash * vec3(0.5, 0.55, 0.7);

          // 距离雾
          float dist = length(cameraPosition - vWorldPos);
          float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
          col = mix(col, uFogColor, clamp(fogF, 0.0, 1.0));

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.frustumCulled = false;
  }

  /** CPU 侧采样波高（与顶点着色器一致），用于船体浮沉 */
  getHeight(x: number, z: number, time?: number): number {
    const t = time ?? this.time;
    let h = 0;
    for (const w of this.waves) {
      h += Math.sin((x * w.dx + z * w.dz) * w.freq + t * w.speed) * w.amp;
    }
    return h * this.waveHeight;
  }

  setWaveHeight(h: number): void {
    this.waveHeight = h;
    this.mat.uniforms.uWaveHeight.value = h;
  }

  setFog(color: THREE.Color, density: number): void {
    (this.mat.uniforms.uFogColor.value as THREE.Color).copy(color);
    this.mat.uniforms.uFogDensity.value = density;
  }

  setFlash(v: number): void {
    this.mat.uniforms.uFlash.value = v;
  }

  update(dt: number): void {
    this.time += dt;
    this.mat.uniforms.uTime.value = this.time;
  }

  getTime(): number { return this.time; }
}
