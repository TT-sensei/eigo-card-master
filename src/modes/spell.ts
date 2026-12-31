import { GradeBand, WordCategoryId, WordEntry } from '../types';
import { CATEGORIES } from '../data/categories';
import { GRADE_BANDS, GRADE_BAND_LABELS, getWordsByCategory, getWordsByFilter, WORDS } from '../data/words';
import { getCharacterForMode } from '../data/characters';
import { renderWordIllustration } from '../art/illustrations';
import { renderFourLineSvg } from '../components/fourLineGuide';
import { SPEAKER_ICON_SVG, escapeHtml } from '../components/wordCard';
import { celebration } from '../components/celebrationOverlay';
import { comboFx, renderComboPillHtml } from '../components/comboEffects';
import { sound } from '../audio/soundManager';
import { getSave, markWordStudied, recordAnswerResult, recordGameCompletion, recordWordResult, updateSave } from '../storage';
import { ModeController } from './encyclopedia';

interface LetterTile {
  id: number;
  char: string;
  used: boolean;
}

const QUESTIONS_PER_ROUND = 5;

export interface SpellCallbacks {
  onStateChange: (score: number, combo: number, gameOver: boolean) => void;
  onExitHome: () => void;
}

export class SpellMode implements ModeController {
  private container: HTMLElement | null = null;
  private category: WordCategoryId | 'all' = 'all';
  private gradeBand: GradeBand = 'all';
  private phase: 'ready' | 'playing' | 'result' = 'ready';
  private queue: WordEntry[] = [];
  private qIndex = 0;
  private tiles: LetterTile[] = [];
  private pickedTileIds: number[] = [];
  private score = 0;
  private streak = 0;
  private maxStreak = 0;
  private correctCount = 0;
  private mistakeCount = 0;
  private questionSolved = false;
  private feedbackText = '';
  private feedbackType: 'neutral' | 'good' | 'bad' = 'neutral';
  private callbacks: SpellCallbacks;

  constructor(callbacks: SpellCallbacks) {
    this.callbacks = callbacks;
  }

  mount(container: HTMLElement): void {
    this.container = container;
    this.phase = 'ready';
    this.streak = 0;
    this.maxStreak = 0;
    this.callbacks.onStateChange(0, 0, false);
    this.render();
  }

  unmount(): void {
    sound.stopSpeech();
    celebration.dismiss();
    comboFx.clear();
    this.container = null;
  }

  onKeyDown(e: KeyboardEvent): void {
    if (this.phase !== 'playing' || this.questionSolved) return;
    if (e.key === 'Backspace') {
      e.preventDefault();
      this.undoLastLetter();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      this.checkAnswer();
      return;
    }
    const ch = e.key.toLowerCase();
    if (/^[a-z]$/.test(ch)) {
      const tile = this.tiles.find((t) => !t.used && t.char === ch);
      if (tile) {
        this.pickTile(tile.id);
      }
    }
  }

  private getCurrentWord(): WordEntry | null {
    return this.queue[this.qIndex] || null;
  }

  private getCleanTarget(word: WordEntry): string {
    // Keep letters only (strip spaces for multi-word expressions like "thank you")
    return word.en.toLowerCase().replace(/\s+/g, '');
  }

  private getAssembledText(): string {
    const word = this.getCurrentWord();
    if (!word) return '';
    const letters = this.pickedTileIds
      .map((id) => this.tiles.find((t) => t.id === id)?.char || '')
      .join('');
    // Re-insert spaces at exact positions for multi-word expressions
    let out = '';
    let li = 0;
    for (let i = 0; i < word.en.length && li < letters.length; i++) {
      if (word.en[i] === ' ') {
        out += ' ';
      } else {
        out += letters[li++];
      }
    }
    return out;
  }

  private speakCurrent(delayMs = 0, triggerEl?: HTMLElement | null): void {
    const word = this.getCurrentWord();
    if (!word) return;
    const btn = triggerEl ?? this.container?.querySelector<HTMLElement>('[data-action="spell-speak"]');
    sound.speakWord(word.en, { delayMs, triggerEl: btn });
  }

  private startRound(): void {
    celebration.dismiss();
    comboFx.clear();
    const isSpellable = (w: WordEntry) => {
      if (!/^[a-zA-Z\s]+$/.test(w.en)) return false;
      const len = w.en.replace(/\s+/g, '').length;
      return len >= 2 && len <= 12;
    };
    let pool = getWordsByFilter(this.category, this.gradeBand).filter(isSpellable);
    if (pool.length < QUESTIONS_PER_ROUND) {
      const sameCat = getWordsByCategory(this.category).filter(
        (w) => isSpellable(w) && !pool.some((p) => p.id === w.id)
      );
      pool = [...pool, ...shuffle(sameCat).slice(0, QUESTIONS_PER_ROUND - pool.length)];
    }
    if (pool.length < QUESTIONS_PER_ROUND) {
      const extra = WORDS.filter((w) => isSpellable(w) && !pool.some((p) => p.id === w.id));
      pool = [...pool, ...shuffle(extra).slice(0, QUESTIONS_PER_ROUND - pool.length)];
    }
    this.queue = shuffle(pool).slice(0, QUESTIONS_PER_ROUND);
    this.qIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.correctCount = 0;
    this.mistakeCount = 0;
    this.phase = 'playing';
    this.loadQuestion();
    this.callbacks.onStateChange(0, 0, false);
    this.render();
    this.speakCurrent(140);
  }

  private loadQuestion(): void {
    const word = this.getCurrentWord();
    if (!word) return;
    const target = this.getCleanTarget(word);
    const chars = shuffle(target.split(''));
    this.tiles = chars.map((ch, idx) => ({ id: idx, char: ch, used: false }));
    this.pickedTileIds = [];
    this.questionSolved = false;
    this.feedbackText = getCharacterForMode('spell').greeting;
    this.feedbackType = 'neutral';
  }

  private pickTile(tileId: number): void {
    if (this.questionSolved) return;
    const tile = this.tiles.find((t) => t.id === tileId);
    if (!tile || tile.used) return;
    tile.used = true;
    this.pickedTileIds.push(tile.id);
    sound.playSfx('tap');

    const word = this.getCurrentWord();
    if (word && this.pickedTileIds.length === this.getCleanTarget(word).length) {
      this.checkAnswer();
    } else {
      this.render();
    }
  }

  private undoLastLetter(): void {
    if (this.questionSolved || this.pickedTileIds.length === 0) return;
    const lastId = this.pickedTileIds.pop()!;
    const tile = this.tiles.find((t) => t.id === lastId);
    if (tile) tile.used = false;
    sound.playSfx('tap');
    this.render();
  }

  private clearLetters(): void {
    if (this.questionSolved) return;
    this.tiles.forEach((t) => (t.used = false));
    this.pickedTileIds = [];
    sound.playSfx('tap');
    this.render();
  }

  private giveHint(): void {
    const word = this.getCurrentWord();
    if (!word || this.questionSolved) return;
    const target = this.getCleanTarget(word);

    // Find first index where current picked letters diverge or end
    let matchLen = 0;
    while (matchLen < this.pickedTileIds.length) {
      const ch = this.tiles.find((t) => t.id === this.pickedTileIds[matchLen])?.char;
      if (ch === target[matchLen]) {
        matchLen++;
      } else {
        break;
      }
    }

    // Roll back any incorrect tail
    while (this.pickedTileIds.length > matchLen) {
      const removed = this.pickedTileIds.pop()!;
      const t = this.tiles.find((x) => x.id === removed);
      if (t) t.used = false;
    }

    // Place the next correct letter
    if (matchLen < target.length) {
      const neededChar = target[matchLen];
      const tile = this.tiles.find((t) => !t.used && t.char === neededChar);
      if (tile) {
        this.pickTile(tile.id);
      }
    }
  }

  private checkAnswer(): void {
    const word = this.getCurrentWord();
    if (!word || this.questionSolved) return;
    const target = this.getCleanTarget(word);
    const attempt = this.pickedTileIds
      .map((id) => this.tiles.find((t) => t.id === id)?.char || '')
      .join('');
    const guide = getCharacterForMode('spell');

    let solvedNow = false;

    if (attempt === target) {
      solvedNow = true;
      this.questionSolved = true;
      this.correctCount += 1;
      this.streak += 1;
      this.maxStreak = Math.max(this.maxStreak, this.streak);
      this.score += 100 + Math.min(50, (this.streak - 1) * 15);
      this.feedbackText =
        this.streak >= 2
          ? `${this.streak}コンボ！${guide.cheerCorrect[this.correctCount % guide.cheerCorrect.length]}`
          : guide.cheerCorrect[this.correctCount % guide.cheerCorrect.length];
      this.feedbackType = 'good';
      markWordStudied(word.id);
      recordAnswerResult('spell', true);
      recordWordResult(word.id, 'write', true);
      updateSave((d) => {
        d.spellBestStreak = Math.max(d.spellBestStreak, this.streak);
      });
      sound.playComboSfx(this.streak);
      this.callbacks.onStateChange(this.score, this.streak, false);
    } else {
      this.streak = 0;
      this.mistakeCount += 1;
      this.feedbackText = 'おしい！もういちどならべてみよう（ヒントも使えるよ）';
      this.feedbackType = 'bad';
      recordAnswerResult('spell', false);
      recordWordResult(word.id, 'write', false);
      sound.playSfx('wrong');
      this.callbacks.onStateChange(this.score, 0, false);
    }
    this.render();
    if (solvedNow) {
      const boxEl = this.container?.querySelector<HTMLElement>('.spell-fourline-box');
      comboFx.trigger(this.streak, boxEl);
      this.speakCurrent(300);
    }
  }

  private nextQuestion(): void {
    if (this.qIndex + 1 >= this.queue.length) {
      sound.stopSpeech();
      comboFx.clear();
      this.phase = 'result';
      const isPerfect = this.correctCount === this.queue.length && this.mistakeCount === 0;
      recordGameCompletion('spell', isPerfect);
      this.callbacks.onStateChange(this.score, this.streak, true);
      this.render();

      if (isPerfect) {
        celebration.show({
          badgeText: '★ PERFECT SPELLING ★',
          title: 'パーフェクト！全問せいかい！',
          subtitle: `${this.queue.length}もん 1回もまちがえずに つづりを完成したよ！`,
          stats: [
            { label: 'せいかい数', value: `${this.correctCount} / ${this.queue.length}` },
            { label: 'スコア', value: `${this.score}てん` },
            { label: '最大コンボ', value: `${this.maxStreak}れんぞく` },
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
      this.speakCurrent(140);
    }
  }

  private render(): void {
    if (!this.container) return;
    const guide = getCharacterForMode('spell');
    const save = getSave();

    if (this.phase === 'ready') {
      this.container.innerHTML = `
        <section class="mode-view spell-view">
          <div class="setup-card">
            <div class="setup-hero">
              <img class="setup-char" src="${guide.image}" alt="${guide.nameJa}" />
              <div class="setup-intro">
                <h2 class="setup-title">スペルチャレンジ</h2>
                <p class="setup-desc">イラストと日本語をみて、文字タイルをならべて英単語のつづりを完成させよう！（キーボード入力もOK）</p>
                <div class="best-pill-row">
                  <span class="best-pill">さいこう連続正解：<strong>${save.spellBestStreak}もん</strong></span>
                </div>
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">学年レベルをえらぶ</label>
              <div class="segmented-control">
                ${GRADE_BANDS.map(
                  (g) => `<button type="button" class="seg-btn ${this.gradeBand === g ? 'is-active' : ''}" data-action="spell-grade" data-grade="${g}">${GRADE_BAND_LABELS[g]}</button>`
                ).join('')}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カテゴリをえらぶ</label>
              <div class="category-strip is-wrap">
                <button type="button" class="cat-chip ${this.category === 'all' ? 'is-active' : ''}" data-action="spell-cat" data-cat="all">すべて</button>
                ${CATEGORIES.map(
                  (c) => `<button type="button" class="cat-chip ${this.category === c.id ? 'is-active' : ''}" data-action="spell-cat" data-cat="${c.id}" style="--chip-color:${c.color}; --chip-bg:${c.softBg}">${c.labelJa}</button>`
                ).join('')}
              </div>
            </div>

            <div class="setup-actions">
              <button type="button" class="btn-primary btn-lg" data-action="spell-start">5問チャレンジをスタート！</button>
            </div>
          </div>
        </section>
      `;
    } else if (this.phase === 'playing') {
      const word = this.getCurrentWord()!;
      const assembled = this.getAssembledText();
      this.container.innerHTML = `
        <section class="mode-view spell-view is-playing">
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
                <strong class="hud-val is-combo">${this.streak}</strong>
                ${renderComboPillHtml(this.streak)}
              </div>
            </div>
          </div>

          <div class="spell-stage">
            <div class="spell-card-panel">
              <div class="spell-art">${renderWordIllustration(word.illustrationKey, word)}</div>
              <div class="spell-clue-row">
                <div class="spell-ja">${escapeHtml(word.ja)}</div>
                <button type="button" class="btn-speak-large" data-action="spell-speak">
                  ${SPEAKER_ICON_SVG}
                  <span>発音を聴く</span>
                </button>
              </div>
            </div>

            <div class="spell-work-panel">
              <div class="spell-guide-row">
                <img class="prompt-char" src="${guide.image}" alt="${guide.nameJa}" />
                <div class="karuta-feedback is-${this.feedbackType}">${escapeHtml(this.feedbackText)}</div>
              </div>

              <div class="spell-fourline-box ${this.questionSolved ? 'is-solved' : ''}">
                ${renderFourLineSvg({
                  word: word.en,
                  mode: 'answer',
                  customText: assembled,
                  showPlaceholderSlots: word.en.length,
                })}
              </div>

              <div class="spell-tiles">
                ${this.tiles
                  .map(
                    (t) => `<button type="button" class="letter-tile ${t.used ? 'is-used' : ''}" data-action="spell-tile" data-tile-id="${t.id}" ${t.used || this.questionSolved ? 'disabled' : ''}>${escapeHtml(t.char)}</button>`
                  )
                  .join('')}
              </div>

              <div class="spell-controls">
                ${
                  this.questionSolved
                    ? `<button type="button" class="btn-primary btn-lg" data-action="spell-next">${this.qIndex + 1 >= this.queue.length ? 'けっかをみる' : 'つぎのもんだい ▶'}</button>`
                    : `<button type="button" class="btn-secondary" data-action="spell-undo">1文字もどす</button>
                       <button type="button" class="btn-secondary" data-action="spell-clear">ぜんぶ消す</button>
                       <button type="button" class="btn-accent" data-action="spell-hint">ヒント（1文字入れる）</button>`
                }
              </div>
            </div>
          </div>
        </section>
      `;
    } else {
      this.container.innerHTML = `
        <section class="mode-view spell-view">
          <div class="result-card">
            <img class="result-char" src="${guide.image}" alt="${guide.nameJa}" />
            <h2 class="result-title">スペルチャレンジ クリア！</h2>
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
                <strong>${this.maxStreak} れんぞく</strong>
              </div>
            </div>
            <div class="result-actions">
              <button type="button" class="btn-primary btn-lg" data-action="spell-start">もういちど挑戦</button>
              <button type="button" class="btn-secondary" data-action="spell-setup">カテゴリをかえる</button>
              <button type="button" class="btn-ghost" data-action="spell-home">ホームへ</button>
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

      if (action === 'spell-grade') {
        this.gradeBand = (el.dataset.grade as GradeBand) || 'all';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'spell-cat') {
        this.category = (el.dataset.cat as WordCategoryId | 'all') || 'all';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'spell-start') {
        this.startRound();
      } else if (action === 'spell-setup') {
        this.phase = 'ready';
        this.streak = 0;
        this.callbacks.onStateChange(0, 0, false);
        this.render();
      } else if (action === 'spell-home') {
        this.callbacks.onExitHome();
      } else if (action === 'spell-speak') {
        this.speakCurrent(0, el);
      } else if (action === 'spell-tile') {
        const id = Number(el.dataset.tileId);
        if (Number.isFinite(id)) this.pickTile(id);
      } else if (action === 'spell-undo') {
        this.undoLastLetter();
      } else if (action === 'spell-clear') {
        this.clearLetters();
      } else if (action === 'spell-hint') {
        this.giveHint();
      } else if (action === 'spell-next') {
        this.nextQuestion();
      }
    };
  }
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
