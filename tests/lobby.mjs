// Plays through inviting a friend in two browsers, one a phone and one a laptop, against the real lobby server.
// Run it with: node tests/lobby.mjs   (after npm run build; add SHOTS=folder to keep pictures)
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { startWorker } from './worker.mjs';

const SHOTS = process.env.SHOTS;
const data = mkdtempSync(join(tmpdir(), 'turbo-swipe-'));
const { url, stop } = await startWorker(data);
const problems = [];
const fail = what => { problems.push(what); console.error('FAIL ' + what); };
const check = (ok, what) => void (ok ? console.log('ok   ' + what) : fail(what));
// Never holds up publishing: a stuck browser counts as a failure
setTimeout(async () => { fail('took longer than 3 minutes'); await stop(); process.exit(1); }, 180_000);
const browser = await chromium.launch({
  // GitHub's machines have no graphics chip and draw in software; GPU=1 uses the real one, which is much faster
  args: process.env.GPU ? ['--mute-audio', '--use-angle=metal', '--ignore-gpu-blocklist'] : ['--mute-audio', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
});

async function player(name, options, share) {
  const context = await browser.newContext({ serviceWorkers: 'block', ...options });
  await context.addInitScript(([name, share]) => {
    if (name && !localStorage.getItem('ts_name')) localStorage.setItem('ts_name', name);
    window.shared = [];
    // Drawing 3D without a graphics chip is slow, and this test is about the lobby, so the arena stops drawing once the game has loaded
    window.requestAnimationFrame = f => setTimeout(() => document.getElementById('boot-loader') && f(performance.now()), 500);
    Object.defineProperty(navigator, 'share', { configurable: true, value: share ? async d => void window.shared.push(d) : undefined });
    // Remembers every connection so the test can cut one
    window.sockets = [];
    const Real = window.WebSocket;
    window.WebSocket = class extends Real { constructor(...a) { super(...a); window.sockets.push(this); } };
  }, [name, share]);
  const page = await context.newPage();
  page.setDefaultTimeout(60_000);
  page.on('pageerror', e => fail(`${name}: ${e.message}`));
  return page;
}
const open = async (page, path = '/') => {
  await page.goto(url + path);
  await page.locator('#boot-loader').waitFor({ state: 'detached' });
};
const shot = (page, name) => SHOTS && page.screenshot({ path: join(SHOTS, name + '.png') });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const list = (page, id) => page.locator(`#${id}`).innerText();

try {
  const [host, friend] = await Promise.all([
    player('Jo', { viewport: { width: 844, height: 390 }, hasTouch: true }, true),
    player('', { viewport: { width: 1280, height: 720 }, permissions: ['clipboard-read', 'clipboard-write'] }, false)
  ]);
  await Promise.all([open(host), open(friend, '/?lobby=%3Cscript%3E')]);
  check(!(await friend.locator('#lobby-dialog').isVisible()) && !friend.url().includes('lobby'), 'a broken link just opens the game');

  await host.click('#btn-play-online');
  await host.click('#btn-create-room');
  await host.locator('#lobby-room-view').waitFor();
  const code = await host.locator('#active-room-code').innerText();
  check((await host.locator('#lobby-wait').innerText()).includes('Nobody else'), 'someone alone in a lobby is told what they can do');
  check(await host.locator('#btn-lobby-start').evaluate(b => { const r = b.getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === b; }), 'Start is on screen without scrolling');
  await host.click('#btn-share-lobby');
  await host.locator('#btn-toggle-public', { hasText: 'Friends only' }).waitFor();
  const [sent] = await host.evaluate(() => window.shared);
  check(sent?.url === `${url}/?lobby=${code}` && sent.text.includes(code), 'Invite opens the share sheet with a link to this lobby');
  check((await host.locator('#btn-save-lobby').innerText()).includes('Saved'), 'sharing a lobby saves it');
  await shot(host, 'phone-lobby');

  await open(friend, new URL(sent.url).search);
  await friend.locator('#lobby-room-view').waitFor();
  check(await friend.locator('#active-room-code').innerText() === code, 'the link goes straight into the lobby');
  await friend.fill('#lobby-name-input', 'Sam');
  await friend.press('#lobby-name-input', 'Enter');
  await host.locator('.player-name', { hasText: 'Sam' }).waitFor();
  check(true, 'a new friend can set their name in the lobby');

  await friend.click('#btn-copy-link');
  await friend.locator('#lobby-notice', { hasText: 'Link copied' }).waitFor();
  check(await friend.evaluate(() => navigator.clipboard.readText()) === sent.url, 'a laptop copies the link');

  await host.click('.player-list .btn-mini');
  await host.locator('.friend-tag', { hasText: 'Friend' }).waitFor();
  await shot(host, 'phone-lobby-two');
  await shot(friend, 'laptop-lobby');

  await friend.fill('#lobby-name-input', 'Mom');
  await friend.press('#lobby-name-input', 'Enter');
  await host.locator('.friend-tag', { hasText: 'You know them as Sam' }).waitFor();
  check(true, 'a friend who changes their name is still shown as the person you know');

  await host.evaluate(() => window.sockets.at(-1).close());
  await host.waitForFunction(() => window.sockets.length > 1 && window.sockets.at(-1).readyState === 1, null, { polling: 100 });
  await host.locator('.player-name', { hasText: 'Jo (host)' }).or(host.locator('.player-name', { hasText: 'Jo' })).first().waitFor();
  check(await host.locator('#active-room-code').innerText() === code, 'a dropped connection goes back into the lobby');

  await friend.reload();
  await friend.locator('#lobby-room-view').waitFor();
  check(await friend.locator('.player-list li').count() === 2, 'a refresh comes back to the lobby without a double');

  await host.click('#btn-leave-room');
  const lobbies = await list(host, 'saved-lobby-list'), friends = await list(host, 'friend-list');
  check(lobbies.includes(code) && lobbies.includes('Mom'), 'the saved lobby is listed with who was there');
  check(friends.includes('Sam'), 'the friend is listed');
  await host.locator('#saved-lobby-list').scrollIntoViewIfNeeded();
  await shot(host, 'phone-saved');
  await host.click('#friend-list .btn-primary');
  await host.locator('.friend-tag').waitFor();
  check(await host.locator('#active-room-code').innerText() === code, 'Play next to a friend reopens the lobby you share');

  const third = await player('Eve', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, true);
  await open(third, `/?lobby=${code}`);
  await third.locator('#lobby-notice', { hasText: 'full' }).waitFor();
  check(true, 'a full lobby says so');
  await shot(third, 'phone-upright-full');

  await host.click('#btn-leave-room');
  await host.click('#saved-lobby-list .btn-mini');
  check((await list(host, 'saved-lobby-list')).includes(code), 'one tap does not remove a lobby');
  await host.click('#saved-lobby-list .btn-mini');
  check(!(await host.locator('#saved-lobby-list-section').isVisible()), 'a second tap removes it');

  await open(host, `/?lobby=${code}`);
  await host.locator('#lobby-room-view').waitFor();
  await friend.click('#btn-lobby-start');
  await host.locator('#hud-overlay').waitFor();
  await host.evaluate(() => window.sockets.at(-1).close());
  await host.waitForFunction(() => window.sockets.length > 1 && window.sockets.at(-1).readyState === 1, null, { polling: 100 });
  await sleep(500);
  check(await host.locator('#hud-overlay').isVisible(), 'a connection lost mid-match goes back into the match');
} catch (e) {
  fail(e.stack);
  await Promise.all(browser.contexts().flatMap(c => c.pages()).map((p, i) => shot(p, `failed-${i}`)));
}
await browser.close();
await stop();
rmSync(data, { recursive: true, force: true });
process.exit(problems.length ? 1 : 0);
