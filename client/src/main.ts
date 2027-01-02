import './styles.css';
import {
  BOOST_SWATCHES,
  BOT_NAMES_67LORD,
  BotDifficulty,
  CAR_CATALOG,
  CarCosmetics,
  EXPLOSION_CATALOG,
  ExplosionStyle,
  GameEvent,
  LobbyPlayerInfo,
  MatchState,
  PAINT_SWATCHES,
  PHYSICS,
  PlayerInput,
  QUICK_CHATS,
  RoomSummary,
  WRAP_CATALOG,
  cleanLobbyCode,
  cleanName,
  computeBotInput,
  createCar,
  createDefaultCosmetics,
  createInitialMatchState,
  resetKickoff,
  stepMatch,
} from '@turbo-swipe/shared';
import { Renderer3D } from './game/Renderer3D';
import { TouchControls } from './game/TouchControls';
import { WarmUp } from './game/WarmUp';
import { NetClient } from './game/NetClient';
import { Prediction } from './game/Prediction';
import { SoundEngine } from './audio/SoundEngine';
import { SocialStore, lobbyFromAddress, lobbyLink, setAddressLobby, tabId } from './social';
import { initOfflinePwa } from './offline';

/** How long a bot match waits after the player comes back to the game, in seconds. */
const RESUME_WAIT = 3;

/** What the player chose in Settings. */
interface SavedSettings {
  music: number;
  sfx: number;
  muted: boolean;
  gfx: 'balanced' | 'ultra';
  fastAerial: boolean;
  airRoll: boolean;
}

/** Waits between tries to get back into a lobby, in milliseconds. */
const RETRY_WAITS = [300, 1000, 2000, 4000, 8000];

const OFFLINE_NOTICE = "Can't reach the online server. Check your connection, or play a bot or Freeplay for now.";

const DIFF_LABELS: Record<BotDifficulty, string> = {
  chill: 'Chill Bot',
  rookie: 'Rookie Bot',
  pro: 'Pro Bot',
  allstar: 'All-Star Bot',
};

/** Wins against one bot level, kept on this device. */
interface BotRecord {
  wins: number;
  losses: number;
  streak: number;
  best: number;
}

/** Someone who has played or changed anything before already knows the controls. */
const isNewPlayer = () =>
  !['ts_warmed_up', 'ts_records', 'ts_name', 'ts_cosmetics', 'ts_diff_v2', 'ts_server_url'].some((k) => localStorage.getItem(k) !== null);

class TurboSwipeApp {
  private renderer: Renderer3D;
  private controls: TouchControls;
  private sound: SoundEngine;
  private net: NetClient;
  private social: SocialStore;

  // Player profile & garage cosmetics (persisted in localStorage)
  private playerName = localStorage.getItem('ts_name') || 'ACE PILOT';
  private botDifficulty: BotDifficulty = (localStorage.getItem('ts_diff_v2') as BotDifficulty) || 'chill';
  private cosmetics: CarCosmetics = this.loadCosmetics();

  // Runtime state
  private appMode: 'home' | 'local' | 'online' = 'home';
  private matchState: MatchState | null = null;
  private warmUp: WarmUp | null = null;
  private actionButtons = [...document.querySelectorAll<HTMLElement>('.touch-btn')];
  private actionSpots: { el: HTMLElement; x: number; y: number; r: number; faded: boolean }[] = [];
  private localPlayerId: string | null = 'local-p1';
  private accumulator = 0;
  // Seconds left before a bot match goes on after the player left the game and came back
  private resumeLeft = 0;
  private lastFrameMs = performance.now();
  private bannerTimeout: ReturnType<typeof setTimeout> | null = null;
  private onlineInputTimer = 0;
  private prediction = new Prediction();
  private onlineLobbyPlayers: LobbyPlayerInfo[] = [];
  private onlineRoomMode: '1v1' | '2v2' = '1v1';
  private onlineFillBots = true;
  private onlineReady = false;
  private onlinePublic = false;
  private onlineRoomName = '';
  // The lobby the player means to be in. It outlives a dropped connection, so the game can go back to it.
  private lobby: { code: string; mode: '1v1' | '2v2' } | null = null;
  private lobbyRetries = 0;
  private lobbyRetryTimer: ReturnType<typeof setTimeout> | null = null;
  private portraitDismissed = false;
  // Dirty-checked HUD caches (eliminates 120Hz DOM layout thrash on iPhone Safari!)
  private lastHudBlue = -1;
  private lastHudOrange = -1;
  private lastHudTimer = '';
  private lastHudSub = '';
  private lastHudOt = false;
  private lastHudBoost = -1;
  private lastHudFlip: boolean | null = null;

  // DOM references
  private homeOverlay = document.getElementById('home-overlay')!;
  private hudOverlay = document.getElementById('hud-overlay')!;
  private rotateBanner = document.getElementById('rotate-banner')!;
  private scoreBlueEl = document.getElementById('score-blue')!;
  private scoreOrangeEl = document.getElementById('score-orange')!;
  private timerEl = document.getElementById('match-timer')!;
  private timerSubEl = document.getElementById('match-sub')!;
  private boostFillEl = document.getElementById('boost-bar-fill')!;
  private boostValEl = document.getElementById('boost-value')!;
  private flipPillEl = document.getElementById('flip-pill')!;
  private pingEl = document.getElementById('hud-ping')!;
  private centerBanner = document.getElementById('center-banner')!;
  private bannerKicker = document.getElementById('banner-kicker')!;
  private bannerMain = document.getElementById('banner-main')!;
  private bannerSub = document.getElementById('banner-sub')!;
  private replayBadgeEl = document.getElementById('replay-badge')!;
  private replayScorerEl = document.getElementById('replay-scorer')!;
  private lastReplayActive = false;
  private postmatchCard = document.getElementById('postmatch-card')!;
  private chatFeed = document.getElementById('chat-feed')!;
  private quickChatBar = document.getElementById('quick-chat-bar')!;

  private garageDialog = document.getElementById('garage-dialog') as HTMLDialogElement;
  private lobbyDialog = document.getElementById('lobby-dialog') as HTMLDialogElement;
  private settingsDialog = document.getElementById('settings-dialog') as HTMLDialogElement;

  constructor() {
    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    this.renderer = new Renderer3D(canvas);
    this.sound = new SoundEngine();

    this.controls = new TouchControls({
      joystickZone: document.getElementById('joystick-zone')!,
      joystickBase: document.getElementById('joystick-base')!,
      joystickKnob: document.getElementById('joystick-knob')!,
      joystickArrow: document.getElementById('joystick-arrow'),
      actionCluster: document.getElementById('action-cluster')!,
      btnJump: document.getElementById('btn-jump')!,
      btnBoost: document.getElementById('btn-boost')!,
      btnCombo: document.getElementById('btn-air-jump-boost')!,
      btnRoll: document.getElementById('btn-air-roll'),
      onFirstGesture: () => this.sound.unlock(),
    });

    const savedServer = localStorage.getItem('ts_server_url') ?? (import.meta.env.VITE_SERVER_URL || '');
    this.social = new SocialStore(savedServer.trim().replace(/\/+$/, ''));
    this.net = new NetClient(savedServer, {
      onWelcome: (msg) => {
        this.localPlayerId = msg.playerId;
        this.onlineRoomMode = msg.mode;
        this.onlineFillBots = msg.fillBots;
        this.onlineLobbyPlayers = msg.players;
        this.onlinePublic = msg.isPublic;
        this.onlineRoomName = msg.roomName;
        this.lobby = { code: msg.roomCode, mode: msg.mode };
        this.lobbyRetries = 0;
        setAddressLobby(msg.roomCode);
        this.setLobbyNotice('');
        this.showActiveLobbyView(msg.roomCode);
        const wasPlaying = this.appMode === 'online';
        if (wasPlaying) this.centerBanner.hidden = true;
        if (msg.state.phase === 'finished' ? wasPlaying : msg.state.phase !== 'lobby') {
          this.enterOnlineMatch(msg.state);
          if (msg.state.phase === 'finished') this.showPostMatch();
        } else if (wasPlaying) {
          // Nobody was left to play on, so the server ended the match
          this.backToLobby();
          this.setLobbyNotice('That match ended while you were disconnected.');
        }
      },
      onLobbyUpdate: (msg) => {
        this.onlineLobbyPlayers = msg.players;
        this.onlineRoomMode = msg.mode;
        this.onlineFillBots = msg.fillBots;
        this.onlinePublic = msg.isPublic;
        if (this.lobby) this.lobby.mode = msg.mode;
        this.rememberLobbyPeople();
        this.renderActiveLobbyPlayers();
      },
      onSnapshot: (state, events, inputs) => {
        const isMatch = state.phase !== 'lobby' && state.phase !== 'finished';
        // Either player can start the rematch, so the other one's result card has to go too
        const isRematch = this.appMode === 'online' && this.matchState?.phase === 'finished';
        if (isMatch && (this.appMode !== 'online' || isRematch)) this.enterOnlineMatch(state);
        this.prediction.snapshot(state, inputs, this.localPlayerId ?? '');
        this.matchState = this.prediction.view();
        // Your own jumps were already shown and heard when you pressed the button
        const news = events.filter((e) => !this.prediction.isOwnJump(e));
        if (news.length > 0) this.handleGameEvents(news);
      },
      onQuickChat: (msg) => this.pushChatToast(msg.playerName, msg.text, msg.team),
      onPing: (ms) => {
        this.pingEl.hidden = false;
        this.pingEl.textContent = `${ms} ms`;
      },
      onDisconnect: (reason) => {
        if (reason === 'lost' && this.lobby) {
          this.retryLobby();
        } else if (this.appMode === 'online') {
          this.quitLostMatch();
        } else {
          const text = reason === 'full' ? 'That lobby is full right now.' : 'You opened this lobby in another tab.';
          this.leaveLobby(text, true);
        }
      },
    });

    this.initDialogLightDismissFallback();
    this.bindUi();
    this.bindSettings();
    this.renderGarageUi();
    this.syncDifficultyUi();
    this.updateHomeCarCaption();
    this.renderQuickChats();
    this.updateOrientationHint();
    window.addEventListener('resize', () => {
      this.updateOrientationHint();
      this.measureActionButtons();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.holdMatch();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden || !this.lobby) return;
      if (this.net.isActive) {
        this.net.checkAlive();
      } else {
        this.lobbyRetries = 0;
        this.retryLobby();
      }
    });
    // An update reloads the page, so it waits while the player is in a lobby
    initOfflinePwa(() => this.appMode === 'home' && !this.lobby);

    void this.bootAndStart();
  }

  private async bootAndStart(): Promise<void> {
    const loaderEl = document.getElementById('boot-loader');
    const fillEl = document.getElementById('boot-bar-fill');
    const statusEl = document.getElementById('boot-status');
    const pctEl = document.getElementById('boot-pct');

    const setProgress = (pct: number, label: string) => {
      const clamped = Math.max(5, Math.min(100, Math.round(pct)));
      if (fillEl) fillEl.style.width = `${clamped}%`;
      if (statusEl) statusEl.textContent = label;
      if (pctEl) pctEl.textContent = `${clamped}%`;
    };

    try {
      await Promise.all([
        this.renderer.preloadCoreAssets(this.cosmetics, setProgress),
        this.sound.prefetchCoreAudio(),
      ]);
    } catch {
      this.renderer.setMode('showcase', this.cosmetics);
    }

    setProgress(100, 'Ready!');
    if (loaderEl) {
      loaderEl.classList.add('done');
      setTimeout(() => loaderEl.remove(), 420);
    }

    this.lastFrameMs = performance.now();
    requestAnimationFrame(this.loop);
    this.renderer.startIdleGaragePrefetch(this.cosmetics.modelId);

    const invited = lobbyFromAddress();
    if (invited) {
      this.openLobbyDialog();
      this.joinLobby(invited);
    } else if (location.search.includes('lobby=')) {
      setAddressLobby(null);
    }
  }

  private loadCosmetics(): CarCosmetics {
    try {
      const raw = localStorage.getItem('ts_cosmetics');
      if (raw) {
        const parsed = JSON.parse(raw) as CarCosmetics;
        if (!parsed.wrapId) parsed.wrapId = '67lord';
        return parsed;
      }
    } catch {
      // ignore
    }
    return createDefaultCosmetics('blue', 'apex-gt', '67lord');
  }

  private saveCosmetics(): void {
    localStorage.setItem('ts_cosmetics', JSON.stringify(this.cosmetics));
    this.renderer.updateShowcaseCar(this.cosmetics);
    this.updateHomeCarCaption();
  }

  private setDifficulty(diff: BotDifficulty): void {
    this.botDifficulty = diff;
    localStorage.setItem('ts_diff_v2', diff);
    this.syncDifficultyUi();
  }

  private syncDifficultyUi(): void {
    for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-home-diff]')) {
      btn.classList.toggle('active', btn.dataset.homeDiff === this.botDifficulty);
    }
    for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-diff]')) {
      btn.classList.toggle('active', btn.dataset.diff === this.botDifficulty);
    }
    const sub = document.getElementById('play-1v1-sub');
    const { wins, streak } = this.botRecord();
    const record = streak > 1 ? ` • ${streak} in a row` : wins ? ` • ${wins} ${wins === 1 ? 'win' : 'wins'}` : '';
    if (sub) sub.textContent = `2:00 • ${DIFF_LABELS[this.botDifficulty]}${record}`;
  }

  private allRecords(): Partial<Record<BotDifficulty, BotRecord>> {
    try {
      return JSON.parse(localStorage.getItem('ts_records') || '{}') ?? {};
    } catch {
      return {};
    }
  }

  private botRecord(): BotRecord {
    return { wins: 0, losses: 0, streak: 0, best: 0, ...this.allRecords()[this.botDifficulty] };
  }

  /** Adds a finished bot match to the record and returns the line for the result card. */
  private recordBotMatch(won: boolean): string {
    const r = this.botRecord();
    const isBest = won && r.streak + 1 > r.best && r.best > 0;
    if (won) {
      r.wins++;
      r.streak++;
      r.best = Math.max(r.best, r.streak);
    } else {
      r.losses++;
      r.streak = 0;
    }
    try {
      localStorage.setItem('ts_records', JSON.stringify({ ...this.allRecords(), [this.botDifficulty]: r }));
    } catch {
      // The card still shows this match
    }
    this.syncDifficultyUi();
    const total = `${r.wins} ${r.wins === 1 ? 'win' : 'wins'}, ${r.losses} ${r.losses === 1 ? 'loss' : 'losses'}`;
    const streak = r.streak > 1 ? ` • ${r.streak} in a row${isBest ? ', your best yet' : ''}` : '';
    return `${DIFF_LABELS[this.botDifficulty]}: ${total}${streak}`;
  }

  /** The first match opens with a short warm-up; everyone else goes straight in. */
  private playBots(mode: '1v1' | '2v2'): void {
    if (!isNewPlayer()) return this.startLocalMatch(mode);
    this.startLocalMatch('freeplay');
    this.centerBanner.hidden = true;
    const box = document.getElementById('warmup')!;
    const end = () => {
      localStorage.setItem('ts_warmed_up', '1');
      this.startLocalMatch(mode);
    };
    this.warmUp = new WarmUp((text, step) => {
      document.getElementById('warmup-text')!.textContent = text;
      document.getElementById('warmup-step')!.textContent = step;
    }, end);
    document.getElementById('btn-warmup-skip')!.onclick = end;
    box.hidden = false;
    this.hudOverlay.classList.add('warming-up');
  }

  private endWarmUp(): void {
    this.warmUp = null;
    document.getElementById('warmup')!.hidden = true;
    this.hudOverlay.classList.remove('warming-up');
  }

  private measureActionButtons(): void {
    this.actionSpots = this.actionButtons.map((el) => {
      const r = el.getBoundingClientRect();
      el.classList.remove('faded');
      return { el, x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2, faded: false };
    });
  }

  /** The buttons turn see-through while the player's car or the ball is behind them. */
  private fadeActionButtons(): void {
    if (!this.matchState) return;
    const car = this.matchState.cars.find((c) => c.id === this.localPlayerId);
    const points = [this.matchState.ball, car].flatMap((o) => (o ? [this.renderer.toScreen(o.x, o.y)] : []));
    for (const s of this.actionSpots) {
      const reach = s.r + (s.faded ? 34 : 24); // a little wider on the way out, so it doesn't flicker
      const faded = s.r > 0 && points.some((p) => Math.hypot(p.x - s.x, p.y - s.y) < reach);
      if (faded === s.faded) continue;
      s.faded = faded;
      s.el.classList.toggle('faded', faded);
    }
  }

  private updateHomeCarCaption(): void {
    const info = CAR_CATALOG.find((c) => c.id === this.cosmetics.modelId) ?? CAR_CATALOG[0];
    const wrap = WRAP_CATALOG.find((w) => w.id === (this.cosmetics.wrapId ?? '67lord')) ?? WRAP_CATALOG[0];
    document.getElementById('home-car-badge')!.textContent = info.badge;
    document.getElementById('home-car-name')!.textContent = info.name;
    document.getElementById('home-car-desc')!.textContent = wrap.name;
  }

  private initDialogLightDismissFallback(): void {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent, dialog: HTMLDialogElement) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dialog of document.querySelectorAll<HTMLDialogElement>('dialog[closedby="any"]')) {
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (e) => {
          pressedOutside = outside(e, dialog);
        });
        dialog.addEventListener('pointerup', (e) => {
          if (pressedOutside && outside(e, dialog)) dialog.close();
        });
      }
    }
    for (const btn of document.querySelectorAll('[data-close-dialog]')) {
      btn.addEventListener('click', () => {
        (btn.closest('dialog') as HTMLDialogElement | null)?.close();
      });
    }
  }

  private savedSettings(): Partial<SavedSettings> {
    try {
      return JSON.parse(localStorage.getItem('ts_settings') || '{}') ?? {};
    } catch {
      return {};
    }
  }

  private saveSettings(change: Partial<SavedSettings>): void {
    try {
      localStorage.setItem('ts_settings', JSON.stringify({ ...this.savedSettings(), ...change }));
    } catch {
      // storage is full or blocked, so the choice only lasts for this visit
    }
  }

  /** Connects the Settings controls, and puts them back the way the player left them. */
  private bindSettings(): void {
    const saved = this.savedSettings();

    const slider = (id: string, key: 'music' | 'sfx', apply: (v: number) => void) => {
      const el = document.getElementById(id) as HTMLInputElement;
      const value = saved[key];
      if (typeof value === 'number' && value >= 0 && value <= 100) {
        el.value = String(value);
        apply(value / 100);
      }
      el.addEventListener('input', () => {
        apply(Number(el.value) / 100);
        this.saveSettings({ [key]: Number(el.value) });
      });
    };
    slider('range-music', 'music', (v) => this.sound.setMusicVolume(v));
    slider('range-sfx', 'sfx', (v) => this.sound.setSfxVolume(v));

    if (saved.muted === true) {
      this.sound.setMuted(true);
      document.getElementById('btn-hud-audio')!.textContent = '🔇';
    }

    const setGfx = (gfx: 'balanced' | 'ultra') => {
      for (const b of document.querySelectorAll<HTMLButtonElement>('[data-gfx]')) b.classList.toggle('active', b.dataset.gfx === gfx);
      this.renderer.setQuality(gfx);
    };
    if (saved.gfx === 'balanced') setGfx('balanced');
    for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-gfx]')) {
      btn.addEventListener('click', () => {
        const gfx = btn.dataset.gfx === 'balanced' ? 'balanced' : 'ultra';
        setGfx(gfx);
        this.saveSettings({ gfx });
      });
    }

    const toggle = (id: string, key: 'fastAerial' | 'airRoll', buttonId: string) => {
      const el = document.getElementById(id) as HTMLInputElement;
      const button = document.getElementById(buttonId)!;
      if (saved[key] === false) {
        el.checked = false;
        button.hidden = true;
      }
      el.addEventListener('change', () => {
        button.hidden = !el.checked;
        this.measureActionButtons();
        this.saveSettings({ [key]: el.checked });
      });
    };
    toggle('toggle-fast-aerial', 'fastAerial', 'btn-air-jump-boost');
    toggle('toggle-air-roll', 'airRoll', 'btn-air-roll');
  }

  private bindUi(): void {
    const nameInput = document.getElementById('pilot-name-input') as HTMLInputElement;
    nameInput.value = this.playerName;
    nameInput.addEventListener('input', () => {
      this.playerName = cleanName(nameInput.value, 'ACE PILOT');
      localStorage.setItem('ts_name', this.playerName);
    });

    const lobbyNameInput = document.getElementById('lobby-name-input') as HTMLInputElement;
    lobbyNameInput.addEventListener('change', () => {
      this.playerName = cleanName(lobbyNameInput.value, 'ACE PILOT');
      localStorage.setItem('ts_name', this.playerName);
      nameInput.value = lobbyNameInput.value = this.playerName;
      this.net.rename(this.playerName, this.cosmetics, this.social.key);
    });

    for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-home-diff]')) {
      btn.addEventListener('click', () => {
        this.sound.unlock();
        this.setDifficulty((btn.dataset.homeDiff as BotDifficulty) || 'chill');
      });
    }

    document.getElementById('btn-dismiss-rotate')!.addEventListener('click', () => {
      this.portraitDismissed = true;
      this.rotateBanner.hidden = true;
    });

    document.getElementById('btn-play-1v1')!.addEventListener('click', () => {
      this.sound.unlock();
      this.playBots('1v1');
    });

    document.getElementById('btn-play-2v2')!.addEventListener('click', () => {
      this.sound.unlock();
      this.playBots('2v2');
    });

    document.getElementById('btn-play-freeplay')!.addEventListener('click', () => {
      this.sound.unlock();
      this.startLocalMatch('freeplay');
    });

    document.getElementById('btn-open-garage')!.addEventListener('click', () => {
      this.sound.unlock();
      this.garageDialog.showModal();
    });

    document.getElementById('btn-open-settings')!.addEventListener('click', () => {
      this.sound.unlock();
      this.settingsDialog.showModal();
    });

    document.getElementById('btn-play-online')!.addEventListener('click', () => {
      this.sound.unlock();
      this.openLobbyDialog();
    });

    document.getElementById('btn-hud-menu')!.addEventListener('click', () => this.returnToHome());
    document.getElementById('btn-pm-menu')!.addEventListener('click', () => this.returnToHome());

    document.getElementById('btn-rematch')!.addEventListener('click', () => {
      this.postmatchCard.hidden = true;
      if (this.appMode === 'online') {
        this.net.rematch();
      } else if (this.matchState) {
        this.startLocalMatch(this.matchState.mode);
      }
    });

    document.getElementById('btn-pm-lobby')!.addEventListener('click', () => this.backToLobby());

    document.getElementById('btn-hud-reset')!.addEventListener('click', () => {
      if (this.appMode === 'local' && this.matchState) resetKickoff(this.matchState);
    });

    const audioBtn = document.getElementById('btn-hud-audio')!;
    audioBtn.addEventListener('click', () => {
      const muted = this.sound.toggleMute();
      audioBtn.textContent = muted ? '🔇' : '🔊';
      this.saveSettings({ muted });
    });

    document.getElementById('btn-quick-chat-toggle')!.addEventListener('click', () => {
      this.quickChatBar.hidden = !this.quickChatBar.hidden;
    });

    // Lobby controls
    const serverInput = document.getElementById('server-url-input') as HTMLInputElement;
    serverInput.value = this.net.getServerUrl();

    const connectServer = () => {
      this.net.setServerUrl(serverInput.value);
      localStorage.setItem('ts_server_url', this.net.getServerUrl());
      this.social = new SocialStore(this.net.getServerUrl());
      this.renderSocialLists();
      void this.refreshServerStatus();
    };
    document.getElementById('btn-refresh-rooms')!.addEventListener('click', connectServer);
    document.getElementById('btn-reload-list')!.addEventListener('click', () => void this.refreshServerStatus());

    document.getElementById('btn-quickmatch-1v1')!.addEventListener('click', () => void this.joinQuickMatch('1v1'));
    document.getElementById('btn-quickmatch-2v2')!.addEventListener('click', () => void this.joinQuickMatch('2v2'));

    document.getElementById('btn-create-room')!.addEventListener('click', async () => {
      const room = await this.createLobby(true);
      if (room) this.joinLobby(room.code, room.mode);
    });

    document.getElementById('btn-join-code')!.addEventListener('click', () => {
      const codeInput = document.getElementById('room-code-input') as HTMLInputElement;
      const code = cleanLobbyCode(codeInput.value);
      if (code) this.joinLobby(code);
      else this.setLobbyNotice('Type the code from your friend, like AB23CD.', true);
    });

    document.getElementById('btn-leave-room')!.addEventListener('click', () => {
      this.leaveLobby();
      void this.refreshServerStatus();
    });

    document.getElementById('btn-share-lobby')!.addEventListener('click', () => void this.shareLobby());
    document.getElementById('btn-copy-link')!.addEventListener('click', () => void this.copyLobbyLink());
    document.getElementById('btn-save-lobby')!.addEventListener('click', () => {
      if (!this.lobby) return;
      if (this.social.isSaved(this.lobby.code)) this.social.removeLobby(this.lobby.code);
      else this.saveCurrentLobby();
      this.renderLobbySaveButton();
    });

    document.getElementById('btn-toggle-public')!.addEventListener('click', () => {
      this.net.setConfig({ isPublic: !this.onlinePublic });
    });

    document.getElementById('btn-join-blue')!.addEventListener('click', () => this.net.setTeam('blue'));
    document.getElementById('btn-join-orange')!.addEventListener('click', () => this.net.setTeam('orange'));

    document.getElementById('btn-toggle-mode')!.addEventListener('click', () => {
      this.net.setConfig({ mode: this.onlineRoomMode === '1v1' ? '2v2' : '1v1' });
    });

    document.getElementById('btn-toggle-bots')!.addEventListener('click', () => {
      this.net.setConfig({ fillBots: !this.onlineFillBots });
    });

    document.getElementById('btn-lobby-ready')!.addEventListener('click', () => {
      this.onlineReady = !this.onlineReady;
      this.net.setReady(this.onlineReady);
    });

    document.getElementById('btn-lobby-start')!.addEventListener('click', () => this.net.startMatch());
  }

  private renderGarageUi(): void {
    const carGrid = document.getElementById('garage-car-grid')!;
    carGrid.innerHTML = '';
    for (const car of CAR_CATALOG) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `car-card ${this.cosmetics.modelId === car.id ? 'active' : ''}`;
      btn.innerHTML = `
        <span class="car-badge">${car.badge}</span>
        <strong>${car.name}</strong>
        <small>${car.desc}</small>
      `;
      btn.addEventListener('click', () => {
        this.cosmetics.modelId = car.id;
        this.saveCosmetics();
        this.renderGarageUi();
      });
      carGrid.appendChild(btn);
    }

    const wrapRow = document.getElementById('garage-wrap-row')!;
    wrapRow.innerHTML = '';
    for (const w of WRAP_CATALOG) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `seg-btn ${(this.cosmetics.wrapId ?? '67lord') === w.id ? 'active' : ''}`;
      btn.textContent = w.name;
      btn.title = w.sponsor;
      btn.addEventListener('click', () => {
        this.cosmetics.wrapId = w.id;
        this.saveCosmetics();
        this.renderGarageUi();
      });
      wrapRow.appendChild(btn);
    }

    const paintRow = document.getElementById('garage-paint-row')!;
    paintRow.innerHTML = '';
    for (const sw of PAINT_SWATCHES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `swatch-btn ${this.cosmetics.paintHex.toLowerCase() === sw.hex.toLowerCase() ? 'active' : ''}`;
      btn.style.background = sw.hex;
      btn.setAttribute('aria-label', sw.name);
      btn.title = sw.name;
      btn.addEventListener('click', () => {
        this.cosmetics.paintHex = sw.hex;
        this.saveCosmetics();
        this.renderGarageUi();
      });
      paintRow.appendChild(btn);
    }

    const boostRow = document.getElementById('garage-boost-row')!;
    boostRow.innerHTML = '';
    for (const sw of BOOST_SWATCHES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `swatch-btn ${this.cosmetics.boostColor.toLowerCase() === sw.hex.toLowerCase() ? 'active' : ''}`;
      btn.style.background = sw.hex;
      btn.setAttribute('aria-label', sw.name);
      btn.title = sw.name;
      btn.addEventListener('click', () => {
        this.cosmetics.boostColor = sw.hex;
        this.saveCosmetics();
        this.renderGarageUi();
      });
      boostRow.appendChild(btn);
    }

    const expRow = document.getElementById('garage-explosion-row');
    if (expRow) {
      expRow.innerHTML = '';
      const activeExp = this.cosmetics.explosionStyle || 'cyber67';
      for (const exp of EXPLOSION_CATALOG) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `seg-btn ${activeExp === exp.id ? 'active' : ''}`;
        btn.textContent = exp.name;
        btn.title = exp.desc;
        btn.addEventListener('click', () => {
          this.cosmetics.explosionStyle = exp.id as ExplosionStyle;
          this.saveCosmetics();
          this.renderGarageUi();
          this.renderer.previewGoalExplosion(exp.id);
        });
        expRow.appendChild(btn);
      }
    }

    for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-diff]')) {
      btn.classList.toggle('active', btn.dataset.diff === this.botDifficulty);
      btn.onclick = () => this.setDifficulty((btn.dataset.diff as BotDifficulty) || 'chill');
    }
  }

  private renderQuickChats(): void {
    this.quickChatBar.innerHTML = '';
    for (const phrase of QUICK_CHATS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'qc-btn';
      btn.textContent = phrase;
      btn.addEventListener('click', () => {
        this.quickChatBar.hidden = true;
        if (this.appMode === 'online') this.net.sendQuickChat(phrase);
        else this.pushChatToast(this.playerName, phrase, 'blue');
      });
      this.quickChatBar.appendChild(btn);
    }
  }

  private setServerStatus(text: string, isErr = false): void {
    const el = document.getElementById('server-status')!;
    el.textContent = text;
    el.className = `server-status ${isErr ? 'err' : 'ok'}`;
  }

  private async refreshServerStatus(): Promise<void> {
    const health = await this.net.checkHealth();
    if (!health.ok) {
      this.setServerStatus('Offline', true);
      if (!this.lobby) this.setLobbyNotice(OFFLINE_NOTICE, true);
      document.getElementById('public-room-list')!.innerHTML = '<div class="room-item-meta">No server connected.</div>';
      return;
    }
    if (document.getElementById('lobby-notice')!.textContent === OFFLINE_NOTICE) this.setLobbyNotice('');
    this.setServerStatus('Online');
    try {
      const rooms = await this.net.listRooms();
      this.setServerStatus(`Online • ${rooms.length} open ${rooms.length === 1 ? 'room' : 'rooms'}`);
      this.renderPublicRoomList(rooms);
    } catch {
      document.getElementById('public-room-list')!.innerHTML = '';
    }
  }

  private renderPublicRoomList(rooms: RoomSummary[]): void {
    const container = document.getElementById('public-room-list')!;
    container.innerHTML = '';
    if (rooms.length === 0) {
      container.innerHTML = '<div class="room-item-meta">No open rooms yet — hit Quick Match or Create Room!</div>';
      return;
    }
    for (const r of rooms) {
      const row = document.createElement('div');
      row.className = 'room-item';
      const infoDiv = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = r.name;
      const badge = document.createElement('span');
      badge.className = 'car-badge';
      badge.textContent = r.code;
      const meta = document.createElement('div');
      meta.className = 'room-item-meta';
      meta.textContent = `${r.mode.toUpperCase()} • ${r.players}/${r.maxPlayers} players • ${r.phase}`;
      infoDiv.append(strong, ' ', badge, meta);
      row.appendChild(infoDiv);

      const joinBtn = document.createElement('button');
      joinBtn.type = 'button';
      joinBtn.className = 'btn btn-primary';
      joinBtn.textContent = 'Join';
      joinBtn.addEventListener('click', () => {
        this.joinLobby(r.code, r.mode);
      });
      row.appendChild(joinBtn);
      container.appendChild(row);
    }
  }

  private async joinQuickMatch(mode: '1v1' | '2v2'): Promise<void> {
    try {
      const room = await this.net.quickMatch(mode);
      this.joinLobby(room.code, room.mode);
    } catch {
      this.setLobbyNotice(OFFLINE_NOTICE, true);
    }
  }

  private openLobbyDialog(): void {
    if (!this.lobbyDialog.open) this.lobbyDialog.showModal();
    this.renderSocialLists();
    void this.refreshServerStatus();
  }

  private joinLobby(code: string, mode: '1v1' | '2v2' = '1v1'): void {
    this.lobby = { code, mode };
    this.lobbyRetries = 0;
    this.setLobbyNotice(`Joining lobby ${code}…`);
    this.connectLobby();
  }

  private connectLobby(): void {
    if (this.lobbyRetryTimer) clearTimeout(this.lobbyRetryTimer);
    this.lobbyRetryTimer = null;
    if (!this.lobby) return;
    this.net.connectRoom(this.lobby.code, this.lobby.mode, {
      name: this.playerName,
      cosmetics: this.cosmetics,
      key: this.social.key,
      tab: tabId(),
    });
  }

  /** Sharing opens another app, and phones often cut the connection meanwhile, so the game quietly goes back in. */
  private retryLobby(): void {
    if (!this.lobby || document.hidden) return; // visibilitychange tries again
    const wait = RETRY_WAITS[this.lobbyRetries++];
    if (wait === undefined) {
      if (this.appMode === 'online') return this.quitLostMatch();
      this.leaveLobby(`Could not reach lobby ${this.lobby.code}. Check your connection and try again.`, true);
      return;
    }
    this.setLobbyNotice(`Connecting to lobby ${this.lobby.code}…`);
    if (this.appMode === 'online' && this.postmatchCard.hidden) {
      this.sound.setBoostActive(false);
      this.showBanner('CONNECTION LOST', 'RECONNECTING', 'Getting you back into the match', 20_000);
    }
    if (this.lobbyRetryTimer) clearTimeout(this.lobbyRetryTimer);
    this.lobbyRetryTimer = setTimeout(() => this.connectLobby(), wait);
  }

  private quitLostMatch(): void {
    this.returnToHome();
    this.showBanner('DISCONNECTED', 'LOST CONNECTION', 'Returning to main menu', 2200);
  }

  /** From a finished online match to the lobby, still connected, to change teams or settings. */
  private backToLobby(): void {
    this.showHome();
    this.openLobbyDialog();
  }

  private leaveLobby(notice = '', isErr = false): void {
    if (this.lobbyRetryTimer) clearTimeout(this.lobbyRetryTimer);
    this.lobbyRetryTimer = null;
    this.lobby = null;
    this.onlineLobbyPlayers = [];
    this.net.disconnect();
    setAddressLobby(null);
    this.setLobbyNotice(notice, isErr);
    this.showLobbyBrowserView();
  }

  private async createLobby(isPublic: boolean): Promise<RoomSummary | null> {
    try {
      return await this.net.createRoom({ name: `${this.playerName}'s Arena`, mode: '1v1', isPublic, fillBots: true });
    } catch {
      this.setLobbyNotice(OFFLINE_NOTICE, true);
      return null;
    }
  }

  private async playWithFriend(id: string): Promise<void> {
    const friend = this.social.player(id);
    if (!friend) return;
    let code = friend.lobby;
    if (!code) {
      const room = await this.createLobby(false);
      if (!room) return;
      code = room.code;
      this.social.setFriendLobby(id, code);
    }
    this.joinLobby(code);
  }

  private setLobbyNotice(text: string, isErr = false): void {
    const el = document.getElementById('lobby-notice')!;
    el.textContent = text;
    el.hidden = !text;
    el.classList.toggle('err', isErr);
  }

  private get me(): LobbyPlayerInfo | undefined {
    return this.onlineLobbyPlayers.find((p) => p.id === this.localPlayerId);
  }

  private otherPlayers(): LobbyPlayerInfo[] {
    const me = this.me;
    return this.onlineLobbyPlayers.filter((p) => p.id !== this.localPlayerId && (!p.pid || p.pid !== me?.pid));
  }

  private saveCurrentLobby(): void {
    if (!this.lobby) return;
    const people = this.otherPlayers().map((p) => p.name);
    this.social.saveLobby({ ...this.lobby, name: this.onlineRoomName, people });
  }

  private rememberLobbyPeople(): void {
    if (!this.lobby) return;
    for (const p of this.otherPlayers()) {
      // Players get their permanent id a moment after they connect
      if (p.pid) this.social.sawPlayer(p.pid, p.name, this.onlinePublic ? undefined : this.lobby.code);
    }
    if (this.social.isSaved(this.lobby.code)) this.saveCurrentLobby();
  }

  /** An invited friend needs the seat, so the lobby leaves the public list when its host shares it. */
  private prepareInvite(): string | null {
    if (!this.lobby) return null;
    if (this.me?.isHost && this.onlinePublic) this.net.setConfig({ isPublic: false });
    this.saveCurrentLobby();
    this.renderLobbySaveButton();
    return lobbyLink(this.lobby.code);
  }

  private async shareLobby(): Promise<void> {
    const url = this.prepareInvite();
    if (!url || !this.lobby) return;
    if (!navigator.share) return this.copyLobbyLink();
    try {
      await navigator.share({ title: 'Turbo Swipe', text: `Play Turbo Swipe with me! Lobby ${this.lobby.code}`, url });
    } catch (e) {
      // AbortError means the player closed the share sheet on purpose
      if ((e as Error).name !== 'AbortError') await this.copyLobbyLink();
    }
  }

  private async copyLobbyLink(): Promise<void> {
    const url = this.prepareInvite();
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      this.setLobbyNotice('Link copied. Paste it into a message to your friends.');
    } catch {
      window.prompt('Copy this link and send it to your friends:', url);
    }
  }

  private renderLobbySaveButton(): void {
    const saved = !!this.lobby && this.social.isSaved(this.lobby.code);
    const btn = document.getElementById('btn-save-lobby')!;
    btn.textContent = saved ? '★ Saved' : '☆ Save';
    btn.setAttribute('aria-pressed', String(saved));
  }

  private renderSocialLists(): void {
    const lobbies = this.social.lobbies();
    const players = this.social.players();
    const friends = players.filter((p) => p.friend);
    const recent = players.filter((p) => !p.friend);

    const button = (text: string, className: string, onClick: (btn: HTMLButtonElement) => void, label?: string) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = className;
      btn.textContent = text;
      if (label) btn.setAttribute('aria-label', label);
      btn.addEventListener('click', () => onClick(btn));
      return btn;
    };
    // The first tap asks, the second removes
    const remove = (name: string, action: () => void) =>
      button('✕', 'btn-mini', (btn) => {
        if (btn.dataset.sure) {
          action();
          this.renderSocialLists();
          return;
        }
        btn.dataset.sure = '1';
        btn.textContent = 'Remove?';
        btn.removeAttribute('aria-label');
        setTimeout(() => {
          delete btn.dataset.sure;
          btn.textContent = '✕';
          btn.setAttribute('aria-label', `Remove ${name}`);
        }, 4000);
      }, `Remove ${name}`);
    const row = (title: string, meta: string, actions: HTMLElement[]) => {
      const el = document.createElement('div');
      el.className = 'room-item';
      const info = document.createElement('div');
      info.className = 'room-item-info';
      const strong = document.createElement('strong');
      strong.textContent = title;
      const sub = document.createElement('div');
      sub.className = 'room-item-meta';
      sub.textContent = meta;
      info.append(strong, sub);
      const buttons = document.createElement('div');
      buttons.className = 'room-item-actions';
      buttons.append(...actions);
      el.append(info, buttons);
      return el;
    };
    const day = (t: number) => new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    const fill = (id: string, rows: HTMLElement[]) => {
      document.getElementById(id)!.replaceChildren(...rows);
      document.getElementById(`${id}-section`)!.hidden = rows.length === 0;
    };

    fill('saved-lobby-list', lobbies.map((l) =>
      row(l.name, [l.code, l.mode, l.people.length ? `with ${l.people.join(', ')}` : ''].filter(Boolean).join(' • '), [
        button('Join', 'btn btn-primary', () => this.joinLobby(l.code, l.mode), `Join ${l.name}`),
        remove(l.name, () => this.social.removeLobby(l.code)),
      ])
    ));
    fill('friend-list', friends.map((f) =>
      row(`★ ${f.name}`, `Last played ${day(f.seenAt)}`, [
        button('Play', 'btn btn-primary', () => void this.playWithFriend(f.id), `Play with ${f.name}`),
        remove(f.name, () => this.social.removePlayer(f.id)),
      ])
    ));
    fill('recent-list', recent.map((p) =>
      row(p.name, `Last played ${day(p.seenAt)}`, [
        button('+ Friend', 'btn-mini', () => {
          this.social.addFriend(p.id);
          this.renderSocialLists();
        }, `Add ${p.name} as a friend`),
      ])
    ));
  }

  private showActiveLobbyView(code: string): void {
    document.getElementById('server-bar')!.hidden = true;
    (document.getElementById('lobby-name-input') as HTMLInputElement).value = this.playerName;
    this.renderLobbySaveButton();
    document.getElementById('lobby-browser-view')!.hidden = true;
    document.getElementById('lobby-room-view')!.hidden = false;
    document.getElementById('active-room-code')!.textContent = code;
    this.renderActiveLobbyPlayers();
  }

  private showLobbyBrowserView(): void {
    document.getElementById('server-bar')!.hidden = false;
    this.renderSocialLists();
    document.getElementById('lobby-browser-view')!.hidden = false;
    document.getElementById('lobby-room-view')!.hidden = true;
  }

  private renderActiveLobbyPlayers(): void {
    const blueList = document.getElementById('lobby-blue-list')!;
    const orangeList = document.getElementById('lobby-orange-list')!;
    blueList.innerHTML = '';
    orangeList.innerHTML = '';

    for (const p of this.onlineLobbyPlayers) {
      const li = document.createElement('li');
      const nameSpan = document.createElement('span');
      nameSpan.className = 'player-name';
      nameSpan.textContent = `${p.name}${p.isHost ? ' (host)' : ''}`;
      const stateSpan = document.createElement('span');
      stateSpan.textContent = p.ready ? '✓ READY' : '...';
      li.append(nameSpan);
      const pid = p.pid;
      if (pid && p.id !== this.localPlayerId && pid !== this.me?.pid) {
        const known = this.social.player(pid);
        if (known?.friend) {
          const tag = document.createElement('span');
          tag.className = 'friend-tag';
          tag.textContent = known.name === p.name ? '★ Friend' : `★ You know them as ${known.name}`;
          li.append(tag);
        } else {
          const add = document.createElement('button');
          add.type = 'button';
          add.className = 'btn-mini';
          add.textContent = '+ Friend';
          add.setAttribute('aria-label', `Add ${p.name} as a friend`);
          add.addEventListener('click', () => {
            this.social.addFriend(pid);
            this.renderActiveLobbyPlayers();
          });
          li.append(add);
        }
      }
      li.append(stateSpan);
      if (p.team === 'blue') blueList.appendChild(li);
      else orangeList.appendChild(li);
    }

    document.getElementById('btn-toggle-mode')!.textContent = this.onlineRoomMode.toUpperCase();
    const botsBtn = document.getElementById('btn-toggle-bots')!;
    botsBtn.textContent = `Bots: ${this.onlineFillBots ? 'ON' : 'OFF'}`;
    botsBtn.classList.toggle('active', this.onlineFillBots);
    const publicBtn = document.getElementById('btn-toggle-public')!;
    publicBtn.textContent = this.onlinePublic ? 'Open to all' : 'Friends only';
    publicBtn.classList.toggle('active', !this.onlinePublic);

    const isHost = !!this.me?.isHost;
    for (const id of ['btn-toggle-mode', 'btn-toggle-bots', 'btn-toggle-public', 'btn-lobby-start']) {
      (document.getElementById(id) as HTMLButtonElement).disabled = !isHost;
    }
    this.onlineReady = !!this.me?.ready;
    document.getElementById('btn-lobby-ready')!.textContent = this.onlineReady ? '✓ READY' : 'READY UP';
    document.getElementById('lobby-wait')!.textContent =
      isHost && this.otherPlayers().length === 0 ? 'Nobody else is here yet. Invite a friend, or press START to play a bot now.' : '';
  }

  private enterOnlineMatch(state: MatchState): void {
    this.lobbyDialog.close();
    this.appMode = 'online';
    this.prediction.snapshot(state, undefined, this.localPlayerId ?? '');
    this.matchState = this.prediction.view();
    this.homeOverlay.hidden = true;
    this.hudOverlay.hidden = false;
    this.postmatchCard.hidden = true;
    document.getElementById('btn-hud-reset')!.hidden = true;
    this.measureActionButtons();
    this.renderer.setMode('match');
    this.sound.setMood('arena');
  }

  private startLocalMatch(mode: '1v1' | '2v2' | 'freeplay'): void {
    this.leaveLobby();
    this.endWarmUp();
    this.appMode = 'local';
    this.localPlayerId = 'local-p1';
    const state = createInitialMatchState(mode);

    const playerCar = createCar('local-p1', this.playerName, 'blue', 0, false, { ...this.cosmetics });
    state.cars.push(playerCar);

    if (mode === '1v1') {
      state.cars.push(
        createCar(
          'bot-o1',
          BOT_NAMES_67LORD[0],
          'orange',
          0,
          true,
          createDefaultCosmetics('orange', 'mega-hummer', 'lavatrice'),
          this.botDifficulty
        )
      );
    } else if (mode === '2v2') {
      state.cars.push(
        createCar(
          'bot-b2',
          BOT_NAMES_67LORD[2],
          'blue',
          1,
          true,
          createDefaultCosmetics('blue', 'hex-crawler', 'cyber-67'),
          this.botDifficulty
        )
      );
      state.cars.push(
        createCar(
          'bot-o1',
          BOT_NAMES_67LORD[1],
          'orange',
          0,
          true,
          createDefaultCosmetics('orange', 'mega-hummer', 'fridge-war'),
          this.botDifficulty
        )
      );
      state.cars.push(
        createCar(
          'bot-o2',
          BOT_NAMES_67LORD[3],
          'orange',
          1,
          true,
          createDefaultCosmetics('orange', 'hyper-viper', 'banana-thief'),
          this.botDifficulty
        )
      );
    }

    resetKickoff(state);
    this.matchState = state;
    this.accumulator = 0;
    this.resumeLeft = 0;

    this.homeOverlay.hidden = true;
    this.hudOverlay.hidden = false;
    this.postmatchCard.hidden = true;
    this.pingEl.hidden = true;
    document.getElementById('btn-hud-reset')!.hidden = mode !== 'freeplay';
    this.measureActionButtons();
    this.renderer.setMode('match');
    this.sound.setMood('arena');

    if (mode !== 'freeplay') {
      this.showBanner('KICKOFF', '3', `${mode.toUpperCase()} • ${DIFF_LABELS[this.botDifficulty].toUpperCase()}`, 950);
    } else {
      this.showBanner('FREEPLAY', 'GO!', 'Hold BOOST to Fly • Practice Aerials & Flip Resets', 1600);
    }
  }

  private returnToHome(): void {
    this.leaveLobby();
    this.showHome();
  }

  private showHome(): void {
    this.endWarmUp();
    this.appMode = 'home';
    this.matchState = null;
    this.homeOverlay.hidden = false;
    this.hudOverlay.hidden = true;
    this.postmatchCard.hidden = true;
    this.centerBanner.hidden = true;
    this.sound.setBoostActive(false);
    this.sound.setMood('menu');
    this.renderer.setMode('showcase', this.cosmetics);
  }

  /** The game stands still while it is out of sight. This makes it count down before it goes on. */
  private holdMatch(): void {
    const s = this.matchState;
    if (this.appMode !== 'local' || !s || s.mode === 'freeplay') return;
    if (s.phase === 'playing') {
      this.resumeLeft = RESUME_WAIT;
      this.sound.setBoostActive(false);
    } else if (s.phase === 'countdown' || s.phase === 'overtime_countdown') {
      s.phaseTimer = PHYSICS.COUNTDOWN_TIME;
    }
  }

  private countDownToResume(dt: number): void {
    const before = Math.ceil(this.resumeLeft);
    const first = this.resumeLeft === RESUME_WAIT;
    this.resumeLeft = Math.max(0, this.resumeLeft - dt);
    const left = Math.ceil(this.resumeLeft);
    if (left === 0) {
      this.sound.playEvents([{ type: 'kickoff' }]);
      this.showBanner('', 'GO!', '', 650, true);
    } else if (first || left !== before) {
      this.sound.playEvents([{ type: 'countdown', value: left }]);
      this.showBanner('GET READY', String(left), '', 1100, true);
    }
  }

  private handleGameEvents(events: GameEvent[]): void {
    this.sound.playEvents(events);
    this.renderer.handleEvents(events);

    for (const evt of events) {
      if (evt.type === 'countdown' && evt.value) {
        this.showBanner('GET READY', String(evt.value), '', 850, true);
      } else if (evt.type === 'kickoff') {
        this.showBanner('', 'GO!', '', 650, true);
      } else if (evt.type === 'flip_reset' && evt.playerId === this.localPlayerId) {
        this.showBanner('', 'FLIP RESET!', '+35 BOOST', 800);
      } else if (evt.type === 'callout' && evt.callout) {
        const kicker = evt.playerName ? evt.playerName.toUpperCase() : '';
        const pts = evt.callout === 'EPIC SAVE' ? '+75 PTS' : evt.callout === 'SAVE' ? '+50 PTS' : '+20 PTS';
        this.showBanner(kicker, `${evt.callout}!`, pts, 900);
      } else if (evt.type === 'demo') {
        this.showBanner('DEMOLITION', 'BOOM!', `${evt.playerName || 'PILOT'} ✕ ${evt.victimName || 'RIVAL'}`, 1100);
      } else if (evt.type === 'hit' && evt.playerId === this.localPlayerId && evt.shotType && evt.shotType !== 'normal') {
        const label = evt.shotType === 'gold' ? 'GOLD SHOT!' : evt.shotType === 'purple' ? 'PURPLE SHOT!' : 'POWER SHOT!';
        this.showBanner('', label, '', 650);
      } else if (evt.type === 'goal') {
        const teamName = evt.team === 'blue' ? 'BLUE SCORES!' : 'ORANGE SCORES!';
        const longTag = evt.callout === 'LONG GOAL' ? ' • LONG GOAL!' : '';
        this.showBanner(teamName, `${evt.playerName || 'GOAL!'}`, `${evt.power ?? 80} KM/H${longTag}`, 1500, true);
      } else if (evt.type === 'overtime') {
        this.showBanner('SUDDEN DEATH', 'OVERTIME!', 'NEXT GOAL WINS', 2000, true);
      } else if (evt.type === 'match_end') {
        this.showPostMatch();
      }
    }
  }

  private showBanner(kicker: string, main: string, sub: string, durationMs: number, major = false): void {
    this.bannerKicker.textContent = kicker;
    this.bannerMain.textContent = main;
    this.bannerSub.textContent = sub;
    this.bannerSub.hidden = !sub;
    this.centerBanner.classList.toggle('banner-major', major);
    this.centerBanner.hidden = false;

    if (this.bannerTimeout) clearTimeout(this.bannerTimeout);
    this.bannerTimeout = setTimeout(() => {
      this.centerBanner.hidden = true;
    }, durationMs);
  }

  private showPostMatch(): void {
    if (!this.matchState) return;
    const myCar = this.matchState.cars.find((c) => c.id === this.localPlayerId);
    const myTeam = myCar?.team ?? 'blue';
    const won =
      (myTeam === 'blue' && this.matchState.scoreBlue > this.matchState.scoreOrange) ||
      (myTeam === 'orange' && this.matchState.scoreOrange > this.matchState.scoreBlue);

    const resEl = document.getElementById('pm-result')!;
    resEl.textContent = !myCar ? 'MATCH OVER' : won ? '🏆 VICTORY!' : 'DEFEAT';
    resEl.style.color = won || !myCar ? '#00f0ff' : '#ff6a00';
    document.getElementById('pm-score')!.textContent = `${this.matchState.scoreBlue} — ${this.matchState.scoreOrange}`;

    const recordEl = document.getElementById('pm-record')!;
    recordEl.hidden = this.appMode !== 'local';
    document.getElementById('btn-pm-lobby')!.hidden = this.appMode !== 'online';
    if (this.appMode === 'local') recordEl.textContent = this.recordBotMatch(won);

    const statsEl = document.getElementById('pm-stats')!;
    statsEl.innerHTML = '';
    const sorted = [...this.matchState.cars].sort((a, b) => b.score - a.score);
    for (const c of sorted) {
      const row = document.createElement('div');
      row.className = 'pm-stat-row';
      const left = document.createElement('span');
      left.textContent = `${c.name} (${c.team.toUpperCase()})`;
      const right = document.createElement('span');
      right.textContent = `${c.goals}G • ${c.shots}S • ${c.score} PTS`;
      row.append(left, right);
      statsEl.appendChild(row);
    }

    this.sound.setBoostActive(false);
    this.postmatchCard.hidden = false;
  }

  private pushChatToast(sender: string, text: string, team: 'blue' | 'orange'): void {
    const div = document.createElement('div');
    div.className = `chat-msg ${team}`;
    div.textContent = `${sender}: ${text}`;
    this.chatFeed.appendChild(div);
    setTimeout(() => div.remove(), 4000);
  }

  private updateOrientationHint(): void {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const isPortrait = window.innerHeight > window.innerWidth * 1.05;
    this.rotateBanner.hidden = !(isCoarse && isPortrait && !this.portraitDismissed);
  }

  private updateHud(): void {
    if (!this.matchState) return;
    if (this.matchState.scoreBlue !== this.lastHudBlue) {
      this.lastHudBlue = this.matchState.scoreBlue;
      this.scoreBlueEl.textContent = String(this.matchState.scoreBlue);
    }
    if (this.matchState.scoreOrange !== this.lastHudOrange) {
      this.lastHudOrange = this.matchState.scoreOrange;
      this.scoreOrangeEl.textContent = String(this.matchState.scoreOrange);
    }

    let timerStr = '∞';
    let subStr = this.warmUp ? 'WARM-UP' : 'FREEPLAY';
    let isOt = false;
    if (this.matchState.mode !== 'freeplay') {
      const t = Math.max(0, Math.ceil(this.matchState.timeRemaining));
      const m = Math.floor(t / 60);
      const s = t % 60;
      isOt = this.matchState.isOvertime;
      timerStr = `${isOt ? '+' : ''}${m}:${s.toString().padStart(2, '0')}`;
      subStr = isOt ? 'OVERTIME' : this.matchState.mode.toUpperCase();
    }
    if (timerStr !== this.lastHudTimer) {
      this.lastHudTimer = timerStr;
      this.timerEl.textContent = timerStr;
    }
    if (isOt !== this.lastHudOt) {
      this.lastHudOt = isOt;
      this.timerEl.classList.toggle('overtime', isOt);
    }
    if (subStr !== this.lastHudSub) {
      this.lastHudSub = subStr;
      this.timerSubEl.textContent = subStr;
    }

    const myCar = this.matchState.cars.find((c) => c.id === this.localPlayerId) ?? this.matchState.cars[0];
    if (myCar) {
      const boostInt = Math.round(myCar.boost);
      if (boostInt !== this.lastHudBoost) {
        this.lastHudBoost = boostInt;
        this.boostValEl.textContent = String(boostInt);
        this.boostFillEl.style.transform = `scaleX(${(myCar.boost / 100).toFixed(3)})`;
      }
      if (myCar.hasFlip !== this.lastHudFlip) {
        this.lastHudFlip = myCar.hasFlip;
        this.flipPillEl.classList.toggle('ready', myCar.hasFlip);
        this.flipPillEl.textContent = myCar.hasFlip ? 'FLIP READY' : 'NO FLIP';
      }
      const spdRatio = Math.min(1, Math.hypot(myCar.vx, myCar.vy) / PHYSICS.MAX_SPEED);
      this.sound.setBoostActive(myCar.isBoosting && this.matchState.phase === 'playing', spdRatio);
    }

    const rep = this.renderer.isInReplay();
    if (rep.active !== this.lastReplayActive) {
      this.lastReplayActive = rep.active;
      this.replayBadgeEl.hidden = !rep.active;
      if (rep.active) this.replayScorerEl.textContent = rep.scorer ? `• ${rep.scorer}` : '';
    }
  }

  private loop = (now: number): void => {
    const dt = Math.min(0.05, (now - this.lastFrameMs) / 1000);
    this.lastFrameMs = now;

    const held = this.appMode === 'local' && this.resumeLeft > 0;
    if (held) {
      this.controls.sample(); // drops a jump tapped during the countdown
      this.countDownToResume(dt);
    } else if (this.appMode === 'local' && this.matchState) {
      const input = this.controls.sample();
      let pendingJump = input.jumpPressed;
      this.accumulator += dt;

      while (this.accumulator >= PHYSICS.FIXED_DT) {
        this.accumulator -= PHYSICS.FIXED_DT;
        const inputs: Record<string, PlayerInput> = {
          'local-p1': { ...input, jumpPressed: pendingJump },
        };
        pendingJump = false;
        for (const car of this.matchState.cars) {
          if (car.isBot) inputs[car.id] = computeBotInput(this.matchState, car);
        }
        const evts = stepMatch(this.matchState, inputs, PHYSICS.FIXED_DT);
        if (evts.length > 0) this.handleGameEvents(evts);
        const car = this.matchState.cars[0];
        this.warmUp?.update(PHYSICS.FIXED_DT, car, inputs[car.id], evts);
      }

      this.updateHud();
    } else if (this.appMode === 'online' && this.matchState) {
      const input = this.controls.sample();
      this.onlineInputTimer += dt;
      // Without a connection nothing corrects the guess, and everything would drift away
      if (this.net.playerId) {
        // At most 60 messages a second on fast screens, a little under the time of one frame at 60
        if (input.jumpPressed || this.onlineInputTimer >= 0.012) {
          this.onlineInputTimer = 0;
          this.net.sendInput(this.prediction.input(input));
        }
        const jumps = this.prediction.step(dt);
        if (jumps.length > 0) this.handleGameEvents(jumps);
        this.matchState = this.prediction.view();
      }
      this.updateHud();
    }

    this.renderer.render(dt, this.matchState, this.localPlayerId, held);
    this.fadeActionButtons();
    requestAnimationFrame(this.loop);
  };
}

new TurboSwipeApp();
