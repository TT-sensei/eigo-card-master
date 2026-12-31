import { sound } from '../audio/soundManager';
import { escapeHtml } from './wordCard';

export interface CelebrationOptions {
  title: string;
  subtitle: string;
  badgeText?: string;
  stats?: { label: string; value: string }[];
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
  onClose?: () => void;
}

interface FireworkRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  exploded: boolean;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  gravity: number;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  angle: number;
  vAngle: number;
  color: string;
}

const FIREWORK_COLORS = [
  '#F59E0B',
  '#EF4444',
  '#3B82F6',
  '#10B981',
  '#EC4899',
  '#8B5CF6',
  '#FACC15',
  '#06B6D4',
];

const TROPHY_SVG = `
<svg class="celebration-trophy-svg" viewBox="0 0 140 140" width="124" height="124" aria-hidden="true">
  <defs>
    <linearGradient id="trophyGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="45%" stop-color="#FACC15"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <linearGradient id="trophyShine" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="trophyBase" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#92400E"/>
      <stop offset="50%" stop-color="#B45309"/>
      <stop offset="100%" stop-color="#78350F"/>
    </linearGradient>
  </defs>
  <!-- Background glow -->
  <circle cx="70" cy="68" r="56" fill="#FEF3C7" opacity="0.72"/>
  <!-- Handles -->
  <path d="M38 36 C18 36, 18 68, 42 70" fill="none" stroke="#EAB308" stroke-width="8" stroke-linecap="round"/>
  <path d="M102 36 C122 36, 122 68, 98 70" fill="none" stroke="#EAB308" stroke-width="8" stroke-linecap="round"/>
  <!-- Cup body -->
  <path d="M36 28 H104 L97 72 C95 86, 84 95, 70 95 C56 95, 45 86, 43 72 Z" fill="url(#trophyGold)" stroke="#B45309" stroke-width="3" stroke-linejoin="round"/>
  <!-- Cup rim -->
  <rect x="33" y="23" width="74" height="9" rx="4.5" fill="#FDE047" stroke="#B45309" stroke-width="2.5"/>
  <!-- Gloss highlight -->
  <path d="M46 36 H57 L54 74 C53 81, 56 85, 59 87 C51 85, 47 79, 46 71 Z" fill="url(#trophyShine)"/>
  <!-- Star emblem on cup -->
  <polygon points="70,42 74.5,52 85,53.2 77,60.4 79.3,70.8 70,65.5 60.7,70.8 63,60.4 55,53.2 65.5,52" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8" stroke-linejoin="round"/>
  <!-- Stem -->
  <rect x="63" y="94" width="14" height="16" rx="3" fill="url(#trophyGold)" stroke="#B45309" stroke-width="2.5"/>
  <!-- Pedestal -->
  <rect x="44" y="109" width="52" height="14" rx="5" fill="url(#trophyBase)" stroke="#78350F" stroke-width="2.5"/>
  <rect x="54" y="113" width="32" height="6" rx="2.5" fill="#FDE68A"/>
  <!-- Sparkle stars -->
  <g fill="#F59E0B">
    <path d="M22 20 L24 25 L29 27 L24 29 L22 34 L20 29 L15 27 L20 25 Z"/>
    <path d="M118 22 L119.8 26.2 L124 28 L119.8 29.8 L118 34 L116.2 29.8 L112 28 L116.2 26.2 Z"/>
    <path d="M114 88 L115.5 91.5 L119 93 L115.5 94.5 L114 98 L112.5 94.5 L109 93 L112.5 91.5 Z"/>
  </g>
</svg>
`;

class CelebrationManager {
  private overlayEl: HTMLElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private rafId = 0;
  private resizeHandler: (() => void) | null = null;
  private keyHandler: ((e: KeyboardEvent) => void) | null = null;
  private rockets: FireworkRocket[] = [];
  private sparks: SparkParticle[] = [];
  private confetti: ConfettiPiece[] = [];
  private spawnTimer = 0;
  private lastTime = 0;
  private width = 800;
  private height = 600;
  private dismissListeners: (() => void)[] = [];

  isOpen(): boolean {
    return this.overlayEl !== null;
  }

  onDismissOnce(cb: () => void): void {
    if (!this.overlayEl) {
      cb();
      return;
    }
    this.dismissListeners.push(cb);
  }

  show(opts: CelebrationOptions): void {
    this.dismiss(true);

    const overlay = document.createElement('div');
    overlay.className = 'celebration-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', opts.title);

    const statsHtml =
      opts.stats && opts.stats.length > 0
        ? `<div class="celebration-stats">
            ${opts.stats
              .map(
                (s) => `
              <div class="celebration-stat-chip">
                <span>${escapeHtml(s.label)}</span>
                <strong>${escapeHtml(s.value)}</strong>
              </div>`
              )
              .join('')}
          </div>`
        : '';

    overlay.innerHTML = `
      <canvas class="celebration-canvas" aria-hidden="true"></canvas>
      <div class="celebration-card">
        <div class="celebration-badge">${escapeHtml(opts.badgeText || '★ PERFECT CLEAR ★')}</div>
        <div class="celebration-trophy-wrap">${TROPHY_SVG}</div>
        <h2 class="celebration-title">${escapeHtml(opts.title)}</h2>
        <p class="celebration-subtitle">${escapeHtml(opts.subtitle)}</p>
        ${statsHtml}
        <div class="celebration-actions">
          ${
            opts.primaryLabel
              ? `<button type="button" class="btn-primary btn-lg" data-cel-action="primary">${escapeHtml(opts.primaryLabel)}</button>`
              : ''
          }
          <button type="button" class="${opts.primaryLabel ? 'btn-secondary' : 'btn-primary btn-lg'}" data-cel-action="close">${escapeHtml(opts.secondaryLabel || 'とじる')}</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    this.overlayEl = overlay;

    // Play celebratory fanfare
    sound.playSfx('fanfare');

    // Bind button clicks
    overlay.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest<HTMLElement>('[data-cel-action]');
      if (btn) {
        const action = btn.dataset.celAction;
        sound.playSfx('tap');
        this.dismiss();
        if (action === 'primary') {
          opts.onPrimary?.();
        } else {
          opts.onSecondary?.();
          opts.onClose?.();
        }
        return;
      }
      if (target === overlay || target?.classList.contains('celebration-canvas')) {
        sound.playSfx('tap');
        this.dismiss();
        opts.onClose?.();
      }
    });

    this.keyHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        this.dismiss();
        opts.onClose?.();
      }
    };
    window.addEventListener('keydown', this.keyHandler);

    // Setup fireworks + confetti canvas
    this.canvas = overlay.querySelector<HTMLCanvasElement>('.celebration-canvas');
    if (this.canvas) {
      this.setupCanvas();
      this.resizeHandler = () => this.setupCanvas();
      window.addEventListener('resize', this.resizeHandler);
      this.seedInitialBurst();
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

  dismiss(silent = false): void {
    const wasOpen = this.overlayEl !== null;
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
    this.rockets = [];
    this.sparks = [];
    this.confetti = [];
    if (wasOpen && !silent && this.dismissListeners.length > 0) {
      const listeners = this.dismissListeners.splice(0);
      listeners.forEach((cb) => {
        try {
          cb();
        } catch {
          // Ignore listener errors
        }
      });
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

  private seedInitialBurst(): void {
    this.rockets = [];
    this.sparks = [];
    this.confetti = [];
    this.spawnTimer = 0.25;

    // Immediate celebratory bursts on left and right
    this.explodeAt(this.width * 0.22, this.height * 0.28);
    this.explodeAt(this.width * 0.78, this.height * 0.26);
    this.explodeAt(this.width * 0.5, this.height * 0.18);

    // Seed colorful confetti across the top
    const confettiCount = Math.min(70, Math.max(36, Math.round(this.width / 16)));
    for (let i = 0; i < confettiCount; i++) {
      this.confetti.push({
        x: Math.random() * this.width,
        y: -Math.random() * this.height * 0.6,
        vx: (Math.random() - 0.5) * 65,
        vy: 85 + Math.random() * 110,
        w: 7 + Math.random() * 6,
        h: 4 + Math.random() * 4,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 8,
        color: FIREWORK_COLORS[i % FIREWORK_COLORS.length],
      });
    }
  }

  private launchRocket(): void {
    const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
    const x = this.width * (0.14 + Math.random() * 0.72);
    const targetY = this.height * (0.16 + Math.random() * 0.34);
    this.rockets.push({
      x,
      y: this.height + 10,
      vx: (Math.random() - 0.5) * 40,
      vy: -(480 + Math.random() * 180),
      targetY,
      color,
      exploded: false,
    });
  }

  private explodeAt(x: number, y: number, primaryColor?: string): void {
    const color1 = primaryColor || FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
    const color2 = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
    const count = 34;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
      const speed = 70 + Math.random() * 190;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.7 + Math.random() * 0.65,
        size: 2.6 + Math.random() * 2.8,
        color: i % 3 === 0 ? color2 : color1,
        gravity: 165,
      });
    }
  }

  private step(dt: number): void {
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0 && this.rockets.length < 4) {
      this.launchRocket();
      this.spawnTimer = 0.5 + Math.random() * 0.55;
    }

    for (const r of this.rockets) {
      r.x += r.vx * dt;
      r.y += r.vy * dt;
      r.vy += 120 * dt;
      if (r.y <= r.targetY || r.vy >= -40) {
        r.exploded = true;
        this.explodeAt(r.x, r.y, r.color);
      }
    }
    this.rockets = this.rockets.filter((r) => !r.exploded);

    for (const s of this.sparks) {
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= Math.pow(0.28, dt);
      s.vy = s.vy * Math.pow(0.28, dt) + s.gravity * dt;
      s.alpha -= s.decay * dt;
    }
    this.sparks = this.sparks.filter((s) => s.alpha > 0.02);

    for (const c of this.confetti) {
      c.x += c.vx * dt + Math.sin(c.angle * 0.7) * 18 * dt;
      c.y += c.vy * dt;
      c.angle += c.vAngle * dt;
      if (c.y > this.height + 20) {
        c.y = -15;
        c.x = Math.random() * this.width;
      }
    }
  }

  private draw(): void {
    const ctx = this.ctx;
    if (!ctx) return;

    ctx.clearRect(0, 0, this.width, this.height);

    // Draw rising firework rockets
    for (const r of this.rockets) {
      ctx.save();
      ctx.fillStyle = r.color;
      ctx.beginPath();
      ctx.arc(r.x, r.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Draw firework sparks
    for (const s of this.sparks) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, s.alpha));
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Draw confetti ribbons
    for (const c of this.confetti) {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.angle);
      ctx.fillStyle = c.color;
      ctx.globalAlpha = 0.88;
      ctx.fillRect(-c.w * 0.5, -c.h * 0.5, c.w, c.h);
      ctx.restore();
    }
  }
}

export const celebration = new CelebrationManager();
