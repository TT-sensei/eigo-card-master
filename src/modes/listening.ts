import { GradeBand, WordCategoryId, WordEntry } from '../types';
import { CATEGORIES } from '../data/categories';
import { getGradeBand, getWordsByCategory, GRADE_BAND_LABELS, WORDS } from '../data/words';
import { getCharacterForMode } from '../data/characters';
import { renderWordIllustration } from '../art/illustrations';
import { renderFourLineSvg } from '../components/fourLineGuide';
import { SPEAKER_ICON_SVG, escapeHtml } from '../components/wordCard';
import { celebration } from '../components/celebrationOverlay';
import { comboFx, renderComboPillHtml } from '../components/comboEffects';
import { sound } from '../audio/soundManager';
import { getSave, markWordStudied, pickWordsWithReview, recordAnswerResult, recordGameCompletion, recordWordResult, updateSave } from '../storage';
import { ModeController } from './encyclopedia';

const QUESTIONS_PER_ROUND = 10;
const CHOICES_PER_QUESTION = 4;

export interface ListeningCallbacks {
  onStateChange: (score: number, combo: number, gameOver: boolean) => void;
  onExitHome: () => void;
}

export class ListeningMode implements ModeController {
  private container: HTMLElement | null = null;
  private category: WordCategoryId | 'all' = 'all';
  private questionType: 'mix' | 'picture' | 'meaning' | 'english' = 'mix';
  private currentType: 'picture' | 'meaning' | 'english' = 'picture';
  private gradeBand: GradeBand = 'all';
  private phase: 'ready' | 'playing' | 'result' = 'ready';

  private queue: WordEntry[] = [];
  private qIndex = 0;
  private choices: WordEntry[] = [];
  private answered = false;
  private pickedWordId: string | null = null;
  private lastWasCorrect = false;

  private score = 0;
  private correctCount = 0;
  private combo = 0;
  private maxCombo = 0;
  private isNewBest = false;

  private feedbackText = '';
  private feedbackType: 'neutral' | 'good' | 'bad' = 'neutral';
  private callbacks: ListeningCallbacks;

  constructor(callbacks: ListeningCallbacks) {
    this.callbacks = callbacks;
  }

  mount(container: HTMLElement): void {
    this.container = container;
    this.phase = 'ready';
    this.score = 0;
    this.correctCount = 0;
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

    if (!this.answered) {
      if (e.key >= '1' && e.key <= '4') {
        const idx = Number(e.key) - 1;
        const choice = this.choices[idx];
        if (choice) {
          e.preventDefault();
          const btn = this.container?.querySelector<HTMLElement>(
            `[data-action="listen-pick"][data-word-id="${choice.id}"]`
          );
          this.handlePick(choice.id, btn);
        }
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        this.speakTarget(0, 0.88);
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.nextQuestion();
    }
  }

  private getTargetWord(): WordEntry | null {
    return this.queue[this.qIndex] || null;
  }

  private getFilteredPool(): WordEntry[] {
    const byCat = getWordsByCategory(this.category);
    if (this.gradeBand === 'all') return [...byCat];
    return byCat.filter((w) => getGradeBand(w.grade) === this.gradeBand);
  }

  private speakTarget(delayMs = 0, rate = 0.88, triggerEl?: HTMLElement | null): void {
    const target = this.getTargetWord();
    if (!target) return;
    const btn = triggerEl ?? this.container?.querySelector<HTMLElement>('[data-action="listen-speak"]');
    sound.speakWord(target.en, { delayMs, rate, triggerEl: btn });
  }

  private startRound(): void {
    celebration.dismiss();
    comboFx.clear();

    let pool = this.getFilteredPool();
    if (pool.length < QUESTIONS_PER_ROUND) {
      const sameCat = getWordsByCategory(this.category).filter(
        (w) => !pool.some((p) => p.id === w.id)
      );
      pool = [...pool, ...shuffle(sameCat)];
    }
    if (pool.length < QUESTIONS_PER_ROUND) {
      const extra = WORDS.filter((w) => !pool.some((p) => p.id === w.id));
      pool = [...pool, ...shuffle(extra)];
    }

    this.queue = pickWordsWithReview(pool, QUESTIONS_PER_ROUND);
    this.qIndex = 0;
    this.score = 0;
    this.correctCount = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.isNewBest = false;
    this.phase = 'playing';

    this.prepareQuestion();
    this.callbacks.onStateChange(0, 0, false);
    sound.playSfx('tap');
    this.render();
    this.speakTarget(150, 0.88);
  }

  private prepareQuestion(): void {
    const target = this.getTargetWord();
    if (!target) return;

    this.answered = false;
    this.pickedWordId = null;
    this.lastWasCorrect = false;
    this.feedbackText = getCharacterForMode('listening').greeting;
    this.feedbackType = 'neutral';

    // Build 3 distractors preferring same filtered pool, then same category, then all words
    const distractors: WordEntry[] = [];
    const usedIds = new Set<string>([target.id]);

    const addFrom = (candidates: WordEntry[]) => {
      for (const w of shuffle(candidates)) {
        if (distractors.length >= CHOICES_PER_QUESTION - 1) break;
        if (!usedIds.has(w.id)) {
          usedIds.add(w.id);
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
    // 聞く活動は全単語が対象。出題の形だけを変える
    this.currentType =
      this.questionType === 'mix'
        ? (['picture', 'meaning', 'english'] as const)[Math.floor(Math.random() * 3)]
        : this.questionType;
  }

  private handlePick(wordId: string, anchorEl?: HTMLElement | null): void {
    if (this.phase !== 'playing' || this.answered) return;
    const target = this.getTargetWord();
    if (!target) return;

    this.answered = true;
    this.pickedWordId = wordId;
    const guide = getCharacterForMode('listening');

    if (wordId === target.id) {
      this.lastWasCorrect = true;
      this.correctCount += 1;
      this.combo += 1;
      this.maxCombo = Math.max(this.maxCombo, this.combo);
      const bonus = Math.min(50, (this.combo - 1) * 10);
      this.score += 100 + bonus;
      this.feedbackText =
        this.combo >= 3
          ? `${this.combo}コンボ！すばらしいリスニング力だね！`
          : guide.cheerCorrect[this.correctCount % guide.cheerCorrect.length];
      this.feedbackType = 'good';
      markWordStudied(target.id);
      recordAnswerResult('listening', true);
      recordWordResult(target.id, 'listen', true);
      sound.playComboSfx(this.combo);
      this.callbacks.onStateChange(this.score, this.combo, false);
      this.render();
      const correctCard =
        this.container?.querySelector<HTMLElement>('.listening-card.is-correct') ?? anchorEl;
      comboFx.trigger(this.combo, correctCard);
    } else {
      this.lastWasCorrect = false;
      this.combo = 0;
      this.feedbackText = `${guide.cheerTryAgain[this.qIndex % guide.cheerTryAgain.length]} せいかいは「${target.en}（${target.ja}）」だよ！`;
      this.feedbackType = 'bad';
      recordAnswerResult('listening', false);
      recordWordResult(target.id, 'listen', false);
      sound.playSfx('wrong');
      this.callbacks.onStateChange(this.score, 0, false);
      this.render();
    }
  }

  private nextQuestion(): void {
    if (this.phase !== 'playing') return;
    if (this.qIndex + 1 >= this.queue.length) {
      this.finishRound();
    } else {
      this.qIndex += 1;
      this.prepareQuestion();
      sound.playSfx('flip');
      this.render();
      this.speakTarget(150, 0.88);
    }
  }

  private finishRound(): void {
    sound.stopSpeech();
    comboFx.clear();
    this.phase = 'result';

    const save = getSave();
    if (this.score > save.listeningBestScore) {
      this.isNewBest = true;
      updateSave((d) => {
        d.listeningBestScore = Math.max(d.listeningBestScore, this.score);
      });
    }

    const isPerfect = this.correctCount === this.queue.length && this.queue.length > 0;
    recordGameCompletion('listening', isPerfect);
    this.callbacks.onStateChange(this.score, this.combo, true);
    this.render();

    if (isPerfect) {
      celebration.show({
        badgeText: '★ PERFECT LISTENING ★',
        title: 'パーフェクト！全問せいかい！',
        subtitle: `${this.queue.length}もん ぜんぶ聞きとれたよ！すごい耳だね！`,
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
  }

  private render(): void {
    if (!this.container) return;
    const guide = getCharacterForMode('listening');
    const save = getSave();

    if (this.phase === 'ready') {
      const gradeBands: GradeBand[] = ['all', '3-4', '5-6'];
      this.container.innerHTML = `
        <section class="mode-view listening-view">
          <div class="setup-card">
            <div class="setup-hero">
              <img class="setup-char" src="${guide.image}" alt="${guide.nameJa}" />
              <div class="setup-intro">
                <h2 class="setup-title">リスニングクイズ</h2>
                <p class="setup-desc">英語の音声を聴いて、絵・意味・英語のカードを選ぼう！苦手な単語や復習の時期の単語も優先して出るよ。全<strong>${QUESTIONS_PER_ROUND}もん</strong>に挑戦してパーフェクトをめざそう！</p>
                <div class="best-pill-row">
                  <span class="best-pill">自己ベスト：<strong>${save.listeningBestScore}てん</strong></span>
                </div>
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">学年レベルをえらぶ</label>
              <div class="segmented-control">
                ${gradeBands
                  .map(
                    (g) =>
                      `<button type="button" class="seg-btn ${this.gradeBand === g ? 'is-active' : ''}" data-action="listen-grade" data-grade="${g}">${GRADE_BAND_LABELS[g]}</button>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">もんだいの形をえらぶ（全1023語が対象）</label>
              <div class="segmented-control">
                ${([
                  ['mix', 'まぜる'],
                  ['picture', '絵をえらぶ'],
                  ['meaning', '意味をえらぶ'],
                  ['english', '英語をえらぶ'],
                ] as const)
                  .map(
                    ([t, label]) =>
                      `<button type="button" class="seg-btn ${this.questionType === t ? 'is-active' : ''}" data-action="listen-qtype" data-qtype="${t}">${label}</button>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カテゴリをえらぶ</label>
              <div class="category-strip is-wrap">
                <button type="button" class="cat-chip ${this.category === 'all' ? 'is-active' : ''}" data-action="listen-cat" data-cat="all">すべて（おすすめ）</button>
                ${CATEGORIES.map(
                  (c) => `<button type="button" class="cat-chip ${this.category === c.id ? 'is-active' : ''}" data-action="listen-cat" data-cat="${c.id}" style="--chip-color:${c.color}; --chip-bg:${c.softBg}">${c.labelJa}</button>`
                ).join('')}
              </div>
            </div>

            <div class="setup-actions">
              <button type="button" class="btn-primary btn-lg" data-action="listen-start">10問クイズをスタート！</button>
            </div>
          </div>
        </section>
      `;
    } else if (this.phase === 'playing') {
      const target = this.getTargetWord()!;
      const progressPct = ((this.qIndex + (this.answered ? 1 : 0)) / this.queue.length) * 100;

      this.container.innerHTML = `
        <section class="mode-view listening-view is-playing">
          <div class="game-hud-bar">
            <div class="hud-stat">
              <span class="hud-label">もんだい</span>
              <strong class="hud-val">${this.qIndex + 1} / ${this.queue.length}</strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">せいかい</span>
              <strong class="hud-val">${this.correctCount}もん</strong>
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
          </div>

          <div class="listening-progress-track">
            <div class="listening-progress-fill" style="width:${progressPct}%"></div>
          </div>

          <div class="listening-prompt-bar">
            <img class="prompt-char" src="${guide.image}" alt="${guide.nameJa}" />
            <div class="listening-prompt-main">
              <div class="listening-prompt-controls">
                <button type="button" class="btn-speak-large btn-listen-main" data-action="listen-speak">
                  ${SPEAKER_ICON_SVG}
                  <span>もういちど聴く</span>
                </button>
                <button type="button" class="btn-secondary btn-sm btn-listen-slow" data-action="listen-speak-slow" title="ゆっくり再生する">
                  🐢 ゆっくり聴く
                </button>
              </div>
              <div class="karuta-feedback is-${this.feedbackType}">${escapeHtml(this.feedbackText)}</div>
            </div>
            ${
              this.answered
                ? `<div class="listening-next-wrap">
                    <button type="button" class="btn-primary btn-lg" data-action="listen-next">${this.qIndex + 1 >= this.queue.length ? 'けっかをみる ▶' : 'つぎのもんだい ▶'}</button>
                  </div>`
                : ''
            }
          </div>

          <div class="listening-grid">
            ${this.choices
              .map((w, idx) => {
                const isTarget = w.id === target.id;
                const isPicked = w.id === this.pickedWordId;
                const showReveal = this.answered && (isTarget || isPicked);

                let stateClass = '';
                let badgeHtml = '';
                if (this.answered) {
                  if (isTarget) {
                    stateClass = 'is-correct';
                    badgeHtml = `<span class="listening-result-badge is-good">○ せいかい！</span>`;
                  } else if (isPicked) {
                    stateClass = 'is-wrong';
                    badgeHtml = `<span class="listening-result-badge is-bad">× ちがうよ</span>`;
                  } else {
                    stateClass = 'is-dimmed';
                  }
                }

                return `
                  <button
                    type="button"
                    class="listening-card ${stateClass} ${showReveal ? 'is-revealed' : ''}"
                    data-action="listen-pick"
                    data-word-id="${w.id}"
                    ${this.answered ? 'aria-disabled="true"' : ''}
                  >
                    <div class="listening-card-top">
                      <span class="listening-choice-num">${idx + 1}</span>
                      ${badgeHtml}
                    </div>
                    ${
                      this.currentType === 'picture' || showReveal
                        ? `<div class="listening-card-art">${renderWordIllustration(w.illustrationKey, w)}</div>`
                        : this.currentType === 'meaning'
                          ? `<div class="listening-card-art listening-card-text">${escapeHtml(w.ja)}</div>`
                          : `<div class="listening-card-art listening-card-text">${escapeHtml(w.en)}</div>`
                    }
                    ${
                      showReveal
                        ? `<div class="listening-card-reveal">
                            <div class="listening-reveal-en">${escapeHtml(w.en)}</div>
                            <div class="listening-reveal-ja">${escapeHtml(w.ja)}</div>
                            <div class="listening-reveal-4line">
                              ${renderFourLineSvg({ word: w.en, mode: 'answer', compact: true })}
                            </div>
                          </div>`
                        : `<div class="listening-card-prompt">${this.currentType === 'meaning' ? '意味を選んでタップ' : this.currentType === 'english' ? '英語を選んでタップ' : 'イラストを選んでタップ'}</div>`
                    }
                  </button>
                `;
              })
              .join('')}
          </div>
        </section>
      `;
    } else {
      const isPerfect = this.correctCount === this.queue.length && this.queue.length > 0;
      this.container.innerHTML = `
        <section class="mode-view listening-view">
          <div class="result-card">
            ${isPerfect ? `<div class="perfect-ribbon">★ パーフェクト！全問せいかい ★</div>` : ''}
            ${this.isNewBest ? `<div class="new-best-ribbon">NEW RECORD! 自己ベストこうしん！</div>` : ''}
            <img class="result-char" src="${guide.image}" alt="${guide.nameJa}" />
            <h2 class="result-title">リスニングクイズ クリア！</h2>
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
                <span>自己ベスト</span>
                <strong>${save.listeningBestScore} てん</strong>
              </div>
            </div>
            <div class="result-actions">
              <button type="button" class="btn-primary btn-lg" data-action="listen-start">もういちど挑戦</button>
              <button type="button" class="btn-secondary" data-action="listen-setup">設定をかえる</button>
              <button type="button" class="btn-ghost" data-action="listen-home">ホームへ</button>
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

      if (action === 'listen-grade') {
        this.gradeBand = (el.dataset.grade as GradeBand) || 'all';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'listen-qtype') {
        this.questionType = (el.dataset.qtype as typeof this.questionType) || 'mix';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'listen-cat') {
        this.category = (el.dataset.cat as WordCategoryId | 'all') || 'all';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'listen-start') {
        this.startRound();
      } else if (action === 'listen-setup') {
        this.phase = 'ready';
        this.callbacks.onStateChange(0, 0, false);
        this.render();
      } else if (action === 'listen-home') {
        this.callbacks.onExitHome();
      } else if (action === 'listen-speak') {
        this.speakTarget(0, 0.88, el);
      } else if (action === 'listen-speak-slow') {
        this.speakTarget(0, 0.65, el);
      } else if (action === 'listen-pick') {
        const id = el.dataset.wordId;
        if (id) {
          if (this.answered) {
            // After answering, tapping any revealed card speaks its word for extra learning
            const w = this.choices.find((c) => c.id === id);
            if (w && (w.id === this.getTargetWord()?.id || w.id === this.pickedWordId)) {
              sound.speakWord(w.en, { triggerEl: el });
            }
          } else {
            this.handlePick(id, el);
          }
        }
      } else if (action === 'listen-next') {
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
