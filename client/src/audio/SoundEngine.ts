import { GameEvent, ShotType } from '@turbo-swipe/shared';

export type MusicMood = 'menu' | 'arena' | 'overtime';

interface TrackManifest {
  padSeconds?: number;
  tracks?: Partial<Record<MusicMood, { url: string; loopSeconds: number; lufs?: number }>>;
}

/**
 * Turbo Swipe Hybrid Audio Engine (integrating techniques from critter-crate & laweavers):
 * 1. iOS Safari AudioContext death-watchdog (from critter-crate/src/audio.ts):
 *    Detects frozen AudioContext clocks after iPhone backgrounding and cleanly rebuilds on next tap.
 * 2. Seamless padded MP3 loop playback + dynamic SFX ducking (from laweavers-music):
 *    Reads /audio/tracks.json (zero 404 console noise), decodes Lyria 4 MP3s into Web Audio buffers,
 *    loops from `pad` to `pad + loopSeconds` with smooth crossfades so MP3 priming causes zero clicks!
 * 3. Lookahead Web Audio EDM/Future-Bass scheduler with dotted-eighth stereo delay (from critter-crate/src/music.ts)
 *    as an electric out-of-the-box soundtrack whenever Lyria MP3s haven't been rendered yet.
 */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private dead = false;
  private watchdogTimer: ReturnType<typeof setTimeout> | undefined;

  private masterGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private musicDuck: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  // Rocket Boost jet nodes
  private boostGain: GainNode | null = null;
  private boostFilter: BiquadFilterNode | null = null;
  private boostOsc: OscillatorNode | null = null;

  // Lyria 4 padded seamless loops
  private manifest: TrackManifest = { padSeconds: 0.25, tracks: {} };
  private decodedBuffers = new Map<MusicMood, AudioBuffer>();
  private activeSource: { mood: MusicMood; src: AudioBufferSourceNode; gain: GainNode } | null = null;
  public lyriaReadyCount = 0;

  // Lookahead procedural EDM synth scheduler
  private synthTimer: ReturnType<typeof setInterval> | null = null;
  private synthOutlet: { gain: GainNode; nodes: AudioNode[] } | null = null;
  private nextNoteTime = 0;
  private stepIdx = 0;
  private currentMood: MusicMood = 'menu';

  private musicVol = 0.65;
  private sfxVol = 0.8;
  private muted = false;

  constructor() {
    void this.loadManifest();
    if (typeof window !== 'undefined') {
      for (const evt of ['touchend', 'pointerup', 'click', 'keydown']) {
        window.addEventListener(evt, () => this.unlock(), { capture: true, passive: true });
      }
      document.addEventListener('visibilitychange', () => {
        if (!this.ctx || this.ctx.state === 'closed') return;
        if (document.hidden) {
          this.ctx.suspend().catch(() => {});
        } else {
          this.ctx.resume().catch(() => {});
        }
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
    } catch {
      this.lyriaReadyCount = 0;
    }
  }

  getLyriaStatusLabel(): string {
    if (this.lyriaReadyCount >= 3) {
      return 'Lyria 4 Seamless Loops Active (48 kHz Stereo MP3)';
    }
    if (this.lyriaReadyCount > 0) {
      return `Lyria 4 Partial (${this.lyriaReadyCount}/3) + Adaptive Synth`;
    }
    return 'Adaptive Lookahead Synth Active — Run `npm run generate:music` for Lyria 4 MP3s';
  }

  unlock(): void {
    try {
      if (this.ctx && (this.dead || this.ctx.state === 'closed')) {
        const old = this.ctx;
        this.ctx = null;
        this.activeSource = null;
        this.synthOutlet = null;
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
      }

      const ac = this.ctx;
      const t0 = ac.currentTime;
      if (ac.state !== 'running') {
        ac.resume().catch(() => {});
      }
      // iPhone Safari clock-stall watchdog (from critter-crate/src/audio.ts)
      clearTimeout(this.watchdogTimer);
      this.watchdogTimer = setTimeout(() => {
        this.dead = ac === this.ctx && !document.hidden && ac.currentTime === t0;
      }, 700);
    } catch {
      // ignore restricted autoplay environments
    }
  }

  private buildAudioGraph(ac: AudioContext): void {
    this.masterGain = ac.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 1;
    this.masterGain.connect(ac.destination);

    this.musicDuck = ac.createGain();
    this.musicDuck.gain.value = 1;
    this.musicDuck.connect(this.masterGain);

    this.musicBus = ac.createGain();
    this.musicBus.gain.value = this.musicVol * 0.48;
    this.musicBus.connect(this.musicDuck);

    this.sfxGain = ac.createGain();
    this.sfxGain.gain.value = this.sfxVol * 0.75;
    this.sfxGain.connect(this.masterGain);

    this.initBoostJet(ac);
  }

  private initBoostJet(ac: AudioContext): void {
    if (!this.sfxGain) return;
    const bufferSize = ac.sampleRate * 2;
    const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.029;
      b1 = 0.985 * b1 + w * 0.032;
      b2 = 0.95 * b2 + w * 0.048;
      data[i] = (b0 + b1 + b2 + w * 0.12) * 0.6;
    }
    const noise = ac.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    this.boostFilter = ac.createBiquadFilter();
    this.boostFilter.type = 'bandpass';
    this.boostFilter.frequency.value = 520;
    this.boostFilter.Q.value = 0.9;

    this.boostGain = ac.createGain();
    this.boostGain.gain.value = 0.0001;

    this.boostOsc = ac.createOscillator();
    this.boostOsc.type = 'sawtooth';
    this.boostOsc.frequency.value = 92;
    const oscGain = ac.createGain();
    oscGain.gain.value = 0.18;

    noise.connect(this.boostFilter);
    this.boostOsc.connect(oscGain);
    oscGain.connect(this.boostFilter);
    this.boostFilter.connect(this.boostGain);
    this.boostGain.connect(this.sfxGain);

    noise.start();
    this.boostOsc.start();
  }

  setBoostActive(active: boolean, speedRatio = 0.5): void {
    if (!this.ctx || !this.boostGain || !this.boostFilter || !this.boostOsc) return;
    const now = this.ctx.currentTime;
    const targetGain = active && !this.muted ? 0.34 : 0.0001;
    this.boostGain.gain.setTargetAtTime(targetGain, now, 0.04);
    this.boostFilter.frequency.setTargetAtTime(active ? 560 + speedRatio * 760 : 300, now, 0.06);
    this.boostOsc.frequency.setTargetAtTime(active ? 96 + speedRatio * 96 : 70, now, 0.06);
  }

  setMood(mood: MusicMood): void {
    if (this.currentMood === mood && (this.activeSource?.mood === mood || this.synthTimer)) return;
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
    if (!this.activeSource || !this.ctx) return;
    const prev = this.activeSource;
    this.activeSource = null;
    const now = this.ctx.currentTime;
    prev.gain.gain.cancelScheduledValues(now);
    prev.gain.gain.setTargetAtTime(0.0001, now, 0.35);
    setTimeout(() => {
      try {
        prev.src.stop();
        prev.src.disconnect();
        prev.gain.disconnect();
      } catch {
        // already stopped
      }
    }, 1800);
  }

  private async playLyriaLoop(mood: MusicMood, url: string, loopSeconds: number): Promise<void> {
    if (!this.ctx || !this.musicBus) return;
    let buf = this.decodedBuffers.get(mood);
    if (!buf) {
      try {
        const res = await fetch(url.replace(/^\/+/, ''));
        if (!res.ok) throw new Error('missing');
        const arr = await res.arrayBuffer();
        buf = await this.ctx.decodeAudioData(arr);
        this.decodedBuffers.set(mood, buf);
      } catch {
        this.startSynth(mood);
        return;
      }
    }
    if (this.currentMood !== mood || !this.ctx || !this.musicBus) return;

    this.fadeOutActiveLyria();
    const pad = this.manifest.padSeconds ?? 0.25;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    // Laweavers seamless loop trick: start & loop inside the 0.25s padded region!
    src.loopStart = Math.min(pad, buf.duration * 0.2);
    src.loopEnd = Math.min(buf.duration, src.loopStart + (loopSeconds || Math.max(1, buf.duration - pad * 2)));

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    gain.gain.setTargetAtTime(1.0, this.ctx.currentTime, 0.45);
    src.connect(gain);
    gain.connect(this.musicBus);
    src.start(0, src.loopStart);
    this.activeSource = { mood, src, gain };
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
          try {
            n.disconnect();
          } catch {
            // ignore
          }
        }
      }, 1500);
    }
  }

  private startSynth(mood: MusicMood): void {
    this.stopSynth();
    if (!this.ctx || !this.musicBus) return;

    const ac = this.ctx;
    const bpm = mood === 'overtime' ? 146 : mood === 'arena' ? 128 : 114;

    // Dotted-eighth stereo delay + warm lowpass bus (from critter-crate/src/music.ts)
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

    // Hardware-clock lookahead scheduler (100ms tick scheduling 0.35s ahead — zero mobile jitter!)
    this.synthTimer = setInterval(() => this.scheduleSynthLookahead(mood, bpm), 90);
  }

  private scheduleSynthLookahead(mood: MusicMood, bpm: number): void {
    const ac = this.ctx;
    if (!ac || !this.synthOutlet || this.muted || ac.state !== 'running') return;
    const stepDur = 60 / bpm / 4; // 16th note
    if (this.nextNoteTime < ac.currentTime - 0.3) {
      this.nextNoteTime = ac.currentTime + 0.05;
    }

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
      const bar = Math.floor(step / 8);
      const root = roots[bar];
      const out = this.synthOutlet.gain;

      // Kick drum
      const isKick = mood === 'overtime' ? step % 8 === 0 || step % 8 === 5 : step % 4 === 0;
      if (isKick) {
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.frequency.setValueAtTime(148, t);
        osc.frequency.exponentialRampToValueAtTime(38, t + 0.11);
        g.gain.setValueAtTime(0.5, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
        osc.connect(g).connect(out);
        osc.start(t);
        osc.stop(t + 0.15);
      }

      // Offbeat crisp hi-hat
      if (step % 2 === 1 && mood !== 'menu') {
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(6000 + (step % 3) * 850, t);
        g.gain.setValueAtTime(0.032, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.035);
        osc.connect(g).connect(out);
        osc.start(t);
        osc.stop(t + 0.04);
      }

      // Warm supersaw pad chord on bar downbeat
      if (step % 8 === 0) {
        for (const mult of [2, 2.4, 3]) {
          const pad = ac.createOscillator();
          const g = ac.createGain();
          pad.type = 'triangle';
          pad.frequency.setValueAtTime(root * mult, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.05, t + 0.18);
          g.gain.exponentialRampToValueAtTime(0.001, t + stepDur * 7.8);
          pad.connect(g).connect(out);
          pad.start(t);
          pad.stop(t + stepDur * 8);
        }
      }

      // Driving sidechained bass pulse
      if (step % 2 === 0 || (mood === 'arena' && step % 4 === 2)) {
        const bass = ac.createOscillator();
        const filt = ac.createBiquadFilter();
        const g = ac.createGain();
        bass.type = 'sawtooth';
        bass.frequency.setValueAtTime(root, t);
        filt.type = 'lowpass';
        filt.frequency.setValueAtTime(mood === 'overtime' ? 620 : 440, t);
        g.gain.setValueAtTime(step % 4 === 0 ? 0.11 : 0.22, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
        bass.connect(filt).connect(g).connect(out);
        bass.start(t);
        bass.stop(t + 0.15);
      }

      // Shimmering Rocket Arena lead arpeggio
      if (mood === 'menu' ? step % 2 === 0 : true) {
        const mult = arp[step % arp.length];
        const lead = ac.createOscillator();
        const g = ac.createGain();
        lead.type = mood === 'menu' ? 'triangle' : 'sawtooth';
        lead.frequency.setValueAtTime(root * 4 * mult, t);
        g.gain.setValueAtTime(0.06, t);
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
    if (this.musicBus) this.musicBus.gain.value = this.musicVol * 0.48;
  }

  setSfxVolume(v: number): void {
    this.sfxVol = Math.max(0, Math.min(1, v));
    if (this.sfxGain) this.sfxGain.gain.value = this.sfxVol * 0.75;
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.masterGain) this.masterGain.gain.value = this.muted ? 0 : 1;
    return this.muted;
  }

  playEvents(events: GameEvent[]): void {
    if (!this.ctx || !this.sfxGain || this.muted) return;
    for (const evt of events) {
      switch (evt.type) {
        case 'jump':
          this.playTone(190, 420, 0.11, 'triangle', 0.22);
          break;
        case 'dodge':
          this.playTone(320, 120, 0.15, 'sawtooth', 0.25);
          this.playTone(540, 880, 0.09, 'sine', 0.18);
          break;
        case 'flip_reset':
          this.playTone(660, 1320, 0.16, 'sine', 0.28);
          this.playTone(990, 1760, 0.2, 'triangle', 0.18);
          break;
        case 'hit':
          this.playBallHit(evt.shotType ?? 'normal', evt.power ?? 0.5);
          if (evt.shotType && evt.shotType !== 'normal') this.duckMusic(3.5, 0.22);
          break;
        case 'post_hit':
          this.playTone(880, 520, 0.22, 'square', 0.22);
          break;
        case 'countdown':
          this.playTone(520, 520, 0.12, 'sine', 0.26);
          break;
        case 'kickoff':
          this.playTone(880, 1046, 0.28, 'sawtooth', 0.28);
          break;
        case 'goal':
          this.duckMusic(6.0, 1.2);
          this.playGoalExplosion();
          break;
        case 'overtime':
          this.setMood('overtime');
          this.playTone(440, 880, 0.4, 'sawtooth', 0.25);
          break;
      }
    }
  }

  private playTone(f0: number, f1: number, dur: number, type: OscillatorType, vol: number): void {
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), now + dur);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  private playBallHit(shotType: ShotType, power: number): void {
    const pitch = shotType === 'gold' ? 240 : shotType === 'red' ? 210 : shotType === 'purple' ? 290 : 155;
    this.playTone(pitch + power * 90, 55, 0.14, 'triangle', 0.35 + power * 0.2);
    if (shotType !== 'normal') {
      this.playTone(720, 260, 0.18, 'sawtooth', 0.22);
    }
  }

  private playGoalExplosion(): void {
    if (!this.ctx || !this.sfxGain) return;
    this.playTone(130, 28, 0.85, 'sine', 0.72);
    for (const freq of [220, 277.18, 329.63, 440]) {
      this.playTone(freq, freq * 0.99, 0.95, 'sawtooth', 0.14);
    }
  }
}
