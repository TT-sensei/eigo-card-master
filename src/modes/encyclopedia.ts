import { FourLineMode, GradeBand, WordCategoryId, WordEntry } from '../types';
import { CATEGORIES } from '../data/categories';
import {
  WORDS,
  GRADE_BANDS,
  GRADE_BAND_LABELS,
  getCategoryWordCount,
  getGradeBand,
  getWordById,
} from '../data/words';
import { getCharacterForMode } from '../data/characters';
import { renderSquareWordCard, renderEnlargedCardModal, escapeHtml } from '../components/wordCard';
import { sound } from '../audio/soundManager';
import { getMasteryLevel, getSave, markWordStudied, updateSave } from '../storage';

export interface ModeController {
  mount(container: HTMLElement): void;
  unmount(): void;
  tick?(dt: number): void;
  onKeyDown?(e: KeyboardEvent): void;
}

const PAGE_SIZE = 24;

export class EncyclopediaMode implements ModeController {
  private container: HTMLElement | null = null;
  private selectedCategory: WordCategoryId | 'all' = 'all';
  private selectedGrade: GradeBand = 'all';
  private searchQuery = '';
  private currentPage = 0;
  private fourLineMode: FourLineMode = 'answer';
  private revealedIds = new Set<string>();
  private modalWordId: string | null = null;
  private modalRevealed = false;
  private onStatsChanged: () => void;

  constructor(onStatsChanged: () => void) {
    this.onStatsChanged = onStatsChanged;
  }

  mount(container: HTMLElement): void {
    this.container = container;
    this.fourLineMode = getSave().preferredFourLineMode;
    this.revealedIds.clear();
    this.modalWordId = null;
    this.currentPage = 0;
    this.render();
  }

  unmount(): void {
    sound.stopSpeech();
    if (this.container) {
      this.container.onclick = null;
    }
    this.container = null;
    this.modalWordId = null;
  }

  onKeyDown(e: KeyboardEvent): void {
    if (!this.modalWordId) return;
    if (e.key === 'Escape') {
      this.modalWordId = null;
      this.renderModalOnly();
    } else if (e.key === 'ArrowRight') {
      this.stepModal(1);
    } else if (e.key === 'ArrowLeft') {
      this.stepModal(-1);
    } else if (e.key === ' ') {
      e.preventDefault();
      const w = getWordById(this.modalWordId);
      const btn = this.container?.querySelector<HTMLElement>('[data-action="modal-speak"]');
      if (w) sound.speakWord(w.en, { triggerEl: btn });
    }
  }

  private getFilteredWords(): WordEntry[] {
    const q = this.searchQuery.trim().toLowerCase();
    return WORDS.filter((w) => {
      if (this.selectedCategory !== 'all' && w.category !== this.selectedCategory) {
        return false;
      }
      if (this.selectedGrade !== 'all' && getGradeBand(w.grade) !== this.selectedGrade) {
        return false;
      }
      if (!q) return true;
      return (
        w.en.toLowerCase().includes(q) ||
        w.ja.includes(q) ||
        w.phonetic.includes(q)
      );
    });
  }

  private stepModal(delta: number): void {
    const list = this.getFilteredWords();
    if (list.length === 0 || !this.modalWordId) return;
    const idx = list.findIndex((w) => w.id === this.modalWordId);
    const nextIdx = (idx + delta + list.length) % list.length;
    const nextWord = list[nextIdx];
    this.modalWordId = nextWord.id;
    this.modalRevealed = false;
    this.currentPage = Math.floor(nextIdx / PAGE_SIZE);
    sound.playSfx('flip');
    markWordStudied(this.modalWordId);
    this.onStatsChanged();
    this.updateGridAndModal();
    const modalSpeakBtn = this.container?.querySelector<HTMLElement>('[data-action="modal-speak"]');
    sound.speakWord(nextWord.en, { delayMs: 140, triggerEl: modalSpeakBtn });
  }

  private renderPaginationBar(totalItems: number, page: number, totalPages: number): string {
    if (totalItems === 0) return '';
    const startNum = page * PAGE_SIZE + 1;
    const endNum = Math.min(totalItems, (page + 1) * PAGE_SIZE);
    return `
      <div class="enc-pagination" role="navigation" aria-label="ページ切り替え">
        <button type="button" class="btn-secondary btn-sm" data-action="page-prev" ${page <= 0 ? 'disabled' : ''}>◀ まえのページ</button>
        <div class="enc-page-info">
          <strong>${page + 1} / ${totalPages} ページ</strong>
          <span class="enc-page-range">（${totalItems}語中 ${startNum}〜${endNum}語）</span>
        </div>
        <button type="button" class="btn-secondary btn-sm" data-action="page-next" ${page >= totalPages - 1 ? 'disabled' : ''}>つぎのページ ▶</button>
      </div>
    `;
  }

  private renderGridContent(filtered: WordEntry[]): { gridHtml: string; pagTop: string; pagBottom: string } {
    const save = getSave();
    const studiedSet = new Set(save.studiedWordIds);
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (this.currentPage >= totalPages) {
      this.currentPage = totalPages - 1;
    }
    if (this.currentPage < 0) {
      this.currentPage = 0;
    }

    const startIdx = this.currentPage * PAGE_SIZE;
    const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

    const gridHtml =
      pageItems.length > 0
        ? pageItems
            .map((w) =>
              renderSquareWordCard({
                word: w,
                fourLineMode: this.fourLineMode,
                revealed: this.revealedIds.has(w.id),
                studied: studiedSet.has(w.id),
                extraClass: 'is-clickable',
              })
            )
            .join('')
        : `<div class="empty-state">「${escapeHtml(this.searchQuery)}」に合うカードが見つかりませんでした。</div>`;

    const pag = totalPages > 1 ? this.renderPaginationBar(filtered.length, this.currentPage, totalPages) : '';
    return { gridHtml, pagTop: pag, pagBottom: pag };
  }

  private renderModalHtml(filtered: WordEntry[]): string {
    if (!this.modalWordId) return '';
    const modalWord = filtered.find((w) => w.id === this.modalWordId) || getWordById(this.modalWordId);
    if (!modalWord) return '';
    const modalIdx = Math.max(0, filtered.findIndex((w) => w.id === modalWord.id));
    return renderEnlargedCardModal(
      modalWord,
      this.fourLineMode,
      this.modalRevealed,
      modalIdx,
      Math.max(1, filtered.length)
    );
  }

  /**
   * Fast partial update for search typing / pagination / card reveal without tearing down
   * the search input (preserves Japanese IME composition on Safari and mobile).
   */
  private updateGridAndModal(): void {
    if (!this.container) return;
    const filtered = this.getFilteredWords();
    const { gridHtml, pagTop, pagBottom } = this.renderGridContent(filtered);

    const gridEl = this.container.querySelector<HTMLElement>('.enc-grid');
    const pagTopEl = this.container.querySelector<HTMLElement>('.enc-pag-top');
    const pagBotEl = this.container.querySelector<HTMLElement>('.enc-pag-bottom');
    const countEl = this.container.querySelector<HTMLElement>('.enc-result-count');
    const progEl = this.container.querySelector<HTMLElement>('.guide-progress-val');
    const modalSlot = this.container.querySelector<HTMLElement>('.enc-modal-slot');

    if (gridEl) gridEl.innerHTML = gridHtml;
    if (pagTopEl) pagTopEl.innerHTML = pagTop;
    if (pagBotEl) pagBotEl.innerHTML = pagBottom;
    if (countEl) countEl.textContent = `${filtered.length}語`;
    if (progEl) progEl.textContent = `${getSave().studiedWordIds.length} / ${WORDS.length}`;
    if (modalSlot) modalSlot.innerHTML = this.renderModalHtml(filtered);
  }

  private renderModalOnly(): void {
    if (!this.container) return;
    const filtered = this.getFilteredWords();
    const modalSlot = this.container.querySelector<HTMLElement>('.enc-modal-slot');
    if (modalSlot) modalSlot.innerHTML = this.renderModalHtml(filtered);
  }

  private render(): void {
    if (!this.container) return;
    const filtered = this.getFilteredWords();
    const save = getSave();
    const guide = getCharacterForMode('encyclopedia');
    const { gridHtml, pagTop, pagBottom } = this.renderGridContent(filtered);
    const stampByCat = new Map<string, number>();
    const totalByCat = new Map<string, number>();
    for (const w of WORDS) {
      totalByCat.set(w.category, (totalByCat.get(w.category) || 0) + 1);
      const lv = getMasteryLevel(w.id);
      if (lv === 'meaning' || lv === 'listen' || lv === 'write' || lv === 'mastered') {
        stampByCat.set(w.category, (stampByCat.get(w.category) || 0) + 1);
      }
    }
    const totalStamps = [...stampByCat.values()].reduce((a, b) => a + b, 0);
    const completeCats = CATEGORIES.filter((c) => (totalByCat.get(c.id) || 0) > 0 && (stampByCat.get(c.id) || 0) >= (totalByCat.get(c.id) || 0)).length;

    this.container.innerHTML = `
      <section class="mode-view encyclopedia-view">
        <div class="guide-banner" style="--guide-accent:${guide.accent}; --guide-bg:${guide.softBg}">
          <img class="guide-avatar" src="${guide.image}" alt="${guide.nameJa}" />
          <div class="guide-bubble">
            <span class="guide-name">${guide.nameJa}</span>
            <p class="guide-text">${guide.greeting}</p>
          </div>
          <div class="guide-progress">
            <span class="guide-progress-label">学習済み</span>
            <strong class="guide-progress-val">${save.studiedWordIds.length} / ${WORDS.length}</strong>
          </div>
        </div>

        <div class="enc-complete-card">
          <div class="enc-complete-head">
            <strong>⭐ 図鑑コンプリート</strong>
            <span>覚えた単語のスタンプ ${totalStamps} / ${WORDS.length}語・コンプリートしたカテゴリ ${completeCats} / ${CATEGORIES.length}</span>
          </div>
          <div class="enc-complete-strip">
            ${CATEGORIES.map((cat) => {
              const got = stampByCat.get(cat.id) || 0;
              const total = totalByCat.get(cat.id) || 0;
              const done = total > 0 && got >= total;
              return `<button type="button" class="enc-complete-chip ${done ? 'is-complete' : ''} ${this.selectedCategory === cat.id ? 'is-active' : ''}" data-action="set-cat" data-cat="${cat.id}" style="--chip-color:${cat.color}; --chip-bg:${cat.softBg}" title="${cat.labelJa}：スタンプ ${got}/${total}">${done ? '👑 ' : ''}${cat.labelJa} ⭐${got}/${total}</button>`;
            }).join('')}
          </div>
          <p class="enc-complete-note">意味・音声・つづりのどれかで「覚えた」になると、カードにスタンプがつくよ。カテゴリの全部にスタンプがつくとコンプリート！</p>
        </div>

        <div class="enc-toolbar">
          <div class="enc-search-wrap">
            <input type="search" class="enc-search-input" placeholder="たんごを検索（例: apple / りんご）" value="${escapeHtml(this.searchQuery)}" aria-label="単語を検索" />
          </div>
          <div class="enc-mode-wrap">
            <span class="enc-mode-label">4線表示：</span>
            <div class="segmented-control">
              <button type="button" class="seg-btn ${this.fourLineMode === 'answer' ? 'is-active' : ''}" data-action="set-4line" data-mode="answer">答えあり</button>
              <button type="button" class="seg-btn ${this.fourLineMode === 'hint' ? 'is-active' : ''}" data-action="set-4line" data-mode="hint">ヒント</button>
              <button type="button" class="seg-btn ${this.fourLineMode === 'hidden' ? 'is-active' : ''}" data-action="set-4line" data-mode="hidden">答えなし</button>
            </div>
          </div>
        </div>

        <div class="enc-grade-row">
          <span class="enc-mode-label">学年めやす：</span>
          <div class="segmented-control">
            ${GRADE_BANDS.map(
              (gb) => `<button type="button" class="seg-btn ${this.selectedGrade === gb ? 'is-active' : ''}" data-action="set-grade" data-grade="${gb}">${GRADE_BAND_LABELS[gb]}</button>`
            ).join('')}
          </div>
          <span class="enc-result-pill">表示中：<strong class="enc-result-count">${filtered.length}語</strong></span>
        </div>

        <div class="category-strip" role="tablist" aria-label="カテゴリ">
          <button type="button" class="cat-chip ${this.selectedCategory === 'all' ? 'is-active' : ''}" data-action="set-cat" data-cat="all">
            <span>すべて</span>
            <span class="cat-chip-count">${getCategoryWordCount('all', this.selectedGrade)}</span>
          </button>
          ${CATEGORIES.map((cat) => {
            const count = getCategoryWordCount(cat.id, this.selectedGrade);
            return `<button type="button" class="cat-chip ${this.selectedCategory === cat.id ? 'is-active' : ''}" data-action="set-cat" data-cat="${cat.id}" style="--chip-color:${cat.color}; --chip-bg:${cat.softBg}">
              <span class="cat-chip-icon">${cat.iconSvg}</span>
              <span>${cat.labelJa}</span>
              <span class="cat-chip-count">${count}</span>
            </button>`;
          }).join('')}
        </div>

        <div class="enc-pag-top">${pagTop}</div>

        <div class="enc-grid">${gridHtml}</div>

        <div class="enc-pag-bottom">${pagBottom}</div>

        <div class="enc-modal-slot">${this.renderModalHtml(filtered)}</div>
      </section>
    `;

    this.bindEvents();
  }

  private bindEvents(): void {
    if (!this.container) return;

    const searchInput = this.container.querySelector<HTMLInputElement>('.enc-search-input');
    if (searchInput) {
      searchInput.oninput = () => {
        this.searchQuery = searchInput.value;
        this.currentPage = 0;
        this.updateGridAndModal();
      };
    }

    // Use onclick assignment instead of addEventListener so re-renders never accumulate listeners
    this.container.onclick = (e) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const actionEl = target.closest<HTMLElement>('[data-action]');
      if (actionEl) {
        const action = actionEl.dataset.action;

        if (action === 'set-cat') {
          this.selectedCategory = (actionEl.dataset.cat as WordCategoryId | 'all') || 'all';
          this.currentPage = 0;
          sound.playSfx('tap');
          this.render();
          return;
        }

        if (action === 'set-grade') {
          this.selectedGrade = (actionEl.dataset.grade as GradeBand) || 'all';
          this.currentPage = 0;
          sound.playSfx('tap');
          this.render();
          return;
        }

        if (action === 'page-prev') {
          if (this.currentPage > 0) {
            this.currentPage -= 1;
            sound.playSfx('tap');
            this.updateGridAndModal();
            if (this.container) this.container.scrollTop = 0;
          }
          return;
        }

        if (action === 'page-next') {
          const totalPages = Math.max(1, Math.ceil(this.getFilteredWords().length / PAGE_SIZE));
          if (this.currentPage < totalPages - 1) {
            this.currentPage += 1;
            sound.playSfx('tap');
            this.updateGridAndModal();
            if (this.container) this.container.scrollTop = 0;
          }
          return;
        }

        if (action === 'set-4line' || action === 'modal-mode') {
          const mode = actionEl.dataset.mode as FourLineMode;
          if (mode) {
            this.fourLineMode = mode;
            this.revealedIds.clear();
            this.modalRevealed = false;
            updateSave((d) => {
              d.preferredFourLineMode = mode;
            });
            sound.playSfx('tap');
            this.render();
          }
          return;
        }

        if (action === 'speak' || action === 'modal-speak') {
          e.stopPropagation();
          const id = actionEl.dataset.wordId;
          const word = id ? getWordById(id) : undefined;
          if (word) {
            sound.speakWord(word.en, { triggerEl: actionEl });
            markWordStudied(word.id);
            this.onStatsChanged();
            const progEl = this.container?.querySelector<HTMLElement>('.guide-progress-val');
            if (progEl) progEl.textContent = `${getSave().studiedWordIds.length} / ${WORDS.length}`;
          }
          return;
        }

        if (action === 'reveal') {
          e.stopPropagation();
          const id = actionEl.dataset.wordId;
          if (id && this.fourLineMode !== 'answer') {
            if (this.revealedIds.has(id)) {
              this.revealedIds.delete(id);
            } else {
              this.revealedIds.add(id);
              sound.playSfx('reveal');
              markWordStudied(id);
              this.onStatsChanged();
            }
            this.updateGridAndModal();
            return;
          }
        }

        if (action === 'modal-reveal') {
          if (this.fourLineMode !== 'answer') {
            this.modalRevealed = !this.modalRevealed;
            if (this.modalRevealed) sound.playSfx('reveal');
            this.renderModalOnly();
          }
          return;
        }

        if (action === 'modal-prev') {
          this.stepModal(-1);
          return;
        }

        if (action === 'modal-next') {
          this.stepModal(1);
          return;
        }

        if (action === 'close-modal') {
          if (target === actionEl || actionEl.classList.contains('icon-close-btn')) {
            this.modalWordId = null;
            sound.stopSpeech();
            sound.playSfx('tap');
            this.renderModalOnly();
          }
          return;
        }
      }

      // Clicking anywhere else on a card opens the Enlarged Card Modal
      const cardEl = target.closest<HTMLElement>('.vocab-card[data-word-id]');
      if (cardEl && !this.modalWordId) {
        const id = cardEl.dataset.wordId;
        if (id) {
          this.modalWordId = id;
          this.modalRevealed = false;
          sound.playSfx('flip');
          const word = getWordById(id);
          if (word) {
            markWordStudied(word.id);
            this.onStatsChanged();
          }
          this.updateGridAndModal();
          if (word) {
            const modalSpeakBtn = this.container?.querySelector<HTMLElement>('[data-action="modal-speak"]');
            sound.speakWord(word.en, { delayMs: 140, triggerEl: modalSpeakBtn });
          }
        }
      }
    };
  }
}
