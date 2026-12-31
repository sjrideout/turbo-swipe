import * as THREE from 'three';

const wrapCache = new Map<string, THREE.CanvasTexture>();

/**
 * Generates crisp 512x512 UV-mapped racing wrap textures featuring 67LORD
 * fake sponsors, stripes, #67 door roundels, and synthwave accents.
 * UV layout matches Blender's `generate_wrap_uvs`:
 *   - Bottom half (y = 256..512 in canvas, v = 0.05..0.54): car sides (door logos & #67!)
 *   - Top half    (y = 0..256 in canvas,   v = 0.55..0.98): roof & hood racing stripes!
 */
export function getCarWrapTexture(wrapId: string | undefined, paintHex: string): THREE.CanvasTexture | null {
  const id = wrapId || '67lord';
  if (id === 'clean') return null;

  const key = `${id}|${paintHex.toLowerCase()}`;
  const cached = wrapCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d')!;
  // Scale coordinate space 2x so all vector wraps render at razor-sharp 1024x1024 resolution!
  ctx.scale(2, 2);

  // Base metallic paint fill
  ctx.fillStyle = paintHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle metallic gradient sheen across body
  const sheen = ctx.createLinearGradient(0, 0, 512, 512);
  sheen.addColorStop(0, 'rgba(255,255,255,0.18)');
  sheen.addColorStop(0.5, 'rgba(0,0,0,0.0)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, 512, 512);

  if (id === '67lord') {
    // Bold racing stripes along hood & roof (top half)
    ctx.fillStyle = '#090d1f';
    ctx.fillRect(0, 88, 512, 76);
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 80, 512, 10);
    ctx.fillRect(0, 162, 512, 10);

    // Hood "67LORD" title
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 42px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('67LORD', 270, 140);

    // Dynamic diagonal side swooshes (bottom half = car sides)
    ctx.fillStyle = '#0b1026';
    ctx.beginPath();
    ctx.moveTo(0, 395);
    ctx.lineTo(512, 320);
    ctx.lineTo(512, 512);
    ctx.lineTo(0, 512);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ff2a9d';
    ctx.beginPath();
    ctx.moveTo(0, 382);
    ctx.lineTo(512, 306);
    ctx.lineTo(512, 326);
    ctx.lineTo(0, 402);
    ctx.closePath();
    ctx.fill();

    // Door #67 roundel + sponsor text
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(220, 365, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0b1026';
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = '#0b1026';
    ctx.font = '900 44px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('67', 220, 381);

    ctx.fillStyle = '#ffd000';
    ctx.font = '900 32px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('67LORD', 280, 376);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '800 18px system-ui, sans-serif';
    ctx.fillText('PLANET DUMB TURBO', 282, 402);
  } else if (id === 'lavatrice') {
    // Swirling soap bubbles & electric cyan/white spin cycle livery!
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 74, 512, 102);
    ctx.fillStyle = '#00e5ff';
    ctx.fillRect(0, 114, 512, 22);

    // Side foam waves
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.beginPath();
    ctx.moveTo(0, 365);
    for (let x = 0; x <= 512; x += 32) {
      ctx.lineTo(x, 360 + Math.sin(x * 0.04) * 18);
    }
    ctx.lineTo(512, 512);
    ctx.lineTo(0, 512);
    ctx.closePath();
    ctx.fill();

    // Bubbles
    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 4;
    for (const [bx, by, br] of [[95, 340, 20], [140, 310, 14], [420, 330, 22], [455, 300, 12]]) {
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Washing machine drum logo + sponsor
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 34px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LAVATRICE', 265, 402);
    ctx.fillStyle = '#0284c7';
    ctx.font = '800 18px system-ui, sans-serif';
    ctx.fillText('67LORD SPIN CYCLE', 265, 428);
  } else if (id === 'fridge-war') {
    // Cryo-frost digital camo + Fridge Civil War S2 hazard stripes
    ctx.fillStyle = 'rgba(224, 242, 254, 0.32)';
    for (let i = 0; i < 18; i++) {
      ctx.fillRect((i * 71) % 480, (i * 47) % 460, 68, 34);
    }
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 345, 512, 72);
    ctx.fillStyle = '#39ff14';
    ctx.fillRect(0, 340, 512, 7);
    ctx.fillRect(0, 417, 512, 7);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = '900 30px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FRIDGE CIVIL WAR', 256, 384);
    ctx.fillStyle = '#39ff14';
    ctx.font = '800 17px system-ui, sans-serif';
    ctx.fillText('REBEL BROCCOLI • #67', 256, 408);
  } else if (id === 'banana-thief') {
    // High-voltage Self-Checkout barcode & caution stripes
    ctx.fillStyle = '#111827';
    for (let x = 0; x < 512; x += 28) {
      ctx.fillRect(x, 0, x % 56 === 0 ? 14 : 6, 220);
    }
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 336, 512, 86);
    ctx.fillStyle = '#111827';
    for (let x = -40; x < 560; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 336);
      ctx.lineTo(x + 16, 336);
      ctx.lineTo(x + 2, 354);
      ctx.lineTo(x - 14, 354);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#111827';
    ctx.font = '900 28px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SELF-CHECKOUT', 256, 388);
    ctx.fillStyle = '#dc2626';
    ctx.font = '900 19px system-ui, sans-serif';
    ctx.fillText('ONE BANANA?! • 67LORD', 256, 412);
  } else if (id === 'cyber-67') {
    // Outrun synthwave neon laser grid + magenta/cyan speed lines
    ctx.strokeStyle = 'rgba(255, 42, 157, 0.75)';
    ctx.lineWidth = 3;
    for (let x = 0; x <= 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(9, 13, 35, 0.85)';
    ctx.fillRect(0, 342, 512, 74);
    ctx.fillStyle = '#00f0ff';
    ctx.font = '900 34px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('67 TURBO', 256, 382);
    ctx.fillStyle = '#ff2a9d';
    ctx.font = '800 17px system-ui, sans-serif';
    ctx.fillText('13-HR VOICE MSG TELECOM', 256, 406);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.flipY = false; // Match glTF UV convention (v=0 at top, v=1 at bottom) so text & decals are right-side-up!
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  wrapCache.set(key, tex);
  return tex;
}
