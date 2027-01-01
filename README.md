# TURBO SWIPE — 3D Mobile Rocket Arena

**[Play Turbo Swipe Live](https://turbo-swipe.rideout.xyz/)** — free, in your browser, with global online multiplayer and nothing to download. Optimized for **iPhone 17+**, installable offline via **Share → Add to Home Screen**.

A 3D Rocket League Sideswipe–inspired mobile car-soccer game with Blender-simplified **CC0 3D car models**, **Lyria 4** soundtrack generation, and a dual-target authoritative multiplayer lobby server (**Google Cloud Run** & **Cloudflare Workers + Durable Objects**).

## Quick Start (Local Play & Multiplayer)

```bash
npm install
npm run build
npm run dev
```

- **Game Client**: `http://localhost:5173` (open on your iPhone 17 via your Mac's LAN IP, e.g. `http://<your-mac-ip>:5173`, then tap **Share → Add to Home Screen** for fullscreen landscape PWA mode!)
- **Multiplayer Server**: `http://localhost:8787` (automatically proxied by Vite in dev mode)

## Features

- **Lobbies with friends**: **Invite Friends** opens the phone's share sheet with a link straight into the lobby (laptops copy the link). Lobbies you share or save, friends, and recent players are kept on your own device; there are no accounts. Shared lobbies go **Friends only**, and the server keeps a lobby's settings for 90 days after its last use.
- **120Hz Sideswipe Physics (`packages/shared`)**: Curved-corner wall & ceiling driving, 360° 1-stick aerial aiming, directional dodge flips, flip resets (+35 boost), Red/Gold/Purple power shots, 0-second overtime rule, and Rookie/Pro/All-Star AI bots.
- **Blender 5.x CC0 Asset Pipeline (`pipeline/simplify_assets.py`)**: Downloads & simplifies 6 genuine **CC0 1.0** car models (Quaternius Realistic Car Pack + Kenney Car Kit 3.1) by 54%–61% down to 937–1,246 triangles each, separates wheel pivots, attaches twin rocket thrusters, removes textures in favor of team-paintable PBR slots, and exports ultra-compact GLBs (`client/public/models/`).
  - Re-run anytime: `npm run assets:simplify`
- **Lyria 4 Soundtrack (`scripts/generate-music-lyria.mjs`)**:
  - Generate 3 bespoke 48 kHz stereo MP3 themes (`menu-theme.mp3`, `arena-theme.mp3`, `overtime-theme.mp3`) using Google's `lyria-4` model (`v1beta`):
    ```bash
    GEMINI_API_KEY="your-paid-tier-key" npm run generate:music
    # or with gemini-api CLI:
    gemini-api configure --api-key "your-paid-tier-key" && bash scripts/generate-music-cli.sh
    ```
  - Until generated, `SoundEngine` automatically plays a built-in adaptive Web Audio EDM/future-bass soundtrack + full synthesized Rocket SFX.
- **Dual Multiplayer Server Deploy**:
  - **Cloudflare Workers + Durable Objects (`server/cloudflare`)**:
    ```bash
    npm --workspace=server/cloudflare run deploy
    ```
  - **Google Cloud Run (`server/cloudrun`)**:
    ```bash
    PROJECT_ID="your-gcp-project" REGION="us-central1" npm run deploy:cloudrun
    ```
  - Paste either deployed HTTPS URL into **Online Lobby → Server Address** inside the game.
