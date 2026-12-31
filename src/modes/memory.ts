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

interface MemoryCardItem {
  uid: string;
  word: WordEntry;
  kind: 'en' | 'ja';
  flipped: boolean;
  matched: boolean;
}

export interface MemoryCallbacks {
  onStateChange: (score: number, combo: number, gameOver: boolean) => void;
  onExitHome: () => void;
}

export class MemoryMode implements ModeController {
  private container: HTMLElement | null = null;
  private category: WordCategoryId | 'all' = 'all';
  private gradeBand: GradeBand = 'all';
  private pairCount: 4 | 6 = 6;
  private phase: 'ready' | 'playing' | 'result' = 'ready';
  private cards: MemoryCardItem[] = [];
  private openUids: string[] = [];
  private lockTimer = 0;
  private pendingMismatch = false;
  private turns = 0;
  private mistakeCount = 0;
  private matchedPairs = 0;
  private combo = 0;
  private maxCombo = 0;
  private elapsedSec = 0;
  private lastMatchedWord: WordEntry | null = null;
  private feedbackText = '';
  private isNewBest = false;
  private callbacks: MemoryCallbacks;

  constructor(callbacks: MemoryCallbacks) {
    this.callbacks = callbacks;
  }

  mount(container: HTMLElement): void {
    this.container = container;
    this.phase = 'ready';
    this.combo = 0;
    this.maxCombo = 0;
    this.callbacks.onStateChange(0, 0, false);
    this.render();
  }

  unmount(): void {
    sound.stopSpeech();
    celebration.dismiss();
    comboFx.clear();
    this.container = null;
  }

  tick(dt: number): void {
    if (this.phase !== 'playing') return;

    const prevSec = Math.floor(this.elapsedSec);
    this.elapsedSec += dt;
    const nextSec = Math.floor(this.elapsedSec);
    if (nextSec !== prevSec) {
      const timeEl = this.container?.querySelector<HTMLElement>('.memory-time-val');
      if (timeEl) timeEl.textContent = formatTime(nextSec);
    }

    if (this.lockTimer > 0) {
      this.lockTimer -= dt;
      if (this.lockTimer <= 0 && this.pendingMismatch) {
        this.pendingMismatch = false;
        this.cards.forEach((c) => {
          if (!c.matched) c.flipped = false;
        });
        this.openUids = [];
        this.render();
      }
    }
  }

  private startGame(): void {
    celebration.dismiss();
    comboFx.clear();
    let pool = getWordsByFilter(this.category, this.gradeBand);
    if (pool.length < this.pairCount) {
      const sameCat = getWordsByCategory(this.category).filter(
        (w) => !pool.some((p) => p.id === w.id)
      );
      pool = [...pool, ...shuffle(sameCat).slice(0, this.pairCount - pool.length)];
    }
    if (pool.length < this.pairCount) {
      const extra = WORDS.filter((w) => !pool.some((p) => p.id === w.id));
      pool = [...pool, ...shuffle(extra).slice(0, this.pairCount - pool.length)];
    }
    const chosen = shuffle(pool).slice(0, this.pairCount);

    const deck: MemoryCardItem[] = [];
    chosen.forEach((w) => {
      deck.push({ uid: `${w.id}_en`, word: w, kind: 'en', flipped: false, matched: false });
      deck.push({ uid: `${w.id}_ja`, word: w, kind: 'ja', flipped: false, matched: false });
    });

    this.cards = shuffle(deck);
    this.openUids = [];
    this.lockTimer = 0;
    this.pendingMismatch = false;
    this.turns = 0;
    this.mistakeCount = 0;
    this.matchedPairs = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.elapsedSec = 0;
    this.lastMatchedWord = null;
    this.isNewBest = false;
    this.feedbackText = getCharacterForMode('memory').greeting;
    this.phase = 'playing';
    this.callbacks.onStateChange(0, 0, false);
    sound.playSfx('tap');
    this.render();
  }

  private flipCard(uid: string): void {
    if (this.phase !== 'playing' || this.lockTimer > 0) return;
    const card = this.cards.find((c) => c.uid === uid);
    if (!card || card.flipped || card.matched) return;

    card.flipped = true;
    this.openUids.push(uid);
    sound.playSfx('flip');

    let matchedWordToSpeak: WordEntry | null = null;
    let triggerComboUid: string | null = null;

    if (this.openUids.length === 2) {
      this.turns += 1;
      const [first, second] = this.openUids.map((id) => this.cards.find((c) => c.uid === id)!);
      const guide = getCharacterForMode('memory');

      if (first.word.id === second.word.id && first.kind !== second.kind) {
        first.matched = true;
        second.matched = true;
        this.matchedPairs += 1;
        this.combo += 1;
        this.maxCombo = Math.max(this.maxCombo, this.combo);
        this.lastMatchedWord = first.word;
        this.openUids = [];
        this.feedbackText =
          this.combo >= 2
            ? `${this.combo}コンボ！${guide.cheerCorrect[this.matchedPairs % guide.cheerCorrect.length]}`
            : guide.cheerCorrect[this.matchedPairs % guide.cheerCorrect.length];
        markWordStudied(first.word.id);
        recordAnswerResult('memory', true);
        recordWordResult(first.word.id, 'meaning', true);
        sound.playComboSfx(this.combo);
        matchedWordToSpeak = first.word;
        triggerComboUid = uid;
        const score = this.matchedPairs * 150 + Math.max(0, this.combo - 1) * 20;
        this.callbacks.onStateChange(score, this.combo, false);

        if (this.matchedPairs >= this.pairCount) {
          this.finishGame(first.word);
          return;
        }
      } else {
        this.combo = 0;
        this.mistakeCount += 1;
        this.pendingMismatch = true;
        this.lockTimer = 0.85;
        this.feedbackText = guide.cheerTryAgain[this.turns % guide.cheerTryAgain.length];
        recordAnswerResult('memory', false);
        sound.playSfx('wrong');
        this.callbacks.onStateChange(this.matchedPairs * 150, 0, false);
      }
    }

    this.render();
    if (triggerComboUid && this.combo >= 2) {
      const cardEl = this.container?.querySelector<HTMLElement>(`[data-uid="${triggerComboUid}"]`);
      comboFx.trigger(this.combo, cardEl);
    }
    if (matchedWordToSpeak) {
      const speakBtn = this.container?.querySelector<HTMLElement>('[data-action="mem-speak"]');
      sound.speakWord(matchedWordToSpeak.en, { delayMs: 280, triggerEl: speakBtn });
    }
  }

  private finishGame(lastWord?: WordEntry): void {
    comboFx.clear();
    this.phase = 'result';
    const save = getSave();
    const key = this.pairCount === 4 ? 'memoryBestTurns4' : 'memoryBestTurns6';
    const prevBest = save[key];
    if (prevBest === null || this.turns < prevBest) {
      this.isNewBest = true;
      updateSave((d) => {
        d[key] = this.turns;
      });
    }
    const isNoMiss = this.mistakeCount === 0;
    recordGameCompletion('memory', isNoMiss);
    const finalScore = Math.max(200, this.pairCount * 200 - Math.max(0, this.turns - this.pairCount) * 20);
    this.callbacks.onStateChange(finalScore, this.combo, true);
    this.render();
    celebration.show({
      badgeText: isNoMiss ? '★ PERFECT MEMORY ★' : '★ ALL PAIRS CLEAR ★',
      title: isNoMiss ? 'パーフェクト！全ペアせいかい！' : 'ぜんぶのペアを クリア！',
      subtitle: isNoMiss
        ? `1回もまちがえずに ${this.pairCount}ペア そろえたよ！`
        : `${this.turns}手で ぜんぶの英単語ペアを 見つけたよ！`,
      stats: [
        { label: 'めくった回数', value: `${this.turns}手` },
        { label: 'クリアタイム', value: formatTime(Math.floor(this.elapsedSec)) },
        { label: '最大コンボ', value: `${this.maxCombo}れんぞく` },
      ],
      primaryLabel: 'もういちど遊ぶ',
      secondaryLabel: 'けっかをみる',
      onPrimary: () => this.startGame(),
    });

    if (lastWord) {
      sound.speakWord(lastWord.en, { delayMs: 1150 });
    }
  }

  private render(): void {
    if (!this.container) return;
    const guide = getCharacterForMode('memory');
    const save = getSave();

    if (this.phase === 'ready') {
      this.container.innerHTML = `
        <section class="mode-view memory-view">
          <div class="setup-card">
            <div class="setup-hero">
              <img class="setup-char" src="${guide.image}" alt="${guide.nameJa}" />
              <div class="setup-intro">
                <h2 class="setup-title">神経衰弱（ペアさがし）</h2>
                <p class="setup-desc"><strong>英単語＋イラスト</strong> のカードと <strong>日本語訳</strong> のカードをペアにしよう！ペアがそろうと発音が再生されるよ。</p>
                <div class="best-pill-row">
                  <span class="best-pill">4ペア自己ベスト：<strong>${save.memoryBestTurns4 ? `${save.memoryBestTurns4}手` : 'まだなし'}</strong></span>
                  <span class="best-pill">6ペア自己ベスト：<strong>${save.memoryBestTurns6 ? `${save.memoryBestTurns6}手` : 'まだなし'}</strong></span>
                </div>
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カードのかず</label>
              <div class="segmented-control">
                <button type="button" class="seg-btn ${this.pairCount === 4 ? 'is-active' : ''}" data-action="mem-pairs" data-pairs="4">かんたん（4ペア / 8枚）</button>
                <button type="button" class="seg-btn ${this.pairCount === 6 ? 'is-active' : ''}" data-action="mem-pairs" data-pairs="6">ふつう（6ペア / 12枚）</button>
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">学年レベルをえらぶ</label>
              <div class="segmented-control">
                ${GRADE_BANDS.map(
                  (g) => `<button type="button" class="seg-btn ${this.gradeBand === g ? 'is-active' : ''}" data-action="mem-grade" data-grade="${g}">${GRADE_BAND_LABELS[g]}</button>`
                ).join('')}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カテゴリをえらぶ</label>
              <div class="category-strip is-wrap">
                <button type="button" class="cat-chip ${this.category === 'all' ? 'is-active' : ''}" data-action="mem-cat" data-cat="all">すべて</button>
                ${CATEGORIES.map(
                  (c) => `<button type="button" class="cat-chip ${this.category === c.id ? 'is-active' : ''}" data-action="mem-cat" data-cat="${c.id}" style="--chip-color:${c.color}; --chip-bg:${c.softBg}">${c.labelJa}</button>`
                ).join('')}
              </div>
            </div>

            <div class="setup-actions">
              <button type="button" class="btn-primary btn-lg" data-action="mem-start">ゲームをスタート！</button>
            </div>
          </div>
        </section>
      `;
    } else if (this.phase === 'playing') {
      this.container.innerHTML = `
        <section class="mode-view memory-view is-playing">
          <div class="game-hud-bar">
            <div class="hud-stat">
              <span class="hud-label">ペア</span>
              <strong class="hud-val">${this.matchedPairs} / ${this.pairCount}</strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">めくった回数</span>
              <strong class="hud-val">${this.turns}手</strong>
            </div>
            <div class="hud-stat hud-stat-combo">
              <span class="hud-label">コンボ</span>
              <div class="hud-combo-row">
                <strong class="hud-val is-combo">${this.combo}</strong>
                ${renderComboPillHtml(this.combo)}
              </div>
            </div>
            <div class="hud-stat">
              <span class="hud-label">タイム</span>
              <strong class="hud-val memory-time-val">${formatTime(Math.floor(this.elapsedSec))}</strong>
            </div>
            <button type="button" class="btn-ghost btn-sm" data-action="mem-setup">やりなおす</button>
          </div>

          <div class="memory-banner">
            <img class="prompt-char" src="${guide.image}" alt="${guide.nameJa}" />
            <div class="memory-banner-body">
              <div class="memory-feedback">${escapeHtml(this.feedbackText)}</div>
              ${
                this.lastMatchedWord
                  ? `<div class="memory-matched-pill">
                      <span class="matched-pair-label">${escapeHtml(this.lastMatchedWord.en)} ＝ ${escapeHtml(this.lastMatchedWord.ja)}</span>
                      <button type="button" class="vocab-speak-btn" data-action="mem-speak" aria-label="発音を聴く">${SPEAKER_ICON_SVG}</button>
                    </div>`
                  : ''
              }
            </div>
            ${
              this.lastMatchedWord
                ? `<div class="memory-mini-4line">${renderFourLineSvg({ word: this.lastMatchedWord.en, mode: 'answer', compact: true })}</div>`
                : ''
            }
          </div>

          <div class="memory-grid is-pairs-${this.pairCount}">
            ${this.cards
              .map((c) => {
                const isUp = c.flipped || c.matched;
                return `
                  <button type="button" class="mem-card ${isUp ? 'is-flipped' : ''} ${c.matched ? 'is-matched' : ''} is-kind-${c.kind}" data-action="mem-flip" data-uid="${c.uid}">
                    <div class="mem-card-inner">
                      <div class="mem-card-back">
                        <span class="mem-back-badge">${c.kind === 'en' ? 'EN' : '日'}</span>
                        <span class="mem-back-mark">★</span>
                      </div>
                      <div class="mem-card-front">
                        ${
                          c.kind === 'en'
                            ? `<div class="mem-art">${renderWordIllustration(c.word.illustrationKey, c.word)}</div>
                               <div class="mem-en">${escapeHtml(c.word.en)}</div>`
                            : `<span class="mem-ja-tag">にほんご</span>
                               <div class="mem-ja">${escapeHtml(c.word.ja)}</div>`
                        }
                      </div>
                    </div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </section>
      `;
    } else {
      this.container.innerHTML = `
        <section class="mode-view memory-view">
          <div class="result-card">
            ${this.isNewBest ? `<div class="new-best-ribbon">NEW RECORD! 最小手数こうしん！</div>` : ''}
            <img class="result-char" src="${guide.image}" alt="${guide.nameJa}" />
            <h2 class="result-title">ぜんぶのペアを見つけたよ！</h2>
            <div class="result-stats-grid">
              <div class="result-stat-box">
                <span>めくった回数</span>
                <strong>${this.turns} 手</strong>
              </div>
              <div class="result-stat-box">
                <span>クリアタイム</span>
                <strong>${formatTime(Math.floor(this.elapsedSec))}</strong>
              </div>
              <div class="result-stat-box">
                <span>最大コンボ</span>
                <strong>${this.maxCombo} れんぞく</strong>
              </div>
            </div>
            <div class="result-actions">
              <button type="button" class="btn-primary btn-lg" data-action="mem-start">もういちど遊ぶ</button>
              <button type="button" class="btn-secondary" data-action="mem-setup">設定をかえる</button>
              <button type="button" class="btn-ghost" data-action="mem-home">ホームへ</button>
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

      if (action === 'mem-pairs') {
        this.pairCount = Number(el.dataset.pairs) === 4 ? 4 : 6;
        sound.playSfx('tap');
        this.render();
      } else if (action === 'mem-grade') {
        this.gradeBand = (el.dataset.grade as GradeBand) || 'all';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'mem-cat') {
        this.category = (el.dataset.cat as WordCategoryId | 'all') || 'all';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'mem-start') {
        this.startGame();
      } else if (action === 'mem-setup') {
        this.phase = 'ready';
        this.combo = 0;
        this.callbacks.onStateChange(0, 0, false);
        this.render();
      } else if (action === 'mem-home') {
        this.callbacks.onExitHome();
      } else if (action === 'mem-flip') {
        const uid = el.dataset.uid;
        if (uid) this.flipCard(uid);
      } else if (action === 'mem-speak') {
        if (this.lastMatchedWord) sound.speakWord(this.lastMatchedWord.en, { triggerEl: el });
      }
    };
  }
}

function formatTime(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
