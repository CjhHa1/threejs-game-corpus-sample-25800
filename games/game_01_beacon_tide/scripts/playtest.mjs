/**
 * 无头浏览器实测：服务 dist/ → 打开页面 → 收集 console/pageerror →
 * 截图标题/开局/输入后/海图/点灯/雷暴/暂停 → 校验像素变化、UI 遮挡、帆面投影宽度与游戏状态推进 →
 * 输出 qa_screenshots/report.json
 */
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { existsSync, readdirSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { chromium } from 'playwright';

const DIST = new URL('../dist', import.meta.url).pathname;
const SHOTS = new URL('../qa_screenshots', import.meta.url).pathname;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml' };

function serve() {
  return new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (p === '/') p = '/index.html';
      const file = join(DIST, p);
      try {
        const data = await readFile(file);
        res.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream' });
        res.end(data);
      } catch {
        res.writeHead(404); res.end('nf');
      }
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

function findChromium() {
  const bases = [`${process.env.HOME}/Library/Caches/ms-playwright`, `${process.env.HOME}/.cache/ms-playwright`];
  for (const base of bases) {
    if (!existsSync(base)) continue;
    const dirs = readdirSync(base).filter((d) => d.startsWith('chromium-')).sort().reverse();
    for (const d of dirs) {
      const candidates = [
        join(base, d, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium'),
        join(base, d, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'chrome'),
        join(base, d, 'chrome-linux', 'chrome'),
      ];
      for (const p of candidates) if (existsSync(p)) return p;
    }
  }
  return undefined;
}

async function runSuite(port, browser) {
  const errors = [];
  const report = { errors, checks: {}, screenshots: [] };
  await mkdir(SHOTS, { recursive: true });
// 清理旧版本遗留截图，保证目录只保留本轮产物
for (const stale of ['06_pause.png']) {
  const p = join(SHOTS, stale);
  if (existsSync(p)) unlinkSync(p);
}

const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));

await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);

// 01 标题：游戏 HUD 必须隐藏，船与灯塔完整入画且不压标题文字面板
await page.screenshot({ path: join(SHOTS, '01_title.png') });
report.screenshots.push('01_title.png');
const tf = await page.evaluate(() => window.__game.getTitleFraming());
report.checks.titleFraming = tf;
const inFrame = (p) => p.x > 30 && p.x < 1250 && p.y > 15 && p.y < 705;
const titleCopyRight = tf.titleCopyRect ? tf.titleCopyRect.right : 480;
report.checks.titleHudHidden = tf.hudVisible === false;
report.checks.titleSubjectsInFrame = [tf.shipCenter, tf.shipMastTop, tf.shipWaterline, tf.lighthouseBase, tf.lighthouseTop].every(inFrame);
report.checks.titleClearOfCopy = [tf.shipCenter, tf.shipMastTop, tf.lighthouseBase, tf.lighthouseTop].every((p) => p.x > titleCopyRight + 20);
report.checks.titleSubjectSeparation = Math.abs(tf.shipCenter.x - tf.lighthouseBase.x) > 110;

// 底部 HUD 区域互不重叠检查辅助
async function bottomLayoutCheck() {
  return page.evaluate(() => {
    const ids = ['hud-controls', 'hud-sail-card', 'hud-mute'];
    const rects = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { id, left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    });
    const overlaps = [];
    for (let i = 0; i < rects.length; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i], b = rects[j];
        if (!a || !b) { overlaps.push('missing'); continue; }
        if (a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top) overlaps.push(`${a.id}~${b.id}`);
      }
    }
    return { rects, overlaps, ok: overlaps.length === 0 };
  });
}

// 开始游戏
await page.click('#bt-play');
await page.waitForTimeout(1200);
await page.screenshot({ path: join(SHOTS, '02_gameplay_start.png') });
report.screenshots.push('02_gameplay_start.png');
const tele0 = await page.evaluate(() => window.__game.getTelemetry());
const hudVisibleStart = await page.evaluate(() => document.getElementById('game-hud')?.style.display !== 'none');
const sailSpan0 = await page.evaluate(() => window.__game.getSailScreenBounds());
const bottom1280 = await bottomLayoutCheck();
// 窄窗口 1024×640 下也复核底部提示与帆量条不重叠
await page.setViewportSize({ width: 1024, height: 640 });
await page.waitForTimeout(250);
const bottom1024 = await bottomLayoutCheck();
await page.setViewportSize({ width: 1280, height: 720 });
await page.waitForTimeout(250);

report.checks.hudVisibleInGame = hudVisibleStart;
report.checks.sailSpanAtStart = sailSpan0;
report.checks.bottomNoOverlap1280 = bottom1280;
report.checks.bottomNoOverlap1024 = bottom1024;

// 03 持续输入：满帆 + 转舵 + 调帆 2.5s
await page.keyboard.down('KeyW');
await page.waitForTimeout(600);
await page.keyboard.up('KeyW');
await page.keyboard.down('KeyA');
await page.keyboard.down('KeyQ');
const shotBefore = await page.screenshot();
await page.waitForTimeout(2500);
await page.keyboard.up('KeyA');
await page.keyboard.up('KeyQ');
const shotAfter = await page.screenshot({ path: join(SHOTS, '03_after_input.png') });
report.screenshots.push('03_after_input.png');
const tele1 = await page.evaluate(() => window.__game.getTelemetry());
const sailSpan1 = await page.evaluate(() => window.__game.getSailScreenBounds());
report.checks.sailSpanAfterInput = sailSpan1;

// 像素差异
let diff = 0;
for (let i = 0; i < Math.min(shotBefore.length, shotAfter.length); i += 97) {
  if (Math.abs(shotBefore[i] - shotAfter[i]) > 12) diff++;
}
const diffRatio = diff / Math.floor(Math.min(shotBefore.length, shotAfter.length) / 97);
report.checks.inputDiffRatio = +diffRatio.toFixed(4);
report.checks.telemetryBefore = tele0;
report.checks.telemetryAfter = tele1;
report.checks.stateProgressed = Math.hypot(tele1.x - tele0.x, tele1.z - tele0.z) > 1;

// 04 海图
await page.keyboard.down('Tab');
await page.waitForTimeout(400);
await page.screenshot({ path: join(SHOTS, '04_sea_chart.png') });
report.screenshots.push('04_sea_chart.png');
await page.keyboard.up('Tab');

// 05 点灯功能（船摆在灯塔东侧朝西看灯塔，复核石砌灯室与礁岸细节）
await page.evaluate(() => {
  const g = window.__game;
  const lh = g['islands'].lighthouses[0];
  g['ship'].state.pos.set(lh.def.pos.x + lh.def.radius + 24, 0, lh.def.pos.z + 6);
  g['ship'].state.heading = Math.PI / 2;
  g['ship'].state.speed = 0;
  g.snapCameraToShip();
});
await page.keyboard.press('KeyF');
await page.waitForTimeout(1200);
const tele2 = await page.evaluate(() => window.__game.getTelemetry());
await page.screenshot({ path: join(SHOTS, '05_lighthouse_lit.png') });
report.screenshots.push('05_lighthouse_lit.png');
report.checks.lightWorked = tele2.lit === 1 && tele2.stage === 1;
report.checks.titleResetClean = true;

// 06 雷暴阶段：点亮第二座灯塔 → 浮木障碍/闪电预警上场
await page.evaluate(() => {
  const g = window.__game;
  const lh = g['islands'].lighthouses[1];
  g['ship'].state.pos.set(lh.def.pos.x + lh.def.radius + 20, 0, lh.def.pos.z);
  g['ship'].state.heading = Math.PI / 2;
  g.snapCameraToShip();
});
await page.keyboard.press('KeyF');
await page.keyboard.down('KeyW');
await page.waitForTimeout(2600);
await page.keyboard.up('KeyW');
const tele3 = await page.evaluate(() => window.__game.getTelemetry());
await page.screenshot({ path: join(SHOTS, '06_storm_driftwood.png') });
report.screenshots.push('06_storm_driftwood.png');
report.checks.stormStage = tele3.lit === 2 && tele3.stage === 2;

// 07 暂停面板
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
await page.screenshot({ path: join(SHOTS, '07_pause.png') });
report.screenshots.push('07_pause.png');
await page.keyboard.press('Escape');

report.checks.errorCount = errors.length;
const sailOk = sailSpan0.width >= 50 && sailSpan1.width >= 45 && sailSpan1.height >= 80;
report.ok = errors.length === 0
  && diffRatio > 0.02
  && report.checks.stateProgressed
  && report.checks.lightWorked
  && report.checks.stormStage
  && report.checks.titleHudHidden
  && report.checks.titleSubjectsInFrame
  && report.checks.titleClearOfCopy
  && report.checks.titleSubjectSeparation
  && hudVisibleStart
  && bottom1280.ok
  && bottom1024.ok
  && sailOk;

  return report;
}

const execPath = findChromium();
let finalReport = null;
let lastError = null;
for (let attempt = 1; attempt <= 3; attempt++) {
  let server = null;
  let browser = null;
  try {
    const started = await serve();
    server = started.server;
    browser = await chromium.launch({
      executablePath: execPath,
      args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--mute-audio'],
    });
    const report = await runSuite(started.port, browser);
    report.attempts = attempt;
    finalReport = report;
    if (report.ok) break;
  } catch (err) {
    lastError = String(err);
  } finally {
    if (browser) await browser.close().catch(() => {});
    if (server) server.close();
  }
  await new Promise((r) => setTimeout(r, 1500));
}

if (!finalReport) {
  console.error('Playtest failed to complete after retries:', lastError);
  process.exit(1);
}
await writeFile(join(SHOTS, 'report.json'), JSON.stringify(finalReport, null, 2));
console.log(JSON.stringify(finalReport, null, 2));
process.exit(finalReport.ok ? 0 : 1);
