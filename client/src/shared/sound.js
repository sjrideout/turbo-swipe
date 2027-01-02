// Starts a game's sound on the first tap, stops it in the background, and brings it back. Shared by every game:
// https://github.com/sjrideout/Rideout-arcade/blob/main/kit/sound.js   Games keep a copy, so change it there.
//
// Silent Mode on an iPhone mutes the game, on purpose. Nothing here gets around that.

/**
 * @param {object} game
 * @param {(ctx: AudioContext) => void} [game.build] makes the game's own sound parts, each time the sound starts afresh
 * @param {() => void} [game.lost] forgets those parts, because they stopped working. `build` comes next.
 * @param {() => boolean} [game.wanted] false while the player has all sound turned off
 * @returns {{ readonly ctx: AudioContext | null, get: () => AudioContext | null, wake: () => void }}
 *   ctx: what there is now. get: the same, started if needed. wake: what every tap does.
 */
export function keepSound({ build = () => {}, lost = () => {}, wanted = () => true } = {}) {
  /** @type {AudioContext | null} */
  let ctx = null;
  let dead = false;
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let look;

  function get() {
    if (!wanted()) return null;
    if (!ctx) {
      const Ctor = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
      if (!Ctor) return null;
      try {
        const fresh = new Ctor();
        ctx = fresh; // first, because the game's own code may ask for it
        build(fresh);
      } catch {
        // A game without sound is better than one that stops.
        ctx = null;
        return null;
      }
    }
    // A phone call leaves it 'interrupted' instead of 'suspended', so this looks for anything but 'running'.
    if (ctx && ctx.state !== 'running' && ctx.state !== 'closed' && !document.hidden) ctx.resume().catch(() => {});
    return ctx;
  }

  // Phones only allow sound that a tap started, and may lock it again after a while in the background.
  // If the clock stands still although a tap woke it, the next tap starts afresh.
  function wake() {
    if (!wanted()) return;
    if (ctx && (dead || ctx.state === 'closed')) {
      const old = ctx;
      ctx = null;
      lost();
      if (old.state !== 'closed') old.close().catch(() => {});
    }
    dead = false;
    const now = get();
    if (!now) return;
    const t = now.currentTime;
    clearTimeout(look);
    look = setTimeout(() => {
      dead = now === ctx && !document.hidden && now.currentTime === t;
    }, 700);
  }

  for (const e of ['touchend', 'pointerup', 'click', 'keydown']) addEventListener(e, wake, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => {
    if (ctx && ctx.state !== 'closed') (document.hidden ? ctx.suspend() : ctx.resume()).catch(() => {});
  });

  return {
    get ctx() {
      return ctx;
    },
    get,
    wake
  };
}
