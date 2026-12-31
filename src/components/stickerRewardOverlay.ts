import { sound } from '../audio/soundManager';
import {
  getStickerById,
  getStickerCategoryMeta,
  renderStickerSvg,
  RewardStickerDef,
} from '../data/stickers';
import { getUnlockedStickerCount } from '../storage';
import { REWARD_STICKERS } from '../data/stickers';
import { escapeHtml } from './wordCard';
import { celebration } from './celebrationOverlay';

interface SparkleStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  angle: number;
  vAngle: number;
  color: string;
}

const SPARKLE_COLORS = [
  '#FACC15',
  '#F59E0B',
  '#FB7185',
  '#38BDF8',
  '#34D399',
  '#A78BFA',
  '#F472B6',
];

export interface StickerOverlayCallbacks {
  onOpenStickerBook?: () => void;
  onClosed?: () => void;
}

class StickerRewardOverlayManager {
  private overlayEl: HTMLElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private rafId = 0;
  private resizeHandler: (() => void) | null = null;
  private keyHandler: ((e: KeyboardEvent) => void) | null = null;
  private pendingIds: string[] = [];
  private activeStickers: RewardStickerDef[] = [];
  private currentIndex = 0;
  private batchTimer: number | null = null;
  private callbacks: StickerOverlayCallbacks = {};
  private sparkles: SparkleStar[] = [];
  private lastTime = 0;
  private width = 800;
  private height = 600;

  setCallbacks(callbacks: StickerOverlayCallbacks): void {
    this.callbacks = callbacks;
  }

  isOpen(): boolean {
    return this.overlayEl !== null;
  }

  /**
   * Queue newly unlocked sticker IDs. Multiple IDs triggered within the same
   * game-end tick are automatically batched into a single celebratory popup.
   */
  enqueue(stickerIds: string[]): void {
    const valid = stickerIds.filter((id) => Boolean(getStickerById(id)));
    if (valid.length === 0) return;

    for (const id of valid) {
      if (this.overlayEl) {
        if (!this.activeStickers.some((s) => s.id === id)) {
          const def = getStickerById(id);
          if (def) {
            this.activeStickers.push(def);
            this.renderCard();
          }
        }
      } else if (!this.pendingIds.includes(id)) {
        this.pendingIds.push(id);
      }
    }

    if (this.overlayEl) return;

    if (this.batchTimer !== null) {
      window.clearTimeout(this.batchTimer);
    }
    // Slight 180ms batch window so simultaneous unlocks (e.g. clear + perfect + combo) group cleanly
    this.batchTimer = window.setTimeout(() => {
      this.batchTimer = null;
      this.flushQueue();
    }, 180);
  }

  private flushQueue(): void {
    if (this.pendingIds.length === 0) return;
    if (celebration.isOpen()) {
      celebration.onDismissOnce(() => {
        window.setTimeout(() => this.flushQueue(), 140);
      });
      return;
    }

    const ids = this.pendingIds.splice(0);
    const defs = ids
      .map((id) => getStickerById(id))
      .filter((d): d is RewardStickerDef => Boolean(d));
    if (defs.length === 0) return;

    this.showStickers(defs);
  }

  showStickers(stickers: RewardStickerDef[]): void {
    if (stickers.length === 0) return;
    this.dismiss(true);

    this.activeStickers = [...stickers];
    this.currentIndex = 0;

    const overlay = document.createElement('div');
    overlay.className = 'sticker-reward-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'ごほうびシール獲得');

    overlay.innerHTML = `
      <canvas class="sticker-reward-canvas" aria-hidden="true"></canvas>
      <div class="sticker-reward-card-slot"></div>
    `;

    document.body.appendChild(overlay);
    this.overlayEl = overlay;

    this.renderCard();
    sound.playSfx('sticker');

    overlay.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      const actionEl = target?.closest<HTMLElement>('[data-stk-pop-action]');
      if (actionEl) {
        const action = actionEl.dataset.stkPopAction;
        if (action === 'next') {
          if (this.currentIndex < this.activeStickers.length - 1) {
            this.currentIndex += 1;
            sound.playSfx('sticker');
            this.renderCard();
            this.burstSparkles(this.width * 0.5, this.height * 0.42, 34);
          } else {
            sound.playSfx('tap');
            this.dismiss();
          }
          return;
        }
        if (action === 'select') {
          const idx = Number(actionEl.dataset.index);
          if (Number.isFinite(idx) && idx >= 0 && idx < this.activeStickers.length) {
            this.currentIndex = idx;
            sound.playSfx('sticker');
            this.renderCard();
            this.burstSparkles(this.width * 0.5, this.height * 0.42, 24);
          }
          return;
        }
        if (action === 'open-book') {
          sound.playSfx('tap');
          this.dismiss();
          this.callbacks.onOpenStickerBook?.();
          return;
        }
        if (action === 'close') {
          sound.playSfx('tap');
          this.dismiss();
          return;
        }
      }
      if (target === overlay || target?.classList.contains('sticker-reward-canvas')) {
        sound.playSfx('tap');
        this.dismiss();
      }
    });

    this.keyHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        sound.playSfx('tap');
        this.dismiss();
      } else if (e.key === 'ArrowRight' && this.currentIndex < this.activeStickers.length - 1) {
        this.currentIndex += 1;
        sound.playSfx('sticker');
        this.renderCard();
        this.burstSparkles(this.width * 0.5, this.height * 0.42, 24);
      } else if (e.key === 'ArrowLeft' && this.currentIndex > 0) {
        this.currentIndex -= 1;
        sound.playSfx('tap');
        this.renderCard();
      }
    };
    window.addEventListener('keydown', this.keyHandler);

    this.canvas = overlay.querySelector<HTMLCanvasElement>('.sticker-reward-canvas');
    if (this.canvas) {
      this.setupCanvas();
      this.resizeHandler = () => this.setupCanvas();
      window.addEventListener('resize', this.resizeHandler);
      this.burstSparkles(this.width * 0.5, this.height * 0.42, 46);
      this.lastTime = performance.now();
      const loop = (now: number) => {
        if (!this.overlayEl) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
        this.lastTime = now;
        this.step(dt);
        this.draw();
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }
  }

  private renderCard(): void {
    if (!this.overlayEl) return;
    const slot = this.overlayEl.querySelector<HTMLElement>('.sticker-reward-card-slot');
    if (!slot) return;

    const sticker = this.activeStickers[this.currentIndex];
    if (!sticker) return;
    const cat = getStickerCategoryMeta(sticker.category);
    const totalCount = this.activeStickers.length;
    const hasNext = this.currentIndex < totalCount - 1;
    const unlockedNow = getUnlockedStickerCount();
    const stars = '★'.repeat(sticker.rarity) + '☆'.repeat(3 - sticker.rarity);

    const multiTrayHtml =
      totalCount > 1
        ? `
          <div class="sticker-reward-tray" role="tablist" aria-label="獲得したシール一覧">
            ${this.activeStickers
              .map(
                (s, idx) => `
                  <button
                    type="button"
                    class="sticker-reward-thumb ${idx === this.currentIndex ? 'is-active' : ''}"
                    data-stk-pop-action="select"
                    data-index="${idx}"
                    aria-selected="${idx === this.currentIndex ? 'true' : 'false'}"
                    title="${escapeHtml(s.title)}"
                  >
                    ${renderStickerSvg(s, true, 40)}
                  </button>
                `
              )
              .join('')}
          </div>
        `
        : '';

    slot.innerHTML = `
      <div class="sticker-reward-card" style="--stk-accent:${cat.accent}; --stk-bg:${cat.softBg}">
        <div class="sticker-reward-top-badge">
          <span>✨ ごほうびシール ゲット！ ✨</span>
          ${totalCount > 1 ? `<span class="sticker-reward-counter">${this.currentIndex + 1} / ${totalCount}</span>` : ''}
        </div>

        <div class="sticker-reward-notebook-patch">
          <div class="sticker-reward-burst-ring" aria-hidden="true"></div>
          <div class="sticker-reward-hero-wrap" style="--sticker-tilt:${sticker.tiltDeg}deg">
            ${renderStickerSvg(sticker, true, 132)}
            <span class="sticker-reward-paste-tag">ペタッ！</span>
          </div>
        </div>

        <div class="sticker-reward-meta-row">
          <span class="sticker-reward-cat-pill">${cat.icon} ${escapeHtml(cat.labelJa)}</span>
          <span class="sticker-reward-rarity" aria-label="レア度 ${sticker.rarity}">${stars}</span>
        </div>

        <h2 class="sticker-reward-title">${escapeHtml(sticker.title)}</h2>
        <p class="sticker-reward-comment">${escapeHtml(sticker.comment)}</p>

        <div class="sticker-reward-progress-note">
          📒 ごほうび帳に貼られたよ！（いま <strong>${unlockedNow} / ${REWARD_STICKERS.length}</strong> まい）
        </div>

        ${multiTrayHtml}

        <div class="sticker-reward-actions">
          ${
            hasNext
              ? `<button type="button" class="btn-primary btn-lg" data-stk-pop-action="next">つぎのシールへ ▶</button>`
              : `<button type="button" class="btn-primary btn-lg" data-stk-pop-action="close">やったね！とじる</button>`
          }
          <button type="button" class="btn-secondary" data-stk-pop-action="open-book">📒 ごほうび帳をみる</button>
        </div>
      </div>
    `;
  }

  dismiss(silent = false): void {
    if (this.batchTimer !== null) {
      window.clearTimeout(this.batchTimer);
      this.batchTimer = null;
    }
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (this.resizeHandler) {
      window.removeEventListener('resize', this.resizeHandler);
      this.resizeHandler = null;
    }
    if (this.keyHandler) {
      window.removeEventListener('keydown', this.keyHandler);
      this.keyHandler = null;
    }
    if (this.overlayEl) {
      this.overlayEl.remove();
      this.overlayEl = null;
    }
    this.canvas = null;
    this.ctx = null;
    this.sparkles = [];
    this.activeStickers = [];
    this.currentIndex = 0;
    if (!silent) {
      this.callbacks.onClosed?.();
    }
  }

  private setupCanvas(): void {
    if (!this.canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth || 800;
    this.height = window.innerHeight || 600;
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    const ctx = this.canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx = ctx;
  }

  private burstSparkles(cx: number, cy: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed = 90 + Math.random() * 240;
      this.sparkles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 40,
        size: 4 + Math.random() * 6,
        alpha: 1,
        decay: 0.55 + Math.random() * 0.5,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 7,
        color: SPARKLE_COLORS[i % SPARKLE_COLORS.length],
      });
    }
  }

  private step(dt: number): void {
    for (const s of this.sparkles) {
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= Math.pow(0.32, dt);
      s.vy = s.vy * Math.pow(0.38, dt) + 140 * dt;
      s.angle += s.vAngle * dt;
      s.alpha -= s.decay * dt;
    }
    this.sparkles = this.sparkles.filter((s) => s.alpha > 0.02);
  }

  private draw(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    ctx.clearRect(0, 0, this.width, this.height);

    for (const s of this.sparkles) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      ctx.globalAlpha = Math.max(0, Math.min(1, s.alpha));
      ctx.fillStyle = s.color;
      // 4-point sparkle star
      const r = s.size;
      const inner = r * 0.38;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : inner;
        const a = (Math.PI * i) / 4;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
}

export const stickerRewardOverlay = new StickerRewardOverlayManager();
