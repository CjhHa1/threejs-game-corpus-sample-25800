#!/usr/bin/env node
// ---------------------------------------------------------------------------
// Automated headless playtest for FROST RELAY.
// Serves dist/, drives real keyboard/mouse input through Chromium, captures
// screenshots + console errors, and asserts pixels actually change in response
// to input. Writes qa_screenshots/report.json.
// ---------------------------------------------------------------------------

import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join } from 'node:path';
import { chromium } from 'playwright';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');
const OUT = join(ROOT, 'qa_screenshots');

const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
};

function serve() {
  return new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (path === '/') path = '/index.html';
      const file = join(DIST, path);
      try {
        const data = await readFile(file);
        res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' });
        res.end(data);
      } catch {
        res.writeHead(404); res.end('not found');
      }
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

/** Downsample the WebGL canvas into a coarse brightness grid (runs in page). */
async function samplePixels(page) {
  return page.evaluate(() => {
    const src = document.querySelector('#app canvas');
    if (!src) return null;
    const W = 48, H = 27;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(src, 0, 0, W, H);
    const d = ctx.getImageData(0, 0, W, H).data;
    const grid = new Array(W * H);
    for (let i = 0; i < W * H; i++) {
      grid[i] = (d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114) | 0;
    }
    return grid;
  });
}

function diffRatio(a, b, threshold = 12) {
  if (!a || !b || a.length !== b.length) return 1;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    if (Math.abs(a[i] - b[i]) > threshold) diff++;
  }
  return diff / a.length;
}

const errors = [];
const warnings = [];

async function main() {
  if (!existsSync(DIST)) {
    console.error('dist/ missing — run `npm run build` first');
    process.exit(1);
  }
  await mkdir(OUT, { recursive: true });
  const { server, port } = await serve();

  const browser = await chromium.launch({
    headless: true,
    args: [
      '--use-gl=angle', '--use-angle=swiftshader',
      '--enable-webgl', '--ignore-gpu-blocklist',
      '--disable-dev-shm-usage',
    ],
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
    if (m.type() === 'warning') warnings.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(String(e)));

  const report = { startedAt: new Date().toISOString(), checks: {}, screenshots: [] };
  const shot = async (name) => {
    const p = join(OUT, name);
    await page.screenshot({ path: p });
    report.screenshots.push(`qa_screenshots/${name}`);
  };
  const snap = () => page.evaluate(() => window.__debug());

  try {
    await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'load', timeout: 60000 });
    await page.waitForSelector('#app canvas', { timeout: 30000 });
    await page.waitForTimeout(2600);

    // 01 — title screen
    await shot('01_title.png');
    const s0 = await snap();
    report.checks.titleState = s0.state === 'title' ? 'pass' : `FAIL (${s0.state})`;

    // start the game
    await page.click('#start-btn');
    await page.waitForTimeout(900);
    const s1 = await snap();
    report.checks.startState = s1.state === 'playing' ? 'pass' : `FAIL (${s1.state})`;

    // 02 — gameplay start
    await shot('02_gameplay_start.png');
    const p1 = await samplePixels(page);

    // 03 — sustained movement input
    await page.keyboard.down('KeyW');
    await page.keyboard.down('KeyD');
    await page.mouse.move(640, 360);
    await page.mouse.down();
    await page.mouse.move(760, 340, { steps: 12 });
    await page.waitForTimeout(2800);
    await page.mouse.up();
    await page.keyboard.up('KeyW');
    await page.keyboard.up('KeyD');
    await page.waitForTimeout(300);
    await shot('03_after_input.png');
    const p2 = await samplePixels(page);
    const s2 = await snap();
    const moved = Math.hypot(s2.playerPos.x - s1.playerPos.x, s2.playerPos.z - s1.playerPos.z);
    report.checks.playerMoved = moved > 2 ? `pass (${moved.toFixed(1)}m)` : `FAIL (${moved.toFixed(2)}m)`;
    const dr = diffRatio(p1, p2);
    report.checks.pixelDiff = dr > 0.02 ? `pass (${(dr * 100).toFixed(1)}%)` : `FAIL (${(dr * 100).toFixed(2)}%)`;

    // 04 — pause overlay
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
    await shot('04_pause_overlay.png');
    const s3 = await snap();
    report.checks.pauseState = s3.state === 'paused' ? 'pass' : `FAIL (${s3.state})`;
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);

    // 05 — EMP pulse
    const empBefore = (await snap()).empCharges;
    await page.keyboard.press('Space');
    await page.waitForTimeout(450);
    await shot('05_emp_pulse.png');
    const s4 = await snap();
    report.checks.empFired = s4.empCharges === empBefore - 1 ? 'pass' : `FAIL (${empBefore}->${s4.empCharges})`;

    // FPS estimate over 2s
    const fps = await page.evaluate(() => new Promise((res) => {
      let frames = 0;
      const t0 = performance.now();
      const tick = () => {
        frames++;
        if (performance.now() - t0 < 2000) requestAnimationFrame(tick);
        else res(frames / 2);
      };
      requestAnimationFrame(tick);
    }));
    report.fps = Math.round(fps);
    report.checks.fps = fps >= 20 ? `pass (${Math.round(fps)})` : `WARN (${Math.round(fps)}) — headless swiftshader`;

    // ---- E2E objective path: hack all 3 towers via console placement + E-hold --
    let hacksOk = true;
    for (let i = 0; i < 3; i++) {
      const before = (await snap()).towersRemaining;
      await page.evaluate((id) => window.__game.debugTeleportToHack(id), i);
      // clear nearby hostiles with EMP if we have a charge
      const s = await snap();
      if (s.empCharges > 0) await page.keyboard.press('Space');
      await page.keyboard.down('KeyE');
      if (i === 0) {
        // capture 06 mid-hack while E is still held, rings + tether + prompt visible
        const ht0 = Date.now();
        while (Date.now() - ht0 < 12000) {
          await page.waitForTimeout(150);
          const cur = await snap();
          if (cur.hackProgress >= 0.42 || cur.towersRemaining < before || cur.state !== 'playing') break;
        }
        await page.waitForTimeout(120);
        await shot('06_hacking.png');
        const sh = await snap();
        // camera must keep a safe distance from the operative (no body-block)
        report.checks.hackCameraClear = (sh.hacking && sh.camToPlayerDist >= 3.0)
          ? `pass (${sh.camToPlayerDist.toFixed(2)}m)`
          : `FAIL (hacking=${sh.hacking}, camDist=${sh.camToPlayerDist?.toFixed(2)})`;
      }
      const t0 = Date.now();
      while (Date.now() - t0 < 16000) {
        await page.waitForTimeout(300);
        const cur = await snap();
        if (cur.towersRemaining < before) break;
        if (cur.state !== 'playing') break;
      }
      await page.keyboard.up('KeyE');
      const after = await snap();
      if (after.towersRemaining >= before || after.state === 'defeat') {
        hacksOk = false;
        report.checks[`tower${i + 1}`] = `FAIL (remaining=${after.towersRemaining}, state=${after.state})`;
        break;
      }
      report.checks[`tower${i + 1}`] = 'pass';
    }

    // ---- extraction: dash to the boat (step-teleports simulate a fast run) --
    if (hacksOk) {
      await page.evaluate(() => window.__teleport(8, -90));
      await page.keyboard.press('Space');   // EMP burst to drop nearby guards
      await page.waitForTimeout(350);
      for (const p of [[8, -93], [8, -95], [8, -97]]) {
        await page.evaluate((pt) => window.__teleport(pt[0], pt[1]), p);
        await page.waitForTimeout(450);
        const cur = await snap();
        if (cur.state !== 'playing') break;
      }
      // the departure cinematic runs ~5.4s before the state flips to victory
      let endState = (await snap()).state;
      const vt0 = Date.now();
      while (endState === 'departing' && Date.now() - vt0 < 12000) {
        await page.waitForTimeout(500);
        endState = (await snap()).state;
      }
      report.checks.victory = endState === 'victory' ? 'pass' : `FAIL (${endState})`;
      await shot('07_victory.png');
    }

    // final state snapshot
    report.finalState = await snap();
  } catch (e) {
    report.fatal = String(e);
  } finally {
    report.consoleErrors = errors;
    report.consoleWarnings = warnings.slice(0, 10);
    report.errorCount = errors.length;
    await writeFile(join(OUT, 'report.json'), JSON.stringify(report, null, 2));
    await browser.close();
    server.close();
  }

  console.log(JSON.stringify(report, null, 2));
  const failed = Object.entries(report.checks).filter(([, v]) => String(v).startsWith('FAIL'));
  if (report.fatal || errors.length > 0 || failed.length > 0) {
    console.error(`\nPLAYTEST FAILED — fatal:${!!report.fatal} errors:${errors.length} failedChecks:${failed.map(([k]) => k).join(',')}`);
    process.exit(1);
  }
  console.log('\nPLAYTEST PASSED');
}

main();
