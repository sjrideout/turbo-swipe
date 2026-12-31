import { PlayerInput } from '@turbo-swipe/shared';

type ActionKind = 'jump' | 'boost' | 'combo' | 'roll';

/**
 * Rocket League Sideswipe-inspired mobile touch controls:
 * - Floating dynamic left thumbstick that snaps to touch AND gently follows fast thumb reversals
 * - Live 360° directional aim indicator around the stick ring
 * - Double-tap left side to toggle Air Roll (exact Sideswipe mechanic) + dedicated Air Roll button
 * - Right-side thumb-slide action pad: roll one thumb smoothly between Jump, Boost, Fast Aerial & Air Roll
 * - Zero-stuck-touch safety on blur / visibilitychange + native Backbone/Bluetooth gamepad edge support
 */
export class TouchControls {
  private joystickZone: HTMLElement;
  private joystickBase: HTMLElement;
  private joystickKnob: HTMLElement;
  private joystickArrow: HTMLElement | null;
  private actionCluster: HTMLElement;
  private btnJump: HTMLElement;
  private btnBoost: HTMLElement;
  private btnCombo: HTMLElement;
  private btnRoll: HTMLElement | null;

  // Floating + following left thumbstick state
  private stickPointerId: number | null = null;
  private stickOriginX = 0;
  private stickOriginY = 0;
  private stickZoneRect: DOMRect | null = null;
  private touchMoveX = 0;
  private touchMoveY = 0;
  private readonly stickMaxRadius = 46;
  private readonly stickFollowRadius = 56;

  // Double-tap Air Roll toggle (exact Sideswipe feel!)
  private lastLeftTapMs = 0;
  private airRollTapActive = false;

  // Right-side multi-touch + thumb-slide pointer map (pointerId -> active button kind)
  private rightPointers = new Map<number, ActionKind | null>();
  private jumpPointers = new Set<number>();
  private boostPointers = new Set<number>();
  private comboPointers = new Set<number>();
  private rollPointers = new Set<number>();

  // Keyboard & Gamepad state
  private keys = new Set<string>();
  private pendingJumpPress = false;
  private prevPadJump = false;
  private seq = 0;
  private onFirstGesture?: () => void;
  private hasGestured = false;

  constructor(opts: {
    joystickZone: HTMLElement;
    joystickBase: HTMLElement;
    joystickKnob: HTMLElement;
    joystickArrow?: HTMLElement | null;
    actionCluster: HTMLElement;
    btnJump: HTMLElement;
    btnBoost: HTMLElement;
    btnCombo: HTMLElement;
    btnRoll?: HTMLElement | null;
    onFirstGesture?: () => void;
  }) {
    this.joystickZone = opts.joystickZone;
    this.joystickBase = opts.joystickBase;
    this.joystickKnob = opts.joystickKnob;
    this.joystickArrow = opts.joystickArrow ?? null;
    this.actionCluster = opts.actionCluster;
    this.btnJump = opts.btnJump;
    this.btnBoost = opts.btnBoost;
    this.btnCombo = opts.btnCombo;
    this.btnRoll = opts.btnRoll ?? null;
    this.onFirstGesture = opts.onFirstGesture;

    this.bindTouchJoystick();
    this.bindRightActionCluster();
    this.bindKeyboard();
  }

  private notifyGesture(): void {
    if (!this.hasGestured) {
      this.hasGestured = true;
      this.onFirstGesture?.();
    }
  }

  private hapticTick(ms = 8): void {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(ms);
      } catch {
        // iOS Safari safely ignores navigator.vibrate
      }
    }
  }

  private positionStickBase(originClientX: number, originClientY: number): void {
    const rect = this.stickZoneRect ?? this.joystickZone.getBoundingClientRect();
    const localX = Math.max(66, Math.min(rect.width - 66, originClientX - rect.left));
    const localY = Math.max(66, Math.min(rect.height - 66, originClientY - rect.top));
    this.stickOriginX = rect.left + localX;
    this.stickOriginY = rect.top + localY;
    this.joystickBase.style.left = `${localX - 62}px`;
    this.joystickBase.style.top = `${localY - 62}px`;
    this.joystickBase.style.bottom = 'auto';
  }

  private bindTouchJoystick(): void {
    const zone = this.joystickZone;

    zone.addEventListener('pointerdown', (e) => {
      this.notifyGesture();
      if (this.stickPointerId !== null) return;
      e.preventDefault();
      this.stickPointerId = e.pointerId;
      zone.setPointerCapture(e.pointerId);
      this.stickZoneRect = zone.getBoundingClientRect();

      // Sideswipe double-tap on left joystick triggers Air Roll while held!
      const now = performance.now();
      if (now - this.lastLeftTapMs < 260) {
        this.airRollTapActive = true;
        this.joystickBase.classList.add('air-roll');
        this.hapticTick(12);
      }
      this.lastLeftTapMs = now;

      this.positionStickBase(e.clientX, e.clientY);
      this.joystickBase.classList.add('active');
      this.updateStick(e.clientX, e.clientY);
    });

    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.stickPointerId) return;
      e.preventDefault();
      this.updateStick(e.clientX, e.clientY);
    });

    const releaseStick = (e: PointerEvent) => {
      if (e.pointerId !== this.stickPointerId) return;
      this.resetStickVisuals();
    };

    zone.addEventListener('pointerup', releaseStick);
    zone.addEventListener('pointercancel', releaseStick);
  }

  private resetStickVisuals(): void {
    this.stickPointerId = null;
    this.touchMoveX = 0;
    this.touchMoveY = 0;
    this.airRollTapActive = false;
    this.joystickBase.classList.remove('active', 'air-roll');
    this.joystickKnob.style.transform = 'translate3d(0px, 0px, 0px)';
    if (this.joystickArrow) {
      this.joystickArrow.style.opacity = '0';
    }
  }

  private updateStick(clientX: number, clientY: number): void {
    let dx = clientX - this.stickOriginX;
    let dy = clientY - this.stickOriginY;
    let dist = Math.hypot(dx, dy);

    // Sideswipe dynamic follow: if thumb sweeps past outer ring, pull stick origin behind it!
    if (dist > this.stickFollowRadius && dist > 1) {
      const pull = dist - this.stickFollowRadius;
      const nx = dx / dist;
      const ny = dy / dist;
      this.positionStickBase(this.stickOriginX + nx * pull, this.stickOriginY + ny * pull);
      dx = clientX - this.stickOriginX;
      dy = clientY - this.stickOriginY;
      dist = Math.hypot(dx, dy);
    }

    const clamped = Math.min(this.stickMaxRadius, dist);
    const angle = Math.atan2(dy, dx);
    const kx = dist > 2 ? Math.cos(angle) * clamped : 0;
    const ky = dist > 2 ? Math.sin(angle) * clamped : 0;

    this.joystickKnob.style.transform = `translate3d(${kx.toFixed(1)}px, ${ky.toFixed(1)}px, 0px)`;

    // Smooth deadzone + snappy full-lock response curve
    const rawMag = clamped / this.stickMaxRadius;
    if (rawMag < 0.08) {
      this.touchMoveX = 0;
      this.touchMoveY = 0;
      if (this.joystickArrow) this.joystickArrow.style.opacity = '0';
      return;
    }

    const shapedMag = Math.min(1, Math.pow((rawMag - 0.08) / 0.92, 0.88));
    this.touchMoveX = Math.cos(angle) * shapedMag;
    // Invert Y so pushing thumb UP pitches nose UP (+Y)!
    this.touchMoveY = -Math.sin(angle) * shapedMag;

    if (this.joystickArrow) {
      this.joystickArrow.style.opacity = shapedMag > 0.16 ? '1' : '0';
      this.joystickArrow.style.transform = `rotate(${(angle * 180) / Math.PI}deg)`;
    }
  }

  /**
   * Hit-tests right-thumb buttons with generous circular proximity so rolling a thumb
   * seamlessly between JUMP, BOOST, FAST AERIAL & ROLL feels effortless like Sideswipe!
   */
  private hitTestActionButton(clientX: number, clientY: number): ActionKind | null {
    const candidates: [ActionKind, HTMLElement | null][] = [
      ['boost', this.btnBoost],
      ['jump', this.btnJump],
      ['combo', this.btnCombo],
      ['roll', this.btnRoll],
    ];
    let bestKind: ActionKind | null = null;
    let bestDist = Infinity;

    for (const [kind, el] of candidates) {
      if (!el || el.hidden) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.5;
      const radius = Math.max(r.width, r.height) * 0.58; // forgiving circular touch halo
      const d = Math.hypot(clientX - cx, clientY - cy);
      if (d <= radius && d < bestDist) {
        bestDist = d;
        bestKind = kind;
      }
    }
    return bestKind;
  }

  private setPointerAction(pointerId: number, nextKind: ActionKind | null): void {
    const prevKind = this.rightPointers.get(pointerId) ?? null;
    if (prevKind === nextKind) return;

    if (prevKind === 'jump') this.jumpPointers.delete(pointerId);
    else if (prevKind === 'boost') this.boostPointers.delete(pointerId);
    else if (prevKind === 'combo') this.comboPointers.delete(pointerId);
    else if (prevKind === 'roll') this.rollPointers.delete(pointerId);

    this.rightPointers.set(pointerId, nextKind);

    if (nextKind === 'jump') {
      if (this.jumpPointers.size === 0) {
        this.pendingJumpPress = true;
        this.hapticTick(8);
      }
      this.jumpPointers.add(pointerId);
    } else if (nextKind === 'combo') {
      if (this.comboPointers.size === 0) {
        this.pendingJumpPress = true;
        this.hapticTick(10);
      }
      this.comboPointers.add(pointerId);
    } else if (nextKind === 'boost') {
      if (this.boostPointers.size === 0) this.hapticTick(6);
      this.boostPointers.add(pointerId);
    } else if (nextKind === 'roll') {
      if (this.rollPointers.size === 0) this.hapticTick(6);
      this.rollPointers.add(pointerId);
    }

    this.syncActionButtonClasses();
  }

  private syncActionButtonClasses(): void {
    this.btnJump.classList.toggle('pressed', this.jumpPointers.size > 0);
    this.btnBoost.classList.toggle('pressed', this.boostPointers.size > 0);
    this.btnCombo.classList.toggle('pressed', this.comboPointers.size > 0);
    if (this.btnRoll) {
      this.btnRoll.classList.toggle('pressed', this.rollPointers.size > 0 || this.airRollTapActive);
    }
  }

  private bindRightActionCluster(): void {
    const cluster = this.actionCluster;

    cluster.addEventListener('pointerdown', (e) => {
      this.notifyGesture();
      e.preventDefault();
      try {
        cluster.setPointerCapture(e.pointerId);
      } catch {
        // ignore synthetic events
      }
      const kind = this.hitTestActionButton(e.clientX, e.clientY);
      this.setPointerAction(e.pointerId, kind);
    });

    cluster.addEventListener('pointermove', (e) => {
      if (!this.rightPointers.has(e.pointerId)) return;
      e.preventDefault();
      const kind = this.hitTestActionButton(e.clientX, e.clientY);
      this.setPointerAction(e.pointerId, kind);
    });

    const releaseRight = (e: PointerEvent) => {
      if (!this.rightPointers.has(e.pointerId)) return;
      this.setPointerAction(e.pointerId, null);
      this.rightPointers.delete(e.pointerId);
    };

    cluster.addEventListener('pointerup', releaseRight);
    cluster.addEventListener('pointercancel', releaseRight);
  }

  private clearAllInputs(): void {
    this.keys.clear();
    this.rightPointers.clear();
    this.jumpPointers.clear();
    this.boostPointers.clear();
    this.comboPointers.clear();
    this.rollPointers.clear();
    this.prevPadJump = false;
    this.resetStickVisuals();
    this.syncActionButtonClasses();
  }

  private bindKeyboard(): void {
    const isInputFocused = () => {
      const el = document.activeElement;
      return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA');
    };

    window.addEventListener('keydown', (e) => {
      if (isInputFocused()) return;
      this.notifyGesture();
      const code = e.code;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
        e.preventDefault();
      }
      if (!this.keys.has(code)) {
        if (code === 'Space' || code === 'KeyK' || code === 'KeyZ' || code === 'KeyE' || code === 'KeyL' || code === 'KeyC') {
          this.pendingJumpPress = true;
        }
      }
      this.keys.add(code);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('blur', () => this.clearAllInputs());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.clearAllInputs();
    });
  }

  sample(): PlayerInput {
    // 1. Touch inputs
    let moveX = this.touchMoveX;
    let moveY = this.touchMoveY;
    let jump = this.jumpPointers.size > 0 || this.comboPointers.size > 0;
    let boost = this.boostPointers.size > 0 || this.comboPointers.size > 0;
    let airRoll = this.rollPointers.size > 0 || this.airRollTapActive;

    // 2. Keyboard inputs
    let kx = 0;
    let ky = 0;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) kx -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) kx += 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) ky += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) ky -= 1;
    if (kx !== 0 || ky !== 0) {
      const kl = Math.hypot(kx, ky);
      moveX = kx / kl;
      moveY = ky / kl;
    }

    if (this.keys.has('Space') || this.keys.has('KeyK') || this.keys.has('KeyZ')) jump = true;
    if (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.keys.has('KeyJ') || this.keys.has('KeyX')) boost = true;
    if (this.keys.has('KeyE') || this.keys.has('KeyL') || this.keys.has('KeyC')) {
      jump = true;
      boost = true;
    }
    if (this.keys.has('KeyQ')) airRoll = true;

    // 3. Bluetooth / Backbone One Gamepad support (with proper jump-edge detection!)
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let padJumpDown = false;
    for (const pad of pads) {
      if (!pad) continue;
      const gx = Math.abs(pad.axes[0] ?? 0) > 0.16 ? pad.axes[0] : 0;
      const gy = Math.abs(pad.axes[1] ?? 0) > 0.16 ? -pad.axes[1] : 0;
      if (gx !== 0 || gy !== 0) {
        moveX = gx;
        moveY = gy;
      }
      if (pad.buttons[0]?.pressed) {
        jump = true;
        padJumpDown = true;
      }
      if (pad.buttons[1]?.pressed || pad.buttons[7]?.pressed) boost = true;
      if (pad.buttons[2]?.pressed) {
        jump = true;
        boost = true;
        padJumpDown = true;
      }
      if (pad.buttons[4]?.pressed || pad.buttons[5]?.pressed) airRoll = true;
      break;
    }
    if (padJumpDown && !this.prevPadJump) {
      this.pendingJumpPress = true;
    }
    this.prevPadJump = padJumpDown;

    const jumpPressed = this.pendingJumpPress;
    this.pendingJumpPress = false;

    return {
      moveX,
      moveY,
      jump,
      jumpPressed,
      boost,
      airRoll,
      seq: ++this.seq,
    };
  }
}
