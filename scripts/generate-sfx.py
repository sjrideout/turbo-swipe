#!/usr/bin/env python3
"""
Turbo Swipe — Studio SFX Generator (Pure Python DSP + ffmpeg mastering)
-----------------------------------------------------------------------
Generates 11 rich, layered, punchy arcade rocket-soccer sound effects into
`client/public/audio/sfx/*.mp3` — sub-bass impacts, afterburner jets,
hydraulic jumps, metallic crossbar clangs, flip-reset harmonic chimes,
countdown blips, stadium kickoff airhorn, and booming goal explosions + crowd!
"""

import math
import os
import random
import struct
import subprocess
import wave

SR = 44100
ROOT = "/Users/sjrideout/.gemini/antigravity/scratch/turbo-swipe"
OUT_DIR = os.path.join(ROOT, "client", "public", "audio", "sfx")
os.makedirs(OUT_DIR, exist_ok=True)


def clamp(x):
    return -1.0 if x < -1.0 else (1.0 if x > 1.0 else x)


def soft_clip(x, drive=1.4):
    return math.tanh(x * drive)


def lowpass(samples, cutoff_hz):
    rc = 1.0 / (2.0 * math.pi * max(20.0, cutoff_hz))
    dt = 1.0 / SR
    alpha = dt / (rc + dt)
    out = [0.0] * len(samples)
    y = 0.0
    for i, x in enumerate(samples):
        y += alpha * (x - y)
        out[i] = y
    return out


def highpass(samples, cutoff_hz):
    rc = 1.0 / (2.0 * math.pi * max(20.0, cutoff_hz))
    dt = 1.0 / SR
    alpha = rc / (rc + dt)
    out = [0.0] * len(samples)
    y = 0.0
    prev_x = 0.0
    for i, x in enumerate(samples):
        y = alpha * (y + x - prev_x)
        prev_x = x
        out[i] = y
    return out


def save_mp3(name, samples, peak_db=-1.0):
    peak = max((abs(s) for s in samples), default=1.0) or 1.0
    gain = (10.0 ** (peak_db / 20.0)) / peak
    wav_path = os.path.join(OUT_DIR, f".tmp-{name}.wav")
    mp3_path = os.path.join(OUT_DIR, f"{name}.mp3")

    with wave.open(wav_path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        frames = bytearray()
        for s in samples:
            val = int(clamp(s * gain) * 32767)
            frames.extend(struct.pack("<h", val))
        wf.writeframes(bytes(frames))

    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", wav_path, "-c:a", "libmp3lame", "-b:a", "128k", mp3_path],
        check=True,
    )
    os.remove(wav_path)
    print(f"GENERATED sfx/{name}.mp3 ({os.path.getsize(mp3_path)//1024} KB, {len(samples)/SR:.2f}s)")


def gen_jump():
    """Snappy hydraulic suspension pop + upward air whoosh."""
    n = int(SR * 0.24)
    rng = random.Random(11)
    raw = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 120.0 + 340.0 * (1.0 - math.exp(-t * 22.0))
        phase += 2.0 * math.pi * freq / SR
        env = math.exp(-t * 16.0)
        punch = math.sin(phase) * env * 0.85
        sub = math.sin(2.0 * math.pi * (85.0 * math.exp(-t * 9.0)) * t) * math.exp(-t * 24.0) * 0.9
        hiss = (rng.random() * 2.0 - 1.0) * math.exp(-t * 20.0) * 0.35
        raw.append(soft_clip(punch + sub + hiss, 1.35))
    save_mp3("jump", raw, -1.5)


def gen_dodge():
    """Rocket directional dodge flip: explosive bass thump + jet whip sweep."""
    n = int(SR * 0.34)
    rng = random.Random(22)
    noise = [rng.random() * 2.0 - 1.0 for _ in range(n)]
    filt_noise = highpass(lowpass(noise, 2600), 380)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 440.0 * math.exp(-t * 11.0) + 62.0
        phase += 2.0 * math.pi * freq / SR
        env = math.exp(-t * 10.5)
        whip = filt_noise[i] * math.sin(min(math.pi, (t / 0.24) * math.pi)) * 0.95
        kick = math.sin(phase) * env * 0.95
        zip_hi = math.sin(2.0 * math.pi * (620.0 + t * 1800.0) * t) * math.exp(-t * 22.0) * 0.35
        out.append(soft_clip(kick + whip + zip_hi, 1.5))
    save_mp3("dodge", out, -1.0)


def gen_hit_soft():
    """Pressurized soccer ball + metallic bumper kick."""
    n = int(SR * 0.26)
    rng = random.Random(33)
    noise = lowpass([rng.random() * 2.0 - 1.0 for _ in range(n)], 1800)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 210.0 * math.exp(-t * 24.0) + 64.0
        phase += 2.0 * math.pi * freq / SR
        body = math.sin(phase) * math.exp(-t * 15.0) * 1.1
        ring = math.sin(2.0 * math.pi * 430.0 * t) * math.exp(-t * 32.0) * 0.32
        slap = noise[i] * math.exp(-t * 42.0) * 0.85
        out.append(soft_clip(body + ring + slap, 1.6))
    save_mp3("hit-soft", out, -1.0)


def gen_hit_power():
    """Red / Gold / Purple Power Shot: thunderous cannon boom + plasma crackle!"""
    n = int(SR * 0.55)
    rng = random.Random(44)
    noise = lowpass([rng.random() * 2.0 - 1.0 for _ in range(n)], 3600)
    out = []
    p1 = p2 = 0.0
    for i in range(n):
        t = i / SR
        f1 = 260.0 * math.exp(-t * 16.0) + 42.0
        f2 = 760.0 * math.exp(-t * 14.0) + 180.0
        p1 += 2.0 * math.pi * f1 / SR
        p2 += 2.0 * math.pi * f2 / SR
        sub = math.sin(p1) * math.exp(-t * 7.5) * 1.25
        crack = (math.sin(p2) + 0.5 * math.sin(p2 * 1.5)) * math.exp(-t * 14.0) * 0.65
        blast = noise[i] * math.exp(-t * 12.0) * 0.95
        out.append(soft_clip(sub + crack + blast, 1.9))
    save_mp3("hit-power", out, -0.6)


def gen_flip_reset():
    """Crystalline arcade power-up chord arpeggio for Flip Reset!"""
    n = int(SR * 0.48)
    notes = [587.33, 880.0, 1174.66, 1760.0]  # D5 A5 D6 A6
    out = [0.0] * n
    for idx, freq in enumerate(notes):
        start = int(idx * 0.042 * SR)
        for i in range(start, n):
            t = (i - start) / SR
            env = math.exp(-t * 9.5) * min(1.0, t / 0.008)
            out[i] += (math.sin(2.0 * math.pi * freq * t) + 0.35 * math.sin(4.0 * math.pi * freq * t)) * env * 0.45
    save_mp3("flip-reset", [soft_clip(x, 1.2) for x in out], -1.2)


def gen_post_clang():
    """Hollow resonant steel crossbar / goalpost PING-CLANG!"""
    n = int(SR * 0.52)
    partials = [(680.0, 1.0, 10.0), (1045.0, 0.72, 12.0), (1590.0, 0.52, 16.0), (2420.0, 0.35, 22.0)]
    out = []
    for i in range(n):
        t = i / SR
        s = sum(amp * math.sin(2.0 * math.pi * f * t) * math.exp(-t * dec) for f, amp, dec in partials)
        out.append(soft_clip(s, 1.35))
    save_mp3("post-clang", out, -1.5)


def gen_countdown():
    """Crisp futuristic stadium countdown synth pulse."""
    n = int(SR * 0.25)
    out = []
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 14.0) * min(1.0, t / 0.006)
        s = (math.sin(2.0 * math.pi * 523.25 * t) + 0.4 * math.sin(2.0 * math.pi * 1046.5 * t)) * env
        out.append(soft_clip(s, 1.25))
    save_mp3("countdown", out, -1.5)


def gen_kickoff():
    """High-energy arena GO! synth brass horn blast."""
    n = int(SR * 0.58)
    freqs = [523.25, 659.25, 783.99, 1046.5]
    out = []
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 5.2) * min(1.0, t / 0.012)
        s = 0.0
        for f in freqs:
            s += (math.sin(2.0 * math.pi * f * t) + 0.45 * math.sin(4.0 * math.pi * f * t)) * 0.3
        out.append(soft_clip(s * env, 1.45))
    save_mp3("kickoff", out, -1.0)


def gen_boost_ignite():
    """Explosive rocket thruster ignition WHOOSH."""
    n = int(SR * 0.36)
    rng = random.Random(55)
    noise = lowpass([rng.random() * 2.0 - 1.0 for _ in range(n)], 2200)
    out = []
    for i in range(n):
        t = i / SR
        env = min(1.0, t / 0.018) * math.exp(-t * 8.5)
        roar = noise[i] * env * 1.15
        boom = math.sin(2.0 * math.pi * (110.0 * math.exp(-t * 6.0) + 48.0) * t) * math.exp(-t * 11.0) * 0.9
        out.append(soft_clip(roar + boom, 1.65))
    save_mp3("boost-ignite", out, -1.2)


def gen_boost_loop():
    """Seamless 1.5s roaring rocket afterburner + sci-fi turbine hum."""
    n = int(SR * 1.5)
    rng = random.Random(67)
    raw_noise = [rng.random() * 2.0 - 1.0 for _ in range(n)]
    jet = highpass(lowpass(raw_noise, 1450), 160)
    out = []
    for i in range(n):
        t = i / SR
        # Smooth crossfade loop seam using periodic harmonics
        turb = (
            0.38 * math.sin(2.0 * math.pi * 88.0 * t)
            + 0.24 * math.sin(2.0 * math.pi * 176.0 * t)
            + 0.14 * math.sin(2.0 * math.pi * 352.0 * t)
        )
        out.append(soft_clip(jet[i] * 0.95 + turb * 0.55, 1.4))
    # Crossfade last 0.1s into first 0.1s for seamless looping
    xf = int(SR * 0.1)
    for i in range(xf):
        a = i / xf
        out[i] = out[i] * a + out[n - xf + i] * (1.0 - a)
    save_mp3("boost-loop", out[:-xf], -2.0)


def gen_goal_explosion():
    """Massive sub-bass goal explosion + stadium brass airhorn + roaring crowd cheer!"""
    n = int(SR * 2.3)
    rng = random.Random(6767)
    noise = [rng.random() * 2.0 - 1.0 for _ in range(n)]
    explosion_rumble = lowpass(noise, 520)
    crowd_roar = highpass(lowpass(noise, 2800), 420)
    out = []
    p_sub = 0.0
    horn_freqs = [146.83, 220.0, 293.66, 369.99, 440.0]  # triumphant D major stadium horn!
    for i in range(n):
        t = i / SR
        # 1. Sub-bass shockwave drop
        sub_f = 155.0 * math.exp(-t * 5.2) + 32.0
        p_sub += 2.0 * math.pi * sub_f / SR
        sub = math.sin(p_sub) * math.exp(-t * 2.4) * 1.25
        rumble = explosion_rumble[i] * math.exp(-t * 2.6) * 1.3

        # 2. Stadium airhorn chord entering at 0.08s
        horn = 0.0
        if t > 0.06:
            ht = t - 0.06
            h_env = min(1.0, ht / 0.05) * math.exp(-ht * 1.45)
            for f in horn_freqs:
                horn += (math.sin(2.0 * math.pi * f * ht) + 0.5 * math.sin(4.0 * math.pi * f * ht)) * 0.14 * h_env

        # 3. Roaring stadium crowd swelling after impact
        crowd_env = min(1.0, max(0.0, (t - 0.12) / 0.35)) * math.exp(-max(0.0, t - 0.55) * 1.15)
        crowd = crowd_roar[i] * crowd_env * 0.65

        out.append(soft_clip(sub + rumble + horn + crowd, 1.75))
    save_mp3("goal-explosion", out, -0.5)


def main():
    gen_jump()
    gen_dodge()
    gen_hit_soft()
    gen_hit_power()
    gen_flip_reset()
    gen_post_clang()
    gen_countdown()
    gen_kickoff()
    gen_boost_ignite()
    gen_boost_loop()
    gen_goal_explosion()
    print("ALL 11 STUDIO SFX GENERATED!")


if __name__ == "__main__":
    main()
