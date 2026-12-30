import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Procedural CanvasTexture factory — everything is generated locally, zero
// external assets. Each maker returns a repeat-wrapped texture.
// ---------------------------------------------------------------------------

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function toTexture(c: HTMLCanvasElement, repeat = 1): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function noise(ctx: CanvasRenderingContext2D, w: number, h: number, alpha: number, light: boolean) {
  for (let i = 0; i < w * h / 14; i++) {
    const v = Math.floor(Math.random() * 70);
    ctx.fillStyle = light
      ? `rgba(${200 + v},${210 + v},${225 + v},${alpha})`
      : `rgba(${v},${v},${v + 10},${alpha})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
}

/** Snow-dusted concrete ground with subtle ice patches. */
export function snowGroundTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, '#7d90aa');
  g.addColorStop(0.5, '#7487a2');
  g.addColorStop(1, '#798ca7');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  noise(ctx, 512, 512, 0.10, true);
  noise(ctx, 512, 512, 0.06, false);
  // tire / vehicle tracks pressed into the snow
  ctx.strokeStyle = 'rgba(90,104,124,0.35)';
  ctx.lineWidth = 9;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    const y = Math.random() * 512;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + 40 - Math.random() * 80, 340, y + 40 - Math.random() * 80, 512, y);
    ctx.stroke();
  }
  // icy glints
  ctx.fillStyle = 'rgba(235,245,255,0.5)';
  for (let i = 0; i < 60; i++) ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 1);
  return toTexture(c, 1);
}

/** Weathered corrugated shipping-container side. */
export function containerTexture(base: string, rust: string): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 128);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 128);
  // corrugation ribs
  for (let x = 0; x < 256; x += 16) {
    const grad = ctx.createLinearGradient(x, 0, x + 16, 0);
    grad.addColorStop(0, 'rgba(0,0,0,0.28)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.10)');
    grad.addColorStop(0.65, 'rgba(0,0,0,0.05)');
    grad.addColorStop(1, 'rgba(0,0,0,0.30)');
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, 16, 128);
  }
  // rust streaks bleeding down from the top
  for (let i = 0; i < 14; i++) {
    const x = Math.random() * 256;
    const len = 20 + Math.random() * 70;
    const grad = ctx.createLinearGradient(0, 0, 0, len);
    grad.addColorStop(0, rust);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.globalAlpha = 0.35 + Math.random() * 0.3;
    ctx.fillRect(x, 0, 3 + Math.random() * 5, len);
  }
  ctx.globalAlpha = 1;
  // snow cap along top edge
  ctx.fillStyle = 'rgba(226,238,250,0.85)';
  ctx.fillRect(0, 0, 256, 5);
  // stencil ID marks
  ctx.fillStyle = 'rgba(235,240,245,0.5)';
  ctx.font = 'bold 20px monospace';
  ctx.fillText(`FR-${Math.floor(Math.random() * 9000 + 1000)}`, 18, 34);
  noise(ctx, 256, 128, 0.08, false);
  return toTexture(c, 1);
}

/** Dark wet asphalt for the dock apron. */
export function asphaltTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#2b323c';
  ctx.fillRect(0, 0, 256, 256);
  noise(ctx, 256, 256, 0.12, false);
  noise(ctx, 256, 256, 0.05, true);
  // painted lane line
  ctx.fillStyle = 'rgba(216,180,60,0.55)';
  ctx.fillRect(120, 0, 8, 256);
  return toTexture(c, 1);
}

/** Ocean surface — deep blue-green with ripple noise (used w/ vertex waves). */
export function waterTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#0a2233');
  g.addColorStop(1, '#0d2f42');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 260; i++) {
    ctx.strokeStyle = `rgba(120,180,210,${0.04 + Math.random() * 0.09})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    const y = Math.random() * 256;
    ctx.moveTo(Math.random() * 256, y);
    ctx.lineTo(Math.random() * 256 + 30, y + (Math.random() - 0.5) * 4);
    ctx.stroke();
  }
  return toTexture(c, 8);
}

/** Ribbed concrete wall for warehouse. */
export function concreteTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#5d6672';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, y, 256, 3);
  }
  for (let x = 0; x < 256; x += 64) {
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.fillRect(x, 0, 2, 256);
  }
  // snow drift along the base
  ctx.fillStyle = 'rgba(220,232,246,0.55)';
  ctx.fillRect(0, 232, 256, 24);
  noise(ctx, 256, 256, 0.09, false);
  return toTexture(c, 1);
}

/** Brushed dark metal for masts / cranes. */
export function metalTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(128, 128);
  ctx.fillStyle = '#3a4250';
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 2) {
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.05})`;
    ctx.fillRect(0, y, 128, 1);
  }
  noise(ctx, 128, 128, 0.08, false);
  return toTexture(c, 1);
}

/** Radial gradient sprite used for snow flakes / glow particles. */
export function softDotTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(64, 64);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.4, 'rgba(255,255,255,0.6)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Boot print pressed into snow — dark compressed sole with tread blocks. */
export function bootPrintTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(64, 96);
  ctx.clearRect(0, 0, 64, 96);
  const sole = 'rgba(52,66,88,1)';
  const gap = 'rgba(0,0,0,0)';
  // sole (toe half, slightly wider)
  ctx.fillStyle = sole;
  ctx.beginPath();
  ctx.ellipse(32, 30, 19, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  // heel
  ctx.beginPath();
  ctx.ellipse(32, 76, 15, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  // tread bars punched out of the sole
  ctx.fillStyle = gap;
  ctx.globalCompositeOperation = 'destination-out';
  for (let y = 14; y < 52; y += 9) ctx.fillRect(15, y, 34, 3);
  for (let y = 68; y < 86; y += 8) ctx.fillRect(20, y, 24, 3);
  ctx.globalCompositeOperation = 'source-over';
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------------------------------------------------------------------------
// High-detail PBR texture sets (albedo + bump + roughness where relevant).
// ---------------------------------------------------------------------------

export interface PBRSet { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture; }

function linearCanvasTexture(c: HTMLCanvasElement): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

/**
 * Shipping container side: deep trapezoidal corrugation, rust drips, paint chips,
 * stencil serial + cargo spec markings, snow on top rail, icicle streaks.
 */
export function containerSideSet(base: string, rust: string, code: string): PBRSet {
  const W = 512, H = 128;
  const [c, ctx] = makeCanvas(W, H);
  const [cb, bctx] = makeCanvas(W, H);
  const [cr, rctx] = makeCanvas(W, H);

  ctx.fillStyle = base; ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = '#808080'; bctx.fillRect(0, 0, W, H);
  rctx.fillStyle = '#8c8c8c'; rctx.fillRect(0, 0, W, H); // roughness ~0.55

  // corrugation profile: period 16px (32 ribs per side)
  for (let x = 0; x < W; x += 16) {
    const g = ctx.createLinearGradient(x, 0, x + 16, 0);
    g.addColorStop(0.00, 'rgba(0,0,0,0.30)');
    g.addColorStop(0.18, 'rgba(0,0,0,0.22)');
    g.addColorStop(0.30, 'rgba(255,255,255,0.20)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.14)');
    g.addColorStop(0.72, 'rgba(0,0,0,0.10)');
    g.addColorStop(0.88, 'rgba(0,0,0,0.26)');
    g.addColorStop(1.00, 'rgba(0,0,0,0.30)');
    ctx.fillStyle = g; ctx.fillRect(x, 0, 16, H);

    const gb = bctx.createLinearGradient(x, 0, x + 16, 0);
    gb.addColorStop(0.0, '#303030');
    gb.addColorStop(0.22, '#d8d8d8');
    gb.addColorStop(0.55, '#e8e8e8');
    gb.addColorStop(0.82, '#383838');
    gb.addColorStop(1.0, '#303030');
    bctx.fillStyle = gb; bctx.fillRect(x, 0, 16, H);
  }

  // top & bottom structural rails with bolt line
  ctx.fillStyle = 'rgba(0,0,0,0.32)'; ctx.fillRect(0, 0, W, 8); ctx.fillRect(0, H - 10, W, 10);
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(0, 8, W, 2); ctx.fillRect(0, H - 12, W, 2);
  bctx.fillStyle = '#f5f5f5'; bctx.fillRect(0, 0, W, 7); bctx.fillRect(0, H - 8, W, 8);
  for (let x = 8; x < W; x += 24) {
    ctx.fillStyle = 'rgba(20,20,20,0.5)';
    ctx.beginPath(); ctx.arc(x, 4, 1.6, 0, Math.PI * 2); ctx.fill();
  }

  // rust drips bleeding down from top rail + up from bottom rail
  for (let i = 0; i < 48; i++) {
    const x = Math.random() * W;
    const fromTop = Math.random() < 0.65;
    const y0 = fromTop ? 4 : H - 12;
    const len = 12 + Math.random() * (fromTop ? 70 : 32);
    const w = 2 + Math.random() * 7;
    const g = ctx.createLinearGradient(0, y0, 0, fromTop ? y0 + len : y0 - len);
    g.addColorStop(0, rust); g.addColorStop(0.5, rust); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save();
    ctx.globalAlpha = 0.25 + Math.random() * 0.45;
    ctx.fillStyle = g;
    ctx.fillRect(x, fromTop ? y0 : y0 - len, w, len);
    ctx.restore();
    rctx.fillStyle = `rgba(235,235,235,${0.4 + Math.random() * 0.3})`;
    rctx.fillRect(x, fromTop ? y0 : y0 - len * 0.7, w, len * 0.7);
  }
  // chipped paint blotches + scratches
  for (let i = 0; i < 60; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(210,215,220,0.25)' : 'rgba(60,32,18,0.28)';
    ctx.fillRect(x, y, 2 + Math.random() * 6, 1 + Math.random() * 3);
  }

  // white stencil shipping brand block + serial code + tare weights
  ctx.fillStyle = 'rgba(232,238,244,0.78)';
  ctx.font = 'bold 24px monospace';
  ctx.fillText('FROSTLINE', 34, 46);
  ctx.font = 'bold 20px monospace';
  ctx.fillText(code, 36, 72);
  ctx.fillRect(34, 78, 112, 2);
  ctx.font = '11px monospace';
  ctx.fillStyle = 'rgba(232,238,244,0.6)';
  ctx.fillText('MAX GROSS 30,480 KG', 330, 44);
  ctx.fillText('TARE        2,250 KG', 330, 59);
  ctx.fillText('NET        28,230 KG', 330, 74);
  // caution yellow ISO placard square
  ctx.fillStyle = 'rgba(230,190,40,0.8)'; ctx.fillRect(468, 90, 14, 14);

  // snow packed along the top rail + icicle drips
  ctx.fillStyle = 'rgba(226,238,250,0.9)';
  ctx.fillRect(0, 0, W, 4);
  for (let i = 0; i < 70; i++) {
    const x = Math.random() * W;
    ctx.fillStyle = `rgba(222,236,250,${0.3 + Math.random() * 0.5})`;
    ctx.fillRect(x, 3, 2 + Math.random() * 4, 2 + Math.random() * 5);
  }

  // grime gradient near bottom
  const gg = ctx.createLinearGradient(0, H - 36, 0, H);
  gg.addColorStop(0, 'rgba(15,20,26,0)'); gg.addColorStop(1, 'rgba(15,20,26,0.4)');
  ctx.fillStyle = gg; ctx.fillRect(0, H - 36, W, 36);

  noise(ctx, W, H, 0.09, false);
  noise(rctx, W, H, 0.2, true);
  return { map: toTexture(c, 1), bumpMap: linearCanvasTexture(cb), roughnessMap: linearCanvasTexture(cr) };
}

/** Container end (+/-X) with double cargo doors, locking bars, handles & hinges. */
export function containerDoorSet(base: string, rust: string, code: string): PBRSet {
  const W = 256, H = 256;
  const [c, ctx] = makeCanvas(W, H);
  const [cb, bctx] = makeCanvas(W, H);
  const [cr, rctx] = makeCanvas(W, H);
  ctx.fillStyle = base; ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = '#b0b0b0'; bctx.fillRect(0, 0, W, H);
  rctx.fillStyle = '#8c8c8c'; rctx.fillRect(0, 0, W, H);

  for (let x = 18; x < W - 14; x += 22) {
    const g = ctx.createLinearGradient(x, 0, x + 14, 0);
    g.addColorStop(0, 'rgba(0,0,0,0.3)'); g.addColorStop(0.45, 'rgba(255,255,255,0.1)'); g.addColorStop(1, 'rgba(0,0,0,0.28)');
    ctx.fillStyle = g; ctx.fillRect(x, 18, 14, H - 36);
    bctx.fillStyle = '#8a8a8a'; bctx.fillRect(x, 18, 12, H - 36);
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 12; ctx.strokeRect(6, 6, W - 12, H - 12);
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 2; ctx.strokeRect(13, 13, W - 26, H - 26);
  ctx.fillStyle = 'rgba(8,10,14,0.95)'; ctx.fillRect(W / 2 - 3, 10, 6, H - 20);
  bctx.fillStyle = '#101010'; bctx.fillRect(W / 2 - 3, 10, 6, H - 20);

  for (const bx of [48, 98, 158, 208]) {
    ctx.fillStyle = '#9aa6b2'; ctx.fillRect(bx - 3, 14, 6, H - 28);
    ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fillRect(bx - 2, 14, 2, H - 28);
    bctx.fillStyle = '#ffffff'; bctx.fillRect(bx - 4, 14, 8, H - 28);
    for (const by of [18, 52, H - 52, H - 20]) {
      ctx.fillStyle = '#4a545e'; ctx.fillRect(bx - 8, by - 4, 16, 8);
    }
    ctx.save();
    ctx.translate(bx, H * 0.62);
    ctx.rotate(bx < W / 2 ? 0.35 : -0.35);
    ctx.fillStyle = '#b8c4ce'; ctx.fillRect(-4, 0, 8, 32);
    ctx.fillStyle = '#333c44'; ctx.fillRect(-8, 24, 16, 6);
    ctx.restore();
  }
  for (const hx of [12, W - 20]) {
    for (const hy of [34, 92, 150, 208]) {
      ctx.fillStyle = '#303840'; ctx.fillRect(hx, hy, 8, 18);
      ctx.fillStyle = '#8d99a5'; ctx.fillRect(hx + 2, hy + 2, 4, 14);
    }
  }
  for (let i = 0; i < 22; i++) {
    const x = Math.random() * W;
    const g = ctx.createLinearGradient(0, 0, 0, 60);
    g.addColorStop(0, rust); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.35; ctx.fillStyle = g; ctx.fillRect(x, 0, 3 + Math.random() * 5, 60);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(235,240,245,0.75)';
  ctx.font = 'bold 15px monospace'; ctx.fillText(code, 26, 42);
  ctx.font = '10px monospace'; ctx.fillText('22G1  MAX 30480KG', 150, 42);
  ctx.fillStyle = 'rgba(235,190,30,0.9)'; ctx.fillRect(W / 2 - 16, 168, 10, 24);
  noise(ctx, W, H, 0.1, false);
  return { map: toTexture(c, 1), bumpMap: linearCanvasTexture(cb), roughnessMap: linearCanvasTexture(cr) };
}

/** Quilted ripstop nylon parka fabric — horizontal baffle stitching + micro-weave. */
export function parkaFabricSet(hex: string): PBRSet {
  const S = 256;
  const [c, ctx] = makeCanvas(S, S);
  const [cb, bctx] = makeCanvas(S, S);
  const [cr, rctx] = makeCanvas(S, S);
  ctx.fillStyle = hex; ctx.fillRect(0, 0, S, S);
  bctx.fillStyle = '#909090'; bctx.fillRect(0, 0, S, S);
  rctx.fillStyle = '#c4c4c4'; rctx.fillRect(0, 0, S, S);

  for (let y = 0; y < S; y += 32) {
    const g = ctx.createLinearGradient(0, y, 0, y + 32);
    g.addColorStop(0, 'rgba(0,0,0,0.26)');
    g.addColorStop(0.22, 'rgba(255,255,255,0.08)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.04)');
    g.addColorStop(0.92, 'rgba(0,0,0,0.14)');
    g.addColorStop(1, 'rgba(0,0,0,0.30)');
    ctx.fillStyle = g; ctx.fillRect(0, y, S, 32);

    const gb = bctx.createLinearGradient(0, y, 0, y + 32);
    gb.addColorStop(0, '#303030'); gb.addColorStop(0.3, '#d8d8d8'); gb.addColorStop(0.7, '#d0d0d0'); gb.addColorStop(1, '#303030');
    bctx.fillStyle = gb; bctx.fillRect(0, y, S, 32);

    ctx.fillStyle = 'rgba(20,15,10,0.35)';
    for (let x = 0; x < S; x += 5) ctx.fillRect(x, y + 1, 2, 1);
  }
  bctx.strokeStyle = 'rgba(255,255,255,0.10)'; bctx.lineWidth = 1;
  for (let i = 0; i < S; i += 8) {
    bctx.beginPath(); bctx.moveTo(i, 0); bctx.lineTo(i, S); bctx.stroke();
    bctx.beginPath(); bctx.moveTo(0, i); bctx.lineTo(S, i); bctx.stroke();
  }
  noise(ctx, S, S, 0.05, false);
  return { map: toTexture(c, 1), bumpMap: linearCanvasTexture(cb), roughnessMap: linearCanvasTexture(cr) };
}

/** Twill carbon-fiber weave for drone hull & arms. */
export function carbonFiberSet(): PBRSet {
  const S = 128;
  const [c, ctx] = makeCanvas(S, S);
  const [cb, bctx] = makeCanvas(S, S);
  const [cr, rctx] = makeCanvas(S, S);
  ctx.fillStyle = '#1b222b'; ctx.fillRect(0, 0, S, S);
  bctx.fillStyle = '#606060'; bctx.fillRect(0, 0, S, S);
  rctx.fillStyle = '#666666'; rctx.fillRect(0, 0, S, S);
  const cell = 8;
  for (let y = 0; y < S; y += cell) {
    for (let x = 0; x < S; x += cell) {
      const on = ((x / cell + y / cell) % 2) === 0;
      ctx.fillStyle = on ? 'rgba(92,108,126,0.32)' : 'rgba(10,14,20,0.35)';
      ctx.fillRect(x, y, cell - 1, cell - 1);
      bctx.fillStyle = on ? '#c8c8c8' : '#505050';
      bctx.fillRect(x, y, cell - 1, cell - 1);
    }
  }
  noise(ctx, S, S, 0.06, false);
  return { map: toTexture(c, 4), bumpMap: linearCanvasTexture(cb), roughnessMap: linearCanvasTexture(cr) };
}

/** Diagonal yellow/black hazard stripes with grime. */
export function hazardTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 64);
  ctx.fillStyle = '#d9a51c'; ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = '#1b2026';
  for (let x = -64; x < 320; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0); ctx.lineTo(x + 24, 0); ctx.lineTo(x + 24 - 64, 64); ctx.lineTo(x - 64, 64);
    ctx.closePath(); ctx.fill();
  }
  noise(ctx, 256, 64, 0.16, false);
  ctx.fillStyle = 'rgba(15,20,28,0.25)'; ctx.fillRect(0, 52, 256, 12);
  return toTexture(c, 1);
}

/** Gritty painted structural steel with panel seams, rivets & scratches (albedo+bump). */
export function paintedSteelSet(baseHex: string): PBRSet {
  const S = 256;
  const [c, ctx] = makeCanvas(S, S);
  const [cb, bctx] = makeCanvas(S, S);
  const [cr, rctx] = makeCanvas(S, S);
  ctx.fillStyle = baseHex; ctx.fillRect(0, 0, S, S);
  bctx.fillStyle = '#808080'; bctx.fillRect(0, 0, S, S);
  rctx.fillStyle = '#909090'; rctx.fillRect(0, 0, S, S);
  for (let y = 0; y < S; y += 64) {
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, y, S, 2);
    bctx.fillStyle = '#303030'; bctx.fillRect(0, y, S, 2);
    for (let x = 6; x < S; x += 16) {
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.arc(x, y + 6, 2, 0, Math.PI * 2); ctx.fill();
      bctx.fillStyle = '#e0e0e0'; bctx.beginPath(); bctx.arc(x, y + 6, 2, 0, Math.PI * 2); bctx.fill();
    }
  }
  for (let x = 0; x < S; x += 128) {
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x, 0, 2, S);
    bctx.fillStyle = '#383838'; bctx.fillRect(x, 0, 2, S);
  }
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * S, y = Math.random() * S;
    ctx.fillStyle = `rgba(110,62,32,${0.12 + Math.random() * 0.25})`;
    ctx.fillRect(x, y, 3 + Math.random() * 12, 2 + Math.random() * 6);
    rctx.fillStyle = 'rgba(230,230,230,0.5)';
    rctx.fillRect(x, y, 10, 6);
  }
  for (let i = 0; i < 30; i++) {
    const x = Math.random() * S, y = Math.random() * S;
    ctx.strokeStyle = 'rgba(210,220,230,0.18)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 6 + Math.random() * 20, y + (Math.random() - 0.5) * 8); ctx.stroke();
  }
  noise(ctx, S, S, 0.1, false);
  return { map: toTexture(c, 1), bumpMap: linearCanvasTexture(cb), roughnessMap: linearCanvasTexture(cr) };
}

/** Backlit tactical hack-console screen (albedo + emissive). */
export function consoleScreenTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 320);
  ctx.fillStyle = '#04181c'; ctx.fillRect(0, 0, 512, 320);
  ctx.strokeStyle = 'rgba(40,220,200,0.12)'; ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 320); ctx.stroke(); }
  for (let y = 0; y < 320; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke(); }
  ctx.fillStyle = 'rgba(50,255,210,0.22)'; ctx.fillRect(12, 12, 488, 36);
  ctx.fillStyle = '#63ffdf'; ctx.font = 'bold 20px monospace';
  ctx.fillText('UPLINK // RELAY-NODE  SEC-04', 24, 37);
  ctx.strokeStyle = '#35e8c8'; ctx.lineWidth = 2;
  for (const r of [24, 48, 72, 94]) { ctx.beginPath(); ctx.arc(116, 178, r, 0, Math.PI * 2); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(22, 178); ctx.lineTo(210, 178); ctx.moveTo(116, 84); ctx.lineTo(116, 272); ctx.stroke();
  const g = ctx.createRadialGradient(116, 178, 4, 116, 178, 95);
  g.addColorStop(0, 'rgba(80,255,210,0.45)'); g.addColorStop(1, 'rgba(80,255,210,0.05)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(116, 178); ctx.arc(116, 178, 92, -0.9, 0.3); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ff6b4a';
  for (const [bx, by] of [[146, 140], [72, 205], [160, 210]]) { ctx.beginPath(); ctx.arc(bx, by, 5, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = 'rgba(99,255,223,0.8)';
  const lines = ['0x4F2A  DECRYPT_HANDSHAKE', 'SIG  98.4%  ENC: AES-X', 'RELAY BUS ...... ONLINE', 'BYPASSING FIREWALL', 'TRACE COUNTER  04/99'];
  lines.forEach((t, i) => { ctx.font = '15px monospace'; ctx.fillText(t, 244, 84 + i * 26); });
  ctx.strokeStyle = '#5affdc'; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 244; x < 492; x += 4) {
    const y = 240 + Math.sin(x * 0.12) * 12 * Math.sin(x * 0.03);
    if (x === 244) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  for (let i = 0; i < 24; i++) {
    ctx.fillStyle = i < 18 ? '#43ffd2' : 'rgba(67,255,210,0.2)';
    ctx.fillRect(24 + i * 19.5, 292, 15, 12);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Elliptical scan-light pool with concentric tech rings for drone ground projection. */
export function scanPoolTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, ctx] = makeCanvas(S, S);
  const g = ctx.createRadialGradient(S / 2, S / 2, 4, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.5)');
  g.addColorStop(0.82, 'rgba(255,255,255,0.16)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  ctx.strokeStyle = 'rgba(255,255,255,0.42)'; ctx.lineWidth = 2;
  for (const r of [56, 92]) { ctx.beginPath(); ctx.arc(S / 2, S / 2, r, 0, Math.PI * 2); ctx.stroke(); }
  ctx.lineWidth = 4; ctx.setLineDash([18, 14]);
  ctx.beginPath(); ctx.arc(S / 2, S / 2, 112, 0, Math.PI * 2); ctx.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

