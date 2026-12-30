import { PlayerInput } from '@turbo-swipe/shared';

export class TouchControls {
  private joystickZone: HTMLElement;
  private joystickBase: HTMLElement;
  private joystickKnob: HTMLElement;
  private btnJump: HTMLElement;
  private btnBoost: HTMLElement;
  private btnCombo: HTMLElement;

  // Touch state (pointerId isolated for crisp iPhone multi-touch!)
  private stickPointerId: number | null = null;
  private stickOriginX = 0;
  private stickOriginY = 0;
  private touchMoveX = 0;
  private touchMoveY = 0;
  private readonly stickMaxRadius = 48;

  private jumpPointers = new Set<number>();
  private boostPointers = new Set<number>();
  private comboPointers = new Set<number>();

  // Keyboard state
  private keys = new Set<string>();
  private pendingJumpPress = false;
  private seq = 0;
  private onFirstGesture?: () => void;
  private hasGestured = false;

  constructor(opts: {
    joystickZone: HTMLElement;
    joystickBase: HTMLElement;
    joystickKnob: HTMLElement;
    btnJump: HTMLElement;
    btnBoost: HTMLElement;
    btnCombo: HTMLElement;
    onFirstGesture?: () => void;
  }) {
    this.joystickZone = opts.joystickZone;
    this.joystickBase = opts.joystickBase;
    this.joystickKnob = opts.joystickKnob;
    this.btnJump = opts.btnJump;
    this.btnBoost = opts.btnBoost;
    this.btnCombo = opts.btnCombo;
    this.onFirstGesture = opts.onFirstGesture;

    this.bindTouchJoystick();
    this.bindTouchButton(this.btnJump, this.jumpPointers, true);
    this.bindTouchButton(this.btnBoost, this.boostPointers, false);
    this.bindTouchButton(this.btnCombo, this.comboPointers, true);
    this.bindKeyboard();
  }

  private notifyGesture(): void {
    if (!this.hasGestured) {
      this.hasGestured = true;
      this.onFirstGesture?.();
    }
  }

  private hapticTick(): void {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(10);
      } catch {
        // iOS Safari ignores navigator.vibrate safely
      }
    }
  }

  private bindTouchJoystick(): void {
    const zone = this.joystickZone;

    zone.addEventListener('pointerdown', (e) => {
      this.notifyGesture();
      if (this.stickPointerId !== null) return;
      e.preventDefault();
      this.stickPointerId = e.pointerId;
      zone.setPointerCapture(e.pointerId);

      const rect = zone.getBoundingClientRect();
      this.stickOriginX = e.clientX;
      this.stickOriginY = e.clientY;

      // Floating joystick snaps to where thumb lands inside safe bounds!
      const localX = Math.max(66, Math.min(rect.width - 66, e.clientX - rect.left));
      const localY = Math.max(66, Math.min(rect.height - 66, e.clientY - rect.top));
      this.joystickBase.style.left = `${localX - 62}px`;
      this.joystickBase.style.top = `${localY - 62}px`;
      this.joystickBase.style.bottom = 'auto';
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
      this.stickPointerId = null;
      this.touchMoveX = 0;
      this.touchMoveY = 0;
      this.joystickBase.classList.remove('active');
      this.joystickKnob.style.transform = 'translate3d(0px, 0px, 0px)';
    };

    zone.addEventListener('pointerup', releaseStick);
    zone.addEventListener('pointercancel', releaseStick);
  }

  private updateStick(clientX: number, clientY: number): void {
    const dx = clientX - this.stickOriginX;
    const dy = clientY - this.stickOriginY;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(this.stickMaxRadius, dist);
    const angle = Math.atan2(dy, dx);
    const nx = dist > 2 ? Math.cos(angle) * clamped : 0;
    const ny = dist > 2 ? Math.sin(angle) * clamped : 0;

    this.joystickKnob.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0px)`;
    this.touchMoveX = nx / this.stickMaxRadius;
    // Invert Y so pushing thumb UP produces positive +Y (upward aerial pitch!)
    this.touchMoveY = -ny / this.stickMaxRadius;
  }

  private bindTouchButton(el: HTMLElement, pool: Set<number>, triggersJumpEdge: boolean): void {
    el.addEventListener('pointerdown', (e) => {
      this.notifyGesture();
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      if (pool.size === 0 && triggersJumpEdge) {
        this.pendingJumpPress = true;
        this.hapticTick();
      }
      pool.add(e.pointerId);
      el.classList.add('pressed');
    });

    const up = (e: PointerEvent) => {
      pool.delete(e.pointerId);
      if (pool.size === 0) {
        el.classList.remove('pressed');
      }
    };

    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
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

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.jumpPointers.clear();
      this.boostPointers.clear();
      this.comboPointers.clear();
      this.touchMoveX = 0;
      this.touchMoveY = 0;
    });
  }

  sample(): PlayerInput {
    // 1. Touch inputs
    let moveX = this.touchMoveX;
    let moveY = this.touchMoveY;
    let jump = this.jumpPointers.size > 0 || this.comboPointers.size > 0;
    let boost = this.boostPointers.size > 0 || this.comboPointers.size > 0;
    let airRoll = false;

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

    // 3. Bluetooth / Backbone One Gamepad support (works natively in iPhone Safari!)
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const pad of pads) {
      if (!pad) continue;
      const gx = Math.abs(pad.axes[0] ?? 0) > 0.16 ? pad.axes[0] : 0;
      const gy = Math.abs(pad.axes[1] ?? 0) > 0.16 ? -pad.axes[1] : 0;
      if (gx !== 0 || gy !== 0) {
        moveX = gx;
        moveY = gy;
      }
      if (pad.buttons[0]?.pressed) jump = true; // A / Cross
      if (pad.buttons[1]?.pressed || pad.buttons[7]?.pressed) boost = true; // B / Circle / R2
      if (pad.buttons[2]?.pressed) {
        jump = true;
        boost = true;
      }
      if (pad.buttons[4]?.pressed || pad.buttons[5]?.pressed) airRoll = true;
      break;
    }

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
