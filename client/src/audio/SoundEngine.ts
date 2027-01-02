import { GameEvent } from '@turbo-swipe/shared';

export type MusicMood = 'menu' | 'arena' | 'overtime';
type SfxName =
  | 'jump'
  | 'dodge'
  | 'hit-soft'
  | 'hit-power'
  | 'flip-reset'
  | 'callout'
  | 'post-clang'
  | 'countdown'
  | 'kickoff'
  | 'boost-ignite'
  | 'boost-loop'
  | 'goal-explosion'
  | 'demo-boom';

const SFX_LIST: SfxName[] = [
  'jump',
  'dodge',
  'hit-soft',
  'hit-power',
  'flip-reset',
  'callout',
  'post-clang',
  'countdown',
  'kickoff',
  'boost-ignite',
  'boost-loop',
  'goal-explosion',
  'demo-boom',
];

interface TrackManifest {
  padSeconds?: number;
  tracks?: Partial<Record<MusicMood, { url: string; loopSeconds: number; lufs?: number }>>;
}

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private dead = false;
  private watchdogTimer: ReturnType<typeof setTimeout> | undefined;

  private masterGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private musicDuck: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  // Decoded studio-generated SFX AudioBuffers + pre-fetched raw bytes for instant first-tap decode
  private sfxBuffers = new Map<SfxName, AudioBuffer>();
  private sfxRawBytes = new Map<SfxName, ArrayBuffer>();
  private sfxLoading = false;

  // Continuous boost loop source + gain
  private boostLoopSrc: AudioBufferSourceNode | null = null;
  private boostLoopGain: GainNode | null = null;
  private wasBoosting = false;

  // Seamless padded Lyria 4 loops
  private manifest: TrackManifest = { padSeconds: 0.25, tracks: {} };
  private musicRawBytes = new Map<MusicMood, ArrayBuffer>();
  private decodedMusic = new Map<MusicMood, AudioBuffer>();
  private loadingMood: MusicMood | null = null;
  private activeMusic: { mood: MusicMood; src: AudioBufferSourceNode; gain: GainNode } | null = null;
  public lyriaReadyCount = 0;

  // Lookahead synth soundtrack fallback
  private synthTimer: ReturnType<typeof setInterval> | null = null;
  private synthOutlet: { gain: GainNode; nodes: AudioNode[] } | null = null;
  private nextNoteTime = 0;
  private stepIdx = 0;
  private currentMood: MusicMood = 'menu';

  private musicVol = 0.62;
  private sfxVol = 0.85;
  private muted = false;

  constructor() {
    void this.loadManifest();
    if (typeof window !== 'undefined') {
      for (const evt of ['touchend', 'pointerup', 'click', 'keydown']) {
        window.addEventListener(evt, () => this.unlock(), { capture: true, passive: true });
      }
      document.addEventListener('visibilitychange', () => {
        if (!this.ctx || this.ctx.state === 'closed') return;
        if (document.hidden) this.ctx.suspend().catch(() => {});
        else this.ctx.resume().catch(() => {});
      });
    }
  }

  private async loadManifest(): Promise<void> {
    try {
      const res = await fetch('audio/tracks.json');
      if (!res.ok) return;
      const data = (await res.json()) as TrackManifest;
      this.manifest = data;
      this.lyriaReadyCount = Object.keys(data.tracks ?? {}).length;
      if (this.ctx && this.lyriaReadyCount > 0 && !this.activeMusic) {
        this.startMood(this.currentMood);
      }
    } catch {
      this.lyriaReadyCount = 0;
    }
  }

  unlock(): void {
    try {
      if (this.ctx && (this.dead || this.ctx.state === 'closed')) {
        const old = this.ctx;
        this.ctx = null;
        this.activeMusic = null;
        this.synthOutlet = null;
        this.boostLoopSrc = null;
        this.sfxBuffers.clear();
        this.sfxLoading = false;
        if (old.state !== 'closed') old.close().catch(() => {});
      }
      this.dead = false;

      if (!this.ctx) {
        const Ctor =
          window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return;
        this.ctx = new Ctor();
        this.buildAudioGraph(this.ctx);
        this.startMood(this.currentMood);
        void this.preloadSfxBuffers(this.ctx);
      }

      const ac = this.ctx;
      const t0 = ac.currentTime;
      if (ac.state !== 'running') ac.resume().catch(() => {});
      // Prime iOS Safari AudioContext synchronously inside user gesture with a 1-sample silent buffer
      try {
        const silent = ac.createBuffer(1, 1, 22050);
        const src = ac.createBufferSource();
        src.buffer = silent;
        src.connect(ac.destination);
        src.start(0);
      } catch {
        // ignore
      }
      if (!this.activeMusic && !this.loadingMood && !this.synthTimer) {
        this.startMood(this.currentMood);
      }
      clearTimeout(this.watchdogTimer);
      this.watchdogTimer = setTimeout(() => {
        this.dead = ac === this.ctx && !document.hidden && ac.currentTime === t0;
      }, 700);
    } catch {
      // ignore
    }
  }

  private buildAudioGraph(ac: AudioContext): void {
    // Master Studio Glue Compressor (keeps Lyria music & SFX seamlessly glued with zero clipping!)
    const comp = ac.createDynamicsCompressor();
    comp.threshold.value = -10;
    comp.knee.value = 18;
    comp.ratio.value = 4.0;
    comp.attack.value = 0.008;
    comp.release.value = 0.16;
    comp.connect(ac.destination);

    this.masterGain = ac.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 1;
    this.masterGain.connect(comp);

    this.musicDuck = ac.createGain();
    this.musicDuck.gain.value = 1;
    this.musicDuck.connect(this.masterGain);

    // Richer music level so Lyria tracks lead the vibe cleanly
    this.musicBus = ac.createGain();
    this.musicBus.gain.value = this.musicVol * 0.72;
    this.musicBus.connect(this.musicDuck);

    // Warm low-pass filter on SFX bus so effects sit smoothly inside the EDM soundtrack
    const sfxWarm = ac.createBiquadFilter();
    sfxWarm.type = 'lowpass';
    sfxWarm.frequency.value = 6400;
    sfxWarm.connect(this.masterGain);

    this.sfxGain = ac.createGain();
    this.sfxGain.gain.value = this.sfxVol * 0.56;
    this.sfxGain.connect(sfxWarm);

    this.boostLoopGain = ac.createGain();
    this.boostLoopGain.gain.value = 0.0001;
    this.boostLoopGain.connect(this.sfxGain);
  }

  /**
   * Prefetches raw SFX MP3 bytes during the boot loader so first tap decodes instantaneously!
   */
  async prefetchCoreAudio(): Promise<void> {
    await this.loadManifest();
    // Pre-fetch lobby/menu track bytes in background so first tap starts lobby music instantaneously!
    const menuUrl = this.manifest.tracks?.menu?.url;
    if (menuUrl && !this.musicRawBytes.has('menu')) {
      void fetch(menuUrl.replace(/^\/+/, ''))
        .then((r) => (r.ok ? r.arrayBuffer() : null))
        .then((buf) => {
          if (buf) this.musicRawBytes.set('menu', buf);
        })
        .catch(() => {});
    }
    await Promise.all(
      SFX_LIST.map(async (name) => {
        if (this.sfxRawBytes.has(name)) return;
        try {
          const res = await fetch(`audio/sfx/${name}.mp3`);
          if (!res.ok) return;
          this.sfxRawBytes.set(name, await res.arrayBuffer());
        } catch {
          // ignore
        }
      })
    );
  }

  private async preloadSfxBuffers(ac: AudioContext): Promise<void> {
    if (this.sfxLoading) return;
    this.sfxLoading = true;
    await Promise.all(
      SFX_LIST.map(async (name) => {
        try {
          let arr = this.sfxRawBytes.get(name);
          if (arr) {
            // slice() copies bytes so decodeAudioData doesn't detach our cached ArrayBuffer on iOS watchdog rebuild!
            arr = arr.slice(0);
          } else {
            const res = await fetch(`audio/sfx/${name}.mp3`);
            if (!res.ok) return;
            arr = await res.arrayBuffer();
            this.sfxRawBytes.set(name, arr.slice(0));
          }
          const buf = await ac.decodeAudioData(arr);
          this.sfxBuffers.set(name, buf);
          if (name === 'boost-loop' && ac === this.ctx && this.boostLoopGain && !this.boostLoopSrc) {
            const src = ac.createBufferSource();
            src.buffer = buf;
            src.loop = true;
            src.connect(this.boostLoopGain);
            src.start();
            this.boostLoopSrc = src;
          }
        } catch {
          // fallback tone will cover if unavailable
        }
      })
    );
  }

  private playBuffer(name: SfxName, volume = 1.0, pitchJitter = 0.06, baseRate = 1.0): boolean {
    if (!this.ctx || !this.sfxGain || this.muted) return false;
    const buf = this.sfxBuffers.get(name);
    if (!buf) return false;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = baseRate * (1 + (Math.random() * 2 - 1) * pitchJitter);
    const g = this.ctx.createGain();
    g.gain.value = volume;
    src.connect(g).connect(this.sfxGain);
    src.start();
    return true;
  }

  setBoostActive(active: boolean, speedRatio = 0.5): void {
    if (!this.ctx || !this.boostLoopGain) return;
    const now = this.ctx.currentTime;
    if (active && !this.wasBoosting && !this.muted) {
      this.playBuffer('boost-ignite', 0.48, 0.05);
    }
    this.wasBoosting = active;

    const targetGain = active && !this.muted ? 0.30 : 0.0001;
    this.boostLoopGain.gain.setTargetAtTime(targetGain, now, 0.045);
    if (this.boostLoopSrc) {
      this.boostLoopSrc.playbackRate.setTargetAtTime(0.88 + speedRatio * 0.44, now, 0.06);
    }
  }

  setMood(mood: MusicMood): void {
    if (this.currentMood === mood && (this.activeMusic?.mood === mood || this.synthTimer)) return;
    this.currentMood = mood;
    if (!this.ctx) return;
    this.startMood(mood);
  }

  private duckMusic(dbCut: number, holdSec: number): void {
    if (!this.ctx || !this.musicDuck) return;
    const now = this.ctx.currentTime;
    const target = Math.pow(10, -dbCut / 20);
    this.musicDuck.gain.cancelScheduledValues(now);
    this.musicDuck.gain.setTargetAtTime(target, now, 0.02);
    this.musicDuck.gain.setTargetAtTime(1.0, now + holdSec, 0.35);
  }

  private startMood(mood: MusicMood): void {
    const trackMeta = this.manifest.tracks?.[mood];
    if (trackMeta && this.ctx && this.musicBus) {
      this.stopSynth();
      void this.playLyriaLoop(mood, trackMeta.url, trackMeta.loopSeconds);
      return;
    }
    this.fadeOutActiveLyria();
    this.startSynth(mood);
  }

  private fadeOutActiveLyria(): void {
    if (!this.activeMusic || !this.ctx) return;
    const prev = this.activeMusic;
    this.activeMusic = null;
    const now = this.ctx.currentTime;
    prev.gain.gain.cancelScheduledValues(now);
    prev.gain.gain.setTargetAtTime(0.0001, now, 0.35);
    setTimeout(() => {
      try {
        prev.src.stop();
        prev.src.disconnect();
        prev.gain.disconnect();
      } catch {
        // ignore
      }
    }, 1800);
  }

  private async playLyriaLoop(mood: MusicMood, url: string, loopSeconds: number): Promise<void> {
    if (!this.ctx || !this.musicBus) return;
    if (this.activeMusic?.mood === mood || this.loadingMood === mood) return;
    this.loadingMood = mood;
    let buf = this.decodedMusic.get(mood);
    if (!buf) {
      try {
        let raw = this.musicRawBytes.get(mood);
        if (raw) {
          raw = raw.slice(0);
        } else {
          const res = await fetch(url.replace(/^\/+/, ''));
          if (!res.ok) throw new Error('missing');
          raw = await res.arrayBuffer();
          this.musicRawBytes.set(mood, raw.slice(0));
        }
        buf = await this.ctx.decodeAudioData(raw);
        this.decodedMusic.set(mood, buf);
      } catch {
        if (this.loadingMood === mood) this.loadingMood = null;
        this.startSynth(mood);
        return;
      }
    }
    if (this.loadingMood === mood) this.loadingMood = null;
    if (this.currentMood !== mood || !this.ctx || !this.musicBus) return;

    this.fadeOutActiveLyria();
    const pad = this.manifest.padSeconds ?? 0.25;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.loopStart = Math.min(pad, buf.duration * 0.2);
    src.loopEnd = Math.min(buf.duration, src.loopStart + (loopSeconds || Math.max(1, buf.duration - pad * 2)));

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    gain.gain.setTargetAtTime(1.0, this.ctx.currentTime, 0.45);
    src.connect(gain).connect(this.musicBus);
    src.start(0, src.loopStart);
    this.activeMusic = { mood, src, gain };
  }

  private stopSynth(): void {
    if (this.synthTimer) {
      clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
    if (this.synthOutlet && this.ctx) {
      const old = this.synthOutlet;
      this.synthOutlet = null;
      old.gain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.28);
      setTimeout(() => {
        for (const n of [old.gain, ...old.nodes]) {
          try { n.disconnect(); } catch { /* ignore */ }
        }
      }, 1500);
    }
  }

  private startSynth(mood: MusicMood): void {
    this.stopSynth();
    if (!this.ctx || !this.musicBus) return;
    const ac = this.ctx;
    const bpm = mood === 'overtime' ? 146 : mood === 'arena' ? 128 : 114;

    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.0001, ac.currentTime);
    gain.gain.setTargetAtTime(1.0, ac.currentTime, 0.4);

    const lp = ac.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = mood === 'menu' ? 2400 : 3800;

    const delay = ac.createDelay(1.0);
    delay.delayTime.value = (60 / bpm) * 0.75;
    const fb = ac.createGain();
    fb.gain.value = 0.24;

    gain.connect(lp);
    lp.connect(this.musicBus);
    lp.connect(delay);
    delay.connect(fb);
    fb.connect(delay);
    fb.connect(this.musicBus);

    this.synthOutlet = { gain, nodes: [lp, delay, fb] };
    this.stepIdx = 0;
    this.nextNoteTime = ac.currentTime + 0.08;
    this.synthTimer = setInterval(() => this.scheduleSynthLookahead(mood, bpm), 90);
  }

  private scheduleSynthLookahead(mood: MusicMood, bpm: number): void {
    const ac = this.ctx;
    if (!ac || !this.synthOutlet || this.muted || ac.state !== 'running') return;
    const stepDur = 60 / bpm / 4;
    if (this.nextNoteTime < ac.currentTime - 0.3) this.nextNoteTime = ac.currentTime + 0.05;

    const roots =
      mood === 'overtime'
        ? [73.42, 73.42, 87.31, 65.41]
        : mood === 'arena'
        ? [110.0, 87.31, 130.81, 98.0]
        : [87.31, 69.3, 103.83, 77.78];
    const arp = mood === 'overtime' ? [1, 1.2, 1.5, 2, 1.5, 1.2, 1.8, 2] : [1, 1.5, 2, 1.2, 1.5, 2, 2.4, 2];

    while (this.nextNoteTime < ac.currentTime + 0.36) {
      const t = this.nextNoteTime;
      const step = this.stepIdx++ % 32;
      const root = roots[Math.floor(step / 8)];
      const out = this.synthOutlet.gain;

      if (mood === 'overtime' ? step % 8 === 0 || step % 8 === 5 : step % 4 === 0) {
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.frequency.setValueAtTime(148, t);
        osc.frequency.exponentialRampToValueAtTime(38, t + 0.11);
        g.gain.setValueAtTime(0.48, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
        osc.connect(g).connect(out);
        osc.start(t);
        osc.stop(t + 0.15);
      }

      if (step % 8 === 0) {
        for (const mult of [2, 2.4, 3]) {
          const pad = ac.createOscillator();
          const g = ac.createGain();
          pad.type = 'triangle';
          pad.frequency.setValueAtTime(root * mult, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.048, t + 0.18);
          g.gain.exponentialRampToValueAtTime(0.001, t + stepDur * 7.8);
          pad.connect(g).connect(out);
          pad.start(t);
          pad.stop(t + stepDur * 8);
        }
      }

      if (step % 2 === 0 || (mood === 'arena' && step % 4 === 2)) {
        const bass = ac.createOscillator();
        const filt = ac.createBiquadFilter();
        const g = ac.createGain();
        bass.type = 'sawtooth';
        bass.frequency.setValueAtTime(root, t);
        filt.type = 'lowpass';
        filt.frequency.setValueAtTime(mood === 'overtime' ? 620 : 440, t);
        g.gain.setValueAtTime(step % 4 === 0 ? 0.11 : 0.21, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
        bass.connect(filt).connect(g).connect(out);
        bass.start(t);
        bass.stop(t + 0.15);
      }

      if (mood === 'menu' ? step % 2 === 0 : true) {
        const lead = ac.createOscillator();
        const g = ac.createGain();
        lead.type = mood === 'menu' ? 'triangle' : 'sawtooth';
        lead.frequency.setValueAtTime(root * 4 * arp[step % arp.length], t);
        g.gain.setValueAtTime(0.055, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
        lead.connect(g).connect(out);
        lead.start(t);
        lead.stop(t + 0.14);
      }
      this.nextNoteTime += stepDur;
    }
  }

  setMusicVolume(v: number): void {
    this.musicVol = Math.max(0, Math.min(1, v));
    if (this.musicBus) this.musicBus.gain.value = this.musicVol * 0.72;
  }

  setSfxVolume(v: number): void {
    this.sfxVol = Math.max(0, Math.min(1, v));
    if (this.sfxGain) this.sfxGain.gain.value = this.sfxVol * 0.56;
  }

  toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain) this.masterGain.gain.value = muted ? 0 : 1;
  }

  playEvents(events: GameEvent[]): void {
    if (!this.ctx || !this.sfxGain || this.muted) return;
    for (const evt of events) {
      switch (evt.type) {
        case 'jump':
          this.playBuffer('jump', 0.72, 0.08);
          break;
        case 'dodge':
          this.playBuffer('dodge', 0.85, 0.07);
          break;
        case 'flip_reset':
          this.playBuffer('flip-reset', 0.9, 0.04);
          break;
        case 'hit':
          if (evt.shotType && evt.shotType !== 'normal') {
            this.playBuffer('hit-power', 0.95, 0.05);
            this.duckMusic(4.0, 0.25);
          } else {
            this.playBuffer('hit-soft', 0.55 + (evt.power ?? 0.5) * 0.4, 0.1);
          }
          break;
        case 'post_hit':
          this.playBuffer('post-clang', 0.75, 0.06);
          break;
        case 'countdown':
          this.playBuffer('countdown', 0.7, 0.01, evt.value === 1 ? 1.12 : 1.0);
          break;
        case 'kickoff':
          this.playBuffer('kickoff', 0.9, 0.01);
          break;
        case 'goal':
          this.duckMusic(5.0, 1.25);
          this.playBuffer('goal-explosion', 0.95, 0.02);
          break;
        case 'demo':
          this.duckMusic(4.5, 0.55);
          this.playBuffer('demo-boom', 0.95, 0.04);
          break;
        case 'callout':
          this.playBuffer('callout', 0.72, 0.02);
          break;
        case 'overtime':
          this.setMood('overtime');
          this.playBuffer('kickoff', 0.95, 0.01, 1.15);
          break;
      }
    }
  }
}
