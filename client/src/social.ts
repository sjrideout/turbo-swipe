// Saved lobbies and known players. They live only on this device: the game has no accounts.
import { cleanLobbyCode, cleanName } from '@turbo-swipe/shared';

export interface SavedLobby {
  code: string;
  name: string;
  mode: '1v1' | '2v2';
  people: string[]; // who was there last time
  usedAt: number;
}

export interface KnownPlayer {
  id: string;
  name: string; // the name they had when you met them, so a later rename can't pose as someone else
  friend: boolean;
  lobby?: string; // a friends-only lobby you both used
  seenAt: number;
}

const MAX_LOBBIES = 20;
const MAX_FRIENDS = 50;
const MAX_RECENT = 6;

function read<T>(key: string, clean: (raw: Record<string, unknown>) => T | null): T[] {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (!Array.isArray(list)) return [];
    return list.map((x) => (x && typeof x === 'object' ? clean(x as Record<string, unknown>) : null)).filter((x) => x !== null);
  } catch {
    return [];
  }
}

function write(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // storage is full or turned off: the game still works, it just won't remember
  }
}

const time = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : 0);

/** Each server gets its own lists and its own secret, so one server can't use what another was told. */
export class SocialStore {
  private suffix: string;

  constructor(server: string) {
    this.suffix = server ? `:${server}` : '';
  }

  /** The secret behind this device's player id. */
  get key(): string {
    const name = `ts_player_key${this.suffix}`;
    let key: string | null = null;
    try {
      key = localStorage.getItem(name);
    } catch {
      // fall through to a one-off key
    }
    if (!key || !/^[0-9a-f]{32}$/.test(key)) {
      key = randomHex();
      write(name, key);
    }
    return key;
  }

  lobbies(): SavedLobby[] {
    return read<SavedLobby>(`ts_lobbies${this.suffix}`, (r) => {
      const code = cleanLobbyCode(r.code);
      if (!code) return null;
      const people = Array.isArray(r.people) ? r.people.map((p) => cleanName(p, '')).filter(Boolean).slice(0, 3) : [];
      return { code, name: cleanName(r.name, `Lobby ${code}`, 32), mode: r.mode === '2v2' ? '2v2' : '1v1', people, usedAt: time(r.usedAt) };
    }).sort((a, b) => b.usedAt - a.usedAt);
  }

  isSaved(code: string): boolean {
    return this.lobbies().some((l) => l.code === code);
  }

  saveLobby(lobby: Omit<SavedLobby, 'usedAt'>): void {
    const old = this.lobbies();
    const people = lobby.people.length ? lobby.people : (old.find((l) => l.code === lobby.code)?.people ?? []);
    const next = [{ ...lobby, people, usedAt: Date.now() }, ...old.filter((l) => l.code !== lobby.code)];
    write(`ts_lobbies${this.suffix}`, JSON.stringify(next.slice(0, MAX_LOBBIES)));
    void navigator.storage?.persist?.().catch(() => {});
  }

  removeLobby(code: string): void {
    write(`ts_lobbies${this.suffix}`, JSON.stringify(this.lobbies().filter((l) => l.code !== code)));
  }

  players(): KnownPlayer[] {
    return read<KnownPlayer>(`ts_players${this.suffix}`, (r) => {
      if (typeof r.id !== 'string' || !/^[0-9a-f]{24}$/.test(r.id)) return null;
      const lobby = cleanLobbyCode(r.lobby) ?? undefined;
      return { id: r.id, name: cleanName(r.name, 'Pilot'), friend: r.friend === true, lobby, seenAt: time(r.seenAt) };
    }).sort((a, b) => b.seenAt - a.seenAt);
  }

  player(id: string): KnownPlayer | undefined {
    return this.players().find((p) => p.id === id);
  }

  private writePlayers(list: KnownPlayer[]): void {
    const sorted = list.sort((a, b) => b.seenAt - a.seenAt);
    const kept = [
      ...sorted.filter((p) => p.friend).slice(0, MAX_FRIENDS),
      ...sorted.filter((p) => !p.friend).slice(0, MAX_RECENT),
    ];
    write(`ts_players${this.suffix}`, JSON.stringify(kept));
  }

  /** Notes that you shared a lobby or a match with someone. Friends keep the name you know them by. */
  sawPlayer(id: string, name: string, lobby?: string): void {
    const all = this.players();
    const old = all.find((p) => p.id === id);
    const next: KnownPlayer = {
      id,
      name: old?.friend ? old.name : name,
      friend: old?.friend ?? false,
      lobby: lobby ?? old?.lobby,
      seenAt: Date.now(),
    };
    this.writePlayers([next, ...all.filter((p) => p.id !== id)]);
  }

  addFriend(id: string): void {
    this.writePlayers(this.players().map((p) => (p.id === id ? { ...p, friend: true } : p)));
    void navigator.storage?.persist?.().catch(() => {});
  }

  setFriendLobby(id: string, lobby: string): void {
    this.writePlayers(this.players().map((p) => (p.id === id ? { ...p, lobby } : p)));
  }

  removePlayer(id: string): void {
    this.writePlayers(this.players().filter((p) => p.id !== id));
  }
}

function randomHex(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
}

/** Tells the server that a returning connection is the same tab, so it gets its seat back. */
export function tabId(): string {
  try {
    let id = sessionStorage.getItem('ts_tab');
    if (!id) sessionStorage.setItem('ts_tab', (id = randomHex()));
    return id;
  } catch {
    return randomHex();
  }
}

/** The lobby in the page address, if there is one. */
export function lobbyFromAddress(): string | null {
  return cleanLobbyCode(new URLSearchParams(location.search).get('lobby'));
}

/** Keeps the address in step with the lobby, so a refresh comes back to it. */
export function setAddressLobby(code: string | null): void {
  history.replaceState(null, '', code ? `?lobby=${code}` : location.pathname);
}

/** The link carries only the code: no names and no server address that a stranger could rewrite. */
export function lobbyLink(code: string): string {
  return `${location.origin}${location.pathname}?lobby=${code}`;
}
