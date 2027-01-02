// Checks that the picture gets sharp again after a slow spell, and that only the song that is playing stays unpacked.
// Needs `npm run build` and the browser from tests/smoke.mjs. Run it with: node tests/drawing.mjs   (GPU=1 uses the real graphics chip)
import { chromium } from 'playwright';
import { startWorker } from './worker.mjs';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Sharpness } from '../client/src/game/Sharpness.ts';
import { SoundEngine } from '../client/src/audio/SoundEngine.ts';

const problems = [];
const check = (ok, what) => void (ok ? console.log('ok   ' + what) : problems.push(what));

{
  const run = (s, seconds, ms) => { for (let t = 0; t < seconds * 1000; t += typeof ms === 'function' ? ms(s.level) : ms) s.frame(typeof ms === 'function' ? ms(s.level) : ms); return s.level; };
  const s = new Sharpness([1.85, 1.6, 1.33]);
  check(run(s, 10, 16.7) === 1.85, 'smooth play stays sharp');
  check(run(s, 8, level => 22 * level) < 1.85, 'a slow spell lowers the sharpness');
  check(run(s, 15, 16.7) === 1.85, 'and it comes back on a screen with 60 frames a second');
  check(run(new Sharpness([1.85, 1.6, 1.33]), 20, 33.3) === 1.85, 'a phone held to 30 frames a second, where drawing less helps nothing, stays sharp');
  const held = new Sharpness([1.85, 1.6, 1.33]);
  run(held, 60, level => (level > 1.7 ? 30 : 16.7));
  let changes = 0, last = held.level;
  for (let i = 0; i < 6000; i++) { held.frame(held.level > 1.7 ? 30 : 16.7); if (held.level !== last) { changes++; last = held.level; } }
  check(changes <= 6, `a phone that can't keep the sharpest picture doesn't flicker between two (${changes} changes in 100 seconds)`);
}

{
  // A pretend browser: every sound part accepts anything
  const any = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : k === 'then' ? undefined : (t[k] ??= any())), set: (t, k, v) => ((t[k] = v), true), apply: () => any(), construct: () => any() });
  const songs = new Set(), realFetch = fetch;
  globalThis.window = { addEventListener() {} };
  globalThis.document = { addEventListener() {} };
  globalThis.addEventListener = () => {};
  globalThis.fetch = async () => ({ ok: false });
  const engine = new SoundEngine();
  await new Promise(r => setTimeout(r, 20));
  engine.manifest = { padSeconds: 0, tracks: Object.fromEntries(['menu', 'arena', 'overtime'].map(m => [m, { url: m, loopSeconds: 60 }])) };
  globalThis.fetch = async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(8) });
  const ctx = any();
  ctx.decodeAudioData = async () => { const song = { duration: 60 }; songs.add(song); return song; };
  engine.keeper = { ctx };
  engine.musicBus = any();
  for (const mood of ['menu', 'arena', 'overtime', 'menu']) { engine.setMood(mood); await new Promise(r => setTimeout(r, 20)); }
  const seen = new Set(), kept = [];
  const look = v => {
    if (!v || typeof v !== 'object' || seen.has(v)) return;
    seen.add(v);
    if (songs.has(v)) return void kept.push(v);
    for (const x of v instanceof Map ? v.values() : Object.values(v)) look(x);
  };
  look({ ...engine, keeper: null, activeMusic: null });
  check(songs.size >= 3 && engine.activeMusic?.mood === 'menu', 'each part of the game has its music');
  check(kept.length === 0, `songs that stopped are let go (${kept.length} kept)`);
  delete globalThis.window; delete globalThis.document; delete globalThis.addEventListener;
  globalThis.fetch = realFetch;
}

const data = mkdtempSync(join(tmpdir(), 'turbo-swipe-'));
const { url, stop } = await startWorker(data);
const browser = await chromium.launch({ args: ['--mute-audio', '--ignore-gpu-blocklist', ...(process.env.GPU ? ['--use-angle=metal'] : ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])] });
const giveUp = setTimeout(async () => { console.error('FAIL took longer than 3 minutes'); await stop(); process.exit(1); }, 180_000);
try {
  const open = async path => {
    const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 320, height: 180 }, deviceScaleFactor: 2, hasTouch: true });
    // The page's clock runs as this test says, however slow the machine is
    await context.addInitScript(() => {
      // Nothing looks at the picture here, only at its size. Painting it without a graphics chip takes a second a frame
      for (const draw of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) WebGL2RenderingContext.prototype[draw] = () => {};
      const real = window.requestAnimationFrame.bind(window);
      let now = 0;
      window.frameMs = 16.7;
      window.requestAnimationFrame = f => real(() => f((now += window.frameMs)));
    });
    const page = await context.newPage();
    page.on('pageerror', e => problems.push('error on the page: ' + e.message));
    await page.goto(url + path, { timeout: 90_000 });
    await page.locator('#boot-loader').waitFor({ state: 'detached', timeout: 90_000 });
    return page;
  };
  const page = await open('/');
  const wide = () => page.evaluate(() => [...document.querySelectorAll('canvas')].reduce((a, c) => Math.max(a, c.width), 0));
  const full = await wide();
  await page.evaluate(() => (window.frameMs = 100));
  await page.waitForFunction(w => Math.max(...[...document.querySelectorAll('canvas')].map(c => c.width)) < w, full, { timeout: 60_000, polling: 100 });
  check(true, 'the game draws less when it is slow');
  await page.evaluate(() => (window.frameMs = 23));
  await page.waitForFunction(w => Math.max(...[...document.querySelectorAll('canvas')].map(c => c.width)) === w, full, { timeout: 120_000, polling: 100 }).then(
    () => check(true, 'and is sharp again afterwards'), () => check(false, 'the picture stayed blurry after the slow spell'));
} catch (e) {
  problems.push(e.stack ?? String(e));
} finally {
  clearTimeout(giveUp);
  await browser.close();
  await stop();
  rmSync(data, { recursive: true, force: true });
}
if (problems.length) { console.error(problems.map(p => 'FAIL ' + p).join('\n')); process.exit(1); }
