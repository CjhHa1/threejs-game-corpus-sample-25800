import * as THREE from 'three';
import { WeatherSnapshot, WEATHER_PHASES } from '../types';
import { seededRandom } from './textures';

export class WeatherSystem {
  group = new THREE.Group();
  fog: THREE.FogExp2;
  rainLines: THREE.LineSegments;
  private rainUniforms: {
    uTime: { value: number };
    uCenter: { value: THREE.Vector3 };
    uWind: { value: THREE.Vector2 };
    uOpacity: { value: number };
    uShelter: { value: number };
    uColor: { value: THREE.Color };
  };
  private targetPhase = 1;
  phase = 1;
  fogDensity: number = WEATHER_PHASES[1].fogDensity;
  rainIntensity: number = WEATHER_PHASES[1].rainIntensity;
  wetness: number = WEATHER_PHASES[1].wetness;
  windSlant: number = WEATHER_PHASES[1].windSlant;
  lightning = 0;
  private lightningTimer = 7;
  private lightningSequence = 0;
  private flashIntensity = 0;
  private elapsed = 0;
  onThunder: ((delay: number) => void) | null = null;
  private rand = seededRandom(97531);

  constructor(private scene: THREE.Scene) {
    this.fog = new THREE.FogExp2('#1d3a56', this.fogDensity);
    scene.fog = this.fog;
    scene.background = this.fog.color;

    // GPU slanted rain: LineSegments with per-drop seed & tip flag
    const dropCount = 3200;
    const seeds = new Float32Array(dropCount * 2 * 3);
    const tips = new Float32Array(dropCount * 2);
    const positions = new Float32Array(dropCount * 2 * 3); // dummy positions, computed in shader
    for (let i = 0; i < dropCount; i++) {
      const sx = this.rand(), sy = this.rand(), sz = this.rand();
      for (let v = 0; v < 2; v++) {
        const idx = i * 2 + v;
        seeds[idx * 3] = sx;
        seeds[idx * 3 + 1] = sy;
        seeds[idx * 3 + 2] = sz;
        tips[idx] = v;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
    geo.setAttribute('aTip', new THREE.BufferAttribute(tips, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10000);

    this.rainUniforms = {
      uTime: { value: 0 },
      uCenter: { value: new THREE.Vector3() },
      uWind: { value: new THREE.Vector2(0, 0) },
      uOpacity: { value: 0 },
      uShelter: { value: 0 },
      uColor: { value: new THREE.Color('#b7d8f5') },
    };
    const rainMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: this.rainUniforms,
      vertexShader: `
        attribute vec3 aSeed;
        attribute float aTip;
        uniform float uTime;
        uniform vec3 uCenter;
        uniform vec2 uWind;
        varying float vFade;
        void main() {
          float boxW = 105.0;
          float boxH = 72.0;
          float fallSpeed = 58.0 + aSeed.z * 22.0;
          vec3 vel = vec3(uWind.x, -fallSpeed, uWind.y);
          vec3 base = aSeed * vec3(boxW, boxH, boxW) + vel * uTime;
          vec3 box = vec3(boxW, boxH, boxW);
          vec3 pos = mod(base - uCenter + box * 0.5, box) - box * 0.5 + uCenter;
          // Offset rain volume upward so streaks span camera height nicely
          pos.y += 12.0;
          float len = 3.2 + aSeed.y * 2.0;
          pos -= normalize(vel) * len * aTip;
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          float dist = length(mv.xyz);
          vFade = (1.0 - smoothstep(38.0, 74.0, dist)) * (1.0 - aTip * 0.55);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        uniform vec3 uColor;
        varying float vFade;
        void main() {
          gl_FragColor = vec4(uColor, uOpacity * vFade * 0.55);
        }
      `,
    });
    this.rainLines = new THREE.LineSegments(geo, rainMat);
    this.rainLines.frustumCulled = false;
    this.rainLines.renderOrder = 5;
    this.rainLines.visible = false;
    this.group.add(this.rainLines);
    scene.add(this.group);
  }

  setPhase(phase: number, immediate = false): void {
    this.targetPhase = THREE.MathUtils.clamp(Math.round(phase), 1, 3);
    if (immediate) {
      this.applyTarget(1);
      this.phase = this.targetPhase;
    }
  }

  reset(): void {
    this.targetPhase = 1;
    this.phase = 1;
    this.lightning = 0;
    this.flashIntensity = 0;
    this.lightningSequence = 0;
    this.lightningTimer = 8;
    this.applyTarget(1);
  }

  private applyTarget(alpha: number): void {
    const target = WEATHER_PHASES[this.targetPhase as 1 | 2 | 3];
    this.fogDensity = THREE.MathUtils.lerp(this.fogDensity, target.fogDensity, alpha);
    this.rainIntensity = THREE.MathUtils.lerp(this.rainIntensity, target.rainIntensity, alpha);
    this.wetness = THREE.MathUtils.lerp(this.wetness, target.wetness, alpha);
    this.windSlant = THREE.MathUtils.lerp(this.windSlant, target.windSlant, alpha);
  }

  update(dt: number, cameraPos: THREE.Vector3, isSheltered: boolean): void {
    this.elapsed += dt;
    // Smooth escalation ramp after crossing the start/finish line
    const rate = 1 - Math.exp(-dt * 0.38);
    const prevRain = this.rainIntensity;
    this.applyTarget(rate);
    this.phase = this.rainIntensity > 0.55 ? 3 : (this.fogDensity > 0.0048 || this.wetness > 0.25 ? 2 : 1);
    if (this.targetPhase === 2 && this.phase !== 2 && this.wetness > 0.12) this.phase = 2;
    if (this.targetPhase === 1 && prevRain < 0.01) this.phase = 1;

    // Lightning in phase 3 (or strong rain)
    this.lightning = 0;
    if (this.targetPhase === 3 && this.rainIntensity > 0.65) {
      this.lightningTimer -= dt;
      if (this.lightningTimer <= 0) {
        this.lightningSequence = 2;
        this.flashIntensity = 1.0;
        this.lightningTimer = 7 + this.rand() * 9;
        this.onThunder?.(1.1 + this.rand() * 0.8);
      }
    }
    if (this.flashIntensity > 0) {
      this.lightning = this.flashIntensity;
      this.flashIntensity -= dt * 5.5;
      if (this.flashIntensity < 0.15 && this.lightningSequence === 2) {
        this.lightningSequence = 1;
        this.flashIntensity = 0.75; // second flicker
      }
      if (this.flashIntensity < 0) this.flashIntensity = 0;
    }

    // Fog color depends on target atmosphere & lightning
    const c1 = new THREE.Color('#1c3652');
    const c2 = new THREE.Color('#5c7590');
    const c3 = new THREE.Color('#3b5069');
    const fogCol = new THREE.Color();
    if (this.targetPhase === 1) fogCol.copy(c1);
    else if (this.targetPhase === 2) fogCol.copy(c2);
    else fogCol.copy(c3);
    // Blend smoothly from current fog color toward target
    this.fog.color.lerp(fogCol, rate);
    if (this.lightning > 0) {
      this.fog.color.lerp(new THREE.Color('#b9d4ff'), this.lightning * 0.35);
    }
    this.fog.density = this.fogDensity;

    // Rain uniforms
    this.rainLines.visible = this.rainIntensity > 0.015;
    this.rainUniforms.uTime.value = this.elapsed;
    this.rainUniforms.uCenter.value.copy(cameraPos);
    // Slant wind mostly along +X and a bit +Z (斜雨)
    this.rainUniforms.uWind.value.set(this.windSlant, this.windSlant * 0.28);
    this.rainUniforms.uOpacity.value = THREE.MathUtils.clamp(this.rainIntensity * 1.15, 0, 1.0) * (isSheltered ? 0.15 : 1.0);
    this.rainUniforms.uColor.value.set('#b7d8f5').lerp(new THREE.Color('#e8f4ff'), this.lightning * 0.6);
  }

  getSnapshot(): WeatherSnapshot {
    const phaseKey = this.targetPhase as 1 | 2 | 3;
    const p = WEATHER_PHASES[phaseKey];
    return {
      phase: this.targetPhase,
      fogDensity: this.fogDensity,
      rainIntensity: this.rainIntensity,
      wetness: this.wetness,
      windSlant: this.windSlant,
      lightning: this.lightning,
      label: p.label,
      sublabel: p.sublabel,
    };
  }
}
