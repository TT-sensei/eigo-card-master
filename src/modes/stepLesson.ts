import { GradeBand, WordCategoryId, WordEntry } from '../types';
import { CATEGORIES } from '../data/categories';
import { GRADE_BANDS, GRADE_BAND_LABELS, getWordsByFilter, WORDS } from '../data/words';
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
  pickWordsWithReview,
  recordComboAchievement,
  recordGameCompletion,
  updateSave,
} from '../storage';
import { ModeController } from './encyclopedia';

export type LessonStepType = 'listening' | 'karuta' | 'meaning' | 'spell' | 'trace';

interface LessonQuestion {
  type: LessonStepType;
  word: WordEntry;
  choices: WordEntry[];
}

interface SpellTile {
  id: number;
  char: string;
  used: boolean;
}

interface StepMeta {
  id: LessonStepType;
  icon: string;
  label: string;
  instruction: string;
  accent: string;
  softBg: string;
}

const STEP_META: Record<LessonStepType, StepMeta> = {
  listening: {
    id: 'listening',
    icon: '🎧',
    label: 'リスニング',
    instruction: 'えいごの おとを きいて、あてはまる カードを えらぼう！',
    accent: '#0D9488',
    softBg: '#CCFBF1',
  },
  karuta: {
    id: 'karuta',
    icon: '🃏',
    label: 'かるた',
    instruction: 'イラストと にほんごに あう えいたんごカードを とろう！',
    accent: '#EA580C',
    softBg: '#FFEDD5',
  },
  meaning: {
    id: 'meaning',
    icon: '📖',
    label: 'いみクイズ',
    instruction: 'えいたんごを みて、ただしい いみの カードを えらぼう！',
    accent: '#7C3AED',
    softBg: '#F3E8FF',
  },
  spell: {
    id: 'spell',
    icon: '🔤',
    label: 'スペルパズル',
    instruction: 'もじタイルを ならべて、えいたんごの つづりを つくろう！',
    accent: '#2563EB',
    softBg: '#DBEAFE',
  },
  trace: {
    id: 'trace',
    icon: '✏️',
    label: '4線なぞり',
    instruction: '4せんの うえを ゆびや マウスで なぞって しあげよう！',
    accent: '#4338CA',
    softBg: '#E0E7FF',
  },
};

const XP_PER_LEVEL = 100;
const TARGET_WORD_COUNT = 3;
const LESSON_STEP_FORMATS: LessonStepType[] = ['listening', 'karuta', 'spell', 'trace'];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * Randomly shuffles 12 questions (3 words x 4 formats) while preventing
 * the same word from appearing consecutively whenever possible.
 */
function shuffleLessonQuestions(items: LessonQuestion[]): LessonQuestion[] {
  let best = shuffle(items);
  let bestPenalty = Infinity;

  for (let attempt = 0; attempt < 120; attempt++) {
    const candidate = shuffle(items);
    let sameWordAdj = 0;
    let sameTypeAdj = 0;
    for (let i = 1; i < candidate.length; i++) {
      if (candidate[i].word.id === candidate[i - 1].word.id) {
        sameWordAdj += 1;
      }
      if (candidate[i].type === candidate[i - 1].type) {
        sameTypeAdj += 1;
      }
    }
    const penalty = sameWordAdj * 100 + sameTypeAdj;
    if (penalty < bestPenalty) {
      bestPenalty = penalty;
      best = candidate;
      if (penalty === 0) break;
    }
  }
  return best;
}

function normalizeSpellLetters(en: string): string {
  return en.toLowerCase().replace(/[^a-z]/g, '');
}

function isSpellFriendly(w: WordEntry): boolean {
  const clean = normalizeSpellLetters(w.en);
  return clean.length >= 2 && clean.length <= 8 && /^[a-zA-Z]+$/.test(w.en.trim());
}

export function getLessonLevel(totalXp: number): { level: number; currentXp: number; nextLevelXp: number; percent: number } {
  const xp = Math.max(0, Math.floor(totalXp));
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const currentXp = xp % XP_PER_LEVEL;
  return {
    level,
    currentXp,
    nextLevelXp: XP_PER_LEVEL,
    percent: Math.round((currentXp / XP_PER_LEVEL) * 100),
  };
}

export interface StepLessonCallbacks {
  onStateChange: (score: number, combo: number, gameOver: boolean) => void;
  onExitHome: () => void;
}

export class StepLessonMode implements ModeController {
  private container: HTMLElement | null = null;
  private category: WordCategoryId | 'all' = 'all';
  private gradeBand: GradeBand = 'all';
  private phase: 'ready' | 'playing' | 'result' = 'ready';

  private questions: LessonQuestion[] = [];
  private coreWords: WordEntry[] = [];
  private qIndex = 0;

  // Per-question state
  private answered = false;
  private lastWasCorrect = false;
  private pickedWordId: string | null = null;
  private spellTiles: SpellTile[] = [];
  private spellPickedIds: number[] = [];
  private spellHintUsed = false;
  private traceStrokes = 0;
  private traceDrawing = false;
  private traceLastPt: { x: number; y: number } | null = null;
  private traceCanvas: HTMLCanvasElement | null = null;
  private traceCtx: CanvasRenderingContext2D | null = null;

  // Session stats
  private xpEarned = 0;
  private correctCount = 0;
  private mistakeCount = 0;
  private combo = 0;
  private maxCombo = 0;
  private prevLevel = 1;
  private leveledUp = false;
  private feedbackText = '';
  private feedbackType: 'neutral' | 'good' | 'bad' = 'neutral';

  private callbacks: StepLessonCallbacks;

  constructor(callbacks: StepLessonCallbacks) {
    this.callbacks = callbacks;
  }

  mount(container: HTMLElement): void {
    this.container = container;
    this.phase = 'ready';
    this.xpEarned = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.callbacks.onStateChange(0, 0, false);
    this.render();
  }

  unmount(): void {
    sound.stopSpeech();
    celebration.dismiss();
    comboFx.clear();
    this.traceCanvas = null;
    this.traceCtx = null;
    this.container = null;
  }

  startImmediate(): void {
    if (!this.container) return;
    this.startLesson();
  }

  onKeyDown(e: KeyboardEvent): void {
    if (this.phase !== 'playing') return;
    const q = this.getCurrentQuestion();
    if (!q) return;

    if (this.answered) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.nextQuestion();
      }
      return;
    }

    if (q.type === 'listening' || q.type === 'karuta' || q.type === 'meaning') {
      if (e.key >= '1' && e.key <= '4') {
        const idx = Number(e.key) - 1;
        const choice = q.choices[idx];
        if (choice) {
          e.preventDefault();
          const btn = this.container?.querySelector<HTMLElement>(
            `[data-lesson-choice="${choice.id}"]`
          );
          this.handleChoicePick(choice.id, btn);
        }
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        this.speakCurrent(0, 0.9);
      }
    } else if (q.type === 'spell') {
      if (e.key === 'Backspace') {
        e.preventDefault();
        this.undoSpellLetter();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        this.checkSpellAnswer();
      } else {
        const ch = e.key.toLowerCase();
        if (/^[a-z]$/.test(ch)) {
          const tile = this.spellTiles.find((t) => !t.used && t.char === ch);
          if (tile) {
            e.preventDefault();
            this.pickSpellTile(tile.id);
          }
        }
      }
    } else if (q.type === 'trace') {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.completeTraceStep();
      }
    }
  }

  private getCurrentQuestion(): LessonQuestion | null {
    return this.questions[this.qIndex] || null;
  }

  // 段階は難易度ではなく学習活動の種類として記録する
  private skillForCurrent(): 'listen' | 'read' | 'write' | 'meaning' {
    const t = this.getCurrentQuestion()?.type;
    if (t === 'listening' || t === 'karuta') return 'listen';
    if (t === 'spell' || t === 'trace') return 'write';
    return 'meaning';
  }

  private getPool(): WordEntry[] {
    let pool = getWordsByFilter(this.category, this.gradeBand);
    if (this.category === 'all') {
      const nonAlpha = pool.filter((w) => w.category !== 'alphabet');
      if (nonAlpha.length >= 8) {
        pool = nonAlpha;
      }
    }
    if (pool.length < 6 && this.category !== 'all') {
      pool = getWordsByFilter(this.category, 'all');
    }
    if (pool.length < 6) {
      pool = getWordsByFilter('all', this.gradeBand);
    }
    if (pool.length < 6) {
      pool = [...WORDS];
    }
    return pool;
  }

  private buildChoices(target: WordEntry, pool: WordEntry[]): WordEntry[] {
    const distractors = shuffle(pool.filter((w) => w.id !== target.id && w.en.toLowerCase() !== target.en.toLowerCase()));
    const picked = distractors.slice(0, 3);
    if (picked.length < 3) {
      const extra = shuffle(WORDS.filter((w) => w.id !== target.id && !picked.some((p) => p.id === w.id)));
      picked.push(...extra.slice(0, 3 - picked.length));
    }
    return shuffle([target, ...picked]);
  }

  private startLesson(): void {
    void sound.unlockAndStartBgm();
    sound.playSfx('tap');
    celebration.dismiss();
    comboFx.clear();

    const pool = this.getPool();
    const save = getSave();
    const studiedSet = new Set(save.studiedWordIds);

    // Prefer spell-friendly words so every step type works smoothly
    const friendlyPool = pool.filter(isSpellFriendly);
    const sourcePool = friendlyPool.length >= TARGET_WORD_COUNT ? friendlyPool : pool;

    // Randomly draw 3 target words (preferring unstudied words mixed with review words)
    const unstudied = shuffle(sourcePool.filter((w) => !studiedSet.has(w.id)));
    const studied = shuffle(sourcePool.filter((w) => studiedSet.has(w.id)));
    const fallbackPool = shuffle(WORDS.filter(isSpellFriendly));

    const core: WordEntry[] = [];
    // 苦手・復習時期の単語を1語まで優先して混ぜる（問題数は変えない）
    const reviewWords = pickWordsWithReview(sourcePool, TARGET_WORD_COUNT).filter(
      (w) => studiedSet.has(w.id)
    );
    const candidateOrder = [
      ...reviewWords.slice(0, 1),
      ...unstudied.slice(0, TARGET_WORD_COUNT),
      ...studied,
      ...unstudied,
      ...fallbackPool,
      ...WORDS,
    ];
    for (const w of candidateOrder) {
      if (core.length >= TARGET_WORD_COUNT) break;
      if (!core.some((c) => c.id === w.id || c.en.toLowerCase() === w.en.toLowerCase())) {
        core.push(w);
      }
    }

    this.coreWords = core;

    // Create 12 questions: 3 target words x 4 different formats, then shuffle randomly
    const rawQuestions: LessonQuestion[] = [];
    for (const word of core) {
      for (const type of LESSON_STEP_FORMATS) {
        const needsChoices = type === 'listening' || type === 'karuta' || type === 'meaning';
        rawQuestions.push({
          type,
          word,
          choices: needsChoices ? this.buildChoices(word, pool) : [],
        });
      }
    }

    this.questions = shuffleLessonQuestions(rawQuestions);

    this.phase = 'playing';
    this.qIndex = 0;
    this.xpEarned = 0;
    this.correctCount = 0;
    this.mistakeCount = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.prevLevel = getLessonLevel(save.lessonTotalXp || 0).level;
    this.leveledUp = false;

    this.prepareCurrentQuestion();
    this.callbacks.onStateChange(this.xpEarned, this.combo, false);
    this.render();
  }

  private prepareCurrentQuestion(): void {
    const q = this.getCurrentQuestion();
    this.answered = false;
    this.lastWasCorrect = false;
    this.pickedWordId = null;
    this.spellTiles = [];
    this.spellPickedIds = [];
    this.spellHintUsed = false;
    this.traceStrokes = 0;
    this.traceDrawing = false;
    this.traceLastPt = null;
    this.feedbackText = '';
    this.feedbackType = 'neutral';

    if (!q) return;

    if (q.type === 'spell') {
      const chars = normalizeSpellLetters(q.word.en).split('');
      let scrambled = shuffle(chars.map((char, idx) => ({ id: idx, char, used: false })));
      if (chars.length > 2 && scrambled.map((t) => t.char).join('') === chars.join('')) {
        scrambled = [...scrambled.slice(1), scrambled[0]];
      }
      this.spellTiles = scrambled;
    }

    if (q.type === 'listening' || q.type === 'karuta' || q.type === 'trace') {
      this.speakCurrent(220, 0.9);
    }
  }

  private speakCurrent(delayMs = 0, rate = 0.9): void {
    const q = this.getCurrentQuestion();
    if (!q) return;
    sound.speakWord(q.word.en, { delayMs, rate });
  }

  private awardCorrect(word: WordEntry, triggerEl?: HTMLElement | null, baseXp = 15): void {
    this.answered = true;
    this.lastWasCorrect = true;
    this.correctCount += 1;
    this.combo += 1;
    if (this.combo > this.maxCombo) this.maxCombo = this.combo;
    recordComboAchievement(this.combo);

    const bonus = Math.min(10, Math.max(0, (this.combo - 1) * 2));
    const gained = baseXp + bonus;
    this.xpEarned += gained;

    markWordStudied(word.id);
    recordAnswerResult('lesson', true);
    recordWordResult(word.id, this.skillForCurrent(), true);

    const guide = getCharacterForMode('lesson');
    const cheer = guide.cheerCorrect[this.correctCount % guide.cheerCorrect.length];
    this.feedbackType = 'good';
    this.feedbackText = `${cheer} ＋${gained} XP`;

    sound.playSfx(this.combo >= 3 ? 'combo' : 'correct');
    if (triggerEl) {
      comboFx.trigger(this.combo, triggerEl);
    }
    sound.speakWord(word.en, { delayMs: 140, rate: 0.92 });
    this.callbacks.onStateChange(this.xpEarned, this.combo, false);
    this.render();
  }

  private handleChoicePick(wordId: string, triggerEl?: HTMLElement | null): void {
    if (this.answered || this.phase !== 'playing') return;
    const q = this.getCurrentQuestion();
    if (!q) return;

    this.pickedWordId = wordId;
    if (wordId === q.word.id) {
      this.awardCorrect(q.word, triggerEl, 15);
    } else {
      this.answered = true;
      this.lastWasCorrect = false;
      this.mistakeCount += 1;
      this.combo = 0;
      markWordStudied(q.word.id);
      recordAnswerResult('lesson', false);
      recordWordResult(q.word.id, this.skillForCurrent(), false);

      this.feedbackType = 'bad';
      this.feedbackText = `おしい！せいかいは「${q.word.en}（${q.word.ja}）」だよ。`;
      sound.playSfx('wrong');
      sound.speakWord(q.word.en, { delayMs: 260, rate: 0.85 });
      this.callbacks.onStateChange(this.xpEarned, this.combo, false);
      this.render();
    }
  }

  private pickSpellTile(tileId: number): void {
    if (this.answered) return;
    const tile = this.spellTiles.find((t) => t.id === tileId && !t.used);
    if (!tile) return;
    tile.used = true;
    this.spellPickedIds.push(tile.id);
    sound.playSfx('tap');

    const q = this.getCurrentQuestion();
    const targetLen = q ? normalizeSpellLetters(q.word.en).length : 0;
    if (targetLen > 0 && this.spellPickedIds.length === targetLen) {
      this.checkSpellAnswer();
    } else {
      this.render();
    }
  }

  private undoSpellLetter(): void {
    if (this.answered || this.spellPickedIds.length === 0) return;
    const lastId = this.spellPickedIds.pop();
    const tile = this.spellTiles.find((t) => t.id === lastId);
    if (tile) tile.used = false;
    sound.playSfx('tap');
    this.render();
  }

  private clearSpellLetters(): void {
    if (this.answered) return;
    this.spellPickedIds = [];
    for (const t of this.spellTiles) t.used = false;
    sound.playSfx('tap');
    this.render();
  }

  private applySpellHint(): void {
    if (this.answered) return;
    const q = this.getCurrentQuestion();
    if (!q) return;
    const target = normalizeSpellLetters(q.word.en);
    const currentStr = this.spellPickedIds
      .map((id) => this.spellTiles.find((t) => t.id === id)?.char || '')
      .join('');

    // Clear if current prefix doesn't match target
    if (!target.startsWith(currentStr)) {
      this.spellPickedIds = [];
      for (const t of this.spellTiles) t.used = false;
    }

    const nextIdx = this.spellPickedIds.length;
    if (nextIdx >= target.length) return;
    const neededChar = target[nextIdx];
    const tile = this.spellTiles.find((t) => !t.used && t.char === neededChar);
    if (tile) {
      this.spellHintUsed = true;
      this.pickSpellTile(tile.id);
    }
  }

  private checkSpellAnswer(): void {
    if (this.answered) return;
    const q = this.getCurrentQuestion();
    if (!q) return;
    const target = normalizeSpellLetters(q.word.en);
    const attempt = this.spellPickedIds
      .map((id) => this.spellTiles.find((t) => t.id === id)?.char || '')
      .join('');

    if (attempt.length === 0) return;

    if (attempt === target) {
      const btn = this.container?.querySelector<HTMLElement>('.lesson-spell-answer');
      this.awardCorrect(q.word, btn, this.spellHintUsed ? 12 : 20);
    } else {
      this.mistakeCount += 1;
      this.combo = 0;
      recordAnswerResult('lesson', false);
      recordWordResult(q.word.id, 'write', false);
      this.feedbackType = 'bad';
      this.feedbackText = 'つづりが ちょっと ちがうよ！もういちど ならべかえてみよう。';
      sound.playSfx('wrong');
      this.spellPickedIds = [];
      for (const t of this.spellTiles) t.used = false;
      this.callbacks.onStateChange(this.xpEarned, this.combo, false);
      this.render();
    }
  }

  private revealSpellAnswer(): void {
    if (this.answered) return;
    const q = this.getCurrentQuestion();
    if (!q) return;
    this.answered = true;
    this.lastWasCorrect = false;
    this.mistakeCount += 1;
    this.combo = 0;
    markWordStudied(q.word.id);
    recordAnswerResult('lesson', false);
    recordWordResult(q.word.id, this.skillForCurrent(), false);
    this.feedbackType = 'bad';
    this.feedbackText = `こたえは「${q.word.en}」だよ！つぎは きっとできるよ！`;
    sound.playSfx('reveal');
    sound.speakWord(q.word.en, { delayMs: 120, rate: 0.85 });
    this.callbacks.onStateChange(this.xpEarned, this.combo, false);
    this.render();
  }

  private completeTraceStep(): void {
    if (this.answered) return;
    const q = this.getCurrentQuestion();
    if (!q) return;
    const btn = this.container?.querySelector<HTMLElement>('[data-lesson-action="trace-done"]');
    this.awardCorrect(q.word, btn, 20);
  }

  private nextQuestion(): void {
    if (!this.answered) return;
    sound.playSfx('tap');
    if (this.qIndex + 1 >= this.questions.length) {
      this.finishLesson();
    } else {
      this.qIndex += 1;
      this.prepareCurrentQuestion();
      this.render();
    }
  }

  private finishLesson(): void {
    sound.stopSpeech();
    comboFx.clear();
    this.phase = 'result';

    const isPerfect = this.mistakeCount === 0 && this.correctCount === this.questions.length;
    const clearBonus = isPerfect ? 30 : 15;
    this.xpEarned += clearBonus;

    let nextTotalXp = 0;
    updateSave((d) => {
      d.lessonCompletedCount = (d.lessonCompletedCount || 0) + 1;
      d.lessonTotalXp = (d.lessonTotalXp || 0) + this.xpEarned;
      d.lessonBestCombo = Math.max(d.lessonBestCombo || 0, this.maxCombo);
      nextTotalXp = d.lessonTotalXp;
    });

    const nextLevel = getLessonLevel(nextTotalXp).level;
    this.leveledUp = nextLevel > this.prevLevel;

    recordGameCompletion('lesson', isPerfect);
    this.callbacks.onStateChange(this.xpEarned, this.combo, true);
    this.render();

    celebration.show({
      badgeText: isPerfect ? '★ PERFECT LESSON ★' : '★ LESSON CLEAR ★',
      title: this.leveledUp
        ? `レベルアップ！Lv.${nextLevel} になったよ！`
        : isPerfect
          ? 'パーフェクト！ぜんもん せいかい！'
          : 'ステップレッスン クリア！',
      subtitle: `ターゲット${TARGET_WORD_COUNT}単語を 4つの形で ぜんぶ（${this.questions.length}もん）やりきったね！＋${this.xpEarned} XP ゲット！`,
      stats: [
        { label: 'せいかい', value: `${this.correctCount} / ${this.questions.length}` },
        { label: 'かくとくXP', value: `+${this.xpEarned} XP` },
        { label: '最大コンボ', value: `${this.maxCombo}れんぞく` },
      ],
      primaryLabel: 'もう1レッスンやる！',
      secondaryLabel: 'けっかをみる',
      onPrimary: () => this.startLesson(),
    });
  }

  private render(): void {
    if (!this.container) return;

    if (this.phase === 'ready') {
      this.renderReady();
    } else if (this.phase === 'playing') {
      this.renderPlaying();
    } else {
      this.renderResult();
    }
  }

  private renderReady(): void {
    if (!this.container) return;
    const save = getSave();
    const guide = getCharacterForMode('lesson');
    const lv = getLessonLevel(save.lessonTotalXp || 0);

    const catOptions = [
      `<option value="all" ${this.category === 'all' ? 'selected' : ''}>おすすめミックス（全カテゴリ）</option>`,
      ...CATEGORIES.map(
        (c) => `<option value="${c.id}" ${this.category === c.id ? 'selected' : ''}>${escapeHtml(c.labelJa)}</option>`
      ),
    ].join('');

    this.container.innerHTML = `
      <section class="mode-view lesson-view">
        <div class="lesson-ready-card">
          <div class="lesson-ready-head">
            <img class="lesson-ready-char" src="${guide.image}" alt="${guide.nameJa}" />
            <div class="lesson-ready-intro">
              <div class="lesson-kicker">STEP-UP LESSON</div>
              <h2 class="lesson-ready-title">🌟 ステップアップ・レッスン</h2>
              <p class="lesson-ready-desc">${escapeHtml(guide.greeting)}</p>
              <div class="lesson-level-box">
                <div class="lesson-level-row">
                  <span class="lesson-lv-badge">Lv.${lv.level}</span>
                  <span class="lesson-lv-xp">ごうけい ${save.lessonTotalXp || 0} XP ・ クリア ${save.lessonCompletedCount || 0}かい</span>
                </div>
                <div class="lesson-xp-track">
                  <div class="lesson-xp-fill" style="width:${lv.percent}%"></div>
                </div>
                <div class="lesson-xp-next">つぎのレベルまで あと ${lv.nextLevelXp - lv.currentXp} XP</div>
              </div>
            </div>
          </div>

          <div class="lesson-steps-preview">
            <div class="lesson-step-chip" style="--step-accent:#0D9488; --step-bg:#CCFBF1;">
              <span>🎧</span><strong>リスニング</strong><small>音をきいて選ぶ</small>
            </div>
            <div class="lesson-step-chip" style="--step-accent:#EA580C; --step-bg:#FFEDD5;">
              <span>🃏</span><strong>かるた</strong><small>意味から取る</small>
            </div>
            <div class="lesson-step-chip" style="--step-accent:#2563EB; --step-bg:#DBEAFE;">
              <span>🔤</span><strong>スペルパズル</strong><small>つづりを並べる</small>
            </div>
            <div class="lesson-step-chip" style="--step-accent:#4338CA; --step-bg:#E0E7FF;">
              <span>✏️</span><strong>4線なぞり</strong><small>書いて仕上げ！</small>
            </div>
          </div>

          <div class="lesson-setup-grid">
            <div class="lesson-setup-group">
              <label class="lesson-setup-label" for="lesson-cat-select">カテゴリ</label>
              <select id="lesson-cat-select" class="lesson-select" data-lesson-select="category">
                ${catOptions}
              </select>
            </div>

            <div class="lesson-setup-group">
              <span class="lesson-setup-label">学年</span>
              <div class="lesson-pill-row">
                ${GRADE_BANDS.map(
                  (g) => `
                    <button type="button" class="lesson-pill-btn ${this.gradeBand === g ? 'is-active' : ''}" data-lesson-grade="${g}">
                      ${GRADE_BAND_LABELS[g]}
                    </button>
                  `
                ).join('')}
              </div>
            </div>

            <div class="lesson-setup-group">
              <span class="lesson-setup-label">出題ルール</span>
              <div class="lesson-rule-badge">
                🎯 ランダム3単語 × 4形式 ＝ <strong>全12もん</strong>（ランダム順）
              </div>
            </div>
          </div>

          <div class="lesson-ready-actions">
            <button type="button" class="btn-lesson-start" data-lesson-action="start">
              🌟 レッスンをはじめる（全12もん）▶
            </button>
            <button type="button" class="btn-secondary" data-lesson-action="home">
              ホームへもどる
            </button>
          </div>
        </div>
      </section>
    `;

    this.bindReadyEvents();
  }

  private bindReadyEvents(): void {
    if (!this.container) return;
    const sel = this.container.querySelector<HTMLSelectElement>('[data-lesson-select="category"]');
    if (sel) {
      sel.onchange = () => {
        this.category = sel.value as WordCategoryId | 'all';
        sound.playSfx('tap');
      };
    }

    this.container.onclick = (e) => {
      const target = e.target as HTMLElement | null;
      const gradeBtn = target?.closest<HTMLElement>('[data-lesson-grade]');
      if (gradeBtn) {
        this.gradeBand = (gradeBtn.dataset.lessonGrade as GradeBand) || 'all';
        sound.playSfx('tap');
        this.render();
        return;
      }
      const actionEl = target?.closest<HTMLElement>('[data-lesson-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.lessonAction;
      if (action === 'start') {
        this.startLesson();
      } else if (action === 'home') {
        sound.playSfx('tap');
        this.callbacks.onExitHome();
      }
    };
  }

  private renderPlaying(): void {
    if (!this.container) return;
    const q = this.getCurrentQuestion();
    if (!q) return;

    const meta = STEP_META[q.type];
    const progressPct = Math.round(((this.qIndex + (this.answered ? 1 : 0)) / this.questions.length) * 100);

    let bodyHtml = '';
    if (q.type === 'listening') {
      bodyHtml = this.renderListeningBody(q);
    } else if (q.type === 'karuta') {
      bodyHtml = this.renderKarutaBody(q);
    } else if (q.type === 'meaning') {
      bodyHtml = this.renderMeaningBody(q);
    } else if (q.type === 'spell') {
      bodyHtml = this.renderSpellBody(q);
    } else if (q.type === 'trace') {
      bodyHtml = this.renderTraceBody(q);
    }

    const feedbackHtml = this.answered
      ? `
        <div class="lesson-feedback-bar ${this.feedbackType === 'good' ? 'is-good' : 'is-bad'}">
          <div class="lesson-feedback-text">
            <span class="lesson-feedback-icon" aria-hidden="true">${this.feedbackType === 'good' ? '🎉' : '💡'}</span>
            <span>${escapeHtml(this.feedbackText)}</span>
          </div>
          <button type="button" class="btn-lesson-next" data-lesson-action="next">
            ${this.qIndex + 1 >= this.questions.length ? 'けっかをみる ▶' : 'つぎのもんだい ▶'}
          </button>
        </div>
      `
      : this.feedbackText
        ? `<div class="lesson-hint-toast is-bad">${escapeHtml(this.feedbackText)}</div>`
        : '';

    this.container.innerHTML = `
      <section class="mode-view lesson-view is-playing">
        <div class="lesson-hud">
          <button type="button" class="lesson-quit-btn" data-lesson-action="quit" aria-label="レッスンをやめる">✕ やめる</button>
          <div class="lesson-progress-wrap">
            <div class="lesson-progress-track">
              <div class="lesson-progress-fill" style="width:${progressPct}%"></div>
            </div>
            <span class="lesson-progress-text">${this.qIndex + 1} / ${this.questions.length}</span>
          </div>
          <div class="lesson-hud-badges">
            ${renderComboPillHtml(this.combo)}
            <span class="lesson-xp-pill">⭐ ${this.xpEarned} XP</span>
          </div>
        </div>

        <div class="lesson-step-banner" style="--step-accent:${meta.accent}; --step-bg:${meta.softBg};">
          <span class="lesson-step-tag">${meta.icon} ${meta.label}</span>
          <span class="lesson-step-instruction">${meta.instruction}</span>
        </div>

        <div class="lesson-stage-card">
          ${bodyHtml}
        </div>

        ${feedbackHtml}
      </section>
    `;

    this.bindPlayingEvents();

    if (q.type === 'trace') {
      this.setupTraceCanvas(q.word);
    }
  }

  private renderListeningBody(q: LessonQuestion): string {
    return `
      <div class="lesson-prompt-row">
        <button type="button" class="lesson-speak-hero" data-lesson-action="speak-normal">
          ${SPEAKER_ICON_SVG}
          <span>おとを きく</span>
        </button>
        <button type="button" class="lesson-speak-slow" data-lesson-action="speak-slow">
          🐢 ゆっくり
        </button>
      </div>
      <div class="lesson-choices-grid">
        ${q.choices
          .map((c, idx) => {
            const isPicked = this.pickedWordId === c.id;
            const isCorrect = c.id === q.word.id;
            const cls = this.answered
              ? isCorrect
                ? 'is-correct'
                : isPicked
                  ? 'is-wrong'
                  : 'is-dim'
              : '';
            return `
              <button type="button" class="lesson-choice-card ${cls}" data-lesson-choice="${c.id}" ${this.answered ? 'disabled' : ''}>
                <span class="lesson-choice-num">${idx + 1}</span>
                <div class="lesson-choice-art">${renderWordIllustration(c.illustrationKey, c)}</div>
                <div class="lesson-choice-ja">${escapeHtml(c.ja)}</div>
                ${this.answered ? `<div class="lesson-choice-en">${escapeHtml(c.en)}</div>` : ''}
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  private renderKarutaBody(q: LessonQuestion): string {
    return `
      <div class="lesson-karuta-prompt">
        <div class="lesson-karuta-art">${renderWordIllustration(q.word.illustrationKey, q.word)}</div>
        <div class="lesson-karuta-text">
          <div class="lesson-karuta-ja">${escapeHtml(q.word.ja)}</div>
          <button type="button" class="btn-speak-mini" data-lesson-action="speak-normal">
            ${SPEAKER_ICON_SVG}
            <span>はつおんを きく</span>
          </button>
        </div>
      </div>
      <div class="lesson-choices-grid is-karuta">
        ${q.choices
          .map((c, idx) => {
            const isPicked = this.pickedWordId === c.id;
            const isCorrect = c.id === q.word.id;
            const cls = this.answered
              ? isCorrect
                ? 'is-correct'
                : isPicked
                  ? 'is-wrong'
                  : 'is-dim'
              : '';
            return `
              <button type="button" class="lesson-choice-card is-word-card ${cls}" data-lesson-choice="${c.id}" ${this.answered ? 'disabled' : ''}>
                <span class="lesson-choice-num">${idx + 1}</span>
                <div class="lesson-fourline-box">${renderFourLineSvg({ word: c.en, mode: 'answer', compact: true })}</div>
                ${this.answered ? `<div class="lesson-choice-ja">${escapeHtml(c.ja)}</div>` : ''}
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  private renderMeaningBody(q: LessonQuestion): string {
    return `
      <div class="lesson-meaning-prompt">
        <div class="lesson-meaning-fourline">${renderFourLineSvg({ word: q.word.en, mode: 'answer' })}</div>
        <button type="button" class="btn-speak-mini" data-lesson-action="speak-normal">
          ${SPEAKER_ICON_SVG}
          <span>はつおんを きく</span>
        </button>
      </div>
      <div class="lesson-choices-grid">
        ${q.choices
          .map((c, idx) => {
            const isPicked = this.pickedWordId === c.id;
            const isCorrect = c.id === q.word.id;
            const cls = this.answered
              ? isCorrect
                ? 'is-correct'
                : isPicked
                  ? 'is-wrong'
                  : 'is-dim'
              : '';
            return `
              <button type="button" class="lesson-choice-card ${cls}" data-lesson-choice="${c.id}" ${this.answered ? 'disabled' : ''}>
                <span class="lesson-choice-num">${idx + 1}</span>
                <div class="lesson-choice-art">${renderWordIllustration(c.illustrationKey, c)}</div>
                <div class="lesson-choice-ja">${escapeHtml(c.ja)}</div>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  private renderSpellBody(q: LessonQuestion): string {
    const target = normalizeSpellLetters(q.word.en);
    const built = this.spellPickedIds
      .map((id) => this.spellTiles.find((t) => t.id === id)?.char || '')
      .join('');
    const displayWord = this.answered ? q.word.en : built;

    return `
      <div class="lesson-spell-top">
        <div class="lesson-karuta-art">${renderWordIllustration(q.word.illustrationKey, q.word)}</div>
        <div class="lesson-karuta-text">
          <div class="lesson-karuta-ja">${escapeHtml(q.word.ja)}</div>
          <div class="lesson-spell-len">ぜんぶで ${target.length}もじ</div>
          <button type="button" class="btn-speak-mini" data-lesson-action="speak-normal">
            ${SPEAKER_ICON_SVG}
            <span>はつおんを きく</span>
          </button>
        </div>
      </div>

      <div class="lesson-spell-answer">
        <div class="lesson-spell-fourline">
          ${renderFourLineSvg({
            word: q.word.en,
            mode: 'answer',
            customText: displayWord,
            showPlaceholderSlots: this.answered ? undefined : target.length,
          })}
        </div>
        <div class="lesson-spell-slots">
          ${target
            .split('')
            .map((_, i) => {
              const ch = this.answered ? target[i] : built[i] || '';
              return `<span class="lesson-spell-slot ${ch ? 'is-filled' : ''}">${escapeHtml(ch)}</span>`;
            })
            .join('')}
        </div>
      </div>

      <div class="lesson-spell-tiles">
        ${this.spellTiles
          .map(
            (t) => `
              <button type="button" class="lesson-letter-tile ${t.used ? 'is-used' : ''}" data-lesson-tile="${t.id}" ${t.used || this.answered ? 'disabled' : ''}>
                ${escapeHtml(t.char)}
              </button>
            `
          )
          .join('')}
      </div>

      ${
        !this.answered
          ? `
            <div class="lesson-spell-controls">
              <button type="button" class="btn-secondary btn-sm" data-lesson-action="spell-undo">⌫ 1もじ消す</button>
              <button type="button" class="btn-secondary btn-sm" data-lesson-action="spell-clear">やりなおす</button>
              <button type="button" class="btn-secondary btn-sm" data-lesson-action="spell-hint">💡 ヒント</button>
              <button type="button" class="btn-ghost btn-sm" data-lesson-action="spell-reveal">こたえを見る</button>
            </div>
          `
          : ''
      }
    `;
  }

  private renderTraceBody(q: LessonQuestion): string {
    return `
      <div class="lesson-trace-top">
        <div class="lesson-karuta-art">${renderWordIllustration(q.word.illustrationKey, q.word)}</div>
        <div class="lesson-karuta-text">
          <div class="lesson-karuta-ja">${escapeHtml(q.word.ja)}</div>
          <div class="lesson-trace-word">${escapeHtml(q.word.en)}</div>
          <button type="button" class="btn-speak-mini" data-lesson-action="speak-normal">
            ${SPEAKER_ICON_SVG}
            <span>はつおんを きく</span>
          </button>
        </div>
      </div>

      <div class="lesson-trace-pad-wrap">
        <canvas class="lesson-trace-canvas" width="640" height="200"></canvas>
      </div>

      ${
        !this.answered
          ? `
            <div class="lesson-trace-controls">
              <button type="button" class="btn-secondary btn-sm" data-lesson-action="trace-clear">けしゴム</button>
              <button type="button" class="btn-primary" data-lesson-action="trace-done">
                ✏️ かけたよ！（かんせい）
              </button>
            </div>
          `
          : ''
      }
    `;
  }

  private setupTraceCanvas(word: WordEntry): void {
    if (!this.container) return;
    const canvas = this.container.querySelector<HTMLCanvasElement>('.lesson-trace-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    this.traceCanvas = canvas;
    this.traceCtx = ctx;
    this.drawTraceGuide(ctx, canvas.width, canvas.height, word.en);

    const getPt = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * canvas.width,
        y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * canvas.height,
      };
    };

    canvas.onpointerdown = (e) => {
      if (this.answered) return;
      e.preventDefault();
      canvas.setPointerCapture?.(e.pointerId);
      this.traceDrawing = true;
      this.traceLastPt = getPt(e);
      this.traceStrokes += 1;
    };

    canvas.onpointermove = (e) => {
      if (!this.traceDrawing || !this.traceLastPt || this.answered) return;
      e.preventDefault();
      const pt = getPt(e);
      ctx.save();
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(this.traceLastPt.x, this.traceLastPt.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      ctx.restore();
      this.traceLastPt = pt;
    };

    const endStroke = () => {
      this.traceDrawing = false;
      this.traceLastPt = null;
    };
    canvas.onpointerup = endStroke;
    canvas.onpointercancel = endStroke;
  }

  private drawTraceGuide(ctx: CanvasRenderingContext2D, w: number, h: number, word: string): void {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FFFDF9';
    ctx.fillRect(0, 0, w, h);

    // 4-line notebook guides (top, mid dashed, red baseline, bottom)
    const yTop = 36;
    const yMid = 84;
    const yBase = 136;
    const yBottom = 176;

    ctx.lineWidth = 2;
    ctx.strokeStyle = '#CBD5E1';
    ctx.beginPath();
    ctx.moveTo(20, yTop);
    ctx.lineTo(w - 20, yTop);
    ctx.moveTo(20, yBottom);
    ctx.lineTo(w - 20, yBottom);
    ctx.stroke();

    ctx.save();
    ctx.setLineDash([7, 6]);
    ctx.strokeStyle = '#94A3B8';
    ctx.beginPath();
    ctx.moveTo(20, yMid);
    ctx.lineTo(w - 20, yMid);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = '#E05252';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(20, yBase);
    ctx.lineTo(w - 20, yBase);
    ctx.stroke();

    // Faint trace letters aligned to baseline
    const fontSize = word.length > 7 ? 74 : 92;
    ctx.save();
    ctx.font = `400 ${fontSize}px 'VarelaRound', 'Hiragino Maru Gothic ProN', sans-serif`;
    ctx.fillStyle = 'rgba(148, 163, 184, 0.34)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(word, w / 2, yBase);
    ctx.restore();
  }

  private bindPlayingEvents(): void {
    if (!this.container) return;
    this.container.onclick = (e) => {
      const target = e.target as HTMLElement | null;

      const choiceEl = target?.closest<HTMLElement>('[data-lesson-choice]');
      if (choiceEl) {
        const wordId = choiceEl.dataset.lessonChoice;
        if (wordId) this.handleChoicePick(wordId, choiceEl);
        return;
      }

      const tileEl = target?.closest<HTMLElement>('[data-lesson-tile]');
      if (tileEl) {
        const tileId = Number(tileEl.dataset.lessonTile);
        if (Number.isFinite(tileId)) this.pickSpellTile(tileId);
        return;
      }

      const actionEl = target?.closest<HTMLElement>('[data-lesson-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.lessonAction;
      if (action === 'quit') {
        sound.playSfx('tap');
        sound.stopSpeech();
        this.phase = 'ready';
        this.render();
      } else if (action === 'speak-normal') {
        this.speakCurrent(0, 0.92);
      } else if (action === 'speak-slow') {
        this.speakCurrent(0, 0.65);
      } else if (action === 'spell-undo') {
        this.undoSpellLetter();
      } else if (action === 'spell-clear') {
        this.clearSpellLetters();
      } else if (action === 'spell-hint') {
        this.applySpellHint();
      } else if (action === 'spell-reveal') {
        this.revealSpellAnswer();
      } else if (action === 'trace-clear') {
        sound.playSfx('tap');
        const q = this.getCurrentQuestion();
        if (q && this.traceCtx && this.traceCanvas) {
          this.drawTraceGuide(this.traceCtx, this.traceCanvas.width, this.traceCanvas.height, q.word.en);
          this.traceStrokes = 0;
        }
      } else if (action === 'trace-done') {
        this.completeTraceStep();
      } else if (action === 'next') {
        this.nextQuestion();
      }
    };
  }

  private renderResult(): void {
    if (!this.container) return;
    const save = getSave();
    const lv = getLessonLevel(save.lessonTotalXp || 0);
    const guide = getCharacterForMode('lesson');
    const isPerfect = this.mistakeCount === 0 && this.correctCount === this.questions.length;

    this.container.innerHTML = `
      <section class="mode-view lesson-view">
        <div class="lesson-result-card">
          <div class="lesson-result-head">
            <img class="lesson-ready-char" src="${guide.image}" alt="${guide.nameJa}" />
            <div>
              <div class="lesson-kicker">${isPerfect ? '★ PERFECT LESSON ★' : '★ LESSON COMPLETE ★'}</div>
              <h2 class="lesson-result-title">
                ${this.leveledUp ? `🎊 レベルアップ！Lv.${lv.level}！` : isPerfect ? '👑 パーフェクト クリア！' : '🎉 レッスン クリア！'}
              </h2>
              <p class="lesson-ready-desc">いろんなゲームで たのしく 英単語を みにつけたね！</p>
            </div>
          </div>

          <div class="lesson-result-stats">
            <div class="lesson-stat-box">
              <span>せいかい</span>
              <strong>${this.correctCount} / ${this.questions.length}</strong>
            </div>
            <div class="lesson-stat-box is-xp">
              <span>かくとくXP</span>
              <strong>+${this.xpEarned} XP</strong>
            </div>
            <div class="lesson-stat-box">
              <span>最大コンボ</span>
              <strong>${this.maxCombo}れんぞく</strong>
            </div>
            <div class="lesson-stat-box">
              <span>いまのレベル</span>
              <strong>Lv.${lv.level}</strong>
            </div>
          </div>

          <div class="lesson-level-box">
            <div class="lesson-level-row">
              <span class="lesson-lv-badge">Lv.${lv.level}</span>
              <span class="lesson-lv-xp">ごうけい ${save.lessonTotalXp || 0} XP</span>
            </div>
            <div class="lesson-xp-track">
              <div class="lesson-xp-fill" style="width:${lv.percent}%"></div>
            </div>
            <div class="lesson-xp-next">つぎのレベルまで あと ${lv.nextLevelXp - lv.currentXp} XP</div>
          </div>

          <div class="lesson-review-section">
            <h3 class="lesson-review-title">きょう れんしゅうした ターゲット${this.coreWords.length}単語（タップで発音）</h3>
            <div class="lesson-review-chips">
              ${this.coreWords
                .map(
                  (w) => `
                    <button type="button" class="lesson-review-chip" data-lesson-speak="${escapeHtml(w.en)}">
                      ${SPEAKER_ICON_SVG}
                      <strong>${escapeHtml(w.en)}</strong>
                      <span>${escapeHtml(w.ja)}</span>
                    </button>
                  `
                )
                .join('')}
            </div>
          </div>

          <div class="lesson-ready-actions">
            <button type="button" class="btn-lesson-start" data-lesson-action="retry">
              🌟 もう1レッスンやる！ ▶
            </button>
            <button type="button" class="btn-secondary" data-lesson-action="setup">
              せっていをかえる
            </button>
            <button type="button" class="btn-secondary" data-lesson-action="home">
              ホームへもどる
            </button>
          </div>
        </div>
      </section>
    `;

    this.container.onclick = (e) => {
      const target = e.target as HTMLElement | null;
      const speakEl = target?.closest<HTMLElement>('[data-lesson-speak]');
      if (speakEl) {
        sound.speakWord(speakEl.dataset.lessonSpeak || '', { triggerEl: speakEl });
        return;
      }
      const actionEl = target?.closest<HTMLElement>('[data-lesson-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.lessonAction;
      if (action === 'retry') {
        this.startLesson();
      } else if (action === 'setup') {
        sound.playSfx('tap');
        this.phase = 'ready';
        this.render();
      } else if (action === 'home') {
        sound.playSfx('tap');
        this.callbacks.onExitHome();
      }
    };
  }
}
