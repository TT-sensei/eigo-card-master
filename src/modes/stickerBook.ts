import { AppMode, StickerCategoryId } from '../types';
import { getCharacterForMode } from '../data/characters';
import {
  getStickerById,
  getStickerCategoryMeta,
  renderStickerSvg,
  REWARD_STICKERS,
  RewardStickerDef,
  STICKER_CATEGORIES,
} from '../data/stickers';
import { escapeHtml } from '../components/wordCard';
import { sound } from '../audio/soundManager';
import {
  getRewardStickers,
  getSave,
  markStickersSeen,
} from '../storage';
import { ModeController } from './encyclopedia';

export interface StickerBookCallbacks {
  onOpenMode: (mode: AppMode) => void;
  onOpenStampModal: () => void;
  onStickersRead: () => void;
}

type BookTab = StickerCategoryId | 'all';

const MODE_LABELS: Partial<Record<AppMode, string>> = {
  karuta: '英語かるたへ',
  memory: '神経衰弱へ',
  spell: 'スペルチャレンジへ',
  writing: '書く練習へ',
  listening: 'リスニングへ',
  timeattack: 'タイムアタックへ',
  flashcard: '暗記カードへ',
  encyclopedia: 'カード図鑑へ',
  home: 'ホームへ',
};

function getBookEncouragement(unlocked: number, total: number): string {
  const pct = total > 0 ? Math.round((unlocked / total) * 100) : 0;
  if (unlocked === 0) {
    return 'ミニゲームや カード図鑑で あそぶと キラキラのごほうびシールが もらえるよ！';
  }
  if (unlocked >= total) {
    return 'ぜんぶの シールを コンプリート！キミは さいきょうの 英単語カードマスターだよ！';
  }
  if (pct >= 75) {
    return `もう ${unlocked}まいも あつまったよ！コンプリートまで あとすこし！`;
  }
  if (pct >= 40) {
    return `すてきな ごほうび帳に なってきたね！つぎは どのシールを ねらおうかな？`;
  }
  return `いま ${unlocked}まいの シールを ゲット！タップすると くわしいきろくが みられるよ！`;
}

export class StickerBookMode implements ModeController {
  private container: HTMLElement | null = null;
  private callbacks: StickerBookCallbacks;
  private activeTab: BookTab = 'minigames';
  private detailStickerId: string | null = null;
  private bouncingStickerId: string | null = null;
  private bounceTimer: number | null = null;

  constructor(callbacks: StickerBookCallbacks) {
    this.callbacks = callbacks;
  }

  mount(container: HTMLElement): void {
    this.container = container;
    // If there are unseen stickers, open directly to the first unseen sticker's page
    const unseen = getRewardStickers().unseenIds;
    if (unseen.length > 0) {
      const firstDef = getStickerById(unseen[0]);
      if (firstDef) {
        this.activeTab = firstDef.category;
      }
    }
    this.detailStickerId = null;
    this.render();
  }

  unmount(): void {
    if (this.bounceTimer !== null) {
      window.clearTimeout(this.bounceTimer);
      this.bounceTimer = null;
    }
    // Clear unseen dots when leaving the sticker book
    markStickersSeen();
    this.callbacks.onStickersRead();
    if (this.container) {
      this.container.onclick = null;
    }
    this.container = null;
    this.detailStickerId = null;
  }

  refresh(): void {
    if (this.container) {
      this.render();
    }
  }

  onKeyDown(e: KeyboardEvent): void {
    if (this.detailStickerId && e.key === 'Escape') {
      e.preventDefault();
      sound.playSfx('tap');
      this.detailStickerId = null;
      this.render();
    }
  }

  private getTabStickers(tab: BookTab): RewardStickerDef[] {
    if (tab === 'all') return REWARD_STICKERS;
    return REWARD_STICKERS.filter((s) => s.category === tab);
  }

  private getPageIndex(): number {
    if (this.activeTab === 'all') return -1;
    return STICKER_CATEGORIES.findIndex((c) => c.id === this.activeTab);
  }

  private renderDetailModal(): string {
    if (!this.detailStickerId) return '';
    const def = getStickerById(this.detailStickerId);
    if (!def) return '';

    const save = getSave();
    const unlockRec = save.rewardStickers.unlocked[def.id];
    const isUnlocked = Boolean(unlockRec);
    const ev = def.evaluate(save);
    const cat = getStickerCategoryMeta(def.category);
    const stars = '★'.repeat(def.rarity) + '☆'.repeat(3 - def.rarity);
    const pct = ev.target > 0 ? Math.min(100, Math.round((ev.current / ev.target) * 100)) : 0;

    return `
      <div class="modal-backdrop sticker-detail-backdrop" data-sb-action="close-detail">
        <div
          class="sticker-detail-modal ${isUnlocked ? 'is-unlocked' : 'is-locked'}"
          role="dialog"
          aria-modal="true"
          aria-label="${escapeHtml(def.title)}"
          style="--stk-accent:${cat.accent}; --stk-bg:${cat.softBg}"
        >
          <div class="sticker-detail-head">
            <span class="sticker-detail-cat">${cat.icon} ${escapeHtml(cat.labelJa)}</span>
            <button type="button" class="icon-close-btn" data-sb-action="close-detail" aria-label="とじる">✕</button>
          </div>

          <div class="sticker-detail-stage">
            <button
              type="button"
              class="sticker-detail-art-btn ${this.bouncingStickerId === def.id ? 'is-bouncing' : ''}"
              data-sb-action="bounce-detail"
              aria-label="${isUnlocked ? 'シールをぽよんと動かす' : '未獲得シール'}"
            >
              <div class="sticker-detail-art-wrap" style="--sticker-tilt:${isUnlocked ? def.tiltDeg : 0}deg">
                ${renderStickerSvg(def, isUnlocked, 146)}
              </div>
              ${isUnlocked ? `<span class="sticker-detail-tap-hint">タップでキラキラ ✨</span>` : ''}
            </button>
          </div>

          <div class="sticker-detail-rarity" aria-label="レア度 ${def.rarity}">${stars}</div>
          <h3 class="sticker-detail-title">${escapeHtml(def.title)}</h3>

          ${
            isUnlocked
              ? `
                <div class="sticker-detail-date">📅 獲得日：${escapeHtml(unlockRec.unlockedAt)}</div>
                <p class="sticker-detail-comment">「${escapeHtml(def.comment)}」</p>
                <div class="sticker-detail-cond-box is-done">
                  <span>✅ たっせい条件</span>
                  <strong>${escapeHtml(def.hint)}</strong>
                </div>
              `
              : `
                <div class="sticker-detail-cond-box is-todo">
                  <span>🎯 ゲットするヒント</span>
                  <strong>${escapeHtml(def.hint)}</strong>
                </div>
                <div class="sticker-detail-progress">
                  <div class="sticker-detail-progress-bar">
                    <div class="sticker-detail-progress-fill" style="width:${pct}%"></div>
                  </div>
                  <span>${escapeHtml(ev.progressText)}</span>
                </div>
              `
          }

          <div class="sticker-detail-actions">
            ${
              !isUnlocked && def.targetMode
                ? `<button type="button" class="btn-primary" data-sb-action="jump-mode" data-mode="${def.targetMode}">${escapeHtml(MODE_LABELS[def.targetMode] || 'チャレンジする')} ▶</button>`
                : !isUnlocked && (def.id === 'streak_3' || def.id === 'streak_7')
                  ? `<button type="button" class="btn-primary" data-sb-action="open-stamp">📅 スタンプカードをみる</button>`
                  : ''
            }
            <button type="button" class="btn-secondary" data-sb-action="close-detail">とじる</button>
          </div>
        </div>
      </div>
    `;
  }

  private render(): void {
    if (!this.container) return;
    const save = getSave();
    const stickerData = save.rewardStickers;
    const unlockedMap = stickerData.unlocked;
    const unseenSet = new Set(stickerData.unseenIds);
    const totalCount = REWARD_STICKERS.length;
    const unlockedCount = Object.keys(unlockedMap).length;
    const completePct = totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0;
    const guide = getCharacterForMode('stickerbook');

    const visibleStickers = this.getTabStickers(this.activeTab);
    const pageIdx = this.getPageIndex();
    const activeCatMeta =
      this.activeTab === 'all' ? null : getStickerCategoryMeta(this.activeTab);

    const ringCount = 12;
    const ringsHtml = Array.from({ length: ringCount }, () => `<span class="notebook-ring" aria-hidden="true"></span>`).join('');

    this.container.innerHTML = `
      <section class="mode-view stickerbook-view">
        <div class="sb-hero-card">
          <div class="sb-hero-left">
            <img class="sb-hero-char" src="${guide.image}" alt="${guide.nameJa}" />
            <div class="sb-hero-text">
              <div class="sb-kicker">MY REWARD STICKER BOOK</div>
              <h2 class="sb-title">📒 ごほうび帳</h2>
              <p class="sb-desc">${escapeHtml(getBookEncouragement(unlockedCount, totalCount))}</p>
            </div>
          </div>

          <div class="sb-progress-box">
            <div class="sb-progress-nums">
              <span class="sb-progress-label">あつめたシール</span>
              <strong>${unlockedCount} <span>/ ${totalCount} まい</span></strong>
            </div>
            <div class="sb-progress-track" role="progressbar" aria-valuenow="${completePct}" aria-valuemin="0" aria-valuemax="100" aria-label="コンプリート率 ${completePct}%">
              <div class="sb-progress-fill" style="width:${completePct}%"></div>
            </div>
            <div class="sb-progress-foot">
              <span>コンプリート率 <strong>${completePct}%</strong></span>
              <span>${unlockedCount >= totalCount ? '👑 ぜんぶコンプリート！' : `あと ${totalCount - unlockedCount} まい`}</span>
            </div>
          </div>
        </div>

        <div class="sb-tabs-bar" role="tablist" aria-label="ごほうび帳のページ">
          ${STICKER_CATEGORIES.map((cat) => {
            const catStickers = REWARD_STICKERS.filter((s) => s.category === cat.id);
            const catUnlocked = catStickers.filter((s) => Boolean(unlockedMap[s.id])).length;
            const hasUnseen = catStickers.some((s) => unseenSet.has(s.id));
            return `
              <button
                type="button"
                class="sb-tab-btn ${this.activeTab === cat.id ? 'is-active' : ''}"
                role="tab"
                aria-selected="${this.activeTab === cat.id ? 'true' : 'false'}"
                data-sb-action="tab"
                data-tab="${cat.id}"
                style="--tab-accent:${cat.accent}; --tab-soft:${cat.softBg}"
              >
                <span class="sb-tab-icon" aria-hidden="true">${cat.icon}</span>
                <span class="sb-tab-label">${escapeHtml(cat.labelJa)}</span>
                <span class="sb-tab-count">${catUnlocked}/${catStickers.length}</span>
                ${hasUnseen ? `<span class="sb-tab-dot" aria-label="あたらしいシールあり"></span>` : ''}
              </button>
            `;
          }).join('')}
          <button
            type="button"
            class="sb-tab-btn ${this.activeTab === 'all' ? 'is-active' : ''}"
            role="tab"
            aria-selected="${this.activeTab === 'all' ? 'true' : 'false'}"
            data-sb-action="tab"
            data-tab="all"
            style="--tab-accent:#0284C7; --tab-soft:#E0F2FE"
          >
            <span class="sb-tab-icon" aria-hidden="true">🌟</span>
            <span class="sb-tab-label">すべて</span>
            <span class="sb-tab-count">${unlockedCount}/${totalCount}</span>
          </button>
        </div>

        <div
          class="sb-notebook-shell"
          style="--page-accent:${activeCatMeta?.accent || '#0284C7'}; --page-tint:${activeCatMeta?.paperTint || '#FFFDF7'}"
        >
          <div class="sb-notebook-rings" aria-hidden="true">${ringsHtml}</div>

          <div class="sb-notebook-page">
            <div class="sb-page-header">
              <div class="sb-page-heading">
                <span class="sb-page-pill">${activeCatMeta ? `${activeCatMeta.icon} ${activeCatMeta.pageLabel}` : '🌟 ぜんページ'}</span>
                <h3>${activeCatMeta ? escapeHtml(activeCatMeta.labelJa) : 'すべての ごほうびシール'}</h3>
                <p>${activeCatMeta ? escapeHtml(activeCatMeta.subtitle) : 'これまでにゲットしたシールと、つぎの目標をまとめて確認できるよ！'}</p>
              </div>
              ${
                pageIdx >= 0
                  ? `
                    <div class="sb-page-pager">
                      <button
                        type="button"
                        class="btn-secondary btn-sm"
                        data-sb-action="prev-page"
                        ${pageIdx <= 0 ? 'disabled' : ''}
                        aria-label="まえのページ"
                      >◀ まえ</button>
                      <span class="sb-page-num">${pageIdx + 1} / ${STICKER_CATEGORIES.length}</span>
                      <button
                        type="button"
                        class="btn-secondary btn-sm"
                        data-sb-action="next-page"
                        ${pageIdx >= STICKER_CATEGORIES.length - 1 ? 'disabled' : ''}
                        aria-label="つぎのページ"
                      >つぎ ▶</button>
                    </div>
                  `
                  : ''
              }
            </div>

            <div class="sb-sticker-grid" role="list" aria-label="シール台紙">
              ${visibleStickers
                .map((stk) => {
                  const rec = unlockedMap[stk.id];
                  const isUnlocked = Boolean(rec);
                  const isNew = unseenSet.has(stk.id);
                  const ev = stk.evaluate(save);
                  const stars = '★'.repeat(stk.rarity);

                  return `
                    <button
                      type="button"
                      class="sb-sticker-slot ${isUnlocked ? 'is-unlocked' : 'is-locked'} ${isNew ? 'is-new' : ''} ${stk.rarity === 3 && isUnlocked ? 'is-rare' : ''}"
                      role="listitem"
                      data-sb-action="inspect"
                      data-sticker-id="${stk.id}"
                      style="--sticker-tilt:${isUnlocked ? stk.tiltDeg : 0}deg; --stk-border:${stk.borderColor}; --stk-soft:${stk.bgColor}"
                    >
                      ${isNew ? `<span class="sb-new-ribbon">NEW!</span>` : ''}
                      ${isUnlocked ? `<span class="sb-rarity-stars" aria-hidden="true">${stars}</span>` : ''}
                      <div class="sb-sticker-art-frame">
                        ${renderStickerSvg(stk, isUnlocked, 86)}
                      </div>
                      <strong class="sb-sticker-name">${escapeHtml(stk.title)}</strong>
                      ${
                        isUnlocked
                          ? `<span class="sb-sticker-date">${escapeHtml(rec.unlockedAt)}</span>`
                          : `
                            <span class="sb-sticker-hint">${escapeHtml(stk.hint)}</span>
                            <span class="sb-sticker-progress-pill">${escapeHtml(ev.progressText)}</span>
                          `
                      }
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        </div>
      </section>
      ${this.renderDetailModal()}
    `;

    this.bindEvents();
  }

  private bindEvents(): void {
    if (!this.container) return;
    this.container.onclick = (e) => {
      const target = e.target as HTMLElement | null;
      const actionEl = target?.closest<HTMLElement>('[data-sb-action]');
      if (!actionEl) return;

      const action = actionEl.dataset.sbAction;
      if (action === 'tab') {
        const nextTab = actionEl.dataset.tab as BookTab | undefined;
        if (nextTab && nextTab !== this.activeTab) {
          sound.playSfx('flip');
          this.activeTab = nextTab;
          this.render();
        }
        return;
      }

      if (action === 'prev-page') {
        const idx = this.getPageIndex();
        if (idx > 0) {
          sound.playSfx('flip');
          this.activeTab = STICKER_CATEGORIES[idx - 1].id;
          this.render();
        }
        return;
      }

      if (action === 'next-page') {
        const idx = this.getPageIndex();
        if (idx >= 0 && idx < STICKER_CATEGORIES.length - 1) {
          sound.playSfx('flip');
          this.activeTab = STICKER_CATEGORIES[idx + 1].id;
          this.render();
        }
        return;
      }

      if (action === 'inspect') {
        const id = actionEl.dataset.stickerId;
        if (!id) return;
        const unlocked = Boolean(getSave().rewardStickers.unlocked[id]);
        if (unlocked) {
          sound.playSfx('sticker');
          markStickersSeen([id]);
          this.callbacks.onStickersRead();
        } else {
          sound.playSfx('tap');
        }
        this.detailStickerId = id;
        this.bouncingStickerId = unlocked ? id : null;
        this.render();
        if (unlocked) {
          if (this.bounceTimer !== null) window.clearTimeout(this.bounceTimer);
          this.bounceTimer = window.setTimeout(() => {
            this.bouncingStickerId = null;
          }, 600);
        }
        return;
      }

      if (action === 'bounce-detail') {
        if (!this.detailStickerId) return;
        const unlocked = Boolean(getSave().rewardStickers.unlocked[this.detailStickerId]);
        sound.playSfx(unlocked ? 'sticker' : 'tap');
        const btn = this.container?.querySelector<HTMLElement>('.sticker-detail-art-btn');
        if (btn) {
          btn.classList.remove('is-bouncing');
          void btn.offsetWidth;
          btn.classList.add('is-bouncing');
        }
        return;
      }

      if (action === 'close-detail') {
        if (actionEl.classList.contains('modal-backdrop') && target !== actionEl) {
          return;
        }
        sound.playSfx('tap');
        this.detailStickerId = null;
        this.render();
        return;
      }

      if (action === 'jump-mode') {
        const mode = actionEl.dataset.mode as AppMode | undefined;
        if (mode) {
          sound.playSfx('tap');
          this.detailStickerId = null;
          this.callbacks.onOpenMode(mode);
        }
        return;
      }

      if (action === 'open-stamp') {
        sound.playSfx('tap');
        this.detailStickerId = null;
        this.render();
        this.callbacks.onOpenStampModal();
      }
    };
  }
}
