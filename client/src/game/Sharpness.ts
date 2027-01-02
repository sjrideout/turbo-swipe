// Picks how finely to draw: less when the game can't keep up, and back to the sharpest once it can.
const SLOW = 24, // an average frame longer than this, in ms, looks choppy
  QUICK = 3, // seconds of smooth play before trying one step sharper
  PATIENT = 60; // the longest wait after sharper steps that didn't work out

export class Sharpness {
  private at = 0;
  private time = 0;
  private frames = 0;
  private skip = 0;
  private bad = 0;
  private good = 0;
  private wait = QUICK;
  private trying = false; // just went one step sharper, not yet sure it holds
  private from: { at: number; ms: number } | null = null; // where the current slow spell started
  private cap = 0; // a frame time that drawing less doesn't improve, as in Low Power Mode, which holds every page to 30 a second

  readonly levels: number[];

  // Pixels to a point, sharpest first.
  constructor(levels: number[]) {
    this.levels = levels;
  }

  get level() {
    return this.levels[this.at];
  }

  reset() {
    this.at = this.bad = this.good = this.cap = 0;
    this.wait = QUICK;
    this.trying = false;
    this.from = null;
    this.forget();
  }

  // Drops what was measured so far, for when the next frames say nothing about the last ones.
  forget() {
    this.time = this.frames = 0;
    this.skip = 3;
  }

  // Call once for each frame drawn, with the time since the one before. True when `level` has changed.
  frame(ms: number) {
    if (ms >= 200) {
      this.forget();
      return false;
    }
    if (this.skip > 0) {
      this.skip--;
      return false;
    }
    this.time += ms;
    this.frames++;
    if (this.time < 1000) return false;
    const mean = this.time / this.frames;
    this.time = this.frames = 0;
    return mean > Math.max(SLOW, this.cap * 1.15) ? this.tooSlow(mean) : this.smooth(mean);
  }

  private tooSlow(mean: number) {
    this.good = 0;
    if (this.trying) {
      this.trying = false;
      this.wait = Math.min(PATIENT, this.wait * 2);
      return this.go(this.at + 1);
    }
    if (!this.from && ++this.bad < 2) return false;
    this.bad = 0;
    this.from ??= { at: this.at, ms: mean };
    if (this.at < this.levels.length - 1) return this.go(this.at + 1);
    // As coarse as it gets and still slow. If that didn't help at all, the picture wasn't the reason, so give the sharpness back.
    const { at, ms } = this.from;
    this.from = null;
    this.cap = mean;
    return mean > ms * 0.9 && at !== this.at && this.go(at);
  }

  private smooth(mean: number) {
    this.bad = 0;
    this.from = null;
    this.trying = false;
    if (mean <= SLOW) this.cap = 0;
    if (!this.at || ++this.good < this.wait) return false;
    this.good = 0;
    this.trying = true;
    return this.go(this.at - 1);
  }

  private go(at: number) {
    this.at = at;
    this.forget();
    return true;
  }
}
