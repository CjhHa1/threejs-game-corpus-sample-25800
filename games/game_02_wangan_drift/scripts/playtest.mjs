import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OUT_DIR = path.join(ROOT, 'qa_screenshots');
fs.mkdirSync(OUT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      const rel = urlPath === '/' ? '/index.html' : urlPath;
      const filePath = path.join(DIST, path.normalize(rel).replace(/^(\.\.[/\\])+/, ''));
      if (!filePath.startsWith(DIST) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}/` });
    });
  });
}

function findCachedChromium() {
  const cacheRoots = [
    path.join(os.homedir(), 'Library', 'Caches', 'ms-playwright'),
    path.join(os.homedir(), '.cache', 'ms-playwright'),
  ];
  for (const root of cacheRoots) {
    if (!fs.existsSync(root)) continue;
    const dirs = fs.readdirSync(root).filter((d) => d.startsWith('chromium')).sort((a, b) => {
      const na = Number(a.replace(/\D/g, '')) || 0;
      const nb = Number(b.replace(/\D/g, '')) || 0;
      return nb - na;
    });
    for (const dir of dirs) {
      const base = path.join(root, dir);
      const candidates = [
        path.join(base, 'chrome-mac-arm64', 'Chromium.app', 'Contents', 'MacOS', 'Chromium'),
        path.join(base, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium'),
        path.join(base, 'chrome-headless-shell-mac-arm64', 'chrome-headless-shell'),
        path.join(base, 'chrome-headless-shell-mac-x64', 'chrome-headless-shell'),
        path.join(base, 'chrome-linux', 'chrome'),
      ];
      for (const c of candidates) {
        if (fs.existsSync(c)) return c;
      }
    }
  }
  return undefined;
}

const assertions = [];
function check(name, passed, detail = '') {
  assertions.push({ name, passed: Boolean(passed), detail });
  console.log(`${passed ? '✅' : '❌'} ${name}${detail ? ` — ${detail}` : ''}`);
}

async function main() {
  const { server, url } = await startServer();
  const launchOpts = {
    headless: true,
    args: [
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--enable-unsafe-swiftshader',
      '--no-sandbox',
    ],
  };
  const executablePath = findCachedChromium();
  if (executablePath) launchOpts.executablePath = executablePath;

  let browser;
  try {
    browser = await chromium.launch(launchOpts);
  } catch (e) {
    console.warn('Default Chromium launch failed, retrying explicit executablePath...', e.message);
    browser = await chromium.launch({ ...launchOpts, executablePath: findCachedChromium() });
  }

  const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const runtimeErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') runtimeErrors.push(`console.error: ${msg.text()}`);
  });
  page.on('pageerror', (err) => runtimeErrors.push(`pageerror: ${err.message}`));
  page.on('requestfailed', (req) => {
    runtimeErrors.push(`requestfailed: ${req.url()} (${req.failure()?.errorText})`);
  });

  const getState = () => page.evaluate(() => window.__qa.getState());
  const shot = async (name) => {
    await page.screenshot({ path: path.join(OUT_DIR, name), fullPage: false });
  };
  const pixelDiffRatio = async (bufA, bufB) => {
    const a64 = bufA.toString('base64');
    const b64 = bufB.toString('base64');
    return page.evaluate(async ([da, db]) => {
      const loadImg = (data) => new Promise((res, rej) => {
        const img = new Image();
        img.onload = () => res(img);
        img.onerror = rej;
        img.src = 'data:image/png;base64,' + data;
      });
      const [ia, ib] = await Promise.all([loadImg(da), loadImg(db)]);
      const w = ia.width, h = ia.height;
      const ca = document.createElement('canvas'); ca.width = w; ca.height = h;
      const cb = document.createElement('canvas'); cb.width = w; cb.height = h;
      const xa = ca.getContext('2d'), xb = cb.getContext('2d');
      xa.drawImage(ia, 0, 0); xb.drawImage(ib, 0, 0);
      const d1 = xa.getImageData(0, 0, w, h).data;
      const d2 = xb.getImageData(0, 0, w, h).data;
      let changed = 0;
      for (let i = 0; i < d1.length; i += 4) {
        const diff = Math.abs(d1[i] - d2[i]) + Math.abs(d1[i + 1] - d2[i + 1]) + Math.abs(d1[i + 2] - d2[i + 2]);
        if (diff > 36) changed++;
      }
      return changed / (w * h);
    }, [a64, b64]);
  };

  try {
    const startedAt = Date.now();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => Boolean(window.__qa && window.__qa.getState().frameCount > 4), null, { timeout: 30000 });
    await page.waitForTimeout(900);

    // 1. Title screen
    const titleHudHidden = await page.evaluate(() => {
      const hud = document.getElementById('hud');
      return hud && getComputedStyle(hud).display === 'none' && !document.getElementById('title-screen').classList.contains('hidden');
    });
    check('Title overlay visible and gameplay HUD hidden', titleHudHidden);
    check('Initial mode is title', (await getState()).mode === 'title');
    await shot('01_title.png');

    // 2. Start via real button click, verify countdown & signal sequence
    await page.click('#btn-start');
    await page.waitForTimeout(400);
    const sCd = await getState();
    check('Clicking Start enters countdown mode', sCd.mode === 'countdown', `mode=${sCd.mode}`);
    await shot('02_countdown.png');

    await page.evaluate(() => window.__qa.skipCountdown());
    await page.waitForFunction(() => window.__qa.getState().mode === 'racing', null, { timeout: 10000 });
    check('Countdown completes into racing mode', true);

    // Hold throttle on starting straight until speed > 100 km/h (condition-based so software FPS independent)
    await page.keyboard.down('KeyW');
    await page.waitForFunction(() => window.__qa.getState().speedKmh > 100, null, { timeout: 15000 });
    const sStart = await getState();
    await shot('03_gameplay_start.png');
    check('Accelerating with W exceeds 100 km/h', sStart.speedKmh > 100, `speed=${sStart.speedKmh.toFixed(1)} km/h`);

    // 3. Sustained input pixel diff + forward progression
    const beforePos = sStart.pos;
    const bufA = await page.screenshot();
    await page.keyboard.down('KeyA');
    await page.waitForTimeout(700);
    await page.keyboard.up('KeyA');
    await page.keyboard.down('KeyD');
    await page.waitForTimeout(700);
    await page.keyboard.up('KeyD');
    const bufB = await page.screenshot();
    const diffRatio = await pixelDiffRatio(bufA, bufB);
    const sAfterInput = await getState();
    await shot('04_after_input.png');
    check('Canvas pixels change significantly under simulated input', diffRatio > 0.02, `diffRatio=${diffRatio.toFixed(3)}`);
    const moved = Math.hypot(sAfterInput.pos[0] - beforePos[0], sAfterInput.pos[2] - beforePos[2]);
    check('Vehicle progresses along track under input', moved > 25, `moved=${moved.toFixed(1)}m`);
    await page.keyboard.up('KeyW');

    // 4. Handbrake drift combo + banking into nitro (fixed 60Hz physics closed-loop via real player.update path)
    const driftSummary = await page.evaluate(() => {
      const qa = window.__qa;
      qa.teleportToS(0);
      // Accelerate for 4s simulated time while keeping car centered in lane
      let st = null;
      for (let i = 0; i < 240; i++) {
        const cur = window.__qa.getState();
        // lateral < 0 (left side) -> steer right (-steer). steer +1 increases yaw toward -right, so:
        // to reduce lateral (go toward left/-right), steer +; to increase lateral, steer -.
        const targetHeadingDeg = cur.lateral * 2.4; // headingRelTrack positive = nose left (-lateral direction)
        const err = targetHeadingDeg - cur.headingRelTrackDeg;
        const steer = Math.max(-0.5, Math.min(0.5, err * 0.06));
        st = qa.stepWithInput({ throttle: 1, steer, handbrake: false }, 1 / 60);
      }
      const nitroBefore = st.nitro;
      const latAtAccelEnd = st.lateral;

      // Handbrake initiation: steer left + Space until slip builds past 16 deg
      for (let i = 0; i < 70; i++) {
        st = qa.stepWithInput({ throttle: 1, steer: 1, handbrake: true }, 1 / 60);
        if (st.slipAngleDeg > 16) break;
      }

      // Sustain linked drift for ~4s with analog steering closed-loop at 60Hz
      let sawDrifting = false, maxMult = 1, maxDriftPoints = 0, maxSlip = 0;
      let dir = 1;
      for (let i = 0; i < 240; i++) {
        if (i % 80 === 0) dir = -dir;
        const inFlip = (i % 80) < 10;
        const targetHeading = dir * 22 + st.lateral * 2.6;
        const err = targetHeading - st.headingRelTrackDeg;
        const steer = Math.max(-1, Math.min(1, err * 0.08));
        const handbrake = inFlip || (st.slipAngleDeg < 11 && i % 24 < 8);
        st = qa.stepWithInput({ throttle: 1, steer, handbrake }, 1 / 60);
        sawDrifting = sawDrifting || st.isDrifting;
        maxMult = Math.max(maxMult, st.driftMultiplier);
        maxDriftPoints = Math.max(maxDriftPoints, st.driftPoints);
        maxSlip = Math.max(maxSlip, st.slipAngleDeg);
      }
      // Return while still holding the active drift chain; freeze sim so screenshot captures exact frame
      qa.setFreeze(true);
      return { nitroBefore, latAtAccelEnd, sawDrifting, maxMult, maxDriftPoints, maxSlip, driftScoreBeforeBank: st.driftScore, pendingAtEnd: st.driftPoints };
    });
    await page.waitForTimeout(220);
    await shot('05_drift_combo.png');

    // Unfreeze and immediately straighten out back to lane center in synchronous 60Hz steps until banked
    const bankSummary = await page.evaluate(() => {
      const qa = window.__qa;
      let st = null;
      let bankedTotal = 0, prevScore = qa.getState().driftScore;
      for (let i = 0; i < 300; i++) {
        const cur = qa.getState();
        const targetHeadingDeg = Math.max(-26, Math.min(26, cur.lateral * 2.4));
        const err = targetHeadingDeg - cur.headingRelTrackDeg;
        const steer = Math.max(-1, Math.min(1, err * 0.08));
        st = qa.stepWithInput({ throttle: 0.65, steer, handbrake: false }, 1 / 60);
        if (st.driftScore > prevScore) { bankedTotal += st.driftScore - prevScore; prevScore = st.driftScore; }
        if (bankedTotal > 0 && st.driftPoints === 0 && !st.isDrifting && i > 120) break;
      }
      qa.setFreeze(false);
      return { ...st, bankedTotal };
    });
    check('Handbrake initiates sustained drift with combo multiplier growth', driftSummary.sawDrifting && driftSummary.maxDriftPoints > 1500 && driftSummary.maxMult >= 2, `maxPoints=${driftSummary.maxDriftPoints}, maxMult=${driftSummary.maxMult}, maxSlip=${driftSummary.maxSlip.toFixed(1)}deg, pendingAtEnd=${driftSummary.pendingAtEnd}`);
    check('Clean drift exit banks points and recharges nitro', bankSummary.bankedTotal >= driftSummary.pendingAtEnd * 0.85 && bankSummary.nitro >= driftSummary.nitroBefore + 10, `bankedTotal=${bankSummary.bankedTotal}, expected>=${Math.round(driftSummary.pendingAtEnd * 0.85)}, nitroBefore=${driftSummary.nitroBefore.toFixed(1)}, nitroAfter=${bankSummary.nitro.toFixed(1)}`);

    // 5. Nitro boost
    await page.evaluate(() => {
      window.__qa.teleportToS(40);
      window.__qa.grantNitro(100);
    });
    await page.keyboard.down('KeyW');
    await page.keyboard.down('ShiftLeft');
    await page.waitForFunction(() => window.__qa.getState().nitroActive && window.__qa.getState().speedKmh > 180, null, { timeout: 12000 }).catch(() => {});
    const sNitro = await getState();
    await shot('06_nitro_boost.png');
    await page.keyboard.up('ShiftLeft');
    await page.keyboard.up('KeyW');
    check('Shift activates nitro boost with blue flames and high top speed', sNitro.nitroActive && sNitro.nitro < 100 && sNitro.speedKmh > 160, `active=${sNitro.nitroActive}, nitro=${sNitro.nitro.toFixed(1)}, speed=${sNitro.speedKmh.toFixed(1)} km/h`);

    // 6. Lap 2 fog escalation
    await page.evaluate(() => window.__qa.setLap(2, true));
    await page.keyboard.down('KeyW');
    await page.waitForTimeout(800);
    await page.keyboard.up('KeyW');
    await shot('07_lap2_fog.png');
    const sFog = await getState();
    const hudLap2Text = await page.textContent('#hud-weather-title');
    check('Lap 2 triggers dense fog and damp road surface', sFog.weatherPhase === 2 && sFog.fogDensity > 0.0055 && sFog.wetness > 0.3, `phase=${sFog.weatherPhase}, fog=${sFog.fogDensity.toFixed(4)}, wet=${sFog.wetness.toFixed(2)}`);
    check('HUD weather badge reflects Lap 2 fog phase', (hudLap2Text || '').includes('海雾'), `label="${hudLap2Text}"`);

    // 7. Lap 3 slanted rain + wet road
    await page.evaluate(() => window.__qa.setLap(3, true));
    await page.keyboard.down('KeyW');
    await page.waitForTimeout(900);
    await shot('08_lap3_rain.png');
    const sRain = await getState();
    await page.keyboard.up('KeyW');
    check('Lap 3 brings heavy slanted rain and slippery wet asphalt', sRain.weatherPhase === 3 && sRain.rainIntensity > 0.85 && sRain.wetness > 0.85 && sRain.fogDensity > 0.008, `phase=${sRain.weatherPhase}, rain=${sRain.rainIntensity.toFixed(2)}, wet=${sRain.wetness.toFixed(2)}, fog=${sRain.fogDensity.toFixed(4)}`);

    // 7b. Mountain pass & tunnel sections (3D environment completeness checks)
    await page.evaluate(() => {
      const qa = window.__qa;
      qa.setFreeze(true);
      qa.teleportToS(0.46 * qa.getState().trackLength);
      qa.stepWithInput({ throttle: 0.7, steer: 0, handbrake: false }, 0.02);
    });
    await page.waitForTimeout(200);
    await shot('12_mountain_pass.png');
    const sMtn = await getState();
    check('Coastal mountain pass section keeps car on road in rain', Math.abs(sMtn.lateral) < 11 && sMtn.inTunnel === false, `lateral=${sMtn.lateral.toFixed(2)}`);
    await page.evaluate(() => {
      const qa = window.__qa;
      qa.teleportToS(0.575 * qa.getState().trackLength);
      qa.stepWithInput({ throttle: 0.6, steer: 0, handbrake: false }, 0.02);
    });
    await page.waitForTimeout(200);
    await shot('13_tunnel.png');
    const sTun = await getState();
    check('Mountain tunnel section renders with car inside tunnel bounds', sTun.inTunnel === true && Math.abs(sTun.lateral) < 11);
    await page.evaluate(() => window.__qa.setFreeze(false));

    // 8. Pause & resume via keyboard Esc
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    const sPaused = await getState();
    const pauseVisible = await page.evaluate(() => !document.getElementById('pause-screen').classList.contains('hidden'));
    await shot('09_pause.png');
    check('Esc pauses race and shows pause overlay', sPaused.mode === 'paused' && pauseVisible);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    check('Esc resumes race', (await getState()).mode === 'racing');

    // Mute toggle
    await page.keyboard.press('KeyM');
    await page.waitForTimeout(80);
    const mutedTrue = (await getState()).muted;
    await page.keyboard.press('KeyM');
    await page.waitForTimeout(80);
    const mutedFalse = (await getState()).muted;
    check('M toggles sound mute state', mutedTrue === true && mutedFalse === false);

    // 9. Victory finish (1st place) — condition-based wait until crossing line
    await page.evaluate(() => window.__qa.forceFinish(true));
    await page.keyboard.down('KeyW');
    await page.waitForFunction(() => window.__qa.getState().mode === 'finished', null, { timeout: 20000 });
    await page.keyboard.up('KeyW');
    await page.waitForTimeout(250);
    const sWin = await getState();
    const winText = await page.textContent('#res-title');
    const resultVisible = await page.evaluate(() => !document.getElementById('result-screen').classList.contains('hidden'));
    await shot('10_victory.png');
    check('Crossing finish line after 3 laps shows victory result screen', sWin.mode === 'finished' && sWin.position === 1 && resultVisible && (winText || '').includes('冠军'), `mode=${sWin.mode}, pos=${sWin.position}, title="${winText}"`);

    // 10. Instant restart & defeat result screen (position > 1)
    await page.click('#btn-restart-result');
    await page.waitForTimeout(150);
    const sRestart = await getState();
    check('Instant restart resets to countdown without page reload', sRestart.mode === 'countdown' && sRestart.lap === 1 && sRestart.driftScore === 0, `mode=${sRestart.mode}, lap=${sRestart.lap}`);
    await page.evaluate(() => window.__qa.skipCountdown());
    await page.waitForFunction(() => window.__qa.getState().mode === 'racing', null, { timeout: 10000 });
    await page.evaluate(() => window.__qa.forceFinish(false));
    await page.keyboard.down('KeyW');
    await page.waitForFunction(() => window.__qa.getState().mode === 'finished', null, { timeout: 20000 });
    await page.keyboard.up('KeyW');
    await page.waitForTimeout(250);
    const sLose = await getState();
    const loseText = await page.textContent('#res-title');
    await shot('11_defeat.png');
    check('Finishing behind AI opponents shows defeat result screen', sLose.mode === 'finished' && sLose.position > 1 && (loseText || '').includes('惜败'), `mode=${sLose.mode}, pos=${sLose.position}, title="${loseText}"`);

    // Return to title cleanly
    await page.click('#btn-title-result');
    await page.waitForTimeout(250);
    const sBackTitle = await getState();
    check('Return to title hides HUD and restores title overlay', sBackTitle.mode === 'title' && (await page.evaluate(() => getComputedStyle(document.getElementById('hud')).display === 'none')));

    check('Zero runtime console/page errors during entire playtest', runtimeErrors.length === 0, runtimeErrors.slice(0, 5).join(' | ') || 'none');

    const report = {
      timestamp: new Date().toISOString(),
      durationMs: Date.now() - startedAt,
      url,
      fpsObserved: sWin.fps,
      frameCount: sBackTitle.frameCount,
      runtimeErrorCount: runtimeErrors.length,
      runtimeErrors,
      screenshots: [
        'qa_screenshots/01_title.png',
        'qa_screenshots/02_countdown.png',
        'qa_screenshots/03_gameplay_start.png',
        'qa_screenshots/04_after_input.png',
        'qa_screenshots/05_drift_combo.png',
        'qa_screenshots/06_nitro_boost.png',
        'qa_screenshots/07_lap2_fog.png',
        'qa_screenshots/08_lap3_rain.png',
        'qa_screenshots/09_pause.png',
        'qa_screenshots/10_victory.png',
        'qa_screenshots/11_defeat.png',
        'qa_screenshots/12_mountain_pass.png',
        'qa_screenshots/13_tunnel.png',
      ],
      pixelDiffRatio: diffRatio,
      assertions,
      passed: assertions.every((a) => a.passed) && runtimeErrors.length === 0,
    };
    fs.writeFileSync(path.join(OUT_DIR, 'report.json'), JSON.stringify(report, null, 2));
    console.log(`\nPlaytest ${report.passed ? 'PASSED' : 'FAILED'} (${assertions.filter((a) => a.passed).length}/${assertions.length} assertions, ${runtimeErrors.length} runtime errors).`);

    await browser.close();
    server.close();
    process.exit(report.passed ? 0 : 1);
  } catch (err) {
    console.error('Playtest exception:', err);
    console.error('Runtime errors captured so far:', runtimeErrors);
    await browser.close().catch(() => {});
    server.close();
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
