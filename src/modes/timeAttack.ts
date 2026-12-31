import { GradeBand, WordCategoryId, WordEntry } from '../types';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { getGradeBand, getWordsByCategory, GRADE_BAND_LABELS, WORDS } from '../data/words';
import { getCharacterForMode } from '../data/characters';
import { renderWordIllustration } from '../art/illustrations';
import { renderFourLineSvg } from '../components/fourLineGuide';
import { SPEAKER_ICON_SVG, escapeHtml } from '../components/wordCard';
import { celebration } from '../components/celebrationOverlay';
import { comboFx, renderComboPillHtml } from '../components/comboEffects';
import { renderRankingBoard } from '../components/rankingBoard';
import { sound } from '../audio/soundManager';
import {
  getSave,
  getTimeAttackRanking,
  markWordStudied,
  recordAnswerResult,
  recordWordResult,
  recordGameCompletion,
  recordTimeAttackScore,
} from '../storage';
import { ModeController } from './encyclopedia';

const ROUND_DURATION_SEC = 60;
const CHOICES_PER_QUESTION = 4;

export interface TimeAttackCallbacks {
  onStateChange: (score: number, combo: number, gameOver: boolean) => void;
  onExitHome: () => void;
}

export class TimeAttackMode implements ModeController {
  private container: HTMLElement | null = null;
  private category: WordCategoryId | 'all' = 'all';
  private gradeBand: GradeBand = 'all';
  private phase: 'ready' | 'playing' | 'result' = 'ready';

  private timeLeft = ROUND_DURATION_SEC;
  private questionElapsed = 0;
  private nextQuestionTimer = 0;

  private score = 0;
  private correctCount = 0;
  private wrongCount = 0;
  private combo = 0;
  private maxCombo = 0;
  private lastGainText = '';

  private wordDeck: WordEntry[] = [];
  private deckIndex = 0;
  private targetWord: WordEntry | null = null;
  private choices: WordEntry[] = [];
  private answered = false;
  private pickedWordId: string | null = null;

  private feedbackText = '';
  private feedbackType: 'neutral' | 'good' | 'bad' = 'neutral';

  private lastRecordId: string | null = null;
  private lastRank: number | null = null;
  private lastIsNewBest = false;

  private callbacks: TimeAttackCallbacks;

  constructor(callbacks: TimeAttackCallbacks) {
    this.callbacks = callbacks;
  }

  mount(container: HTMLElement): void {
    this.container = container;
    this.phase = 'ready';
    this.timeLeft = ROUND_DURATION_SEC;
    this.score = 0;
    this.correctCount = 0;
    this.wrongCount = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.lastRecordId = null;
    this.lastRank = null;
    this.lastIsNewBest = false;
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

    this.questionElapsed += dt;

    if (this.nextQuestionTimer > 0) {
      this.nextQuestionTimer -= dt;
      if (this.nextQuestionTimer <= 0) {
        this.nextQuestionTimer = 0;
        this.dealNextQuestion();
        this.render();
        this.speakTarget(60);
      }
    }

    const prevSec = Math.ceil(this.timeLeft);
    this.timeLeft = Math.max(0, this.timeLeft - dt);
    const nextSec = Math.ceil(this.timeLeft);

    const barEl = this.container?.querySelector<HTMLElement>('.ta-time-fill');
    if (barEl) {
      barEl.style.width = `${(this.timeLeft / ROUND_DURATION_SEC) * 100}%`;
      barEl.classList.toggle('is-urgent', nextSec <= 10);
    }

    if (nextSec !== prevSec) {
      const timerEl = this.container?.querySelector<HTMLElement>('.ta-timer-val');
      if (timerEl) {
        timerEl.textContent = `${nextSec}びょう`;
        timerEl.classList.toggle('is-urgent', nextSec <= 10);
      }
    }

    if (this.timeLeft <= 0) {
      this.finishRound();
    }
  }

  onKeyDown(e: KeyboardEvent): void {
    if (this.phase !== 'playing') return;
    if (!this.answered && e.key >= '1' && e.key <= '4') {
      const idx = Number(e.key) - 1;
      const choice = this.choices[idx];
      if (choice) {
        e.preventDefault();
        const btn = this.container?.querySelector<HTMLElement>(
          `[data-action="ta-pick"][data-word-id="${choice.id}"]`
        );
        this.handlePick(choice.id, btn);
      }
    } else if (e.key.toLowerCase() === 'r') {
      e.preventDefault();
      this.speakTarget(0);
    }
  }

  private getFilteredPool(): WordEntry[] {
    const byCat = getWordsByCategory(this.category);
    if (this.gradeBand === 'all') return [...byCat];
    return byCat.filter((w) => getGradeBand(w.grade) === this.gradeBand);
  }

  private buildDeck(): WordEntry[] {
    let pool = this.getFilteredPool();
    if (pool.length < CHOICES_PER_QUESTION) {
      const sameCat = getWordsByCategory(this.category).filter(
        (w) => !pool.some((p) => p.id === w.id)
      );
      pool = [...pool, ...shuffle(sameCat)];
    }
    if (pool.length < CHOICES_PER_QUESTION) {
      const extra = WORDS.filter((w) => !pool.some((p) => p.id === w.id));
      pool = [...pool, ...shuffle(extra)];
    }
    return shuffle(pool);
  }

  private speakTarget(delayMs = 0, triggerEl?: HTMLElement | null): void {
    if (!this.targetWord) return;
    const btn = triggerEl ?? this.container?.querySelector<HTMLElement>('[data-action="ta-speak"]');
    sound.speakWord(this.targetWord.en, { delayMs, rate: 0.92, triggerEl: btn });
  }

  private startRound(): void {
    celebration.dismiss();
    comboFx.clear();

    this.phase = 'playing';
    this.timeLeft = ROUND_DURATION_SEC;
    this.questionElapsed = 0;
    this.nextQuestionTimer = 0;
    this.score = 0;
    this.correctCount = 0;
    this.wrongCount = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.lastGainText = '';
    this.lastRecordId = null;
    this.lastRank = null;
    this.lastIsNewBest = false;

    this.wordDeck = this.buildDeck();
    this.deckIndex = 0;
    this.dealNextQuestion();

    const guide = getCharacterForMode('timeattack');
    this.feedbackText = guide.greeting;
    this.feedbackType = 'neutral';

    this.callbacks.onStateChange(0, 0, false);
    sound.playSfx('tap');
    this.render();
    this.speakTarget(120);
  }

  private dealNextQuestion(): void {
    if (this.deckIndex >= this.wordDeck.length) {
      const prevId = this.targetWord?.id;
      this.wordDeck = this.buildDeck();
      this.deckIndex = 0;
      if (this.wordDeck.length > 1 && this.wordDeck[0].id === prevId) {
        [this.wordDeck[0], this.wordDeck[1]] = [this.wordDeck[1], this.wordDeck[0]];
      }
    }

    const target = this.wordDeck[this.deckIndex++];
    this.targetWord = target;
    this.answered = false;
    this.pickedWordId = null;
    this.questionElapsed = 0;
    this.lastGainText = '';

    // Build 3 distractors from filtered pool -> same category -> all words
    const distractors: WordEntry[] = [];
    const usedIds = new Set<string>([target.id]);
    const usedEn = new Set<string>([target.en.toLowerCase()]);

    const addFrom = (candidates: WordEntry[]) => {
      for (const w of shuffle(candidates)) {
        if (distractors.length >= CHOICES_PER_QUESTION - 1) break;
        const lower = w.en.toLowerCase();
        if (!usedIds.has(w.id) && !usedEn.has(lower)) {
          usedIds.add(w.id);
          usedEn.add(lower);
          distractors.push(w);
        }
      }
    };

    addFrom(this.getFilteredPool());
    if (distractors.length < CHOICES_PER_QUESTION - 1) {
      addFrom(getWordsByCategory(target.category));
    }
    if (distractors.length < CHOICES_PER_QUESTION - 1) {
      addFrom(WORDS);
    }

    this.choices = shuffle([target, ...distractors]);
  }

  private handlePick(wordId: string, anchorEl?: HTMLElement | null): void {
    if (this.phase !== 'playing' || !this.targetWord || this.answered) return;

    this.answered = true;
    this.pickedWordId = wordId;
    const guide = getCharacterForMode('timeattack');

    if (wordId === this.targetWord.id) {
      this.combo += 1;
      this.maxCombo = Math.max(this.maxCombo, this.combo);
      this.correctCount += 1;

      const comboBonus = Math.min(100, (this.combo - 1) * 15);
      const speedBonus = this.questionElapsed <= 2.2 ? 20 : 0;
      const gained = 100 + comboBonus + speedBonus;
      this.score += gained;
      this.lastGainText =
        speedBonus > 0 ? `+${gained}てん（スピード！）` : `+${gained}てん`;

      this.feedbackText =
        this.combo >= 3
          ? `${this.combo}コンボ！${this.lastGainText}`
          : `${guide.cheerCorrect[this.correctCount % guide.cheerCorrect.length]} ${this.lastGainText}`;
      this.feedbackType = 'good';

      markWordStudied(this.targetWord.id);
      recordAnswerResult('timeattack', true);
      recordWordResult(this.targetWord.id, 'read', true);
      sound.playComboSfx(this.combo);
      this.callbacks.onStateChange(this.score, this.combo, false);
      this.nextQuestionTimer = 0.36;
      this.render();

      const correctCard =
        this.container?.querySelector<HTMLElement>('.ta-choice-card.is-correct') ?? anchorEl;
      comboFx.trigger(this.combo, correctCard);
    } else {
      this.combo = 0;
      this.wrongCount += 1;
      this.lastGainText = '';
      this.feedbackText = `おしい！せいかいは「${this.targetWord.en}」だよ！`;
      this.feedbackType = 'bad';

      recordAnswerResult('timeattack', false);
      recordWordResult(this.targetWord.id, 'read', false);
      sound.playSfx('wrong');
      this.callbacks.onStateChange(this.score, 0, false);
      this.nextQuestionTimer = 0.62;
      this.render();
    }
  }

  private finishRound(): void {
    sound.stopSpeech();
    comboFx.clear();
    this.phase = 'result';

    const total = this.correctCount + this.wrongCount;
    const accuracy = total > 0 ? Math.round((this.correctCount / total) * 100) : 0;
    const isPerfect = this.correctCount > 0 && this.wrongCount === 0;
    recordGameCompletion('timeattack', isPerfect);
    const categoryLabel =
      this.category === 'all' ? 'すべて' : CATEGORY_MAP[this.category]?.labelJa || 'すべて';
    const gradeLabel = GRADE_BAND_LABELS[this.gradeBand];

    const res = recordTimeAttackScore({
      score: this.score,
      correctCount: this.correctCount,
      maxCombo: this.maxCombo,
      accuracy,
      categoryLabel,
      gradeLabel,
    });

    this.lastRecordId = res.rank !== null ? res.record.id : null;
    this.lastRank = res.rank;
    this.lastIsNewBest = res.isNewBest;

    this.callbacks.onStateChange(this.score, this.combo, true);
    this.render();

    if (this.score > 0 && (res.isNewBest || res.rank === 1)) {
      celebration.show({
        badgeText: '★ NEW #1 HIGH SCORE ★',
        title: '新記録！ランキング 1位！',
        subtitle: `60びょうで ${this.correctCount}もん せいかい！堂々のトップスコアだよ！`,
        stats: [
          { label: 'スコア', value: `${this.score.toLocaleString()}てん` },
          { label: 'せいかい数', value: `${this.correctCount}もん` },
          { label: '最大コンボ', value: `${this.maxCombo}れんぞく` },
        ],
        primaryLabel: 'もういちど挑戦',
        secondaryLabel: 'ランキングをみる',
        onPrimary: () => this.startRound(),
      });
    } else if (this.score > 0 && res.rank !== null) {
      celebration.show({
        badgeText: `★ TOP 10 RANK IN! ★`,
        title: `ランキング 第${res.rank}位 に入賞！`,
        subtitle: `60びょうで ${this.correctCount}もん せいかい！自己ベスト更新をめざそう！`,
        stats: [
          { label: '順位', value: `第${res.rank}位` },
          { label: 'スコア', value: `${this.score.toLocaleString()}てん` },
          { label: '最大コンボ', value: `${this.maxCombo}れんぞく` },
        ],
        primaryLabel: 'もういちど挑戦',
        secondaryLabel: 'ランキングをみる',
        onPrimary: () => this.startRound(),
      });
    } else {
      sound.playSfx('clear');
    }
  }

  private render(): void {
    if (!this.container) return;
    const guide = getCharacterForMode('timeattack');
    const save = getSave();
    const ranking = getTimeAttackRanking();

    if (this.phase === 'ready') {
      const gradeBands: GradeBand[] = ['all', '3-4', '5-6'];
      this.container.innerHTML = `
        <section class="mode-view ta-view">
          <div class="setup-card ta-setup-card">
            <div class="setup-hero">
              <img class="setup-char" src="${guide.image}" alt="${guide.nameJa}" />
              <div class="setup-intro">
                <h2 class="setup-title">タイムアタック</h2>
                <p class="setup-desc">制限時間 <strong>${ROUND_DURATION_SEC}びょう</strong>！イラストと日本語ヒント・発音を見て、4つの英単語カードから正しい答えをテンポよく選ぼう！</p>
                <div class="best-pill-row">
                  <span class="best-pill">🏆 ハイスコア：<strong>${save.timeAttackBestScore.toLocaleString()}てん</strong></span>
                  <span class="best-pill">ランキング記録：<strong>${ranking.length}件</strong></span>
                </div>
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">学年レベルをえらぶ</label>
              <div class="segmented-control">
                ${gradeBands
                  .map(
                    (g) =>
                      `<button type="button" class="seg-btn ${this.gradeBand === g ? 'is-active' : ''}" data-action="ta-grade" data-grade="${g}">${GRADE_BAND_LABELS[g]}</button>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カテゴリをえらぶ</label>
              <div class="category-strip is-wrap">
                <button type="button" class="cat-chip ${this.category === 'all' ? 'is-active' : ''}" data-action="ta-cat" data-cat="all">すべて（おすすめ）</button>
                ${CATEGORIES.map(
                  (c) => `<button type="button" class="cat-chip ${this.category === c.id ? 'is-active' : ''}" data-action="ta-cat" data-cat="${c.id}" style="--chip-color:${c.color}; --chip-bg:${c.softBg}">${c.labelJa}</button>`
                ).join('')}
              </div>
            </div>

            <div class="setup-actions">
              <button type="button" class="btn-accent btn-lg" data-action="ta-start">60秒タイムアタックをスタート！</button>
            </div>
          </div>

          <div class="ta-setup-ranking-wrap">
            ${renderRankingBoard({
              records: ranking,
              title: 'タイムアタック ハイスコアランキング（TOP 10）',
            })}
          </div>
        </section>
      `;
    } else if (this.phase === 'playing' && this.targetWord) {
      const sec = Math.ceil(this.timeLeft);
      const target = this.targetWord;
      const cat = CATEGORY_MAP[target.category];

      this.container.innerHTML = `
        <section class="mode-view ta-view is-playing">
          <div class="game-hud-bar">
            <div class="hud-stat">
              <span class="hud-label">のこり時間</span>
              <strong class="hud-val ta-timer-val ${sec <= 10 ? 'is-urgent' : ''}">${sec}びょう</strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">せいかい</span>
              <strong class="hud-val">${this.correctCount}もん</strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">スコア</span>
              <strong class="hud-val">${this.score.toLocaleString()}</strong>
            </div>
            <div class="hud-stat hud-stat-combo">
              <span class="hud-label">コンボ</span>
              <div class="hud-combo-row">
                <strong class="hud-val is-combo">${this.combo}</strong>
                ${renderComboPillHtml(this.combo)}
              </div>
            </div>
          </div>

          <div class="ta-time-track">
            <div class="ta-time-fill ${sec <= 10 ? 'is-urgent' : ''}" style="width:${(this.timeLeft / ROUND_DURATION_SEC) * 100}%"></div>
          </div>

          <div class="ta-play-stage">
            <div class="ta-prompt-card" style="--cat-color:${cat.color}; --cat-bg:${cat.softBg}">
              <div class="ta-prompt-art">
                ${renderWordIllustration(target.illustrationKey, target)}
              </div>
              <div class="ta-prompt-info">
                <div class="ta-prompt-badges">
                  <span class="ta-cat-badge">${cat.labelJa}</span>
                  <span class="ta-grade-badge">${GRADE_BAND_LABELS[getGradeBand(target.grade)]}</span>
                </div>
                <div class="ta-prompt-ja">${escapeHtml(target.ja)}</div>
                <div class="ta-prompt-actions">
                  <button type="button" class="btn-speak-large ta-speak-btn" data-action="ta-speak">
                    ${SPEAKER_ICON_SVG}
                    <span>発音を聴く</span>
                  </button>
                </div>
                <div class="karuta-feedback ta-feedback is-${this.feedbackType}">${escapeHtml(this.feedbackText)}</div>
              </div>
            </div>

            <div class="ta-choices-grid">
              ${this.choices
                .map((w, idx) => {
                  let stateClass = '';
                  if (this.answered) {
                    if (w.id === target.id) {
                      stateClass = 'is-correct';
                    } else if (w.id === this.pickedWordId) {
                      stateClass = 'is-wrong';
                    } else {
                      stateClass = 'is-dimmed';
                    }
                  }
                  return `
                    <button
                      type="button"
                      class="ta-choice-card ${stateClass}"
                      data-action="ta-pick"
                      data-word-id="${w.id}"
                      ${this.answered ? 'aria-disabled="true"' : ''}
                    >
                      <div class="ta-choice-head">
                        <span class="ta-choice-num">${idx + 1}</span>
                        <span class="ta-choice-word">${escapeHtml(w.en)}</span>
                      </div>
                      <div class="ta-choice-fourline">
                        ${renderFourLineSvg({ word: w.en, mode: 'answer', compact: true })}
                      </div>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        </section>
      `;
    } else {
      const total = this.correctCount + this.wrongCount;
      const accuracy = total > 0 ? Math.round((this.correctCount / total) * 100) : 0;

      this.container.innerHTML = `
        <section class="mode-view ta-view">
          <div class="result-card ta-result-card">
            ${
              this.lastIsNewBest || (this.lastRank === 1 && this.score > 0)
                ? `<div class="perfect-ribbon">🏆 NEW #1 RECORD! ランキング1位！ 🏆</div>`
                : this.lastRank !== null
                  ? `<div class="new-best-ribbon">🎉 ランキング 第${this.lastRank}位 にランクイン！</div>`
                  : ''
            }
            <img class="result-char" src="${guide.image}" alt="${guide.nameJa}" />
            <h2 class="result-title">タイムアップ！おつかれさま！</h2>
            <div class="result-stats-grid">
              <div class="result-stat-box">
                <span>スコア</span>
                <strong>${this.score.toLocaleString()} てん</strong>
              </div>
              <div class="result-stat-box">
                <span>せいかい数</span>
                <strong>${this.correctCount} もん</strong>
              </div>
              <div class="result-stat-box">
                <span>最大コンボ</span>
                <strong>${this.maxCombo} れんぞく</strong>
              </div>
              <div class="result-stat-box">
                <span>正答率</span>
                <strong>${accuracy}%</strong>
              </div>
            </div>

            <div class="ta-result-ranking">
              ${renderRankingBoard({
                records: ranking,
                highlightId: this.lastRecordId,
                title: 'ハイスコアランキング（TOP 10）',
              })}
            </div>

            <div class="result-actions">
              <button type="button" class="btn-accent btn-lg" data-action="ta-start">もういちど挑戦</button>
              <button type="button" class="btn-secondary" data-action="ta-setup">設定をかえる</button>
              <button type="button" class="btn-ghost" data-action="ta-home">ホームへ</button>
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

      if (action === 'ta-grade') {
        this.gradeBand = (el.dataset.grade as GradeBand) || 'all';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'ta-cat') {
        this.category = (el.dataset.cat as WordCategoryId | 'all') || 'all';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'ta-start') {
        this.startRound();
      } else if (action === 'ta-setup') {
        this.phase = 'ready';
        this.callbacks.onStateChange(0, 0, false);
        this.render();
      } else if (action === 'ta-home') {
        this.callbacks.onExitHome();
      } else if (action === 'ta-speak') {
        this.speakTarget(0, el);
      } else if (action === 'ta-pick') {
        const id = el.dataset.wordId;
        if (id) this.handlePick(id, el);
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
