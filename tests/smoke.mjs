// Opens the finished game in a browser and plays a little. The shared part is in https://github.com/sjrideout/Rideout-arcade/tree/main/kit
// Run it with: npm run build && npm run kit && npm run offline && npx playwright install chromium && node tests/smoke.mjs
import { join } from 'node:path';
import { smoke } from 'game-kit/smoke.mjs';

const VIEW = { width: 844, height: 390 };

await smoke({
  site: join(import.meta.dirname, '../client/dist'),
  address: 'https://turbo-swipe.rideout.xyz/',
  view: VIEW,
  ready: () => !document.getElementById('boot-loader'),
  offline: true,
  sound: true,
  play: async ({ page, check }) => {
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
  }
});
