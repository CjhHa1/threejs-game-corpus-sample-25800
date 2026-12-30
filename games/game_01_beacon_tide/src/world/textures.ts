import * as THREE from 'three';

/** 程序化 Canvas 纹理：木纹甲板 / 帆布编织与缝线 / 层状礁石 / 石砌灯塔 */

function makeCanvas(w: number, h = w): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function rand(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

function toTexture(c: HTMLCanvasElement, srgb = true): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function woodTexture(seed = 7): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256);
  const r = rand(seed);
  ctx.fillStyle = '#4e3524';
  ctx.fillRect(0, 0, 256, 256);
  const planks = 8;
  const ph = 256 / planks;
  for (let i = 0; i < planks; i++) {
    const y = i * ph;
    const shade = 0.8 + r() * 0.38;
    ctx.fillStyle = `rgb(${Math.floor(112 * shade)},${Math.floor(77 * shade)},${Math.floor(50 * shade)})`;
    ctx.fillRect(0, y + 1, 256, ph - 2);
    ctx.strokeStyle = 'rgba(30,18,10,0.42)';
    ctx.lineWidth = 1;
    for (let g = 0; g < 7; g++) {
      ctx.beginPath();
      const gy = y + 3 + r() * (ph - 6);
      ctx.moveTo(0, gy);
      for (let x = 0; x <= 256; x += 16) ctx.lineTo(x, gy + Math.sin(x * 0.05 + i) * 1.2 + (r() - 0.5) * 2);
      ctx.stroke();
    }
    // 板缝与铜钉
    ctx.fillStyle = 'rgba(16,10,6,0.85)';
    ctx.fillRect(0, y, 256, 1.5);
    ctx.fillStyle = 'rgba(190,145,75,0.55)';
    for (const nx of [18, 238]) ctx.fillRect(nx + (i % 2) * 16, y + ph * 0.5 - 1, 2, 2);
  }
  return toTexture(c);
}

export function woodBumpTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256);
  ctx.fillStyle = '#a8a8a8';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = '#202020';
  for (let i = 0; i < 8; i++) ctx.fillRect(0, i * 32, 256, 2);
  return toTexture(c, false);
}

export function sailTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512);
  const r = rand(42);
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#efe4c8');
  grad.addColorStop(0.5, '#e2d4b2');
  grad.addColorStop(1, '#cdbd96');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // 细密经纬编织纹
  for (let i = 0; i < 512; i += 3) {
    ctx.fillStyle = i % 6 === 0 ? 'rgba(255,250,232,0.16)' : 'rgba(120,102,70,0.10)';
    ctx.fillRect(i, 0, 1, 512);
    ctx.fillRect(0, i, 512, 1);
  }
  // 竖向帆布幅接缝 + 双道缝线
  for (let x = 42; x < 512; x += 58) {
    ctx.fillStyle = 'rgba(135,115,80,0.22)';
    ctx.fillRect(x, 0, 7, 512);
    ctx.strokeStyle = 'rgba(112,94,64,0.7)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(x - 2, 0); ctx.lineTo(x - 2, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 8, 0); ctx.lineTo(x + 8, 512); ctx.stroke();
  }
  ctx.setLineDash([]);
  // 横向缩帆带（reef band）
  for (const y of [170, 340]) {
    ctx.fillStyle = 'rgba(120,100,68,0.18)';
    ctx.fillRect(0, y, 512, 9);
    ctx.fillStyle = 'rgba(96,80,52,0.55)';
    for (let x = 12; x < 512; x += 24) ctx.fillRect(x, y + 2, 2, 14);
  }
  // 角部补强贴片与旧补丁
  ctx.fillStyle = 'rgba(176,156,116,0.75)';
  ctx.beginPath(); ctx.moveTo(0, 512); ctx.lineTo(96, 512); ctx.lineTo(0, 412); ctx.fill();
  ctx.beginPath(); ctx.moveTo(512, 512); ctx.lineTo(410, 512); ctx.lineTo(512, 405); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(82, 0); ctx.lineTo(0, 80); ctx.fill();
  for (let i = 0; i < 5; i++) {
    const px = 50 + r() * 360, py = 50 + r() * 360, s = 26 + r() * 28;
    ctx.fillStyle = `rgba(${168 + r() * 20},${150 + r() * 18},${112 + r() * 15},0.65)`;
    ctx.fillRect(px, py, s, s * 0.8);
    ctx.strokeStyle = 'rgba(110,92,60,0.55)';
    ctx.strokeRect(px, py, s, s * 0.8);
  }
  // 盐渍风化斑点
  for (let i = 0; i < 500; i++) {
    ctx.fillStyle = `rgba(110,96,68,${0.03 + r() * 0.05})`;
    ctx.fillRect(r() * 512, r() * 512, 2 + r() * 5, 2 + r() * 5);
  }
  return toTexture(c);
}

export function sailBumpTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 2) {
    ctx.fillStyle = '#989898';
    ctx.fillRect(i, 0, 1, 256);
    ctx.fillStyle = '#6c6c6c';
    ctx.fillRect(0, i, 256, 1);
  }
  ctx.fillStyle = '#b8b8b8';
  for (let x = 21; x < 256; x += 29) ctx.fillRect(x, 0, 3, 256);
  return toTexture(c, false);
}

export function rockTexture(seed = 3): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256);
  const r = rand(seed);
  ctx.fillStyle = '#55585c';
  ctx.fillRect(0, 0, 256, 256);
  // 沉积岩水平层理
  for (let y = 0; y < 256; y += 8 + r() * 14) {
    const v = 62 + r() * 38;
    ctx.fillStyle = `rgba(${v},${v + 2},${v + 5},0.55)`;
    ctx.fillRect(0, y, 256, 3 + r() * 6);
  }
  for (let i = 0; i < 1100; i++) {
    const v = 45 + r() * 70;
    ctx.fillStyle = `rgba(${v},${v + 3},${v + 7},${0.2 + r() * 0.5})`;
    const s = 1 + r() * 6;
    ctx.fillRect(r() * 256, r() * 256, s * 2, s);
  }
  // 纵向裂隙
  ctx.strokeStyle = 'rgba(22,24,28,0.55)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 22; i++) {
    let x = r() * 256, y = r() * 256;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let k = 0; k < 5; k++) { x += (r() - 0.5) * 10; y += 6 + r() * 10; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  // 苔藓与地衣
  for (let i = 0; i < 130; i++) {
    ctx.fillStyle = `rgba(${68 + r() * 30},${88 + r() * 35},${52 + r() * 20},${0.12 + r() * 0.22})`;
    ctx.fillRect(r() * 256, r() * 256, 4 + r() * 12, 3 + r() * 7);
  }
  return toTexture(c);
}

export function rockBumpTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256);
  const r = rand(91);
  ctx.fillStyle = '#888888';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1500; i++) {
    const v = 60 + r() * 130;
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(r() * 256, r() * 256, 2 + r() * 6, 1 + r() * 4);
  }
  ctx.fillStyle = '#303030';
  for (let y = 6; y < 256; y += 19) ctx.fillRect(0, y, 256, 2);
  return toTexture(c, false);
}

/** 红白环带石砌塔身（512px，清晰砖缝 + 石材肌理） */
export function lighthouseTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512);
  const r = rand(11);
  // 底层石材色（红带稍后叠画再刻砖缝）
  const bands = [
    [0, 0.17, false], [0.17, 0.33, true], [0.33, 0.5, false],
    [0.5, 0.66, true], [0.66, 0.83, false], [0.83, 1, true],
  ] as const;
  const drawMasonry = () => {
    const rows = 36;
    const rh = 512 / rows;
    for (let row = 0; row < rows; row++) {
      const y = row * rh;
      const offset = (row % 2) * 18;
      for (let x = -36; x < 512 + 36; x += 36) {
        const shade = 0.88 + r() * 0.22;
        ctx.fillStyle = `rgba(${Math.floor(255 * shade)},${Math.floor(248 * shade)},${Math.floor(232 * shade)},0.16)`;
        ctx.fillRect(x + offset + 1, y + 1, 34, rh - 2);
      }
      ctx.fillStyle = 'rgba(42,38,34,0.5)';
      ctx.fillRect(0, y, 512, 1.6);
      for (let x = 0; x < 512 + 36; x += 36) ctx.fillRect(x + offset, y, 1.3, rh);
    }
  };
  ctx.fillStyle = '#ddd6c6';
  ctx.fillRect(0, 0, 512, 512);
  drawMasonry();
  // 先铺红带底色再叠砖缝：用 globalCompositeOperation multiply 保留砖缝明暗
  ctx.globalCompositeOperation = 'multiply';
  for (const [a, b, red] of bands) {
    if (!red) continue;
    ctx.fillStyle = '#b8483d';
    ctx.fillRect(0, a * 512, 512, (b - a) * 512 + 1);
  }
  ctx.globalCompositeOperation = 'source-over';
  // 海盐水渍与风化痕
  for (let i = 0; i < 320; i++) {
    ctx.fillStyle = `rgba(45,42,38,${0.03 + r() * 0.08})`;
    ctx.fillRect(r() * 512, r() * 512, 2 + r() * 8, 6 + r() * 36);
  }
  const tex = toTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/** 灰石砌体（基座、守塔人石屋） */
export function masonryTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256);
  const r = rand(23);
  ctx.fillStyle = '#8b8a83';
  ctx.fillRect(0, 0, 256, 256);
  const rows = 12, rh = 256 / rows;
  for (let row = 0; row < rows; row++) {
    const y = row * rh;
    const off = (row % 2) * 22;
    for (let x = -44; x < 300; x += 44) {
      const v = 126 + r() * 38;
      ctx.fillStyle = `rgb(${v},${v - 2},${v - 8})`;
      ctx.fillRect(x + off + 1.5, y + 1.5, 41, rh - 3);
    }
    ctx.fillStyle = 'rgba(38,36,32,0.65)';
    ctx.fillRect(0, y, 256, 2);
    for (let x = 0; x < 300; x += 44) ctx.fillRect(x + off, y, 2, rh);
  }
  return toTexture(c);
}

export function stoneBumpTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256);
  ctx.fillStyle = '#b0b0b0';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = '#252525';
  for (let row = 0; row < 12; row++) {
    const y = row * (256 / 12);
    ctx.fillRect(0, y, 256, 2);
    const off = (row % 2) * 22;
    for (let x = 0; x < 256 + 22; x += 44) ctx.fillRect(x + off, y, 2, 256 / 12);
  }
  return toTexture(c, false);
}

/** 海面法线扰动贴图 */
export function oceanNormalTexture(): THREE.CanvasTexture {
  const size = 256;
  const [c, ctx] = makeCanvas(size);
  const r = rand(99);
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const nx = 128 + Math.sin(x * 0.35 + y * 0.21) * 40 + (r() - 0.5) * 50;
      const ny = 128 + Math.cos(y * 0.3 - x * 0.17) * 40 + (r() - 0.5) * 50;
      img.data[i] = nx;
      img.data[i + 1] = ny;
      img.data[i + 2] = 200;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return toTexture(c, false);
}

/** 灯塔光束纵向渐隐贴图（alphaMap：锥顶灯室处最亮，远端平滑归零，消除硬切边） */
export function beamFadeTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(8, 256);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.18, '#cfcfcf');
  g.addColorStop(0.55, '#4f4f4f');
  g.addColorStop(0.86, '#121212');
  g.addColorStop(1, '#000000');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 8, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/** 柔光粒子贴图 */
export function glowSpriteTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(64);
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.4, 'rgba(255,255,255,0.4)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  return toTexture(c);
}
