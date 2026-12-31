import * as THREE from 'three';

export interface CarWrapMaps {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.Texture;
}

const wrapCache = new Map<string, CarWrapMaps>();
const staticRoughCache = new Map<string, THREE.Texture>();
const texLoader = new THREE.TextureLoader();

function getStaticRoughnessMap(wrapId: string): THREE.Texture {
  const existing = staticRoughCache.get(wrapId);
  if (existing) return existing;
  const tex = texLoader.load(`wraps/${wrapId}-rough.webp`);
  tex.flipY = false;
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = 16;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  staticRoughCache.set(wrapId, tex);
  return tex;
}

function configureTex(tex: THREE.CanvasTexture, isSRGB: boolean): THREE.CanvasTexture {
  tex.flipY = false;
  tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 16;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Draws subtle carbon-fiber micro-weave onto a rectangular region of both color & roughness canvases.
 */
function drawCarbonBand(
  ctx: CanvasRenderingContext2D,
  rctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = '#090d1e';
  ctx.fillRect(x, y, w, h);

  // Subtle diagonal carbon weave highlights
  ctx.fillStyle = 'rgba(255,255,255,0.045)';
  for (let gx = x; gx < x + w; gx += 8) {
    for (let gy = y; gy < y + h; gy += 8) {
      const shift = ((gy >> 3) & 1) * 4;
      ctx.fillRect(gx + shift, gy, 3.5, 3.5);
    }
  }
  ctx.restore();

  // Satin-matte carbon roughness (~0.62 -> rgb 158) with weave micro-variation
  rctx.save();
  rctx.beginPath();
  rctx.rect(x, y, w, h);
  rctx.clip();
  rctx.fillStyle = 'rgb(162,162,162)';
  rctx.fillRect(x, y, w, h);
  rctx.fillStyle = 'rgb(112,112,112)';
  for (let gx = x; gx < x + w; gx += 8) {
    for (let gy = y; gy < y + h; gy += 8) {
      const shift = ((gy >> 3) & 1) * 4;
      rctx.fillRect(gx + shift, gy, 3.5, 3.5);
    }
  }
  rctx.restore();
}

/**
 * Adds crisp automotive panel lines, hood aero louvers, and flush door handle micro-details
 * to both color & roughness maps (0 extra draw calls, huge visual realism up close!).
 */
function drawAutomotiveMicroDetails(ctx: CanvasRenderingContext2D, rctx: CanvasRenderingContext2D): void {
  // --- TOP HALF: Hood aero intake louvers + panel shutlines ---
  ctx.save();
  rctx.save();

  // Hood shutline seam
  ctx.strokeStyle = 'rgba(0,0,0,0.42)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(355, 16);
  ctx.lineTo(355, 232);
  ctx.stroke();

  rctx.strokeStyle = 'rgb(240,240,240)';
  rctx.lineWidth = 2.5;
  rctx.beginPath();
  rctx.moveTo(355, 16);
  rctx.lineTo(355, 232);
  rctx.stroke();

  // Twin recessed hood aero vents (matte dark interior)
  for (const vy of [52, 174]) {
    ctx.fillStyle = 'rgba(6, 10, 22, 0.72)';
    ctx.beginPath();
    ctx.roundRect(382, vy, 58, 22, 5);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    // Vent slats
    ctx.fillStyle = 'rgba(148,163,184,0.35)';
    for (let sx = 390; sx <= 426; sx += 11) {
      ctx.fillRect(sx, vy + 3, 3, 16);
    }

    rctx.fillStyle = 'rgb(230,230,230)';
    rctx.beginPath();
    rctx.roundRect(382, vy, 58, 22, 5);
    rctx.fill();
  }

  // --- BOTTOM HALF: Door seam panel lines + flush aero handle + rocker rivets ---
  ctx.strokeStyle = 'rgba(0,0,0,0.38)';
  ctx.lineWidth = 1.8;
  for (const dx of [146, 366]) {
    ctx.beginPath();
    ctx.moveTo(dx, 286);
    ctx.lineTo(dx, 470);
    ctx.stroke();

    rctx.strokeStyle = 'rgb(238,238,238)';
    rctx.lineWidth = 2.2;
    rctx.beginPath();
    rctx.moveTo(dx, 286);
    rctx.lineTo(dx, 470);
    rctx.stroke();
  }

  // Crisp upper body-side character line highlight
  ctx.fillStyle = 'rgba(255,255,255,0.20)';
  ctx.fillRect(0, 326, 512, 2.5);
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(0, 329, 512, 2.5);

  // Flush metallic door handle
  ctx.fillStyle = 'rgba(15,23,42,0.75)';
  ctx.beginPath();
  ctx.roundRect(216, 336, 26, 6, 3);
  ctx.fill();
  ctx.fillStyle = 'rgba(226,232,240,0.65)';
  ctx.fillRect(218, 337, 22, 2);

  // Subtle side-skirt bolts/rivets along lower rocker
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  for (let rx = 160; rx <= 352; rx += 32) {
    ctx.beginPath();
    ctx.arc(rx, 466, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
  rctx.restore();
}

/**
 * Generates paired 1024x1024 UV-mapped racing wrap color + roughness textures featuring 67LORD
 * fake sponsors, satin-matte carbon bands, high-gloss metallic foil logos, and panel micro-details.
 *
 * Exact UV layout (with tex.flipY = false, matching Blender glTF v_gltf = 1 - v_blender):
 *   - TOP HALF    (y = 0..248   in 512 coord space): Roof & Hood racing stripes + aero vents
 *   - BOTTOM HALF (y = 262..506 in 512 coord space): Car side doors (centered between wheel arches)
 */
export function getCarWrapMaps(wrapId: string | undefined, paintHex: string): CarWrapMaps | null {
  const id = wrapId || '67lord';
  if (id === 'clean') return null;

  const key = `${id}|${paintHex.toLowerCase()}`;
  const cached = wrapCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d')!;
  ctx.scale(2, 2);

  // Paired roughness canvas: low value (56 = ~0.22) = glossy metallic paint; high value (170 = ~0.67) = matte vinyl/carbon
  const rc = document.createElement('canvas');
  rc.width = 1024;
  rc.height = 1024;
  const rctx = rc.getContext('2d')!;
  rctx.scale(2, 2);

  // Base automotive metallic paint (glossy!)
  ctx.fillStyle = paintHex;
  ctx.fillRect(0, 0, 512, 512);
  rctx.fillStyle = 'rgb(62,62,62)';
  rctx.fillRect(0, 0, 512, 512);

  // Subtle metallic micro-flake variation in roughness map
  rctx.fillStyle = 'rgba(110,110,110,0.22)';
  for (let i = 0; i < 420; i++) {
    const fx = (i * 79.7) % 512;
    const fy = (i * 53.3) % 512;
    rctx.fillRect(fx, fy, 2.5, 2.5);
  }

  // Subtle vertical metallic gradient sheen
  const sheen = ctx.createLinearGradient(0, 0, 0, 512);
  sheen.addColorStop(0, 'rgba(255,255,255,0.16)');
  sheen.addColorStop(0.5, 'rgba(0,0,0,0.0)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, 512, 512);

  if (id === '67lord') {
    // --- TOP HALF: Satin-matte carbon twin racing stripes + glossy gold/pink pin stripes ---
    drawCarbonBand(ctx, rctx, 0, 86, 512, 76);
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 78, 512, 8);
    ctx.fillRect(0, 162, 512, 8);
    ctx.fillStyle = '#ff2a9d';
    ctx.fillRect(0, 120, 512, 8);
    rctx.fillStyle = 'rgb(34,34,34)'; // ultra-gloss foil pinstripes
    rctx.fillRect(0, 78, 512, 8);
    rctx.fillRect(0, 162, 512, 8);
    rctx.fillRect(0, 120, 512, 8);

    // --- BOTTOM HALF: Matte carbon side band + glossy foil badges ---
    drawCarbonBand(ctx, rctx, 0, 368, 512, 144);
    ctx.fillStyle = '#ff2a9d';
    ctx.fillRect(0, 356, 512, 14);
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 348, 512, 8);
    rctx.fillStyle = 'rgb(32,32,32)';
    rctx.fillRect(0, 348, 512, 22);

    // Centered #67 roundel + bold 67LORD sponsor (tucked cleanly between wheel arches!)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(194, 396, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0a0f24';
    ctx.lineWidth = 4.5;
    ctx.stroke();

    rctx.fillStyle = 'rgb(40,40,40)';
    rctx.beginPath();
    rctx.arc(194, 396, 30, 0, Math.PI * 2);
    rctx.fill();

    ctx.fillStyle = '#0a0f24';
    ctx.font = '900 30px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('67', 194, 398);

    ctx.fillStyle = '#ffd000';
    ctx.font = '900 29px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('67LORD', 232, 388);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '800 13px system-ui, sans-serif';
    ctx.fillText('PLANET DUMB TURBO', 233, 412);

    // Foil gloss over sponsor typography
    rctx.fillStyle = 'rgb(28,28,28)';
    rctx.fillRect(230, 372, 134, 48);
  } else if (id === 'lavatrice') {
    // --- TOP HALF: Satin pearl stripe + glossy aqua center ---
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 80, 512, 88);
    ctx.fillStyle = '#00e5ff';
    ctx.fillRect(0, 112, 512, 24);
    rctx.fillStyle = 'rgb(115,115,115)';
    rctx.fillRect(0, 80, 512, 88);
    rctx.fillStyle = 'rgb(28,28,28)';
    rctx.fillRect(0, 112, 512, 24);

    // --- BOTTOM HALF: Wave + Bubbles + Centered LAVATRICE door banner ---
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(0, 370);
    for (let x = 0; x <= 512; x += 32) {
      ctx.lineTo(x, 366 + Math.sin(x * 0.045) * 12);
    }
    ctx.lineTo(512, 512);
    ctx.lineTo(0, 512);
    ctx.closePath();
    ctx.fill();

    rctx.fillStyle = 'rgb(120,120,120)';
    rctx.fillRect(0, 366, 512, 146);

    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 6;
    ctx.beginPath();
    for (let x = 0; x <= 512; x += 16) {
      const y = 366 + Math.sin(x * 0.045) * 12;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 3.5;
    for (const [bx, by, br] of [[152, 336, 12], [176, 322, 8], [356, 334, 13], [380, 318, 9]]) {
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = '#082f49';
    ctx.font = '900 30px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('LAVATRICE', 256, 405);
    ctx.fillStyle = '#0284c7';
    ctx.font = '800 15px system-ui, sans-serif';
    ctx.fillText('67LORD SPIN CYCLE', 256, 430);
    rctx.fillStyle = 'rgb(30,30,30)';
    rctx.fillRect(160, 384, 192, 56);
  } else if (id === 'fridge-war') {
    // --- TOP HALF: Matte tactical cryo camo + glossy neon green battle stripe ---
    ctx.fillStyle = 'rgba(224, 242, 254, 0.28)';
    rctx.fillStyle = 'rgb(168,168,168)';
    for (let i = 0; i < 16; i++) {
      const cx = (i * 73) % 480;
      const cy = (i * 41) % 210;
      ctx.fillRect(cx, cy, 56, 26);
      rctx.fillRect(cx, cy, 56, 26);
    }
    drawCarbonBand(ctx, rctx, 0, 96, 512, 56);
    ctx.fillStyle = '#39ff14';
    ctx.fillRect(0, 90, 512, 6);
    ctx.fillRect(0, 152, 512, 6);
    rctx.fillStyle = 'rgb(26,26,26)';
    rctx.fillRect(0, 90, 512, 6);
    rctx.fillRect(0, 152, 512, 6);

    // --- BOTTOM HALF: Centered Fridge Civil War door stripe ---
    ctx.fillStyle = 'rgba(224, 242, 254, 0.22)';
    rctx.fillStyle = 'rgb(168,168,168)';
    for (let i = 0; i < 12; i++) {
      const cx = (i * 67) % 470;
      const cy = 275 + ((i * 39) % 180);
      ctx.fillRect(cx, cy, 50, 24);
      rctx.fillRect(cx, cy, 50, 24);
    }
    drawCarbonBand(ctx, rctx, 0, 366, 512, 78);
    ctx.fillStyle = '#39ff14';
    ctx.fillRect(0, 360, 512, 6);
    ctx.fillRect(0, 444, 512, 6);
    rctx.fillStyle = 'rgb(26,26,26)';
    rctx.fillRect(0, 360, 512, 6);
    rctx.fillRect(0, 444, 512, 6);

    ctx.fillStyle = '#f0f9ff';
    ctx.font = '900 24px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FRIDGE CIVIL WAR', 256, 394);
    ctx.fillStyle = '#39ff14';
    ctx.font = '800 14px system-ui, sans-serif';
    ctx.fillText('REBEL BROCCOLI • #67', 256, 420);
    rctx.fillStyle = 'rgb(30,30,30)';
    rctx.fillRect(140, 378, 232, 54);
  } else if (id === 'banana-thief') {
    // --- TOP HALF: Matte carbon obsidian hood racing stripes with glossy gold center ---
    drawCarbonBand(ctx, rctx, 0, 88, 512, 72);
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 118, 512, 12);
    rctx.fillStyle = 'rgb(28,28,28)';
    rctx.fillRect(0, 118, 512, 12);

    // --- BOTTOM HALF: High-voltage Self-Checkout door banner + hazard chevron strip ---
    drawCarbonBand(ctx, rctx, 0, 356, 512, 92);
    ctx.fillStyle = '#ffd000';
    rctx.fillStyle = 'rgb(36,36,36)';
    for (let x = -40; x < 560; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 356);
      ctx.lineTo(x + 14, 356);
      ctx.lineTo(x + 2, 370);
      ctx.lineTo(x - 12, 370);
      ctx.closePath();
      ctx.fill();
    }
    rctx.fillRect(0, 356, 512, 14);
    ctx.fillStyle = '#ffd000';
    ctx.font = '900 24px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SELF-CHECKOUT', 256, 396);
    ctx.fillStyle = '#ff3b30';
    ctx.font = '900 16px system-ui, sans-serif';
    ctx.fillText('ONE BANANA?! • #67', 256, 424);
    rctx.fillStyle = 'rgb(28,28,28)';
    rctx.fillRect(148, 380, 216, 54);
  } else if (id === 'cyber-67') {
    // --- TOP HALF: Neon laser grid + matte carbon center stripe ---
    ctx.strokeStyle = 'rgba(255, 42, 157, 0.72)';
    ctx.lineWidth = 2.5;
    for (let x = 0; x <= 512; x += 32) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
    }
    drawCarbonBand(ctx, rctx, 0, 96, 512, 56);
    ctx.fillStyle = '#00f0ff';
    ctx.fillRect(0, 92, 512, 5);
    ctx.fillRect(0, 152, 512, 5);
    rctx.fillStyle = 'rgb(26,26,26)';
    rctx.fillRect(0, 92, 512, 5);
    rctx.fillRect(0, 152, 512, 5);

    // --- BOTTOM HALF: Centered 67 TURBO neon badge ---
    drawCarbonBand(ctx, rctx, 0, 362, 512, 82);
    ctx.fillStyle = '#00f0ff';
    ctx.fillRect(0, 358, 512, 5);
    ctx.fillStyle = '#ff2a9d';
    ctx.fillRect(0, 444, 512, 5);
    rctx.fillStyle = 'rgb(26,26,26)';
    rctx.fillRect(0, 358, 512, 5);
    rctx.fillRect(0, 444, 512, 5);

    ctx.fillStyle = '#00f0ff';
    ctx.font = '900 30px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('67 TURBO', 256, 392);
    ctx.fillStyle = '#ff2a9d';
    ctx.font = '800 14px system-ui, sans-serif';
    ctx.fillText('13-HR VOICE MSG', 256, 420);
    rctx.fillStyle = 'rgb(28,28,28)';
    rctx.fillRect(162, 376, 188, 56);
  }

  drawAutomotiveMicroDetails(ctx, rctx);

  // Skip runtime roughness canvas drawing — use pre-rendered static 1024x1024 WebP roughness map!
  const maps: CarWrapMaps = {
    map: configureTex(new THREE.CanvasTexture(c), true),
    roughnessMap: getStaticRoughnessMap(id),
  };
  wrapCache.set(key, maps);
  return maps;
}

export function getCarWrapTexture(wrapId: string | undefined, paintHex: string): THREE.CanvasTexture | null {
  return getCarWrapMaps(wrapId, paintHex)?.map ?? null;
}
