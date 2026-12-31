import { GradeBand, WordCategoryId, WordEntry } from '../types';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import {
  GRADE_BANDS,
  GRADE_BAND_LABELS,
  getGradeBand,
  getWordsByFilter,
} from '../data/words';
import { getCharacterForMode } from '../data/characters';
import { renderWordIllustration } from '../art/illustrations';
import { renderFourLineSvg } from '../components/fourLineGuide';
import { SPEAKER_ICON_SVG, escapeHtml } from '../components/wordCard';
import { celebration } from '../components/celebrationOverlay';
import { comboFx, renderComboPillHtml } from '../components/comboEffects';
import { sound } from '../audio/soundManager';
import {
  getSave,
  markWordStudied,
  recordAnswerResult,
  recordWordResult,
  recordGameCompletion,
  updateSave,
} from '../storage';
import { ModeController } from './encyclopedia';

type DeckSizeOption = 10 | 20 | 30 | 'all';

const DECK_SIZE_OPTIONS: { value: DeckSizeOption; label: string }[] = [
  { value: 10, label: '10まい' },
  { value: 20, label: '20まい' },
  { value: 30, label: '30まい' },
  { value: 'all', label: 'ぜんぶ' },
];

export interface FlashcardCallbacks {
  onStateChange: (score: number, combo: number, gameOver: boolean) => void;
  onExitHome: () => void;
}

export class FlashcardMode implements ModeController {
  private container: HTMLElement | null = null;
  private category: WordCategoryId | 'all' = 'all';
  private gradeBand: GradeBand = 'all';
  private deckSize: DeckSizeOption = 10;
  private autoSpeakOnFlip = true;
  private phase: 'ready' | 'playing' | 'pass-summary' | 'result' = 'ready';

  private sessionDeck: WordEntry[] = [];
  private passQueue: WordEntry[] = [];
  private passIndex = 0;
  private reviewQueue: WordEntry[] = [];
  private knownIds = new Set<string>();
  private everMissedIds = new Set<string>();
  private passNumber = 1;
  private isFlipped = false;

  private score = 0;
  private combo = 0;
  private maxCombo = 0;
  private isNewBest = false;
  private feedbackText = '';
  private feedbackType: 'neutral' | 'good' | 'bad' = 'neutral';
  private cardAnimClass = '';

  private callbacks: FlashcardCallbacks;

  constructor(callbacks: FlashcardCallbacks) {
    this.callbacks = callbacks;
  }

  mount(container: HTMLElement): void {
    this.container = container;
    this.phase = 'ready';
    this.score = 0;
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

  onKeyDown(e: KeyboardEvent): void {
    if (this.phase !== 'playing') return;

    if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      this.toggleFlip();
    } else if (e.key === 'ArrowRight' || e.key === '1' || e.key.toLowerCase() === 'o') {
      e.preventDefault();
      const btn = this.container?.querySelector<HTMLElement>('[data-action="fc-know"]');
      this.handleKnow(btn);
    } else if (e.key === 'ArrowLeft' || e.key === '2' || e.key.toLowerCase() === 'x') {
      e.preventDefault();
      this.handleReview();
    } else if (e.key.toLowerCase() === 'r') {
      e.preventDefault();
      this.speakCurrent(0, 0.88);
    }
  }

  private getCurrentWord(): WordEntry | null {
    return this.passQueue[this.passIndex] || null;
  }

  private getFilteredPool(): WordEntry[] {
    return getWordsByFilter(this.category, this.gradeBand);
  }

  private getEffectiveDeckCount(poolLength: number): number {
    if (this.deckSize === 'all') return poolLength;
    return Math.min(poolLength, this.deckSize);
  }

  private speakCurrent(delayMs = 0, rate = 0.88, triggerEl?: HTMLElement | null): void {
    const word = this.getCurrentWord();
    if (!word) return;
    const btn =
      triggerEl ?? this.container?.querySelector<HTMLElement>('[data-action="fc-speak"]');
    sound.speakWord(word.en, { delayMs, rate, triggerEl: btn });
  }

  private startSession(): void {
    const pool = this.getFilteredPool();
    if (pool.length === 0) return;

    celebration.dismiss();
    comboFx.clear();
    sound.stopSpeech();

    const count = this.getEffectiveDeckCount(pool.length);
    this.sessionDeck = shuffle(pool).slice(0, count);
    this.passQueue = [...this.sessionDeck];
    this.passIndex = 0;
    this.reviewQueue = [];
    this.knownIds.clear();
    this.everMissedIds.clear();
    this.passNumber = 1;
    this.isFlipped = false;

    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.isNewBest = false;
    this.feedbackText = getCharacterForMode('flashcard').greeting;
    this.feedbackType = 'neutral';
    this.cardAnimClass = 'is-entering';
    this.phase = 'playing';

    this.callbacks.onStateChange(0, 0, false);
    sound.playSfx('tap');
    this.render();
  }

  private startReviewPass(): void {
    if (this.reviewQueue.length === 0) return;

    celebration.dismiss();
    comboFx.clear();
    sound.stopSpeech();

    this.passQueue = shuffle(this.reviewQueue);
    this.reviewQueue = [];
    this.passIndex = 0;
    this.passNumber += 1;
    this.isFlipped = false;
    this.feedbackText = `${this.passNumber}かいめの復習スタート！こんどは わかるかな？`;
    this.feedbackType = 'neutral';
    this.cardAnimClass = 'is-entering';
    this.phase = 'playing';

    sound.playSfx('tap');
    this.render();
  }

  private toggleFlip(): void {
    if (this.phase !== 'playing') return;
    this.isFlipped = !this.isFlipped;
    sound.playSfx('flip');

    const cardEl = this.container?.querySelector<HTMLElement>('.fc-card');
    if (cardEl) {
      cardEl.classList.toggle('is-flipped', this.isFlipped);
      cardEl.setAttribute('aria-pressed', this.isFlipped ? 'true' : 'false');
    }
    const flipBtn = this.container?.querySelector<HTMLElement>('[data-action="fc-flip-btn"]');
    if (flipBtn) {
      flipBtn.textContent = this.isFlipped ? '↺ おもてにもどす' : '↻ うらをみる（こたえ）';
    }

    if (this.isFlipped && this.autoSpeakOnFlip) {
      this.speakCurrent(160, 0.88);
    }
  }

  private handleKnow(anchorEl?: HTMLElement | null): void {
    if (this.phase !== 'playing') return;
    const word = this.getCurrentWord();
    if (!word) return;

    sound.stopSpeech();
    this.knownIds.add(word.id);
    this.combo += 1;
    this.maxCombo = Math.max(this.maxCombo, this.combo);
    this.score += 100 + Math.min(50, (this.combo - 1) * 10);

    const guide = getCharacterForMode('flashcard');
    this.feedbackText =
      this.combo >= 3
        ? `${this.combo}れんぞく「わかる」！${guide.cheerCorrect[this.knownIds.size % guide.cheerCorrect.length]}`
        : guide.cheerCorrect[this.knownIds.size % guide.cheerCorrect.length];
    this.feedbackType = 'good';

    markWordStudied(word.id);
    recordAnswerResult('flashcard', true);
    recordWordResult(word.id, 'meaning', true);
    sound.playComboSfx(this.combo);
    this.callbacks.onStateChange(this.score, this.combo, false);

    if (this.combo >= 2 && anchorEl) {
      comboFx.trigger(this.combo, anchorEl);
    }

    this.advanceCard();
  }

  private handleReview(): void {
    if (this.phase !== 'playing') return;
    const word = this.getCurrentWord();
    if (!word) return;

    sound.stopSpeech();
    if (!this.reviewQueue.some((w) => w.id === word.id)) {
      this.reviewQueue.push(word);
    }
    this.everMissedIds.add(word.id);
    this.combo = 0;

    const guide = getCharacterForMode('flashcard');
    this.feedbackText = `「${word.en}（${word.ja}）」を もういちどリストに入れたよ！${guide.cheerTryAgain[this.reviewQueue.length % guide.cheerTryAgain.length]}`;
    this.feedbackType = 'bad';

    recordAnswerResult('flashcard', false);
    recordWordResult(word.id, 'meaning', false);
    sound.playSfx('wrong');
    this.callbacks.onStateChange(this.score, 0, false);

    this.advanceCard();
  }

  private advanceCard(): void {
    this.isFlipped = false;
    if (this.passIndex + 1 < this.passQueue.length) {
      this.passIndex += 1;
      this.cardAnimClass = 'is-entering';
      this.render();
      return;
    }

    if (this.reviewQueue.length > 0) {
      this.phase = 'pass-summary';
      sound.playSfx('reveal');
      this.render();
      return;
    }

    this.finishSession();
  }

  private finishSession(): void {
    sound.stopSpeech();
    comboFx.clear();
    this.phase = 'result';

    const total = this.sessionDeck.length;
    const isPerfect = this.everMissedIds.size === 0 && total > 0;
    const firstPassKnown = total - this.everMissedIds.size;
    const firstPassPct = total > 0 ? Math.round((firstPassKnown / total) * 100) : 100;

    const save = getSave();
    if (total > save.flashcardBestKnown) {
      this.isNewBest = true;
      updateSave((d) => {
        d.flashcardBestKnown = Math.max(d.flashcardBestKnown, total);
      });
    }

    recordGameCompletion('flashcard', isPerfect);
    this.callbacks.onStateChange(this.score, this.combo, true);
    this.render();

    celebration.show({
      badgeText: isPerfect ? '★ PERFECT FLASHCARDS ★' : '★ ALL CARDS MASTERED ★',
      title: isPerfect ? 'パーフェクト！ぜんぶ1回でわかった！' : 'ぜんぶの単語が「わかる」になったよ！',
      subtitle: isPerfect
        ? `${total}まい ぜんぶ一発でクリア！すごい記憶力だね！`
        : `さいごまで あきらめずに ${total}まい マスターしたよ！`,
      stats: [
        { label: 'マスターした単語', value: `${total}まい` },
        { label: '1かいめ正答率', value: `${firstPassPct}%` },
        { label: 'かかったラウンド', value: `${this.passNumber}かい` },
      ],
      primaryLabel: 'もういちど挑戦',
      secondaryLabel: 'けっかをみる',
      onPrimary: () => this.startSession(),
    });
  }

  private render(): void {
    if (!this.container) return;
    const guide = getCharacterForMode('flashcard');
    const save = getSave();

    if (this.phase === 'ready') {
      const pool = this.getFilteredPool();
      const effectiveCount = this.getEffectiveDeckCount(pool.length);
      const clearCount = save.studyRecord.modeClears.flashcard;

      this.container.innerHTML = `
        <section class="mode-view flashcard-view">
          <div class="setup-card">
            <div class="setup-hero">
              <img class="setup-char" src="${guide.image}" alt="${guide.nameJa}" />
              <div class="setup-intro">
                <h2 class="setup-title">暗記カードテスト</h2>
                <p class="setup-desc">じぶんのペースでカードを1まいずつめくって確認しよう！「<strong>わかる</strong>」と「<strong>もういちど</strong>」に仕分けて、苦手な単語をくりかえし復習できるよ。</p>
                <div class="best-pill-row">
                  <span class="best-pill">さいこう達成：<strong>${save.flashcardBestKnown > 0 ? `${save.flashcardBestKnown}まい` : 'まだなし'}</strong></span>
                  <span class="best-pill">クリア回数：<strong>${clearCount}かい</strong></span>
                </div>
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カードのかず</label>
              <div class="segmented-control">
                ${DECK_SIZE_OPTIONS.map(
                  (opt) =>
                    `<button type="button" class="seg-btn ${this.deckSize === opt.value ? 'is-active' : ''}" data-action="fc-size" data-size="${opt.value}">${opt.label}</button>`
                ).join('')}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">学年レベルをえらぶ</label>
              <div class="segmented-control">
                ${GRADE_BANDS.map(
                  (g) =>
                    `<button type="button" class="seg-btn ${this.gradeBand === g ? 'is-active' : ''}" data-action="fc-grade" data-grade="${g}">${GRADE_BAND_LABELS[g]}</button>`
                ).join('')}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カテゴリをえらぶ（たいしょう：<strong>${pool.length}語</strong>）</label>
              <div class="category-strip is-wrap">
                <button type="button" class="cat-chip ${this.category === 'all' ? 'is-active' : ''}" data-action="fc-cat" data-cat="all">すべて</button>
                ${CATEGORIES.map(
                  (c) =>
                    `<button type="button" class="cat-chip ${this.category === c.id ? 'is-active' : ''}" data-action="fc-cat" data-cat="${c.id}" style="--chip-color:${c.color}; --chip-bg:${c.softBg}">${c.labelJa}</button>`
                ).join('')}
              </div>
            </div>

            <div class="setup-section">
              <label class="fc-toggle-row">
                <input type="checkbox" data-action="fc-autospeak" ${this.autoSpeakOnFlip ? 'checked' : ''} />
                <span>カードをめくったときに英語の発音を自動で再生する</span>
              </label>
            </div>

            ${
              pool.length === 0
                ? `<div class="fc-empty-notice">この学年とカテゴリの組み合わせには単語がないよ。ほかの条件をえらんでね！</div>`
                : ''
            }

            <div class="setup-actions">
              <button
                type="button"
                class="btn-primary btn-lg"
                data-action="fc-start"
                ${pool.length === 0 ? 'disabled' : ''}
              >
                ${pool.length === 0 ? '単語をえらんでね' : `${effectiveCount}まいで テストをスタート！`}
              </button>
            </div>
          </div>
        </section>
      `;
    } else if (this.phase === 'playing') {
      const word = this.getCurrentWord()!;
      const cat = CATEGORY_MAP[word.category];
      const totalDeck = this.sessionDeck.length;
      const remainingInPass = this.passQueue.length - this.passIndex;
      const knownCount = this.knownIds.size;
      const reviewCount = this.reviewQueue.length;
      const masteryPct = totalDeck > 0 ? Math.round((knownCount / totalDeck) * 100) : 0;
      const animCls = this.cardAnimClass;
      this.cardAnimClass = '';

      this.container.innerHTML = `
        <section class="mode-view flashcard-view is-playing">
          <div class="game-hud-bar fc-hud-bar">
            <div class="hud-stat">
              <span class="hud-label">${this.passNumber > 1 ? `復習 ${this.passNumber}かいめ` : 'のこり'}</span>
              <strong class="hud-val">${this.passIndex + 1} / ${this.passQueue.length}<span class="fc-hud-sub">（あと${remainingInPass}）</span></strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">わかる</span>
              <strong class="hud-val fc-val-know">${knownCount}</strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">もういちど</span>
              <strong class="hud-val fc-val-review">${reviewCount}</strong>
            </div>
            <div class="hud-stat hud-stat-combo">
              <span class="hud-label">れんぞく</span>
              <div class="hud-combo-row">
                <strong class="hud-val is-combo">${this.combo}</strong>
                ${renderComboPillHtml(this.combo)}
              </div>
            </div>
            <button type="button" class="btn-ghost btn-sm" data-action="fc-setup">やりなおす</button>
          </div>

          <div class="fc-progress-wrap" aria-label="マスター進捗 ${masteryPct}%">
            <div class="fc-progress-track">
              <div class="fc-progress-fill" style="width:${masteryPct}%"></div>
            </div>
            <span class="fc-progress-label">わかる ${knownCount} / ${totalDeck}まい</span>
          </div>

          <div class="fc-stage">
            <div class="fc-card-scene ${animCls}">
              <div
                class="fc-card ${this.isFlipped ? 'is-flipped' : ''}"
                role="button"
                tabindex="0"
                aria-pressed="${this.isFlipped ? 'true' : 'false'}"
                aria-label="カードをめくる"
                data-action="fc-flip"
                style="--cat-color:${cat.color}; --cat-bg:${cat.softBg}"
              >
                <div class="fc-card-face fc-card-front">
                  <div class="fc-card-top">
                    <span class="fc-cat-pill">${cat.labelJa}</span>
                    <span class="fc-grade-pill">${GRADE_BAND_LABELS[getGradeBand(word.grade)]}</span>
                    <span class="fc-side-tag">おもて</span>
                  </div>

                  <div class="fc-front-art">
                    ${renderWordIllustration(word.illustrationKey, word)}
                  </div>

                  <div class="fc-front-word">${escapeHtml(word.en)}</div>

                  <div class="fc-front-fourline">
                    ${renderFourLineSvg({ word: word.en, mode: 'answer', compact: false })}
                  </div>

                  <div class="fc-tap-hint">
                    <span>↻ タップして うら（日本語・発音）をみる</span>
                  </div>
                </div>

                <div class="fc-card-face fc-card-back">
                  <div class="fc-card-top">
                    <span class="fc-cat-pill">${cat.labelJa}</span>
                    <span class="fc-grade-pill">${GRADE_BAND_LABELS[getGradeBand(word.grade)]}</span>
                    <span class="fc-side-tag is-back">うら・こたえ</span>
                  </div>

                  <div class="fc-back-body">
                    <div class="fc-back-ja-kicker">にほんご</div>
                    <div class="fc-back-ja">${escapeHtml(word.ja)}</div>
                    <div class="fc-back-divider"></div>
                    <div class="fc-back-en">${escapeHtml(word.en)}</div>
                    <div class="fc-back-phonetic">発音のめやす：${escapeHtml(word.phonetic)}</div>

                    <div class="fc-back-audio-row">
                      <button type="button" class="btn-speak-large fc-speak-btn" data-action="fc-speak">
                        ${SPEAKER_ICON_SVG}
                        <span>発音を聴く</span>
                      </button>
                      <button type="button" class="btn-secondary btn-sm fc-slow-btn" data-action="fc-speak-slow" title="ゆっくり再生する">
                        🐢 ゆっくり
                      </button>
                    </div>
                  </div>

                  <div class="fc-back-fourline">
                    ${renderFourLineSvg({ word: word.en, mode: 'answer', compact: true })}
                  </div>

                  <div class="fc-tap-hint">
                    <span>↺ カードをタップでおもてにもどる</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="fc-controls-panel">
              <button type="button" class="btn-secondary fc-flip-toggle-btn" data-action="fc-flip-btn">
                ${this.isFlipped ? '↺ おもてにもどす' : '↻ うらをみる（こたえ）'}
              </button>

              <div class="fc-sort-actions">
                <button type="button" class="fc-btn-review" data-action="fc-review">
                  <span class="fc-btn-icon" aria-hidden="true">↺</span>
                  <span class="fc-btn-text">
                    <strong>もういちど</strong>
                    <small>あとで復習する</small>
                  </span>
                </button>
                <button type="button" class="fc-btn-know" data-action="fc-know">
                  <span class="fc-btn-icon" aria-hidden="true">○</span>
                  <span class="fc-btn-text">
                    <strong>わかる！</strong>
                    <small>おぼえたよ</small>
                  </span>
                </button>
              </div>
            </div>

            <div class="fc-guide-bar">
              <img class="prompt-char" src="${guide.image}" alt="${guide.nameJa}" />
              <div class="karuta-feedback is-${this.feedbackType}">${escapeHtml(this.feedbackText)}</div>
            </div>
          </div>
        </section>
      `;
    } else if (this.phase === 'pass-summary') {
      const total = this.sessionDeck.length;
      const knownCount = this.knownIds.size;
      const missedCount = this.reviewQueue.length;

      this.container.innerHTML = `
        <section class="mode-view flashcard-view">
          <div class="result-card fc-summary-card">
            <img class="result-char" src="${guide.image}" alt="${guide.nameJa}" />
            <h2 class="result-title">ラウンド ${this.passNumber} おわり！</h2>
            <p class="fc-summary-sub">あと <strong>${missedCount}まい</strong> おぼえたら ぜんぶクリアだよ！もういちど復習してみよう！</p>

            <div class="result-stats-grid">
              <div class="result-stat-box">
                <span>わかる</span>
                <strong class="fc-val-know">${knownCount} / ${total}まい</strong>
              </div>
              <div class="result-stat-box">
                <span>もういちど</span>
                <strong class="fc-val-review">${missedCount}まい</strong>
              </div>
            </div>

            <div class="fc-review-box">
              <div class="fc-review-box-title">もういちど復習する単語（${missedCount}語）</div>
              <div class="fc-word-list">
                ${this.reviewQueue
                  .map(
                    (w) => `
                      <div class="fc-word-row">
                        <span class="fc-word-en">${escapeHtml(w.en)}</span>
                        <span class="fc-word-ja">${escapeHtml(w.ja)}</span>
                        <button type="button" class="vocab-speak-btn" data-action="fc-speak-id" data-word-id="${w.id}" aria-label="${escapeHtml(w.en)}の発音を聴く">${SPEAKER_ICON_SVG}</button>
                      </div>
                    `
                  )
                  .join('')}
              </div>
            </div>

            <div class="result-actions">
              <button type="button" class="btn-primary btn-lg" data-action="fc-start-review">「もういちど」の ${missedCount}まい を復習する ▶</button>
              <button type="button" class="btn-secondary" data-action="fc-start">最初からやりなおす</button>
              <button type="button" class="btn-ghost" data-action="fc-setup">設定をかえる</button>
            </div>
          </div>
        </section>
      `;
    } else {
      const total = this.sessionDeck.length;
      const isPerfect = this.everMissedIds.size === 0 && total > 0;
      const firstPassKnown = total - this.everMissedIds.size;
      const firstPassPct = total > 0 ? Math.round((firstPassKnown / total) * 100) : 100;

      this.container.innerHTML = `
        <section class="mode-view flashcard-view">
          <div class="result-card fc-summary-card">
            ${isPerfect ? `<div class="perfect-ribbon">★ パーフェクト！全カード1回でクリア ★</div>` : ''}
            ${this.isNewBest ? `<div class="new-best-ribbon">NEW RECORD! さいこう枚数こうしん！</div>` : ''}
            <img class="result-char" src="${guide.image}" alt="${guide.nameJa}" />
            <h2 class="result-title">暗記カードテスト クリア！</h2>
            <p class="fc-summary-sub">えらんだ <strong>${total}まい</strong> すべての単語が「わかる」になったよ！おつかれさま！</p>

            <div class="result-stats-grid">
              <div class="result-stat-box">
                <span>マスターした単語</span>
                <strong class="fc-val-know">${total} まい</strong>
              </div>
              <div class="result-stat-box">
                <span>1かいめ正答率</span>
                <strong>${firstPassPct}%</strong>
              </div>
              <div class="result-stat-box">
                <span>かかったラウンド</span>
                <strong>${this.passNumber} かい</strong>
              </div>
              <div class="result-stat-box">
                <span>最大れんぞく</span>
                <strong>${this.maxCombo} れんぞく</strong>
              </div>
            </div>

            <div class="fc-review-box">
              <div class="fc-review-box-title">きょう確認した単語（${total}語）</div>
              <div class="fc-word-list">
                ${this.sessionDeck
                  .map(
                    (w) => `
                      <div class="fc-word-row">
                        <span class="fc-word-en">${escapeHtml(w.en)}</span>
                        <span class="fc-word-ja">${escapeHtml(w.ja)}</span>
                        <button type="button" class="vocab-speak-btn" data-action="fc-speak-id" data-word-id="${w.id}" aria-label="${escapeHtml(w.en)}の発音を聴く">${SPEAKER_ICON_SVG}</button>
                      </div>
                    `
                  )
                  .join('')}
              </div>
            </div>

            <div class="result-actions">
              <button type="button" class="btn-primary btn-lg" data-action="fc-start">もういちど挑戦</button>
              <button type="button" class="btn-secondary" data-action="fc-setup">設定をかえる</button>
              <button type="button" class="btn-ghost" data-action="fc-home">ホームへ</button>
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
      const target = e.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>('[data-action]');
      if (!el) return;
      const action = el.dataset.action;

      if (action === 'fc-size') {
        const raw = el.dataset.size;
        this.deckSize = raw === 'all' ? 'all' : ((Number(raw) as 10 | 20 | 30) || 10);
        sound.playSfx('tap');
        this.render();
      } else if (action === 'fc-grade') {
        this.gradeBand = (el.dataset.grade as GradeBand) || 'all';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'fc-cat') {
        this.category = (el.dataset.cat as WordCategoryId | 'all') || 'all';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'fc-autospeak') {
        const input = el as HTMLInputElement;
        this.autoSpeakOnFlip = Boolean(input.checked);
        sound.playSfx('tap');
      } else if (action === 'fc-start') {
        this.startSession();
      } else if (action === 'fc-start-review') {
        this.startReviewPass();
      } else if (action === 'fc-setup') {
        sound.stopSpeech();
        celebration.dismiss();
        comboFx.clear();
        this.phase = 'ready';
        this.combo = 0;
        this.callbacks.onStateChange(0, 0, false);
        sound.playSfx('tap');
        this.render();
      } else if (action === 'fc-home') {
        this.callbacks.onExitHome();
      } else if (action === 'fc-flip' || action === 'fc-flip-btn') {
        this.toggleFlip();
      } else if (action === 'fc-speak') {
        e.stopPropagation();
        this.speakCurrent(0, 0.88, el);
      } else if (action === 'fc-speak-slow') {
        e.stopPropagation();
        this.speakCurrent(0, 0.65, el);
      } else if (action === 'fc-know') {
        this.handleKnow(el);
      } else if (action === 'fc-review') {
        this.handleReview();
      } else if (action === 'fc-speak-id') {
        const id = el.dataset.wordId;
        const found = this.sessionDeck.find((w) => w.id === id);
        if (found) {
          sound.speakWord(found.en, { triggerEl: el });
        }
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
