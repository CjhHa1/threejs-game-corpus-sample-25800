import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

// Deterministic pseudo-random helper for repeatable procedural textures
export function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function createAsphaltTextures(): { map: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
  const size = 512;
  const [c, ctx] = makeCanvas(size, size);
  const [rc, rctx] = makeCanvas(size, size);
  const rand = seededRandom(90210);

  ctx.fillStyle = '#2b2f36';
  ctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#c8c8c8';
  rctx.fillRect(0, 0, size, size);

  // Aggregate speckles
  for (let i = 0; i < 38000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const v = 30 + Math.floor(rand() * 44);
    ctx.fillStyle = `rgba(${v},${v + 2},${v + 6},${0.25 + rand() * 0.5})`;
    const r = rand() < 0.92 ? 1 : 2;
    ctx.fillRect(x, y, r, r);

    const rv = 165 + Math.floor(rand() * 80);
    rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
    rctx.fillRect(x, y, r, r);
  }

  // Subtle darker tire-polished wheel tracks (4 lanes -> tracks at lane centers)
  for (const laneCenter of [0.125, 0.375, 0.625, 0.875]) {
    for (const offset of [-0.022, 0.022]) {
      const grad = ctx.createLinearGradient((laneCenter + offset) * size - 12, 0, (laneCenter + offset) * size + 12, 0);
      grad.addColorStop(0, 'rgba(15,17,22,0)');
      grad.addColorStop(0.5, 'rgba(15,17,22,0.32)');
      grad.addColorStop(1, 'rgba(15,17,22,0)');
      ctx.fillStyle = grad;
      ctx.fillRect((laneCenter + offset) * size - 12, 0, 24, size);

      const rgrad = rctx.createLinearGradient((laneCenter + offset) * size - 14, 0, (laneCenter + offset) * size + 14, 0);
      rgrad.addColorStop(0, 'rgba(90,90,90,0)');
      rgrad.addColorStop(0.5, 'rgba(90,90,90,0.55)');
      rgrad.addColorStop(1, 'rgba(90,90,90,0)');
      rctx.fillStyle = rgrad;
      rctx.fillRect((laneCenter + offset) * size - 14, 0, 28, size);
    }
  }

  // Tar seams / cracks
  ctx.strokeStyle = 'rgba(12,14,18,0.45)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    let x = rand() * size;
    let y = rand() * size;
    ctx.moveTo(x, y);
    for (let k = 0; k < 8; k++) {
      x += (rand() - 0.5) * 30;
      y += rand() * 24;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(rc);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.anisotropy = 8;

  return { map, roughnessMap };
}

export function createConcreteTexture(): THREE.CanvasTexture {
  const size = 256;
  const [c, ctx] = makeCanvas(size, size);
  const rand = seededRandom(4411);
  ctx.fillStyle = '#676c75';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 12000; i++) {
    const v = 75 + Math.floor(rand() * 55);
    ctx.fillStyle = `rgba(${v},${v + 2},${v + 5},0.35)`;
    ctx.fillRect(rand() * size, rand() * size, 2, 2);
  }
  ctx.strokeStyle = 'rgba(35,38,44,0.7)';
  ctx.lineWidth = 2;
  for (let y = 0; y <= size; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();
  }
  for (let x = 0; x <= size; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, size);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRockTexture(): THREE.CanvasTexture {
  const size = 512;
  const [c, ctx] = makeCanvas(size, size);
  const rand = seededRandom(7788);
  ctx.fillStyle = '#3b3d42';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 20 + rand() * 90;
    const h = 8 + rand() * 26;
    const v = 42 + Math.floor(rand() * 42);
    ctx.fillStyle = `rgba(${v},${v - 2},${v - 5},0.55)`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y + (rand() - 0.5) * 10);
    ctx.lineTo(x + w * 0.8, y + h);
    ctx.lineTo(x - w * 0.1, y + h * 0.8);
    ctx.closePath();
    ctx.fill();
  }
  // Dark strata lines
  ctx.strokeStyle = 'rgba(20,21,26,0.55)';
  for (let i = 0; i < 45; i++) {
    ctx.lineWidth = 1 + rand() * 3;
    const y = rand() * size;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(size * 0.3, y + (rand() - 0.5) * 30, size * 0.6, y + (rand() - 0.5) * 30, size, y + (rand() - 0.5) * 16);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createBuildingTextures(seed = 101): { map: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture } {
  const w = 256, h = 512;
  const [c, ctx] = makeCanvas(w, h);
  const [ec, ectx] = makeCanvas(w, h);
  const rand = seededRandom(seed);
  ctx.fillStyle = '#171d2a';
  ctx.fillRect(0, 0, w, h);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);

  const palette = ['#ffd79a', '#ffe9c4', '#8be9ff', '#c3d8ff', '#ff8ad4', '#9fffd6'];
  const cols = 10;
  const rows = 32;
  const cw = w / cols;
  const rh = h / rows;
  for (let r = 0; r < rows; r++) {
    const floorLit = rand() > 0.12;
    for (let col = 0; col < cols; col++) {
      const x = col * cw + 4;
      const y = r * rh + 3;
      ctx.fillStyle = '#0d111a';
      ctx.fillRect(x, y, cw - 8, rh - 5);
      if (floorLit && rand() < 0.44) {
        const color = palette[Math.floor(rand() * palette.length)];
        ectx.fillStyle = color;
        ectx.globalAlpha = 0.45 + rand() * 0.55;
        ectx.fillRect(x, y, cw - 8, rh - 5);
        ectx.globalAlpha = 1;
      }
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const emissiveMap = new THREE.CanvasTexture(ec);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  return { map, emissiveMap };
}

export function createSignTexture(
  text: string,
  subtext: string,
  neonColor: string,
  bgColor = '#0b1020',
  arrow = false,
): THREE.CanvasTexture {
  const w = 512, h = 192;
  const [c, ctx] = makeCanvas(w, h);
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = neonColor;
  ctx.lineWidth = 7;
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  ctx.shadowColor = neonColor;
  ctx.shadowBlur = 22;
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 68px "PingFang SC", "Hiragino Sans", "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, arrow ? w * 0.44 : w * 0.5, h * 0.44);

  ctx.shadowBlur = 12;
  ctx.fillStyle = neonColor;
  ctx.font = 'bold 26px "SF Mono", Menlo, monospace';
  ctx.fillText(subtext, arrow ? w * 0.44 : w * 0.5, h * 0.78);

  if (arrow) {
    ctx.fillStyle = neonColor;
    ctx.beginPath();
    ctx.moveTo(w - 96, h * 0.5 - 36);
    ctx.lineTo(w - 48, h * 0.5);
    ctx.lineTo(w - 96, h * 0.5 + 36);
    ctx.lineTo(w - 80, h * 0.5);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGlowTexture(): THREE.CanvasTexture {
  const size = 128;
  const [c, ctx] = makeCanvas(size, size);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.22, 'rgba(255,255,255,0.65)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.18)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

export function createSmokeTexture(): THREE.CanvasTexture {
  const size = 128;
  const [c, ctx] = makeCanvas(size, size);
  const rand = seededRandom(333);
  for (let i = 0; i < 9; i++) {
    const cx = size / 2 + (rand() - 0.5) * 30;
    const cy = size / 2 + (rand() - 0.5) * 30;
    const r = 26 + rand() * 26;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(255,255,255,0.28)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(c);
}

// Generates an offline neon-city environment cubemap via PMREM for paint and wet asphalt reflections.
export function createEnvironmentMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#070b18');

  const skyGeo = new THREE.SphereGeometry(60, 32, 16);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: {},
    vertexShader: `
      varying vec3 vPos;
      void main() {
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vPos;
      void main() {
        vec3 d = normalize(vPos);
        float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 horizon = mix(vec3(0.55, 0.16, 0.48), vec3(0.08, 0.48, 0.65), smoothstep(-0.5, 0.6, d.x));
        horizon = mix(horizon, vec3(0.9, 0.45, 0.15), smoothstep(0.4, 1.0, -d.z) * 0.45);
        vec3 zenith = vec3(0.03, 0.05, 0.12);
        vec3 col = mix(horizon * 0.75, zenith, smoothstep(0.48, 0.85, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  envScene.add(new THREE.Mesh(skyGeo, skyMat));

  // Bright overhead & side neon strips for crisp car-paint & wet-road specular streaks
  const stripGeo = new THREE.BoxGeometry(1, 1, 1);
  const colors = ['#29f4ff', '#ff2f92', '#ffb347', '#7b6cff', '#ffffff'];
  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * Math.PI * 2;
    const r = 38 + (i % 3) * 6;
    const mat = new THREE.MeshBasicMaterial({ color: colors[i % colors.length] });
    mat.color.multiplyScalar(2.2);
    const strip = new THREE.Mesh(stripGeo, mat);
    strip.position.set(Math.cos(angle) * r, 6 + (i % 5) * 5, Math.sin(angle) * r);
    strip.scale.set(14, 0.5 + (i % 3) * 0.3, 1.2);
    strip.lookAt(0, strip.position.y, 0);
    envScene.add(strip);
  }
  // Cool moon-like overhead softbox
  const topLight = new THREE.Mesh(stripGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color('#a8c8ff').multiplyScalar(2.4) }));
  topLight.position.set(0, 45, -10);
  topLight.scale.set(32, 1, 24);
  envScene.add(topLight);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  skyGeo.dispose();
  skyMat.dispose();
  return envRT.texture;
}
