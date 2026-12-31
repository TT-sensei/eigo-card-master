import { FourLineMode, WordEntry } from '../types';
import { CATEGORY_MAP } from '../data/categories';
import { GRADE_BAND_LABELS, STAGE_LABELS, getGradeBand } from '../data/words';
import { renderWordIllustration } from '../art/illustrations';
import { renderFourLineSvg } from './fourLineGuide';
import { getMasteryLevel, MASTERY_LABELS } from '../storage';

export const SPEAKER_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;

export interface SquareCardOptions {
  word: WordEntry;
  fourLineMode: FourLineMode;
  revealed?: boolean;
  studied?: boolean;
  showJapanese?: boolean;
  showFourLine?: boolean;
  showSpeaker?: boolean;
  hideWordTitle?: boolean;
  extraClass?: string;
}

/**
 * Renders the canonical square 80mm-proportion vocabulary card.
 */
export function renderSquareWordCard(opts: SquareCardOptions): string {
  const {
    word,
    fourLineMode,
    revealed = false,
    studied = false,
    showJapanese = true,
    showFourLine = true,
    showSpeaker = true,
    hideWordTitle = false,
    extraClass = '',
  } = opts;

  const cat = CATEGORY_MAP[word.category];
  const showEnglishHeader = !hideWordTitle && (fourLineMode === 'answer' || revealed);

  return `
    <article class="vocab-card ${extraClass}" data-word-id="${word.id}" style="--cat-color:${cat.color}; --cat-bg:${cat.softBg}">
      <div class="vocab-card-top">
        <span class="vocab-cat-pill">${cat.labelJa}</span>
        ${studied ? `<span class="vocab-studied-dot" title="学習済み">★</span>` : ''}
        <span class="vocab-mastery is-${getMasteryLevel(word.id)}">${MASTERY_LABELS[getMasteryLevel(word.id)]}</span>
        ${
          showSpeaker
            ? `<button type="button" class="vocab-speak-btn" data-action="speak" data-word-id="${word.id}" aria-label="発音を聴く" title="発音を聴く">${SPEAKER_ICON_SVG}</button>`
            : ''
        }
      </div>

      <div class="vocab-card-art">
        ${renderWordIllustration(word.illustrationKey, word)}
      </div>

      <div class="vocab-card-labels">
        <div class="vocab-en-label ${showEnglishHeader ? '' : 'is-masked'}">
          ${showEnglishHeader ? escapeHtml(word.en) : '？？？'}
        </div>
        ${showJapanese ? `<div class="vocab-ja-label">${escapeHtml(word.ja)}</div>` : ''}
      </div>

      ${
        showFourLine
          ? `<div class="vocab-fourline-box" data-action="reveal" data-word-id="${word.id}" title="タップして答えを確認">
              ${renderFourLineSvg({ word: word.en, mode: fourLineMode, revealed, compact: true })}
            </div>`
          : ''
      }
    </article>
  `;
}

/**
 * Renders the enlarged interactive modal view for a single vocabulary card.
 */
export function renderEnlargedCardModal(
  word: WordEntry,
  fourLineMode: FourLineMode,
  revealed: boolean,
  index: number,
  total: number
): string {
  const cat = CATEGORY_MAP[word.category];
  const showAnswer = fourLineMode === 'answer' || revealed;

  return `
    <div class="modal-backdrop" data-action="close-modal">
      <div class="enlarged-modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(word.en)} カード拡大">
        <div class="enlarged-modal-header">
          <div class="enlarged-badges">
            <span class="badge-cat" style="background:${cat.softBg}; color:${cat.color}">${cat.labelJa}</span>
            <span class="badge-meta">${GRADE_BAND_LABELS[getGradeBand(word.grade)]}</span>
            <span class="badge-meta">めやす：${STAGE_LABELS[word.stage]}</span>
            <span class="badge-meta">習得度：${MASTERY_LABELS[getMasteryLevel(word.id)]}</span>
          </div>
          <button type="button" class="icon-close-btn" data-action="close-modal" aria-label="とじる">✕</button>
        </div>

        <div class="enlarged-square-card" style="--cat-color:${cat.color}; --cat-bg:${cat.softBg}">
          <div class="enlarged-art">
            ${renderWordIllustration(word.illustrationKey, word)}
          </div>

          <div class="enlarged-word-row">
            <div class="enlarged-texts">
              <div class="enlarged-en">${showAnswer ? escapeHtml(word.en) : '？？？'}</div>
              <div class="enlarged-ja">${escapeHtml(word.ja)}</div>
              <div class="enlarged-phonetic">${showAnswer ? `発音のめやす：${escapeHtml(word.phonetic)}` : 'タップして答えをたしかめよう'}</div>
            </div>
            <button type="button" class="btn-speak-large" data-action="modal-speak" data-word-id="${word.id}">
              ${SPEAKER_ICON_SVG}
              <span>発音を聴く</span>
            </button>
          </div>

          <div class="enlarged-fourline-wrap" data-action="modal-reveal">
            <div class="fourline-caption">
              <span>4線とつづり</span>
              <span class="fourline-hint-tip">${showAnswer ? '赤の線（ベースライン）をみてみよう' : 'タップで答えを表示'}</span>
            </div>
            ${renderFourLineSvg({ word: word.en, mode: fourLineMode, revealed, compact: false })}
          </div>
        </div>

        <div class="enlarged-mode-bar">
          <span class="mode-bar-label">4線表示：</span>
          <div class="segmented-control">
            <button type="button" class="seg-btn ${fourLineMode === 'answer' ? 'is-active' : ''}" data-action="modal-mode" data-mode="answer">答えあり</button>
            <button type="button" class="seg-btn ${fourLineMode === 'hint' ? 'is-active' : ''}" data-action="modal-mode" data-mode="hint">ヒント</button>
            <button type="button" class="seg-btn ${fourLineMode === 'hidden' ? 'is-active' : ''}" data-action="modal-mode" data-mode="hidden">答えなし</button>
          </div>
        </div>

        <div class="enlarged-nav-bar">
          <button type="button" class="btn-secondary" data-action="modal-prev">◀ まえのカード</button>
          <span class="enlarged-counter">${index + 1} / ${total}</span>
          <button type="button" class="btn-secondary" data-action="modal-next">つぎのカード ▶</button>
        </div>
      </div>
    </div>
  `;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
