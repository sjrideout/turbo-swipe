import './styles.css';
import {
  BOOST_SWATCHES,
  BotDifficulty,
  CAR_CATALOG,
  CarCosmetics,
  GameEvent,
  LobbyPlayerInfo,
  MatchState,
  PAINT_SWATCHES,
  PHYSICS,
  PlayerInput,
  QUICK_CHATS,
  RoomSummary,
  computeBotInput,
  createCar,
  createDefaultCosmetics,
  createInitialMatchState,
  resetKickoff,
  stepMatch,
} from '@turbo-swipe/shared';
import { Renderer3D } from './game/Renderer3D';
import { TouchControls } from './game/TouchControls';
import { NetClient } from './game/NetClient';
import { SoundEngine } from './audio/SoundEngine';
import { initOfflinePwa } from './offline';

interface AssetManifestCar {
  id: string;
  name: string;
  trisAfter: number;
  reductionPct: number;
}

class TurboSwipeApp {
  private renderer: Renderer3D;
  private controls: TouchControls;
  private sound: SoundEngine;
  private net: NetClient;

  // Player profile & garage cosmetics (persisted in localStorage)
  private playerName = localStorage.getItem('ts_name') || 'ACE PILOT';
  private botDifficulty: BotDifficulty = (localStorage.getItem('ts_diff') as BotDifficulty) || 'pro';
  private cosmetics: CarCosmetics = this.loadCosmetics();
  private manifestMap = new Map<string, AssetManifestCar>();

  // Runtime state
  private appMode: 'home' | 'local' | 'online' = 'home';
  private matchState: MatchState | null = null;
  private localPlayerId: string | null = 'local-p1';
  private accumulator = 0;
  private lastFrameMs = performance.now();
  private fpsSamples = 0;
  private fpsLastCheck = performance.now();
  private bannerTimeout: ReturnType<typeof setTimeout> | null = null;
  private onlineInputTimer = 0;
  private onlineLobbyPlayers: LobbyPlayerInfo[] = [];
  private onlineRoomMode: '1v1' | '2v2' = '1v1';
  private onlineFillBots = true;
  private onlineReady = false;
  private portraitDismissed = false;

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
  private fpsEl = document.getElementById('hud-fps')!;
  private pingEl = document.getElementById('hud-ping')!;
  private centerBanner = document.getElementById('center-banner')!;
  private bannerKicker = document.getElementById('banner-kicker')!;
  private bannerMain = document.getElementById('banner-main')!;
  private bannerSub = document.getElementById('banner-sub')!;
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
      btnJump: document.getElementById('btn-jump')!,
      btnBoost: document.getElementById('btn-boost')!,
      btnCombo: document.getElementById('btn-air-jump-boost')!,
      onFirstGesture: () => this.sound.unlock(),
    });

    const savedServer = localStorage.getItem('ts_server_url') ?? (import.meta.env.VITE_SERVER_URL || '');
    this.net = new NetClient(savedServer, {
      onWelcome: (msg) => {
        this.localPlayerId = msg.playerId;
        this.onlineRoomMode = msg.mode;
        this.onlineFillBots = msg.fillBots;
        this.onlineLobbyPlayers = msg.players;
        this.onlineReady = false;
        this.showActiveLobbyView(msg.roomCode);
        if (msg.state.phase !== 'lobby') {
          this.enterOnlineMatch(msg.state);
        }
      },
      onLobbyUpdate: (msg) => {
        this.onlineLobbyPlayers = msg.players;
        this.onlineRoomMode = msg.mode;
        this.onlineFillBots = msg.fillBots;
        this.renderActiveLobbyPlayers();
      },
      onSnapshot: (state, events) => {
        if (state.phase !== 'lobby' && this.appMode !== 'online') {
          this.enterOnlineMatch(state);
        }
        this.matchState = state;
        if (events.length > 0) {
          this.handleGameEvents(events);
        }
      },
      onQuickChat: (msg) => {
        this.pushChatToast(msg.playerName, msg.text, msg.team);
      },
      onPing: (ms) => {
        this.pingEl.hidden = false;
        this.pingEl.textContent = `${ms} ms`;
      },
      onDisconnect: () => {
        if (this.appMode === 'online') {
          this.returnToHome();
          this.showBanner('DISCONNECTED', 'LOST SERVER LINK', 'Returning to main menu', 2200);
        }
        this.showLobbyBrowserView();
      },
    });

    this.initDialogLightDismissFallback();
    this.bindUi();
    this.renderGarageUi();
    this.renderQuickChats();
    this.loadAssetManifest();
    this.renderer.setMode('showcase', this.cosmetics);
    this.updateOrientationHint();
    window.addEventListener('resize', () => this.updateOrientationHint());
    initOfflinePwa(() => this.appMode === 'home');

    requestAnimationFrame(this.loop);
  }

  private loadCosmetics(): CarCosmetics {
    try {
      const raw = localStorage.getItem('ts_cosmetics');
      if (raw) return JSON.parse(raw) as CarCosmetics;
    } catch {
      // ignore
    }
    return createDefaultCosmetics('blue', 'apex-gt');
  }

  private saveCosmetics(): void {
    localStorage.setItem('ts_cosmetics', JSON.stringify(this.cosmetics));
    this.renderer.updateShowcaseCar(this.cosmetics);
    this.updateHomeCarCaption();
  }

  private async loadAssetManifest(): Promise<void> {
    try {
      const res = await fetch('models/manifest.json');
      if (!res.ok) return;
      const data = (await res.json()) as { cars?: AssetManifestCar[] };
      for (const c of data.cars ?? []) {
        this.manifestMap.set(c.id, c);
      }
      this.updateHomeCarCaption();
      this.renderGarageUi();
    } catch {
      // optional
    }
  }

  private updateHomeCarCaption(): void {
    const info = CAR_CATALOG.find((c) => c.id === this.cosmetics.modelId) ?? CAR_CATALOG[0];
    const stats = this.manifestMap.get(info.id);
    document.getElementById('home-car-badge')!.textContent = info.badge;
    document.getElementById('home-car-name')!.textContent = info.name;
    document.getElementById('home-car-tris')!.textContent = stats
      ? `CC0 Simplified • ${stats.trisAfter.toLocaleString()} tris (-${stats.reductionPct}%)`
      : 'CC0 Simplified • Blender Pipeline';
  }

  /**
   * Modern Web Guidance fallback for <dialog closedby="any"> on Safari
   */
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

  private bindUi(): void {
    const nameInput = document.getElementById('pilot-name-input') as HTMLInputElement;
    nameInput.value = this.playerName;
    nameInput.addEventListener('input', () => {
      this.playerName = nameInput.value.trim().slice(0, 16) || 'ACE PILOT';
      localStorage.setItem('ts_name', this.playerName);
    });

    document.getElementById('btn-dismiss-rotate')!.addEventListener('click', () => {
      this.portraitDismissed = true;
      this.rotateBanner.hidden = true;
    });

    document.getElementById('btn-play-1v1')!.addEventListener('click', () => {
      this.sound.unlock();
      this.startLocalMatch('1v1');
    });

    document.getElementById('btn-play-2v2')!.addEventListener('click', () => {
      this.sound.unlock();
      this.startLocalMatch('2v2');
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
      document.getElementById('lyria-status-text')!.textContent = this.sound.getLyriaStatusLabel();
      this.settingsDialog.showModal();
    });

    document.getElementById('btn-play-online')!.addEventListener('click', () => {
      this.sound.unlock();
      this.lobbyDialog.showModal();
      void this.refreshServerStatus();
    });

    // HUD buttons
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

    document.getElementById('btn-hud-reset')!.addEventListener('click', () => {
      if (this.appMode === 'local' && this.matchState) {
        resetKickoff(this.matchState);
      }
    });

    const audioBtn = document.getElementById('btn-hud-audio')!;
    audioBtn.addEventListener('click', () => {
      const muted = this.sound.toggleMute();
      audioBtn.textContent = muted ? '🔇' : '🔊';
    });

    document.getElementById('btn-quick-chat-toggle')!.addEventListener('click', () => {
      this.quickChatBar.hidden = !this.quickChatBar.hidden;
    });

    // Settings controls
    const musicSlider = document.getElementById('range-music') as HTMLInputElement;
    musicSlider.addEventListener('input', () => this.sound.setMusicVolume(Number(musicSlider.value) / 100));

    const sfxSlider = document.getElementById('range-sfx') as HTMLInputElement;
    sfxSlider.addEventListener('input', () => this.sound.setSfxVolume(Number(sfxSlider.value) / 100));

    for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-gfx]')) {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-gfx]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.renderer.setQuality(btn.dataset.gfx === 'balanced' ? 'balanced' : 'ultra');
      });
    }

    const fastAerialToggle = document.getElementById('toggle-fast-aerial') as HTMLInputElement;
    fastAerialToggle.addEventListener('change', () => {
      document.getElementById('btn-air-jump-boost')!.hidden = !fastAerialToggle.checked;
    });

    // Lobby dialog controls
    const serverInput = document.getElementById('server-url-input') as HTMLInputElement;
    serverInput.value = this.net.getServerUrl();

    const connectServer = () => {
      this.net.setServerUrl(serverInput.value);
      localStorage.setItem('ts_server_url', this.net.getServerUrl());
      void this.refreshServerStatus();
    };
    document.getElementById('btn-refresh-rooms')!.addEventListener('click', connectServer);
    document.getElementById('btn-reload-list')!.addEventListener('click', () => void this.refreshServerStatus());

    document.getElementById('btn-quickmatch-1v1')!.addEventListener('click', () => void this.joinQuickMatch('1v1'));
    document.getElementById('btn-quickmatch-2v2')!.addEventListener('click', () => void this.joinQuickMatch('2v2'));

    document.getElementById('btn-create-room')!.addEventListener('click', async () => {
      try {
        const room = await this.net.createRoom({
          name: `${this.playerName}'s Arena`,
          mode: '1v1',
          isPublic: true,
          fillBots: true,
        });
        this.net.connectRoom(room.code, this.playerName, this.cosmetics, room.mode);
      } catch {
        this.setServerStatus('Could not reach multiplayer server. Start local server or enter Cloud Run / Workers URL.', true);
      }
    });

    document.getElementById('btn-join-code')!.addEventListener('click', () => {
      const codeInput = document.getElementById('room-code-input') as HTMLInputElement;
      const code = codeInput.value.trim().toUpperCase();
      if (code.length >= 2) {
        this.net.connectRoom(code, this.playerName, this.cosmetics, '1v1');
      }
    });

    document.getElementById('btn-leave-room')!.addEventListener('click', () => {
      this.net.disconnect();
      this.showLobbyBrowserView();
      void this.refreshServerStatus();
    });

    document.getElementById('btn-join-blue')!.addEventListener('click', () => this.net.setTeam('blue'));
    document.getElementById('btn-join-orange')!.addEventListener('click', () => this.net.setTeam('orange'));

    document.getElementById('btn-toggle-mode')!.addEventListener('click', () => {
      const next = this.onlineRoomMode === '1v1' ? '2v2' : '1v1';
      this.net.setConfig({ mode: next });
    });

    document.getElementById('btn-toggle-bots')!.addEventListener('click', () => {
      this.net.setConfig({ fillBots: !this.onlineFillBots });
    });

    document.getElementById('btn-lobby-ready')!.addEventListener('click', () => {
      this.onlineReady = !this.onlineReady;
      this.net.setReady(this.onlineReady);
      document.getElementById('btn-lobby-ready')!.textContent = this.onlineReady ? '✓ READY' : 'READY UP';
    });

    document.getElementById('btn-lobby-start')!.addEventListener('click', () => {
      this.net.startMatch();
    });
  }

  private renderGarageUi(): void {
    const carGrid = document.getElementById('garage-car-grid')!;
    carGrid.innerHTML = '';
    for (const car of CAR_CATALOG) {
      const stats = this.manifestMap.get(car.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `car-card ${this.cosmetics.modelId === car.id ? 'active' : ''}`;
      btn.innerHTML = `
        <span class="car-badge">${car.badge}</span>
        <strong>${car.name}</strong>
        <small>${stats ? `${stats.trisAfter} tris (-${stats.reductionPct}%)` : car.desc}</small>
      `;
      btn.addEventListener('click', () => {
        this.cosmetics.modelId = car.id;
        this.saveCosmetics();
        this.renderGarageUi();
      });
      carGrid.appendChild(btn);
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

    for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-diff]')) {
      btn.classList.toggle('active', btn.dataset.diff === this.botDifficulty);
      btn.onclick = () => {
        this.botDifficulty = (btn.dataset.diff as BotDifficulty) || 'pro';
        localStorage.setItem('ts_diff', this.botDifficulty);
        this.renderGarageUi();
      };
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
        if (this.appMode === 'online') {
          this.net.sendQuickChat(phrase);
        } else {
          this.pushChatToast(this.playerName, phrase, 'blue');
        }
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
      this.setServerStatus('Server offline — Run `npm run dev:server` or enter a Cloud Run / Workers URL.', true);
      document.getElementById('public-room-list')!.innerHTML = '<div class="room-item-meta">No server connected.</div>';
      return;
    }
    this.setServerStatus(`Connected (${health.runtime || 'online'}) • ${health.rooms ?? 0} active rooms`);
    try {
      const rooms = await this.net.listRooms();
      this.renderPublicRoomList(rooms);
    } catch {
      document.getElementById('public-room-list')!.innerHTML = '';
    }
  }

  private renderPublicRoomList(rooms: RoomSummary[]): void {
    const container = document.getElementById('public-room-list')!;
    container.innerHTML = '';
    if (rooms.length === 0) {
      container.innerHTML = '<div class="room-item-meta">No open public rooms yet — hit Quick Match or Create Room!</div>';
      return;
    }
    for (const r of rooms) {
      const row = document.createElement('div');
      row.className = 'room-item';
      row.innerHTML = `
        <div>
          <strong>${r.name}</strong> <span class="car-badge">${r.code}</span>
          <div class="room-item-meta">${r.mode.toUpperCase()} • ${r.players}/${r.maxPlayers} players • ${r.phase}</div>
        </div>
      `;
      const joinBtn = document.createElement('button');
      joinBtn.type = 'button';
      joinBtn.className = 'btn btn-primary';
      joinBtn.textContent = 'Join';
      joinBtn.addEventListener('click', () => {
        this.net.connectRoom(r.code, this.playerName, this.cosmetics, r.mode);
      });
      row.appendChild(joinBtn);
      container.appendChild(row);
    }
  }

  private async joinQuickMatch(mode: '1v1' | '2v2'): Promise<void> {
    try {
      const room = await this.net.quickMatch(mode);
      this.net.connectRoom(room.code, this.playerName, this.cosmetics, room.mode);
    } catch {
      this.setServerStatus('Server unreachable — start local server or enter Cloud Run / Workers URL.', true);
    }
  }

  private showActiveLobbyView(code: string): void {
    document.getElementById('lobby-browser-view')!.hidden = true;
    document.getElementById('lobby-room-view')!.hidden = false;
    document.getElementById('active-room-code')!.textContent = code;
    this.renderActiveLobbyPlayers();
  }

  private showLobbyBrowserView(): void {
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
      li.innerHTML = `<span>${p.name}${p.isHost ? ' ★' : ''}</span><span>${p.ready ? '✓ READY' : '...'}</span>`;
      if (p.team === 'blue') blueList.appendChild(li);
      else orangeList.appendChild(li);
    }

    document.getElementById('btn-toggle-mode')!.textContent = this.onlineRoomMode.toUpperCase();
    const botsBtn = document.getElementById('btn-toggle-bots')!;
    botsBtn.textContent = `Bot Fill: ${this.onlineFillBots ? 'ON' : 'OFF'}`;
    botsBtn.classList.toggle('active', this.onlineFillBots);
  }

  private enterOnlineMatch(state: MatchState): void {
    this.lobbyDialog.close();
    this.appMode = 'online';
    this.matchState = state;
    this.homeOverlay.hidden = true;
    this.hudOverlay.hidden = false;
    this.postmatchCard.hidden = true;
    document.getElementById('btn-hud-reset')!.hidden = true;
    this.renderer.setMode('match');
    this.sound.setMood('arena');
  }

  private startLocalMatch(mode: '1v1' | '2v2' | 'freeplay'): void {
    this.net.disconnect();
    this.appMode = 'local';
    this.localPlayerId = 'local-p1';
    const state = createInitialMatchState(mode);

    const playerCar = createCar('local-p1', this.playerName, 'blue', 0, false, { ...this.cosmetics });
    state.cars.push(playerCar);

    if (mode === '1v1') {
      state.cars.push(
        createCar('bot-o1', 'BLAZE AI', 'orange', 0, true, createDefaultCosmetics('orange', 'hyper-viper'), this.botDifficulty)
      );
    } else if (mode === '2v2') {
      state.cars.push(
        createCar('bot-b2', 'WINGMAN AI', 'blue', 1, true, createDefaultCosmetics('blue', 'octane-sedan'), this.botDifficulty)
      );
      state.cars.push(
        createCar('bot-o1', 'STRIKER AI', 'orange', 0, true, createDefaultCosmetics('orange', 'hyper-viper'), this.botDifficulty)
      );
      state.cars.push(
        createCar('bot-o2', 'TITAN AI', 'orange', 1, true, createDefaultCosmetics('orange', 'titan-suv'), this.botDifficulty)
      );
    }

    resetKickoff(state);
    this.matchState = state;
    this.accumulator = 0;

    this.homeOverlay.hidden = true;
    this.hudOverlay.hidden = false;
    this.postmatchCard.hidden = true;
    this.pingEl.hidden = true;
    document.getElementById('btn-hud-reset')!.hidden = mode !== 'freeplay';
    this.renderer.setMode('match');
    this.sound.setMood('arena');

    if (mode !== 'freeplay') {
      this.showBanner('KICKOFF', '3', `${mode.toUpperCase()} • ${this.botDifficulty.toUpperCase()} AI`, 950);
    } else {
      this.showBanner('FREEPLAY', 'GO!', 'Infinite Boost • Practice Aerials & Flip Resets', 1600);
    }
  }

  private returnToHome(): void {
    this.net.disconnect();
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

  private handleGameEvents(events: GameEvent[]): void {
    this.sound.playEvents(events);
    this.renderer.handleEvents(events);

    for (const evt of events) {
      if (evt.type === 'countdown' && evt.value) {
        this.showBanner('GET READY', String(evt.value), '', 850);
      } else if (evt.type === 'kickoff') {
        this.showBanner('', 'GO!', '', 700);
      } else if (evt.type === 'flip_reset' && evt.playerId === this.localPlayerId) {
        this.showBanner('AIR MECHANIC', 'FLIP RESET!', '+35 BOOST', 900);
      } else if (evt.type === 'hit' && evt.playerId === this.localPlayerId && evt.shotType && evt.shotType !== 'normal') {
        const label = evt.shotType === 'gold' ? 'GOLD SHOT!' : evt.shotType === 'purple' ? 'PURPLE SHOT!' : 'POWER SHOT!';
        this.showBanner('', label, '', 700);
      } else if (evt.type === 'goal') {
        const teamName = evt.team === 'blue' ? 'BLUE SCORES!' : 'ORANGE SCORES!';
        this.showBanner(teamName, `${evt.playerName || 'GOAL!'}`, `${evt.power ?? 80} KM/H`, 2500);
      } else if (evt.type === 'overtime') {
        this.showBanner('SUDDEN DEATH', 'OVERTIME!', 'NEXT GOAL WINS', 2200);
      } else if (evt.type === 'match_end') {
        this.showPostMatch();
      }
    }
  }

  private showBanner(kicker: string, main: string, sub: string, durationMs: number): void {
    this.bannerKicker.textContent = kicker;
    this.bannerMain.textContent = main;
    this.bannerSub.textContent = sub;
    this.bannerSub.hidden = !sub;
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
    resEl.textContent = won ? '🏆 VICTORY!' : 'DEFEAT';
    resEl.style.color = won ? '#00d4ff' : '#ff6a00';
    document.getElementById('pm-score')!.textContent = `${this.matchState.scoreBlue} — ${this.matchState.scoreOrange}`;

    const statsEl = document.getElementById('pm-stats')!;
    statsEl.innerHTML = '';
    const sorted = [...this.matchState.cars].sort((a, b) => b.score - a.score);
    for (const c of sorted) {
      const row = document.createElement('div');
      row.className = 'pm-stat-row';
      row.innerHTML = `<span>${c.name} (${c.team.toUpperCase()})</span><span>${c.goals}G • ${c.shots}S • ${c.score} PTS</span>`;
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
    this.scoreBlueEl.textContent = String(this.matchState.scoreBlue);
    this.scoreOrangeEl.textContent = String(this.matchState.scoreOrange);

    if (this.matchState.mode === 'freeplay') {
      this.timerEl.textContent = '∞';
      this.timerEl.classList.remove('overtime');
      this.timerSubEl.textContent = 'FREEPLAY';
    } else {
      const t = Math.max(0, Math.ceil(this.matchState.timeRemaining));
      const m = Math.floor(t / 60);
      const s = t % 60;
      this.timerEl.textContent = `${this.matchState.isOvertime ? '+' : ''}${m}:${s.toString().padStart(2, '0')}`;
      this.timerEl.classList.toggle('overtime', this.matchState.isOvertime);
      this.timerSubEl.textContent = this.matchState.isOvertime ? 'OVERTIME' : this.matchState.mode.toUpperCase();
    }

    const myCar = this.matchState.cars.find((c) => c.id === this.localPlayerId) ?? this.matchState.cars[0];
    if (myCar) {
      const boostPct = Math.round(myCar.boost);
      this.boostValEl.textContent = String(boostPct);
      this.boostFillEl.style.transform = `scaleX(${(myCar.boost / 100).toFixed(3)})`;
      this.flipPillEl.classList.toggle('ready', myCar.hasFlip);
      this.flipPillEl.textContent = myCar.hasFlip ? 'FLIP READY' : 'NO FLIP';
      const spdRatio = Math.min(1, Math.hypot(myCar.vx, myCar.vy) / PHYSICS.MAX_SPEED);
      this.sound.setBoostActive(myCar.isBoosting && this.matchState.phase === 'playing', spdRatio);
    }
  }

  private loop = (now: number): void => {
    const dt = Math.min(0.05, (now - this.lastFrameMs) / 1000);
    this.lastFrameMs = now;

    // Live FPS readout
    this.fpsSamples++;
    if (now - this.fpsLastCheck >= 500) {
      const fps = Math.round((this.fpsSamples * 1000) / (now - this.fpsLastCheck));
      this.fpsEl.textContent = `${fps} FPS`;
      this.fpsSamples = 0;
      this.fpsLastCheck = now;
    }

    if (this.appMode === 'local' && this.matchState) {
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
      }

      this.updateHud();
    } else if (this.appMode === 'online' && this.matchState) {
      const input = this.controls.sample();
      this.onlineInputTimer += dt;
      if (input.jumpPressed || this.onlineInputTimer >= 1 / 60) {
        this.onlineInputTimer = 0;
        this.net.sendInput(input);
      }
      // Subtle client-side dead-reckoning extrapolation between 30Hz snapshots for buttery 120Hz display
      if (this.matchState.phase === 'playing') {
        const extrapDt = Math.min(dt, 0.016);
        this.matchState.ball.x += this.matchState.ball.vx * extrapDt;
        this.matchState.ball.y = Math.max(
          PHYSICS.BALL_RADIUS,
          this.matchState.ball.y + this.matchState.ball.vy * extrapDt
        );
      }
      this.updateHud();
    }

    this.renderer.render(dt, this.matchState, this.localPlayerId);
    requestAnimationFrame(this.loop);
  };
}

new TurboSwipeApp();
