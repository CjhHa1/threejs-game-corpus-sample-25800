// Quick probe: spawn view from multiple angles to find the black-region cause.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { chromium } from 'playwright';

const ROOT = new URL('..', import.meta.url).pathname;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p === '/') p = '/index.html';
  try {
    const d = await readFile(join(ROOT, 'dist', p));
    res.writeHead(200, { 'content-type': MIME[extname(p)] ?? 'application/octet-stream' });
    res.end(d);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const browser = await chromium.launch({
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'load' });
await page.waitForSelector('#app canvas');
await page.waitForTimeout(2000);
await page.click('#start-btn');
await page.waitForTimeout(500);

// look straight down at the ground beneath the spawn
await page.mouse.move(640, 360);
await page.mouse.down();
await page.mouse.move(640, 700, { steps: 20 });   // pitch down hard
await page.mouse.up();
await page.waitForTimeout(400);
await page.screenshot({ path: join(ROOT, 'qa_screenshots/probe_down.png') });

// rotate 180° (look south, behind spawn)
await page.mouse.down();
await page.mouse.move(640 + 760, 360, { steps: 30 });
await page.mouse.up();
await page.waitForTimeout(400);
await page.screenshot({ path: join(ROOT, 'qa_screenshots/probe_south.png') });

// walk north 3s then look down again
await page.mouse.down();
await page.mouse.move(640 - 760, 360, { steps: 30 });
await page.mouse.move(640, 60, { steps: 20 });
await page.mouse.up();
await page.keyboard.down('KeyW');
await page.waitForTimeout(2500);
await page.keyboard.up('KeyW');
await page.screenshot({ path: join(ROOT, 'qa_screenshots/probe_north.png') });

await browser.close();
server.close();
console.log('probe done');
