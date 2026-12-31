import { GradeBand, WordCategoryId, WordEntry } from '../types';
import { CATEGORIES } from '../data/categories';
import { GRADE_BANDS, getWordsByCategory, getWordsByFilter, WORDS } from '../data/words';
import { getCharacterForMode } from '../data/characters';
import { renderWordIllustration } from '../art/illustrations';
import { renderFourLineSvg } from '../components/fourLineGuide';
import { SPEAKER_ICON_SVG, escapeHtml } from '../components/wordCard';
import { celebration } from '../components/celebrationOverlay';
import { comboFx, renderComboPillHtml } from '../components/comboEffects';
import { sound } from '../audio/soundManager';
import { getSave, markWordStudied, recordAnswerResult, recordGameCompletion, recordWordResult, updateSave } from '../storage';
import { ModeController } from './encyclopedia';

interface PuzzleTile {
  id: number;
  char: string;
  used: boolean;
}

interface AnswerSlot {
  tileId: number | null;
  hinted: boolean;
}

type WordSourceOption = 'learned' | 'all';

const GRADE_LABELS_WP: Record<GradeBand, string> = {
  all: 'ぜんぶ',
  '3-4': '3・4年生',
  '5-6': '5・6年生',
};

const ROUND_LENGTH_OPTIONS = [5, 10] as const;

export interface WordPuzzleCallbacks {
  onStateChange: (score: number, combo: number, gameOver: boolean) => void;
  onExitHome: () => void;
}

function isSingleWordPuzzleable(w: WordEntry): boolean {
  if (!/^[a-zA-Z]+$/.test(w.en)) return false;
  return w.en.length >= 2 && w.en.length <= 12;
}

function isAlphabeticPuzzleable(w: WordEntry): boolean {
  if (!/^[a-zA-Z\s]+$/.test(w.en)) return false;
  const len = w.en.replace(/\s+/g, '').length;
  return len >= 2 && len <= 12;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Scramble characters so they are guaranteed not to stay in the original answer order
 * whenever the word has at least 2 distinct letters.
 */
function scrambleLetters(target: string): string[] {
  const chars = target.split('');
  const uniqueCount = new Set(chars).size;
  if (uniqueCount <= 1) return chars;

  let candidate = shuffle(chars);
  let tries = 0;
  while (candidate.join('') === target && tries < 16) {
    candidate = shuffle(chars);
    tries += 1;
  }
  if (candidate.join('') === target) {
    // Deterministic fallback swap of first two differing chars
    const idx = candidate.findIndex((c) => c !== candidate[0]);
    if (idx > 0) {
      [candidate[0], candidate[idx]] = [candidate[idx], candidate[0]];
    }
  }
  return candidate;
}

export class WordPuzzleMode implements ModeController {
  private container: HTMLElement | null = null;
  private category: WordCategoryId | 'all' = 'all';
  private gradeBand: GradeBand = 'all';
  private wordSource: WordSourceOption = 'learned';
  private roundLength: 5 | 10 = 5;
  private phase: 'ready' | 'playing' | 'result' = 'ready';

  private queue: WordEntry[] = [];
  private qIndex = 0;
  private tiles: PuzzleTile[] = [];
  private slots: AnswerSlot[] = [];

  private score = 0;
  private combo = 0;
  private maxCombo = 0;
  private correctCount = 0;
  private mistakeCount = 0;
  private hintsUsed = 0;
  private isNewBest = false;
  private questionSolved = false;
  private wrongFlash = false;
  private feedbackText = '';
  private feedbackType: 'neutral' | 'good' | 'bad' = 'neutral';
  private wrongTimer: number | null = null;

  private callbacks: WordPuzzleCallbacks;

  constructor(callbacks: WordPuzzleCallbacks) {
    this.callbacks = callbacks;
  }

  mount(container: HTMLElement): void {
    this.container = container;
    this.phase = 'ready';
    this.combo = 0;
    this.maxCombo = 0;
    const learnedCount = this.getLearnedMatchingWords().length;
    this.wordSource = learnedCount > 0 ? 'learned' : 'all';
    this.callbacks.onStateChange(0, 0, false);
    this.render();
  }

  unmount(): void {
    this.clearWrongTimer();
    sound.stopSpeech();
    celebration.dismiss();
    comboFx.clear();
    if (this.container) {
      this.container.onclick = null;
    }
    this.container = null;
  }

  onKeyDown(e: KeyboardEvent): void {
    if (this.phase !== 'playing') return;
    if (this.questionSolved) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.nextQuestion();
      }
      return;
    }
    if (e.key === 'Backspace') {
      e.preventDefault();
      this.removeLastPlacedTile();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (this.isAllSlotsFilled()) {
        this.checkAnswer();
      }
      return;
    }
    const ch = e.key.toLowerCase();
    if (/^[a-z]$/.test(ch)) {
      const tile = this.tiles.find((t) => !t.used && t.char === ch);
      if (tile) {
        e.preventDefault();
        this.placeTile(tile.id);
      }
    }
  }

  private clearWrongTimer(): void {
    if (this.wrongTimer !== null) {
      window.clearTimeout(this.wrongTimer);
      this.wrongTimer = null;
    }
  }

  private getCurrentWord(): WordEntry | null {
    return this.queue[this.qIndex] || null;
  }

  private getCleanTarget(word: WordEntry): string {
    return word.en.toLowerCase().replace(/\s+/g, '');
  }

  private getFilteredPool(): WordEntry[] {
    const base = getWordsByFilter(this.category, this.gradeBand);
    const single = base.filter(isSingleWordPuzzleable);
    if (single.length >= this.roundLength) return single;
    const withSpaces = base.filter(isAlphabeticPuzzleable);
    return withSpaces.length > single.length ? withSpaces : single;
  }

  private getLearnedMatchingWords(): WordEntry[] {
    const studiedSet = new Set(getSave().studiedWordIds);
    return this.getFilteredPool().filter((w) => studiedSet.has(w.id));
  }

  private buildRoundQueue(): WordEntry[] {
    const targetCount = this.roundLength;
    const filtered = this.getFilteredPool();
    const studiedSet = new Set(getSave().studiedWordIds);

    let pool: WordEntry[] = [];

    if (this.wordSource === 'learned') {
      const learnedFiltered = shuffle(filtered.filter((w) => studiedSet.has(w.id)));
      pool = [...learnedFiltered.slice(0, targetCount)];

      // If not enough learned words in this filter, supplement with learned words from all categories
      if (pool.length < targetCount && this.category !== 'all') {
        const otherLearned = shuffle(
          WORDS.filter(
            (w) =>
              studiedSet.has(w.id) &&
              isSingleWordPuzzleable(w) &&
              !pool.some((p) => p.id === w.id)
          )
        );
        // Prefer staying in same category/grade first if category is specific
        const sameFilterUnlearned = shuffle(
          filtered.filter((w) => !pool.some((p) => p.id === w.id))
        );
        pool = [...pool, ...sameFilterUnlearned.slice(0, targetCount - pool.length)];
        if (pool.length < targetCount) {
          pool = [...pool, ...otherLearned.slice(0, targetCount - pool.length)];
        }
      } else if (pool.length < targetCount) {
        const unlearnedFiltered = shuffle(
          filtered.filter((w) => !pool.some((p) => p.id === w.id))
        );
        pool = [...pool, ...unlearnedFiltered.slice(0, targetCount - pool.length)];
      }
    } else {
      pool = shuffle(filtered).slice(0, targetCount);
    }

    // Fallback to same category across all grades
    if (pool.length < targetCount) {
      const sameCat = shuffle(
        getWordsByCategory(this.category).filter(
          (w) => isAlphabeticPuzzleable(w) && !pool.some((p) => p.id === w.id)
        )
      );
      pool = [...pool, ...sameCat.slice(0, targetCount - pool.length)];
    }

    // Final fallback to global single-word pool
    if (pool.length < targetCount) {
      const extra = shuffle(
        WORDS.filter((w) => isSingleWordPuzzleable(w) && !pool.some((p) => p.id === w.id))
      );
      pool = [...pool, ...extra.slice(0, targetCount - pool.length)];
    }

    return pool.slice(0, targetCount);
  }

  private getAssembledDisplayText(): string {
    const word = this.getCurrentWord();
    if (!word) return '';
    // Build character-by-character aligned with word.en (spaces preserved, empty slots shown as space or omitted at tail)
    let slotIdx = 0;
    const rawChars: string[] = [];
    for (let i = 0; i < word.en.length; i++) {
      if (word.en[i] === ' ') {
        rawChars.push(' ');
      } else {
        const slot = this.slots[slotIdx];
        const ch =
          slot && slot.tileId !== null
            ? this.tiles.find((t) => t.id === slot.tileId)?.char || ''
            : '';
        rawChars.push(ch || '·');
        slotIdx += 1;
      }
    }
    // Trim trailing placeholder dots so renderFourLineSvg can render clean remaining dots
    let lastFilled = -1;
    for (let i = rawChars.length - 1; i >= 0; i--) {
      if (rawChars[i] !== '·' && rawChars[i] !== ' ') {
        lastFilled = i;
        break;
      }
    }
    if (lastFilled < 0) return '';
    return rawChars.slice(0, lastFilled + 1).join('');
  }

  private isAllSlotsFilled(): boolean {
    return this.slots.length > 0 && this.slots.every((s) => s.tileId !== null);
  }

  private speakCurrent(rate = 0.88, delayMs = 0, triggerEl?: HTMLElement | null): void {
    const word = this.getCurrentWord();
    if (!word) return;
    const fallbackSelector = rate < 0.75 ? '[data-action="wp-speak-slow"]' : '[data-action="wp-speak"]';
    const btn = triggerEl ?? this.container?.querySelector<HTMLElement>(fallbackSelector);
    sound.speakWord(word.en, { rate, delayMs, triggerEl: btn });
  }

  private startRound(): void {
    this.clearWrongTimer();
    celebration.dismiss();
    comboFx.clear();

    this.queue = this.buildRoundQueue();
    this.qIndex = 0;
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.correctCount = 0;
    this.mistakeCount = 0;
    this.hintsUsed = 0;
    this.isNewBest = false;
    this.phase = 'playing';

    this.loadQuestion();
    this.callbacks.onStateChange(0, 0, false);
    this.render();
    this.speakCurrent(0.88, 160);
  }

  private loadQuestion(): void {
    this.clearWrongTimer();
    const word = this.getCurrentWord();
    if (!word) return;
    const target = this.getCleanTarget(word);
    const chars = scrambleLetters(target);
    this.tiles = chars.map((ch, idx) => ({ id: idx, char: ch, used: false }));
    this.slots = target.split('').map(() => ({ tileId: null, hinted: false }));
    this.questionSolved = false;
    this.wrongFlash = false;
    this.feedbackText = getCharacterForMode('wordpuzzle').greeting;
    this.feedbackType = 'neutral';
  }

  private placeTile(tileId: number): void {
    if (this.questionSolved) return;
    const tile = this.tiles.find((t) => t.id === tileId);
    if (!tile || tile.used) return;
    const emptyIdx = this.slots.findIndex((s) => s.tileId === null);
    if (emptyIdx < 0) return;

    this.clearWrongTimer();
    this.wrongFlash = false;
    tile.used = true;
    this.slots[emptyIdx] = { tileId: tile.id, hinted: false };
    sound.playSfx('tap');

    if (this.isAllSlotsFilled()) {
      this.checkAnswer();
    } else {
      this.render();
    }
  }

  private removeSlotAt(slotIdx: number): void {
    if (this.questionSolved) return;
    const slot = this.slots[slotIdx];
    if (!slot || slot.tileId === null) return;
    const tile = this.tiles.find((t) => t.id === slot.tileId);
    if (tile) tile.used = false;
    this.slots[slotIdx] = { tileId: null, hinted: false };
    this.wrongFlash = false;
    sound.playSfx('tap');
    this.render();
  }

  private removeLastPlacedTile(): void {
    if (this.questionSolved) return;
    for (let i = this.slots.length - 1; i >= 0; i--) {
      if (this.slots[i].tileId !== null) {
        this.removeSlotAt(i);
        return;
      }
    }
  }

  private resetCurrentWord(): void {
    if (this.questionSolved) return;
    this.clearWrongTimer();
    this.wrongFlash = false;
    this.tiles.forEach((t) => {
      t.used = false;
    });
    this.slots = this.slots.map(() => ({ tileId: null, hinted: false }));
    this.feedbackText = 'もういちど最初からならべてみよう！';
    this.feedbackType = 'neutral';
    sound.playSfx('tap');
    this.render();
  }

  private shuffleRemainingTiles(): void {
    if (this.questionSolved) return;
    const unused = this.tiles.filter((t) => !t.used);
    if (unused.length <= 1) {
      sound.playSfx('tap');
      return;
    }
    const usedTiles = this.tiles.filter((t) => t.used);
    const shuffledUnused = shuffle(unused);
    // Rebuild tiles list keeping visual shuffle of unused tiles
    this.tiles = [...shuffledUnused, ...usedTiles];
    sound.playSfx('flip');
    this.render();
  }

  private giveHint(): void {
    const word = this.getCurrentWord();
    if (!word || this.questionSolved) return;
    const target = this.getCleanTarget(word);

    // Find the first slot that is empty or has the wrong letter
    let targetIdx = -1;
    for (let i = 0; i < target.length; i++) {
      const slot = this.slots[i];
      const currentChar =
        slot.tileId !== null ? this.tiles.find((t) => t.id === slot.tileId)?.char : null;
      if (currentChar !== target[i]) {
        targetIdx = i;
        break;
      }
    }
    if (targetIdx < 0) return;

    const neededChar = target[targetIdx];

    // If the target slot currently holds a wrong tile, release it back to the tray
    if (this.slots[targetIdx].tileId !== null) {
      const oldTile = this.tiles.find((t) => t.id === this.slots[targetIdx].tileId);
      if (oldTile) oldTile.used = false;
      this.slots[targetIdx] = { tileId: null, hinted: false };
    }

    // Find an unused tile with neededChar; if none unused, pull one from a later mismatched slot
    let chosenTile = this.tiles.find((t) => !t.used && t.char === neededChar);
    if (!chosenTile) {
      for (let j = targetIdx + 1; j < this.slots.length; j++) {
        const sid = this.slots[j].tileId;
        if (sid === null) continue;
        const t = this.tiles.find((x) => x.id === sid);
        if (t && t.char === neededChar && t.char !== target[j]) {
          this.slots[j] = { tileId: null, hinted: false };
          t.used = false;
          chosenTile = t;
          break;
        }
      }
    }
    // Fallback: pull from any later slot with neededChar
    if (!chosenTile) {
      for (let j = targetIdx + 1; j < this.slots.length; j++) {
        const sid = this.slots[j].tileId;
        if (sid === null) continue;
        const t = this.tiles.find((x) => x.id === sid);
        if (t && t.char === neededChar) {
          this.slots[j] = { tileId: null, hinted: false };
          t.used = false;
          chosenTile = t;
          break;
        }
      }
    }

    if (!chosenTile) return;

    this.hintsUsed += 1;
    chosenTile.used = true;
    this.slots[targetIdx] = { tileId: chosenTile.id, hinted: true };
    this.wrongFlash = false;
    sound.playSfx('reveal');

    if (this.isAllSlotsFilled()) {
      this.checkAnswer();
    } else {
      this.feedbackText = `ヒント！「${neededChar}」をいれたよ！`;
      this.feedbackType = 'neutral';
      this.render();
    }
  }

  private checkAnswer(): void {
    const word = this.getCurrentWord();
    if (!word || this.questionSolved) return;
    const target = this.getCleanTarget(word);
    const attempt = this.slots
      .map((s) => (s.tileId !== null ? this.tiles.find((t) => t.id === s.tileId)?.char || '' : ''))
      .join('');
    const guide = getCharacterForMode('wordpuzzle');

    if (attempt === target) {
      this.questionSolved = true;
      this.wrongFlash = false;
      this.correctCount += 1;
      this.combo += 1;
      this.maxCombo = Math.max(this.maxCombo, this.combo);
      const basePts = 100;
      const comboBonus = Math.min(80, (this.combo - 1) * 20);
      this.score += basePts + comboBonus;

      this.feedbackText =
        this.combo >= 2
          ? `${this.combo}コンボ！${guide.cheerCorrect[this.correctCount % guide.cheerCorrect.length]}`
          : guide.cheerCorrect[this.correctCount % guide.cheerCorrect.length];
      this.feedbackType = 'good';

      markWordStudied(word.id);
      recordAnswerResult('wordpuzzle', true);
      recordWordResult(word.id, 'write', true);
      updateSave((d) => {
        d.wordPuzzleBestStreak = Math.max(d.wordPuzzleBestStreak, this.combo);
      });
      sound.playComboSfx(this.combo);
      this.callbacks.onStateChange(this.score, this.combo, false);
      this.render();

      const boardEl = this.container?.querySelector<HTMLElement>('.wp-fourline-box');
      comboFx.trigger(this.combo, boardEl);
      this.speakCurrent(0.88, 280);
    } else {
      this.combo = 0;
      this.mistakeCount += 1;
      this.wrongFlash = true;
      this.feedbackText = guide.cheerTryAgain[this.mistakeCount % guide.cheerTryAgain.length];
      this.feedbackType = 'bad';
      recordAnswerResult('wordpuzzle', false);
      recordWordResult(word.id, 'write', false);
      sound.playSfx('wrong');
      this.callbacks.onStateChange(this.score, 0, false);
      this.render();

      this.clearWrongTimer();
      this.wrongTimer = window.setTimeout(() => {
        this.wrongFlash = false;
        this.wrongTimer = null;
        this.container?.querySelector('.wp-slots-row')?.classList.remove('is-wrong-shake');
      }, 480);
    }
  }

  private nextQuestion(): void {
    if (this.qIndex + 1 >= this.queue.length) {
      sound.stopSpeech();
      comboFx.clear();
      this.phase = 'result';

      const prevBest = getSave().wordPuzzleBestScore;
      this.isNewBest = this.score > prevBest && this.score > 0;
      updateSave((d) => {
        d.wordPuzzleBestScore = Math.max(d.wordPuzzleBestScore, this.score);
        d.wordPuzzleBestStreak = Math.max(d.wordPuzzleBestStreak, this.maxCombo);
      });

      const isPerfect = this.correctCount === this.queue.length && this.mistakeCount === 0;
      recordGameCompletion('wordpuzzle', isPerfect);
      this.callbacks.onStateChange(this.score, this.combo, true);
      this.render();

      if (isPerfect) {
        celebration.show({
          badgeText: '★ PERFECT PUZZLE ★',
          title: 'パーフェクト！全問クリア！',
          subtitle: `${this.queue.length}もん 1回もまちがえずに ワードパズルをかんせいしたよ！`,
          stats: [
            { label: 'せいかい数', value: `${this.correctCount} / ${this.queue.length}` },
            { label: 'スコア', value: `${this.score}てん` },
            { label: '最大コンボ', value: `${this.maxCombo}れんぞく` },
          ],
          primaryLabel: 'もういちど挑戦',
          secondaryLabel: 'けっかをみる',
          onPrimary: () => this.startRound(),
        });
      } else {
        sound.playSfx('clear');
      }
    } else {
      this.qIndex += 1;
      this.loadQuestion();
      this.render();
      this.speakCurrent(0.88, 160);
    }
  }

  private renderSlotsMarkup(word: WordEntry): string {
    const parts: string[] = [];
    let slotIdx = 0;

    for (let i = 0; i < word.en.length; i++) {
      if (word.en[i] === ' ') {
        parts.push(`<span class="wp-slot-space" aria-hidden="true"></span>`);
        continue;
      }
      const idx = slotIdx;
      const slot = this.slots[idx];
      const tile = slot && slot.tileId !== null ? this.tiles.find((t) => t.id === slot.tileId) : null;
      const filled = Boolean(tile);
      const isHinted = Boolean(slot?.hinted);
      parts.push(`
        <button
          type="button"
          class="wp-slot ${filled ? 'is-filled' : 'is-empty'} ${isHinted ? 'is-hinted' : ''} ${this.questionSolved ? 'is-solved' : ''}"
          data-action="wp-slot"
          data-slot-idx="${idx}"
          ${!filled || this.questionSolved ? 'disabled' : ''}
          aria-label="${filled ? `${tile!.char} をはずす` : `${idx + 1}文字目のわく`}"
        >
          <span class="wp-slot-char">${filled ? escapeHtml(tile!.char) : ''}</span>
        </button>
      `);
      slotIdx += 1;
    }

    return parts.join('');
  }

  private render(): void {
    if (!this.container) return;
    const guide = getCharacterForMode('wordpuzzle');
    const save = getSave();

    if (this.phase === 'ready') {
      const learnedMatching = this.getLearnedMatchingWords().length;
      const totalMatching = this.getFilteredPool().length;

      let sourceNote = '';
      if (this.wordSource === 'learned') {
        if (learnedMatching === 0) {
          sourceNote =
            '※ このじょうけんでは まだ覚えた単語がないため、すべての単語から出題するよ！';
        } else if (learnedMatching < this.roundLength) {
          sourceNote = `※ 覚えた単語 ${learnedMatching}語を優先して出題し、たりない分は他の単語をまぜるよ！`;
        } else {
          sourceNote = `※ 覚えた単語（${learnedMatching}語）のなかから出題するよ！復習にぴったり！`;
        }
      } else {
        sourceNote = `※ えらんだ条件の ${totalMatching}語からランダムに出題するよ！`;
      }

      this.container.innerHTML = `
        <section class="mode-view wordpuzzle-view">
          <div class="setup-card">
            <div class="setup-hero">
              <img class="setup-char" src="${guide.image}" alt="${guide.nameJa}" />
              <div class="setup-intro">
                <h2 class="setup-title">ワードパズル</h2>
                <p class="setup-desc">バラバラになったアルファベットのタイルをならびかえて、英単語をかんせいさせよう！タイルをタップしても、キーボードでうってもOKだよ。</p>
                <div class="best-pill-row">
                  <span class="best-pill">ベストスコア：<strong>${save.wordPuzzleBestScore}てん</strong></span>
                  <span class="best-pill">さいこうコンボ：<strong>${save.wordPuzzleBestStreak}れんぞく</strong></span>
                </div>
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">出題する単語をえらぶ</label>
              <div class="segmented-control">
                <button type="button" class="seg-btn ${this.wordSource === 'learned' ? 'is-active' : ''}" data-action="wp-source" data-source="learned">
                  覚えた単語から（${learnedMatching}語）
                </button>
                <button type="button" class="seg-btn ${this.wordSource === 'all' ? 'is-active' : ''}" data-action="wp-source" data-source="all">
                  すべての単語から（${totalMatching}語）
                </button>
              </div>
              <p class="wp-source-note">${escapeHtml(sourceNote)}</p>
            </div>

            <div class="setup-section">
              <label class="setup-label">学年レベルをえらぶ</label>
              <div class="segmented-control">
                ${GRADE_BANDS.map(
                  (g) => `<button type="button" class="seg-btn ${this.gradeBand === g ? 'is-active' : ''}" data-action="wp-grade" data-grade="${g}">${GRADE_LABELS_WP[g]}</button>`
                ).join('')}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">もんだい数をえらぶ</label>
              <div class="segmented-control">
                ${ROUND_LENGTH_OPTIONS.map(
                  (n) => `<button type="button" class="seg-btn ${this.roundLength === n ? 'is-active' : ''}" data-action="wp-count" data-count="${n}">${n}もんチャレンジ</button>`
                ).join('')}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カテゴリをえらぶ</label>
              <div class="category-strip is-wrap">
                <button type="button" class="cat-chip ${this.category === 'all' ? 'is-active' : ''}" data-action="wp-cat" data-cat="all">すべて</button>
                ${CATEGORIES.map(
                  (c) => `<button type="button" class="cat-chip ${this.category === c.id ? 'is-active' : ''}" data-action="wp-cat" data-cat="${c.id}" style="--chip-color:${c.color}; --chip-bg:${c.softBg}">${c.labelJa}</button>`
                ).join('')}
              </div>
            </div>

            <div class="setup-actions">
              <button type="button" class="btn-primary btn-lg" data-action="wp-start">${this.roundLength}問ワードパズルをスタート！</button>
            </div>
          </div>
        </section>
      `;
    } else if (this.phase === 'playing') {
      const word = this.getCurrentWord()!;
      const catInfo = CATEGORIES.find((c) => c.id === word.category) || CATEGORIES[0];
      const assembled = this.getAssembledDisplayText();
      const letterCount = this.getCleanTarget(word).length;
      const progressPct = ((this.qIndex + (this.questionSolved ? 1 : 0)) / this.queue.length) * 100;

      this.container.innerHTML = `
        <section class="mode-view wordpuzzle-view is-playing">
          <div class="game-hud-bar">
            <div class="hud-stat">
              <span class="hud-label">もんだい</span>
              <strong class="hud-val">${this.qIndex + 1} / ${this.queue.length}</strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">スコア</span>
              <strong class="hud-val">${this.score}</strong>
            </div>
            <div class="hud-stat hud-stat-combo">
              <span class="hud-label">コンボ</span>
              <div class="hud-combo-row">
                <strong class="hud-val is-combo">${this.combo}</strong>
                ${renderComboPillHtml(this.combo)}
              </div>
            </div>
            <button type="button" class="btn-ghost btn-sm" data-action="wp-setup">せっていへ</button>
          </div>

          <div class="listening-progress-track">
            <div class="listening-progress-fill wp-progress-fill" style="width:${progressPct}%"></div>
          </div>

          <div class="wp-stage">
            <div class="wp-card-panel">
              <div class="wp-card-badges">
                <span class="badge-cat" style="background:${catInfo.softBg}; color:${catInfo.color}">${escapeHtml(catInfo.labelJa)}</span>
                <span class="badge-meta">${letterCount}もじ</span>
              </div>
              <div class="wp-art">${renderWordIllustration(word.illustrationKey, word)}</div>
              <div class="wp-ja">${escapeHtml(word.ja)}</div>
              <div class="wp-speak-row">
                <button type="button" class="btn-speak-large" data-action="wp-speak">
                  ${SPEAKER_ICON_SVG}
                  <span>発音を聴く</span>
                </button>
                <button type="button" class="btn-secondary btn-sm wp-slow-btn" data-action="wp-speak-slow" title="ゆっくり再生する">
                  🐢 ゆっくり
                </button>
              </div>
            </div>

            <div class="wp-work-panel">
              <div class="wp-guide-row">
                <img class="prompt-char" src="${guide.image}" alt="${guide.nameJa}" />
                <div class="karuta-feedback is-${this.feedbackType}">${escapeHtml(this.feedbackText)}</div>
              </div>

              <div class="wp-fourline-box ${this.questionSolved ? 'is-solved' : ''}">
                ${renderFourLineSvg({
                  word: word.en,
                  mode: 'answer',
                  customText: this.questionSolved ? word.en : assembled,
                  showPlaceholderSlots: word.en.length,
                })}
              </div>

              <div class="wp-slots-wrap">
                <div class="wp-slots-hint-label">${
                  this.questionSolved
                    ? 'かんせい！4線の位置もチェックしよう'
                    : '入れた文字をタップするとはずせるよ'
                }</div>
                <div class="wp-slots-row ${this.wrongFlash ? 'is-wrong-shake' : ''}" role="group" aria-label="こたえのわく">
                  ${this.renderSlotsMarkup(word)}
                </div>
              </div>

              <div class="wp-tiles-tray" role="group" aria-label="アルファベットタイル">
                ${this.tiles
                  .map(
                    (t) => `<button
                      type="button"
                      class="wp-tile ${t.used ? 'is-used' : ''}"
                      data-action="wp-tile"
                      data-tile-id="${t.id}"
                      ${t.used || this.questionSolved ? 'disabled' : ''}
                    >${escapeHtml(t.char)}</button>`
                  )
                  .join('')}
              </div>

              <div class="wp-controls">
                ${
                  this.questionSolved
                    ? `<button type="button" class="btn-primary btn-lg" data-action="wp-next">${this.qIndex + 1 >= this.queue.length ? 'けっかをみる ▶' : 'つぎのもんだい ▶'}</button>`
                    : `<button type="button" class="btn-accent" data-action="wp-hint">💡 ヒント</button>
                       <button type="button" class="btn-secondary" data-action="wp-shuffle">🔀 シャッフル</button>
                       <button type="button" class="btn-secondary" data-action="wp-reset">↺ やり直す</button>`
                }
              </div>
            </div>
          </div>
        </section>
      `;
    } else {
      const isPerfect = this.correctCount === this.queue.length && this.mistakeCount === 0;
      this.container.innerHTML = `
        <section class="mode-view wordpuzzle-view">
          <div class="result-card">
            ${isPerfect ? `<div class="perfect-ribbon">★ パーフェクト！全問クリア ★</div>` : ''}
            ${this.isNewBest ? `<div class="new-best-ribbon">NEW RECORD! ベストスコアこうしん！</div>` : ''}
            <img class="result-char" src="${guide.image}" alt="${guide.nameJa}" />
            <h2 class="result-title">ワードパズル クリア！</h2>
            <div class="result-stats-grid">
              <div class="result-stat-box">
                <span>せいかい数</span>
                <strong>${this.correctCount} / ${this.queue.length}</strong>
              </div>
              <div class="result-stat-box">
                <span>スコア</span>
                <strong>${this.score} てん</strong>
              </div>
              <div class="result-stat-box">
                <span>最大コンボ</span>
                <strong>${this.maxCombo} れんぞく</strong>
              </div>
              <div class="result-stat-box">
                <span>ヒント回数</span>
                <strong>${this.hintsUsed} かい</strong>
              </div>
            </div>
            <div class="result-actions">
              <button type="button" class="btn-primary btn-lg" data-action="wp-start">もういちど挑戦</button>
              <button type="button" class="btn-secondary" data-action="wp-setup">条件をかえる</button>
              <button type="button" class="btn-ghost" data-action="wp-home">ホームへ</button>
            </div>
          </div>
        </section>
      `;
    }

    this.bindEvents();
  }

  private bindEvents(): void {
    if (!this.container) return;
    this.container.onclick = (e) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-action]');
      if (!el) return;
      const action = el.dataset.action;

      if (action === 'wp-source') {
        const src = el.dataset.source as WordSourceOption | undefined;
        if (src === 'learned' || src === 'all') {
          this.wordSource = src;
          sound.playSfx('tap');
          this.render();
        }
      } else if (action === 'wp-grade') {
        this.gradeBand = (el.dataset.grade as GradeBand) || 'all';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'wp-count') {
        const n = Number(el.dataset.count);
        if (n === 5 || n === 10) {
          this.roundLength = n;
          sound.playSfx('tap');
          this.render();
        }
      } else if (action === 'wp-cat') {
        this.category = (el.dataset.cat as WordCategoryId | 'all') || 'all';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'wp-start') {
        this.startRound();
      } else if (action === 'wp-setup') {
        this.clearWrongTimer();
        sound.stopSpeech();
        celebration.dismiss();
        comboFx.clear();
        this.phase = 'ready';
        this.combo = 0;
        this.callbacks.onStateChange(0, 0, false);
        this.render();
      } else if (action === 'wp-home') {
        this.callbacks.onExitHome();
      } else if (action === 'wp-speak') {
        this.speakCurrent(0.88, 0, el);
      } else if (action === 'wp-speak-slow') {
        this.speakCurrent(0.62, 0, el);
      } else if (action === 'wp-tile') {
        const id = Number(el.dataset.tileId);
        if (Number.isFinite(id)) this.placeTile(id);
      } else if (action === 'wp-slot') {
        const idx = Number(el.dataset.slotIdx);
        if (Number.isFinite(idx)) this.removeSlotAt(idx);
      } else if (action === 'wp-hint') {
        this.giveHint();
      } else if (action === 'wp-shuffle') {
        this.shuffleRemainingTiles();
      } else if (action === 'wp-reset') {
        this.resetCurrentWord();
      } else if (action === 'wp-next') {
        this.nextQuestion();
      }
    };
  }
}
