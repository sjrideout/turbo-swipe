#!/usr/bin/env bash
set -euo pipefail

# Generate all 3 Turbo Swipe soundtrack themes via gemini-api CLI (Lyria 4, 48kHz stereo MP3)
export PATH="$HOME/.local/bin:$PATH"
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
OUT_DIR="$ROOT_DIR/client/public/audio"
mkdir -p "$OUT_DIR"

echo "Generating Menu Theme with Lyria 4..."
gemini-api music "Create a 90-second instrumental futuristic synthwave and melodic future-bass video game menu track at 114 BPM in F minor. Lush shimmering supersaw pads, crisp sidechained kick, warm analog bassline, sparkling arpeggios, uplifting rocket-sports esports lobby energy, no vocals." \
  -m lyria-4 --out "$OUT_DIR/menu-theme.mp3"

echo "Generating Arena Match Anthem with Lyria 4..."
gemini-api music "Create a 120-second high-octane instrumental electro-house and energetic EDM arcade car-soccer stadium anthem at 128 BPM in A minor. Punchy four-on-the-floor drums, driving distorted synth bass, soaring euphoric lead melody, festival drop energy, crisp production, no vocals." \
  -m lyria-4 --out "$OUT_DIR/arena-theme.mp3"

echo "Generating Sudden-Death Overtime Theme with Lyria 4..."
gemini-api music "Create a 75-second intense high-stakes instrumental liquid drum-and-bass and cyberpunk electronic track at 146 BPM in D minor. Fast breakbeat drums, pulsing reese bass, urgent rising arpeggio tension, stadium climax adrenaline, no vocals." \
  -m lyria-4 --out "$OUT_DIR/overtime-theme.mp3"

echo "Done! Saved Lyria 4 MP3s to $OUT_DIR"
