// Rules that both lobby servers and the game share. Everything here treats what a player sends as untrusted.
import { BOOST_SWATCHES, CAR_CATALOG, EXPLOSION_CATALOG, WRAP_CATALOG } from './constants.js';
import type { CarCosmetics, PlayerInput, Team } from './types.js';
import { createDefaultCosmetics } from './physics.js';

/** Why the server closed a lobby connection. */
export const CLOSE_REPLACED = 4001; // the same tab connected again
export const CLOSE_FULL = 4002;

/** A player who has said nothing for this long gives up the seat if someone else needs it. */
export const SILENT_SEAT_MS = 90_000;

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/** Six characters: a billion codes, so a saved lobby can't be found by guessing. */
export function generateRoomCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return Array.from(bytes, (b) => CODE_CHARS[b % CODE_CHARS.length]).join('');
}

/** A lobby code from a link, a text box or storage, or null if it can't be one. */
export function cleanLobbyCode(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const code = raw.trim().toUpperCase();
  return /^[A-Z0-9]{2,6}$/.test(code) ? code : null;
}

/** A name safe to show: one line, without invisible or text-direction characters. */
export function cleanName(raw: unknown, fallback: string, max = 16): string {
  if (typeof raw !== 'string') return fallback;
  const text = raw
    .slice(0, 200)
    .replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
  return Array.from(text).slice(0, max).join('').trim() || fallback;
}

/** Only cars, wraps and colors that exist, so nobody can make other players' games load something else. */
export function cleanCosmetics(raw: unknown, team: Team): CarCosmetics {
  const base = createDefaultCosmetics(team);
  if (!raw || typeof raw !== 'object') return base;
  const c = raw as Record<string, unknown>;
  const hex = (v: unknown, fallback: string) => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : fallback);
  return {
    modelId: CAR_CATALOG.find((x) => x.id === c.modelId)?.id ?? base.modelId,
    paintHex: hex(c.paintHex, base.paintHex),
    accentHex: hex(c.accentHex, base.accentHex),
    boostColor: hex(c.boostColor, BOOST_SWATCHES[0].hex),
    wrapId: WRAP_CATALOG.find((x) => x.id === c.wrapId)?.id ?? base.wrapId,
    explosionStyle: EXPLOSION_CATALOG.find((x) => x.id === c.explosionStyle)?.id ?? base.explosionStyle,
  };
}

/**
 * The id other players see. It is worked out from a secret that never leaves the player's own device
 * except to the server, so someone who copies a friend's name still gets a different id.
 */
export async function publicPlayerId(key: unknown): Promise<string | undefined> {
  if (typeof key !== 'string' || !/^[0-9a-f]{32}$/.test(key)) return undefined;
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`turbo-swipe:${key}`));
  return Array.from(new Uint8Array(hash).slice(0, 12), (b) => b.toString(16).padStart(2, '0')).join('');
}

/** What a player says they hold. The others get a copy, so only the known fields pass. */
export function cleanInput(raw: unknown): PlayerInput {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const axis = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(-1, Math.min(1, v)) : 0);
  const input: PlayerInput = {
    moveX: axis(r.moveX),
    moveY: axis(r.moveY),
    jump: !!r.jump,
    jumpPressed: !!r.jumpPressed,
    boost: !!r.boost,
    airRoll: !!r.airRoll,
  };
  if (Number.isSafeInteger(r.seq) && (r.seq as number) >= 0) input.seq = r.seq as number;
  return input;
}
