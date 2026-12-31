#!/usr/bin/env python3
"""
Turbo Swipe — EDM-Mixed Studio SFX Generator (Harmonized for Lyria Soundtrack)
------------------------------------------------------------------------------
Generates 13 warm, punchy, musically tuned 48kHz sound effects designed to sit
cleanly inside the Lyria EDM/synthwave soundtrack (A minor / F minor / C major
harmonics, smooth high-frequency rolloff, zero harsh buzz, balanced headroom).
"""

import math
import os
import random
import struct
import subprocess
import wave

SR = 48000
ROOT = "/Users/sjrideout/.gemini/antigravity/scratch/turbo-swipe"
OUT_DIR = os.path.join(ROOT, "client", "public", "audio", "sfx")
os.makedirs(OUT_DIR, exist_ok=True)


def clamp(x):
    return -1.0 if x < -1.0 else (1.0 if x > 1.0 else x)


def soft_clip(x, drive=1.15):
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


def save_mp3(name, samples, peak_db=-5.0, lpf_hz=6800):
    # Apply gentle warm lowpass so SFX sit naturally inside the EDM mix without harshness
    filtered = lowpass(samples, lpf_hz)
    peak = max((abs(s) for s in filtered), default=1.0) or 1.0
    gain = (10.0 ** (peak_db / 20.0)) / peak
    wav_path = os.path.join(OUT_DIR, f".tmp-{name}.wav")
    mp3_path = os.path.join(OUT_DIR, f"{name}.mp3")

    with wave.open(wav_path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        frames = bytearray()
        for s in filtered:
            val = int(clamp(s * gain) * 32767)
            frames.extend(struct.pack("<h", val))
        wf.writeframes(bytes(frames))

    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", wav_path, "-ar", "48000", "-c:a", "libmp3lame", "-b:a", "128k", mp3_path],
        check=True,
    )
    os.remove(wav_path)
    print(f"GENERATED sfx/{name}.mp3 ({os.path.getsize(mp3_path)//1024} KB, {len(samples)/SR:.2f}s)")


def gen_jump():
    """Tight pneumatic pop + warm A-root pitch rise."""
    n = int(SR * 0.19)
    rng = random.Random(11)
    noise = lowpass([rng.random() * 2.0 - 1.0 for _ in range(n)], 1800)
    raw = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 110.0 + 220.0 * (1.0 - math.exp(-t * 26.0))
        phase += 2.0 * math.pi * freq / SR
        env = math.exp(-t * 20.0)
        punch = math.sin(phase) * env * 0.85
        sub = math.sin(2.0 * math.pi * (82.0 * math.exp(-t * 10.0)) * t) * math.exp(-t * 28.0) * 0.7
        air = noise[i] * math.exp(-t * 26.0) * 0.25
        raw.append(soft_clip(punch + sub + air, 1.15))
    save_mp3("jump", raw, peak_db=-7.5, lpf_hz=4800)


def gen_dodge():
    """Silky jet-whip whoosh + punchy sub thump."""
    n = int(SR * 0.28)
    rng = random.Random(22)
    noise = highpass(lowpass([rng.random() * 2.0 - 1.0 for _ in range(n)], 2200), 320)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 260.0 * math.exp(-t * 14.0) + 55.0
        phase += 2.0 * math.pi * freq / SR
        whip = noise[i] * math.sin(min(math.pi, (t / 0.22) * math.pi)) * 0.75
        kick = math.sin(phase) * math.exp(-t * 14.0) * 0.9
        out.append(soft_clip(kick + whip, 1.25))
    save_mp3("dodge", out, peak_db=-6.5, lpf_hz=5200)


def gen_hit_soft():
    """Warm pressurized leather-plasma ball thump."""
    n = int(SR * 0.22)
    rng = random.Random(33)
    noise = lowpass([rng.random() * 2.0 - 1.0 for _ in range(n)], 1400)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 180.0 * math.exp(-t * 28.0) + 58.0
        phase += 2.0 * math.pi * freq / SR
        body = math.sin(phase) * math.exp(-t * 18.0) * 1.05
        slap = noise[i] * math.exp(-t * 48.0) * 0.55
        out.append(soft_clip(body + slap, 1.3))
    save_mp3("hit-soft", out, peak_db=-6.0, lpf_hz=4200)


def gen_hit_power():
    """Deep EDM bass-drop power shot + harmonic A5 sparkle."""
    n = int(SR * 0.44)
    rng = random.Random(44)
    noise = lowpass([rng.random() * 2.0 - 1.0 for _ in range(n)], 2800)
    out = []
    p1 = 0.0
    for i in range(n):
        t = i / SR
        f1 = 220.0 * math.exp(-t * 18.0) + 44.0
        p1 += 2.0 * math.pi * f1 / SR
        sub = math.sin(p1) * math.exp(-t * 9.0) * 1.15
        spark = (math.sin(2.0 * math.pi * 440.0 * t) + 0.6 * math.sin(2.0 * math.pi * 659.25 * t)) * math.exp(-t * 16.0) * 0.32
        blast = noise[i] * math.exp(-t * 15.0) * 0.62
        out.append(soft_clip(sub + spark + blast, 1.45))
    save_mp3("hit-power", out, peak_db=-4.2, lpf_hz=5800)


def gen_flip_reset():
    """Lush future-bass A-minor9 shimmer chord chime."""
    n = int(SR * 0.42)
    notes = [440.0, 523.25, 659.25, 880.0]  # A4, C5, E5, A5
    out = [0.0] * n
    for idx, freq in enumerate(notes):
        start = int(idx * 0.036 * SR)
        for i in range(start, n):
            t = (i - start) / SR
            env = min(1.0, t / 0.008) * math.exp(-t * 9.5)
            out[i] += (math.sin(2.0 * math.pi * freq * t) * 0.7 + math.sin(4.0 * math.pi * freq * t) * 0.2) * env * 0.35
    save_mp3("flip-reset", out, peak_db=-6.0, lpf_hz=6200)


def gen_callout():
    """Clean futuristic stadium chord chime for Saves & Aerials."""
    n = int(SR * 0.46)
    notes = [523.25, 659.25, 783.99, 1046.5]  # C5, E5, G5, C6
    out = [0.0] * n
    for idx, freq in enumerate(notes):
        start = int(idx * 0.042 * SR)
        for i in range(start, n):
            t = (i - start) / SR
            env = min(1.0, t / 0.01) * math.exp(-t * 8.0)
            out[i] += math.sin(2.0 * math.pi * freq * t) * env * 0.34
    save_mp3("callout", out, peak_db=-6.5, lpf_hz=6500)


def gen_post_clang():
    """Resonant stadium crossbar ping (warm metallic overtones)."""
    n = int(SR * 0.38)
    freqs = [520.0, 782.0, 1295.0]
    out = []
    for i in range(n):
        t = i / SR
        s = sum(math.sin(2.0 * math.pi * f * t) * math.exp(-t * (10.0 + idx * 5.0)) * (0.45 / (idx + 1)) for idx, f in enumerate(freqs))
        out.append(soft_clip(s, 1.15))
    save_mp3("post-clang", out, peak_db=-7.0, lpf_hz=4800)


def gen_countdown():
    """Warm synthwave pluck blip tuned to A4."""
    n = int(SR * 0.22)
    out = []
    for i in range(n):
        t = i / SR
        env = min(1.0, t / 0.006) * math.exp(-t * 14.0)
        s = (math.sin(2.0 * math.pi * 440.0 * t) + 0.35 * math.sin(2.0 * math.pi * 880.0 * t)) * env * 0.75
        out.append(s)
    save_mp3("countdown", out, peak_db=-7.0, lpf_hz=5000)


def gen_kickoff():
    """Euphoric supersaw fifth chord hit (A4 + E5 + A5) for GO!"""
    n = int(SR * 0.52)
    freqs = [440.0, 659.25, 880.0]
    out = []
    for i in range(n):
        t = i / SR
        env = min(1.0, t / 0.012) * math.exp(-t * 5.5)
        s = sum(math.sin(2.0 * math.pi * f * t) + 0.25 * math.sin(2.0 * math.pi * f * 1.006 * t) for f in freqs) * env * 0.28
        out.append(soft_clip(s, 1.2))
    save_mp3("kickoff", out, peak_db=-5.5, lpf_hz=5600)


def gen_boost_ignite():
    """Silky turbine ignition whoosh (warm low-mid punch, zero harsh static)."""
    n = int(SR * 0.28)
    rng = random.Random(55)
    noise = highpass(lowpass([rng.random() * 2.0 - 1.0 for _ in range(n)], 1800), 180)
    out = []
    for i in range(n):
        t = i / SR
        env = min(1.0, t / 0.025) * math.exp(-t * 9.5)
        whine = math.sin(2.0 * math.pi * (160.0 + t * 420.0) * t) * env * 0.35
        jet = noise[i] * env * 0.75
        out.append(soft_clip(whine + jet, 1.1))
    save_mp3("boost-ignite", out, peak_db=-8.5, lpf_hz=3600)


def gen_boost_loop():
    """Smooth, velvety filtered plasma jet hum (sits gently underneath music!)."""
    n = int(SR * 1.2)
    rng = random.Random(66)
    raw_noise = [rng.random() * 2.0 - 1.0 for _ in range(n)]
    jet = highpass(lowpass(raw_noise, 1150), 140)
    out = []
    for i in range(n):
        t = i / SR
        hum = math.sin(2.0 * math.pi * 110.0 * t) * 0.22 + math.sin(2.0 * math.pi * 220.0 * t) * 0.12
        # Crossfade loop seam cleanly
        fade = 1.0
        if i < int(SR * 0.05):
            fade = i / (SR * 0.05)
        elif i > n - int(SR * 0.05):
            fade = (n - i) / (SR * 0.05)
        out.append((jet[i] * 0.65 + hum) * fade)
    save_mp3("boost-loop", out, peak_db=-10.5, lpf_hz=2600)


def gen_goal_explosion():
    """Cinema EDM bass drop + warm stadium horn chord + cheering wash!"""
    n = int(SR * 1.65)
    rng = random.Random(77)
    raw = [rng.random() * 2.0 - 1.0 for _ in range(n)]
    boom_noise = lowpass(raw, 1400)
    crowd = highpass(lowpass(raw, 2800), 420)
    out = []
    p = 0.0
    for i in range(n):
        t = i / SR
        freq = 140.0 * math.exp(-t * 4.8) + 38.0
        p += 2.0 * math.pi * freq / SR
        sub = math.sin(p) * math.exp(-t * 2.4) * 1.15
        impact = boom_noise[i] * math.exp(-t * 4.0) * 0.85
        horn_env = min(1.0, max(0.0, (t - 0.06) / 0.08)) * math.exp(-max(0.0, t - 0.06) * 2.1)
        horn = (
            math.sin(2.0 * math.pi * 220.0 * t)
            + 0.7 * math.sin(2.0 * math.pi * 329.63 * t)
            + 0.5 * math.sin(2.0 * math.pi * 440.0 * t)
        ) * horn_env * 0.24
        cheer = crowd[i] * min(1.0, t / 0.25) * math.exp(-t * 1.25) * 0.35
        out.append(soft_clip(sub + impact + horn + cheer, 1.35))
    save_mp3("goal-explosion", out, peak_db=-3.5, lpf_hz=5800)


def gen_demo_boom():
    """Supersonic Demolition BOOM: heavy sub punch + metallic crunch!"""
    n = int(SR * 0.75)
    rng = random.Random(88)
    raw = [rng.random() * 2.0 - 1.0 for _ in range(n)]
    crunch = lowpass(raw, 2200)
    out = []
    p = 0.0
    for i in range(n):
        t = i / SR
        freq = 190.0 * math.exp(-t * 9.0) + 36.0
        p += 2.0 * math.pi * freq / SR
        sub = math.sin(p) * math.exp(-t * 4.5) * 1.25
        blast = crunch[i] * math.exp(-t * 7.0) * 0.95
        out.append(soft_clip(sub + blast, 1.5))
    save_mp3("demo-boom", out, peak_db=-4.0, lpf_hz=5200)


def main():
    gen_jump()
    gen_dodge()
    gen_hit_soft()
    gen_hit_power()
    gen_flip_reset()
    gen_callout()
    gen_post_clang()
    gen_countdown()
    gen_kickoff()
    gen_boost_ignite()
    gen_boost_loop()
    gen_goal_explosion()
    gen_demo_boom()


if __name__ == "__main__":
    main()
