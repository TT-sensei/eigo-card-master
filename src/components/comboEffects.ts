import { escapeHtml } from './wordCard';

export type ComboTier = 0 | 1 | 2 | 3 | 4;

const SPARKLE_COLORS = [
  '#F59E0B',
  '#EA580C',
  '#EC4899',
  '#3B82F6',
  '#10B981',
  '#8B5CF6',
  '#FACC15',
  '#06B6D4',
];

const SPARKLE_GLYPHS = ['★', '✦', '✧', '●'];

export function getComboTier(combo: number): ComboTier {
  if (combo < 2) return 0;
  if (combo === 2) return 1;
  if (combo < 5) return 2;
  if (combo < 10) return 3;
  return 4;
}

export function isComboMilestone(combo: number): boolean {
  return combo === 3 || combo === 5 || combo === 10 || (combo > 10 && combo % 5 === 0);
}

export function getComboMilestoneLabel(combo: number): string {
  if (combo >= 10) return 'かみレベル！すごい！';
  if (combo >= 5) return '絶好調！フィーバー！';
  if (combo >= 3) return 'ナイス！そのちょうし！';
  if (combo === 2) return '連続せいかい！';
  return '';
}

/**
 * Renders a lively inline HUD badge when combo >= 2.
 */
export function renderComboPillHtml(combo: number): string {
  if (combo < 2) return '';
  const tier = getComboTier(combo);
  const icon = tier >= 4 ? '👑' : tier >= 3 ? '✨' : tier >= 2 ? '🔥' : '★';
  return `<span class="combo-live-pill is-tier-${tier}" aria-live="polite">${icon} ${combo}コンボ！</span>`;
}

class ComboEffectsManager {
  private layerEl: HTMLElement | null = null;
  private activeTimers = new Set<number>();

  private ensureLayer(): HTMLElement {
    if (this.layerEl && this.layerEl.isConnected) {
      return this.layerEl;
    }
    const layer = document.createElement('div');
    layer.className = 'combo-fx-layer';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
    this.layerEl = layer;
    return layer;
  }

  /**
   * Show a lively popping combo banner and celebratory sparkle particles when combo >= 2.
   */
  trigger(combo: number, anchorEl?: HTMLElement | null): void {
    if (combo < 2 || typeof document === 'undefined') return;

    const layer = this.ensureLayer();
    const tier = getComboTier(combo);
    const milestone = isComboMilestone(combo);
    const subtext = getComboMilestoneLabel(combo);

    const vw = window.innerWidth || 800;
    const vh = window.innerHeight || 600;

    let originX = vw * 0.5;
    let originY = Math.max(110, Math.min(vh * 0.28, 220));

    if (anchorEl && anchorEl.isConnected) {
      const rect = anchorEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        originX = Math.max(100, Math.min(vw - 100, rect.left + rect.width * 0.5));
        originY = Math.max(92, Math.min(vh - 140, rect.top + rect.height * 0.32));
      }
    }

    // Remove previous floating combo banner so rapid combos pop crisply
    layer.querySelectorAll('.combo-pop-banner').forEach((el) => el.remove());

    const banner = document.createElement('div');
    banner.className = `combo-pop-banner is-tier-${tier} ${milestone ? 'is-milestone' : ''}`;
    banner.style.left = `${Math.round(originX)}px`;
    banner.style.top = `${Math.round(originY)}px`;

    const icon = tier >= 4 ? '👑' : tier >= 3 ? '✨' : tier >= 2 ? '🔥' : '★';
    banner.innerHTML = `
      <div class="combo-pop-main">${icon} ${combo}コンボ！</div>
      ${subtext ? `<div class="combo-pop-sub">${escapeHtml(subtext)}</div>` : ''}
    `;
    layer.appendChild(banner);

    // Spawn celebratory particle/sparkle burst
    const particleCount =
      tier >= 4 ? 26 : tier >= 3 ? 20 : milestone ? 16 : tier >= 2 ? 12 : 6;
    const maxRadius = tier >= 4 ? 135 : tier >= 3 ? 115 : tier >= 2 ? 92 : 64;

    const burst = document.createElement('div');
    burst.className = 'combo-spark-burst';
    burst.style.left = `${Math.round(originX)}px`;
    burst.style.top = `${Math.round(originY)}px`;

    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.35;
      const dist = maxRadius * (0.5 + Math.random() * 0.55);
      const dx = Math.round(Math.cos(angle) * dist);
      const dy = Math.round(Math.sin(angle) * dist - 14);
      const rot = Math.round((Math.random() - 0.5) * 240);
      const size = (tier >= 3 ? 15 : 12) + Math.round(Math.random() * 9);
      const color = SPARKLE_COLORS[i % SPARKLE_COLORS.length];
      const glyph = SPARKLE_GLYPHS[i % SPARKLE_GLYPHS.length];

      const p = document.createElement('span');
      p.className = 'combo-spark-particle';
      p.textContent = glyph;
      p.style.color = color;
      p.style.fontSize = `${size}px`;
      p.style.setProperty('--dx', `${dx}px`);
      p.style.setProperty('--dy', `${dy}px`);
      p.style.setProperty('--rot', `${rot}deg`);
      p.style.animationDelay = `${Math.round(Math.random() * 80)}ms`;
      burst.appendChild(p);
    }
    layer.appendChild(burst);

    const lifetime = milestone ? 1350 : 1050;
    const timer = window.setTimeout(() => {
      banner.remove();
      burst.remove();
      this.activeTimers.delete(timer);
    }, lifetime);
    this.activeTimers.add(timer);
  }

  clear(): void {
    this.activeTimers.forEach((t) => window.clearTimeout(t));
    this.activeTimers.clear();
    if (this.layerEl) {
      this.layerEl.innerHTML = '';
    }
  }
}

export const comboFx = new ComboEffectsManager();
