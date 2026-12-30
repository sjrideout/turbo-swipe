#!/usr/bin/env node
/**
 * Turbo Swipe — Lyria 4 (v1beta) Soundtrack Generator + Seamless Loop Cutter
 * ---------------------------------------------------------------------------
 * Generates three 48 kHz stereo tracks with Google's `lyria-4` model, applies
 * EBU R128 loudness normalization & 0.25s seamless wrap-padding via ffmpeg
 * (technique adapted from Laweavers' `laweavers-music` loop pipeline so MP3
 * decoder priming never causes audible loop gaps!), and writes
 * `client/public/audio/tracks.json`.
 *
 * Usage:
 *   GEMINI_API_KEY="your-paid-tier-key" npm run generate:music
 *   # or configure gemini-api CLI once:
 *   ~/.local/bin/gemini-api configure --api-key "your-paid-tier-key" && npm run generate:music
 */

import { mkdirSync, writeFileSync, unlinkSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, '..', 'client', 'public', 'audio');
mkdirSync(OUT_DIR, { recursive: true });

const PAD_SEC = 0.25;

const TRACKS = [
  {
    mood: 'menu',
    file: 'menu-theme.mp3',
    targetLufs: -20,
    title: 'Garage & Lobby Theme',
    prompt:
      'Create a 90-second instrumental futuristic synthwave and melodic future-bass video game menu track at 114 BPM in F minor. Lush shimmering supersaw pads, crisp sidechained kick, warm analog bassline, sparkling arpeggios, uplifting rocket-sports esports lobby energy, clean seamless loop feel, no vocals.',
  },
  {
    mood: 'arena',
    file: 'arena-theme.mp3',
    targetLufs: -16,
    title: 'Rocket Arena Match Anthem',
    prompt:
      'Create a 120-second high-octane instrumental electro-house and energetic EDM arcade car-soccer stadium anthem at 128 BPM in A minor. Punchy four-on-the-floor drums, driving distorted synth bass, soaring euphoric lead melody, festival drop energy, crisp production, no vocals.',
  },
  {
    mood: 'overtime',
    file: 'overtime-theme.mp3',
    targetLufs: -15,
    title: 'Sudden Death Overtime',
    prompt:
      'Create a 75-second intense high-stakes instrumental liquid drum-and-bass and cyberpunk electronic track at 146 BPM in D minor. Fast breakbeat drums, pulsing reese bass, urgent rising arpeggio tension, stadium climax adrenaline, no vocals.',
  },
];

function probeDurationSec(filePath) {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath],
    { encoding: 'utf8' }
  ).trim();
  return parseFloat(out) || 60;
}

/**
 * Laweavers-style seamless padded MP3 loop mastering:
 * 1. Normalize loudness via ffmpeg loudnorm
 * 2. Wrap last 0.25s before start and first 0.25s after end so Web Audio
 *    loopStart=0.25 .. loopEnd=0.25+loopSeconds loops with zero MP3 click/gap!
 */
function masterSeamlessLoop(rawPath, finalPath, targetLufs) {
  const normWav = `${rawPath}.norm.wav`;
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-v',
      'error',
      '-i',
      rawPath,
      '-af',
      `loudnorm=I=${targetLufs}:TP=-1.5:LRA=9`,
      '-ar',
      '48000',
      '-ac',
      '2',
      normWav,
    ],
    { stdio: 'inherit' }
  );

  const dur = probeDurationSec(normWav);
  const loopSec = Math.max(10, dur - 0.5);

  // Concatenate [tail 0.25s][body][head 0.25s] and encode 160kbps MP3
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-v',
      'error',
      '-i',
      normWav,
      '-filter_complex',
      `[0:a]atrim=start=${(loopSec - PAD_SEC).toFixed(4)}:end=${loopSec.toFixed(4)},asetpts=PTS-STARTPTS[pre];` +
        `[0:a]atrim=start=0:end=${loopSec.toFixed(4)},asetpts=PTS-STARTPTS[main];` +
        `[0:a]atrim=start=0:end=${PAD_SEC.toFixed(4)},asetpts=PTS-STARTPTS[post];` +
        `[pre][main][post]concat=n=3:v=0:a=1[out]`,
      '-map',
      '[out]',
      '-c:a',
      'libmp3lame',
      '-b:a',
      '160k',
      finalPath,
    ],
    { stdio: 'inherit' }
  );

  if (existsSync(normWav)) unlinkSync(normWav);
  if (rawPath !== finalPath && existsSync(rawPath)) unlinkSync(rawPath);
  return Number(loopSec.toFixed(4));
}

async function generateTrackRaw(track, rawPath, apiKey) {
  if (apiKey) {
    try {
      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { apiVersion: 'v1beta', timeout: 300_000 },
      });
      const interaction = await ai.interactions.create({
        model: 'lyria-4',
        input: track.prompt,
      });
      if (!interaction.output_audio?.data) {
        throw new Error(`No audio returned by lyria-4 for ${track.file}`);
      }
      writeFileSync(rawPath, Buffer.from(interaction.output_audio.data, 'base64'));
      return;
    } catch (err) {
      if (String(err?.code) !== 'ERR_MODULE_NOT_FOUND') throw err;
    }
  }

  const cli = process.env.GEMINI_API_CLI || `${process.env.HOME}/.local/bin/gemini-api`;
  execFileSync(cli, ['music', track.prompt, '-m', 'lyria-4', '--out', rawPath], {
    stdio: 'inherit',
  });
}

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  const manifest = { padSeconds: PAD_SEC, tracks: {} };

  for (const track of TRACKS) {
    const rawPath = join(OUT_DIR, `.raw-${track.file}`);
    const finalPath = join(OUT_DIR, track.file);
    console.log(`[Lyria 4] Generating ${track.title}...`);
    await generateTrackRaw(track, rawPath, apiKey);
    const loopSeconds = masterSeamlessLoop(rawPath, finalPath, track.targetLufs);
    manifest.tracks[track.mood] = {
      url: `/audio/${track.file}`,
      loopSeconds,
      lufs: track.targetLufs,
    };
    console.log(`[Lyria 4] Mastered seamless padded loop -> ${track.file} (${loopSeconds}s @ ${track.targetLufs} LUFS)`);
  }

  writeFileSync(join(OUT_DIR, 'tracks.json'), JSON.stringify(manifest, null, 2));
  console.log('\nAll 3 Lyria 4 tracks generated and mastered! Reload Turbo Swipe to hear them.');
}

main().catch((err) => {
  console.error('\n[Lyria 4 Setup]', err?.message || err);
  console.error('Set GEMINI_API_KEY or configure gemini-api CLI first:');
  console.error('  GEMINI_API_KEY="your-paid-tier-key" npm run generate:music\n');
  process.exit(1);
});
