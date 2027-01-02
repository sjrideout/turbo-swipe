// Opens the finished game in a browser, the way a player would, and fails if anything goes wrong.
// Run it with: npm install --no-save playwright@1.63.0 && npx playwright install chromium && node tests/smoke.mjs
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { chromium } from 'playwright';

const DIR = 'client/dist'; // run npm run build first
const VIEW = { width: 844, height: 390 };
const READY = () => !document.getElementById('boot-loader');
const OFFLINE = true;

const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.wasm': 'application/wasm', '.txt': 'text/plain'
};
const ROOT = resolve(import.meta.dirname, '..', DIR);
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const file = join(ROOT, path === '/' ? 'index.html' : path);
  if (!file.startsWith(ROOT) || !existsSync(file) || !statSync(file).isFile()) return void res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-cache' });
  res.end(readFileSync(file));
});
await new Promise(done => server.listen(0, done));
const url = `http://localhost:${server.address().port}/`;

const problems = [];
const check = (ok, what) => void (ok ? console.log('ok   ' + what) : problems.push(what));
// Machines without a graphics chip, like GitHub's, draw in software, which is slow.
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  const context = await browser.newContext({ viewport: VIEW, hasTouch: true });
  // Other sites can be slow or down, and that should not fail the test.
  await context.route(u => !u.href.startsWith(url) && /^https?:$/.test(u.protocol), r => r.fulfill({ status: 200, body: '' }));
  const page = await context.newPage();
  page.setDefaultTimeout(180_000);
  page.on('pageerror', e => problems.push('error on the page: ' + e.message));
  page.on('console', m => m.type() === 'error' && problems.push('error in the console: ' + m.text()));
  page.on('response', r => r.status() >= 400 && problems.push(`${r.status()} for ${r.url()}`));

  await page.goto(url);
  await page.waitForFunction(READY);
  await page.waitForTimeout(1000);
  check(true, 'the game opens');

  // A new player's first match opens with the warm-up, and skipping it starts the match.
  await page.click('#btn-play-1v1');
  await page.locator('#warmup').waitFor();
  check((await page.locator('#warmup-step').innerText()) === '1 of 4', 'a new player gets the warm-up');
  await page.click('#btn-warmup-skip');
  await page.locator('#match-sub', { hasText: '1V1' }).waitFor();
  check(!(await page.locator('#warmup').isVisible()), 'the warm-up can be skipped');
  await page.click('#btn-hud-menu');
  await page.click('#btn-play-1v1');
  check(!(await page.locator('#warmup').isVisible()), 'the warm-up only comes once');
  // Leaving a match and coming back counts down before the clock runs again.
  const look = (hidden) => page.evaluate((h) => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => h });
    document.dispatchEvent(new Event('visibilitychange'));
  }, hidden);
  const clock = () => page.locator('#match-timer').innerText();
  await page.setViewportSize({ width: 320, height: 148 }); // a small picture draws faster, and this waits for about 8 seconds of play
  await page.waitForFunction(() => document.getElementById('match-timer').textContent < '1:59');
  await look(true);
  await look(false);
  await page.locator('#center-banner', { hasText: 'GET READY' }).waitFor();
  const stopped = await clock();
  await page.locator('#banner-main', { hasText: '1' }).waitFor();
  check((await clock()) === stopped, 'the match waits for a countdown after the player comes back');
  await page.waitForFunction((t) => document.getElementById('match-timer').textContent < t, stopped);
  check(true, 'the match goes on after the countdown');
  await page.setViewportSize(VIEW);
  await page.click('#btn-hud-menu');

  // Every picture and icon that phones and link previews ask for.
  const linked = await page.evaluate(() => [
    ...[...document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"],link[rel="manifest"]')].map(l => l.href),
    ...[...document.querySelectorAll('meta[property="og:image"]')].map(m => new URL(m.content).pathname)
  ].filter(h => !h.startsWith('data:')));
  for (const h of linked) {
    const r = await context.request.get(new URL(h, url).href);
    check(r.ok(), 'found ' + new URL(h, url).pathname);
  }

  if (OFFLINE) {
    await page.waitForFunction(() => navigator.serviceWorker.controller);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await context.setOffline(true);
    await page.reload();
    await page.waitForFunction(READY);
    check(true, 'the game opens without a connection');
  }
} catch (e) {
  problems.push(e.message);
}
await browser.close();
server.close();
for (const p of new Set(problems)) console.error('FAIL ' + p);
process.exit(problems.length ? 1 : 0);
