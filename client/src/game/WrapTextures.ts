import * as THREE from 'three';

const wrapCache = new Map<string, THREE.CanvasTexture>();

/**
 * Generates razor-sharp 1024x1024 UV-mapped racing wrap textures featuring 67LORD
 * fake sponsors, stripes, #67 door roundels, and synthwave accents.
 *
 * Exact UV layout (with tex.flipY = false, matching Blender glTF v_gltf = 1 - v_blender):
 *   - TOP HALF    (y = 0..248   in 512 coord space): Roof & Hood racing stripes + #67 hood badge
 *   - BOTTOM HALF (y = 262..506 in 512 coord space): Car side doors!
 *     Safe center door zone between front/rear wheel arches: x = 135..375, y = 300..445!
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
  ctx.scale(2, 2); // Work cleanly in 512x512 logical space rendered at 1024x1024!

  // Base automotive paint fill
  ctx.fillStyle = paintHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vertical metallic gradient sheen
  const sheen = ctx.createLinearGradient(0, 0, 0, 512);
  sheen.addColorStop(0, 'rgba(255,255,255,0.14)');
  sheen.addColorStop(0.5, 'rgba(0,0,0,0.0)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.18)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, 512, 512);

  if (id === '67lord') {
    // --- TOP HALF: Sleek twin center racing stripes along hood & roof ---
    ctx.fillStyle = '#0a0f24';
    ctx.fillRect(0, 86, 512, 76);
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 78, 512, 8);
    ctx.fillRect(0, 162, 512, 8);
    ctx.fillStyle = '#ff2a9d';
    ctx.fillRect(0, 120, 512, 8);

    // --- BOTTOM HALF: Side Door Livery (centered cleanly between wheel arches!) ---
    ctx.fillStyle = '#0a0f24';
    ctx.fillRect(0, 368, 512, 144);
    ctx.fillStyle = '#ff2a9d';
    ctx.fillRect(0, 356, 512, 14);
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 348, 512, 8);

    // Centered #67 roundel + bold 67LORD sponsor on door (tucked cleanly between wheel arches!)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(194, 396, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0a0f24';
    ctx.lineWidth = 4.5;
    ctx.stroke();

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
  } else if (id === 'lavatrice') {
    // --- TOP HALF: Clean crisp spin-cycle center stripe ---
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 80, 512, 88);
    ctx.fillStyle = '#00e5ff';
    ctx.fillRect(0, 112, 512, 24);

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

    // Accent wave line
    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 6;
    ctx.beginPath();
    for (let x = 0; x <= 512; x += 16) {
      const y = 366 + Math.sin(x * 0.045) * 12;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Bubbles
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
  } else if (id === 'fridge-war') {
    // --- TOP HALF: Cryo digital camo + neon green battle stripe ---
    ctx.fillStyle = 'rgba(224, 242, 254, 0.28)';
    for (let i = 0; i < 16; i++) {
      ctx.fillRect((i * 73) % 480, (i * 41) % 210, 56, 26);
    }
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 96, 512, 56);
    ctx.fillStyle = '#39ff14';
    ctx.fillRect(0, 90, 512, 6);
    ctx.fillRect(0, 152, 512, 6);

    // --- BOTTOM HALF: Centered Fridge Civil War door stripe ---
    ctx.fillStyle = 'rgba(224, 242, 254, 0.22)';
    for (let i = 0; i < 12; i++) {
      ctx.fillRect((i * 67) % 470, 275 + ((i * 39) % 180), 50, 24);
    }
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 366, 512, 78);
    ctx.fillStyle = '#39ff14';
    ctx.fillRect(0, 360, 512, 6);
    ctx.fillRect(0, 444, 512, 6);

    ctx.fillStyle = '#f0f9ff';
    ctx.font = '900 24px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FRIDGE CIVIL WAR', 256, 394);
    ctx.fillStyle = '#39ff14';
    ctx.font = '800 14px system-ui, sans-serif';
    ctx.fillText('REBEL BROCCOLI • #67', 256, 420);
  } else if (id === 'banana-thief') {
    // --- TOP HALF: Sleek twin obsidian hood racing stripes with hazard edges ---
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 88, 512, 72);
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(0, 118, 512, 12);

    // --- BOTTOM HALF: High-voltage Self-Checkout door banner + hazard chevron strip ---
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 356, 512, 92);
    ctx.fillStyle = '#ffd000';
    for (let x = -40; x < 560; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 356);
      ctx.lineTo(x + 14, 356);
      ctx.lineTo(x + 2, 370);
      ctx.lineTo(x - 12, 370);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#ffd000';
    ctx.font = '900 24px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SELF-CHECKOUT', 256, 396);
    ctx.fillStyle = '#ff3b30';
    ctx.font = '900 16px system-ui, sans-serif';
    ctx.fillText('ONE BANANA?! • #67', 256, 424);
  } else if (id === 'cyber-67') {
    // --- TOP HALF: Neon laser grid + cyan center stripe ---
    ctx.strokeStyle = 'rgba(255, 42, 157, 0.72)';
    ctx.lineWidth = 2.5;
    for (let x = 0; x <= 512; x += 32) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(9, 13, 35, 0.88)';
    ctx.fillRect(0, 96, 512, 56);
    ctx.fillStyle = '#00f0ff';
    ctx.fillRect(0, 92, 512, 5);
    ctx.fillRect(0, 152, 512, 5);

    // --- BOTTOM HALF: Centered 67 TURBO neon badge ---
    ctx.fillStyle = 'rgba(9, 13, 35, 0.92)';
    ctx.fillRect(0, 362, 512, 82);
    ctx.fillStyle = '#00f0ff';
    ctx.fillRect(0, 358, 512, 5);
    ctx.fillStyle = '#ff2a9d';
    ctx.fillRect(0, 444, 512, 5);

    ctx.fillStyle = '#00f0ff';
    ctx.font = '900 30px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('67 TURBO', 256, 392);
    ctx.fillStyle = '#ff2a9d';
    ctx.font = '800 14px system-ui, sans-serif';
    ctx.fillText('13-HR VOICE MSG', 256, 420);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.flipY = false;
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
