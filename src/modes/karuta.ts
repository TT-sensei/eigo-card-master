import { GradeBand, WordCategoryId, WordEntry } from '../types';
import { CATEGORIES } from '../data/categories';
import { GRADE_BANDS, GRADE_BAND_LABELS, getWordsByCategory, getWordsByFilter, WORDS } from '../data/words';
import { CHARACTERS, getCharacterForMode } from '../data/characters';
import { renderWordIllustration } from '../art/illustrations';
import { renderFourLineSvg } from '../components/fourLineGuide';
import { SPEAKER_ICON_SVG, escapeHtml } from '../components/wordCard';
import { celebration } from '../components/celebrationOverlay';
import { comboFx, renderComboPillHtml } from '../components/comboEffects';
import { sound } from '../audio/soundManager';
import { getSave, markWordStudied, recordAnswerResult, recordGameCompletion, recordWordResult, updateSave } from '../storage';
import { ModeController } from './encyclopedia';

export type KarutaRuleId = 'timeattack' | 'cpu' | 'versus' | 'survival';
export type CpuDifficulty = 'easy' | 'normal' | 'hard';

const ROUND_DURATION_SEC = 60;
const BOARD_SIZE = 6;
const VERSUS_BOARD_SIZE = 4;
const CPU_TOTAL_ROUNDS = 10;
const VERSUS_TOTAL_ROUNDS = 10;
const SURVIVAL_MAX_LIVES = 3;

interface CpuPreset {
  id: CpuDifficulty;
  label: string;
  desc: string;
  minSec: number;
  maxSec: number;
  charId: string;
  accent: string;
}

const CPU_PRESETS: Record<CpuDifficulty, CpuPreset> = {
  easy: {
    id: 'easy',
    label: 'やさしい',
    desc: 'ゆっくり反応（約4〜6秒）',
    minSec: 4.2,
    maxSec: 6.0,
    charId: 'char_2',
    accent: '#16A34A',
  },
  normal: {
    id: 'normal',
    label: 'ふつう',
    desc: 'ちょうどいい速さ（約2.3〜3.6秒）',
    minSec: 2.3,
    maxSec: 3.6,
    charId: 'char_5',
    accent: '#2563EB',
  },
  hard: {
    id: 'hard',
    label: 'つよい',
    desc: 'スピード勝負！（約1.3〜2.2秒）',
    minSec: 1.25,
    maxSec: 2.15,
    charId: 'char_4',
    accent: '#DC2626',
  },
};

const RULE_DEFS: {
  id: KarutaRuleId;
  icon: string;
  title: string;
  badge: string;
  desc: string;
  accent: string;
  softBg: string;
}[] = [
  {
    id: 'timeattack',
    icon: '⏱️',
    title: 'タイムアタック',
    badge: '60びょう',
    desc: '60秒で何まいのカードが取れるか自己ベストに挑戦！',
    accent: '#EA580C',
    softBg: '#FFF1E6',
  },
  {
    id: 'cpu',
    icon: '🤖',
    title: 'CPUスピード対戦',
    badge: '全10もん',
    desc: 'CPUと早押し勝負！やさしさ3段階からえらべるよ。',
    accent: '#2563EB',
    softBg: '#EFF6FF',
  },
  {
    id: 'versus',
    icon: '🆚',
    title: '2人対戦',
    badge: '1P vs 2P',
    desc: '1台で友だちや家族とスピードバトル！対面モードつき。',
    accent: '#DB2777',
    softBg: '#FDF2F8',
  },
  {
    id: 'survival',
    icon: '❤️',
    title: 'サバイバル',
    badge: '3ライフ制',
    desc: 'ミスするとライフ減少！スピード＆コンボ倍率で高得点！',
    accent: '#16A34A',
    softBg: '#F0FDF4',
  },
];

const P1_KEYS = ['q', 'w', 'a', 's'];
const P2_KEYS = ['i', 'o', 'k', 'l'];

export interface KarutaCallbacks {
  onStateChange: (score: number, combo: number, gameOver: boolean) => void;
  onExitHome: () => void;
}

export class KarutaMode implements ModeController {
  private container: HTMLElement | null = null;
  private rule: KarutaRuleId = 'timeattack';
  private cpuDifficulty: CpuDifficulty = 'normal';
  private versusFaceToFace = false;
  private category: WordCategoryId | 'all' = 'all';
  private gradeBand: GradeBand = 'all';
  private phase: 'ready' | 'playing' | 'result' = 'ready';
  private showJapaneseHint = true;

  // Shared / Time Attack state
  private timeLeft = ROUND_DURATION_SEC;
  private score = 0;
  private cardsTaken = 0;
  private wrongCount = 0;
  private combo = 0;
  private maxCombo = 0;
  private isNewBest = false;
  private boardWords: WordEntry[] = [];
  private targetWord: WordEntry | null = null;
  private feedbackText = '';
  private feedbackType: 'neutral' | 'good' | 'bad' = 'neutral';
  private wrongCardId: string | null = null;
  private correctCardId: string | null = null;
  private nextDealTimer = 0;

  // CPU Battle state
  private roundIndex = 1;
  private cpuCards = 0;
  private cpuScore = 0;
  private cpuElapsed = 0;
  private cpuTargetDuration = 3.0;
  private cpuTakenCardId: string | null = null;
  private playerLockTimer = 0;

  // 2P Versus state
  private p1Cards = 0;
  private p2Cards = 0;
  private p1Score = 0;
  private p2Score = 0;
  private p1Combo = 0;
  private p2Combo = 0;
  private p1LockTimer = 0;
  private p2LockTimer = 0;
  private p1WrongId: string | null = null;
  private p2WrongId: string | null = null;
  private roundWinner: 1 | 2 | null = null;
  private roundElapsed = 0;

  // Survival state
  private lives = SURVIVAL_MAX_LIVES;
  private cardTimeLimit = 8.0;
  private cardTimeLeft = 8.0;
  private survivalTimeoutCardId: string | null = null;

  private callbacks: KarutaCallbacks;

  constructor(callbacks: KarutaCallbacks) {
    this.callbacks = callbacks;
  }

  configureBattle(opts: {
    rule: KarutaRuleId;
    cpuDifficulty?: CpuDifficulty;
    versusFaceToFace?: boolean;
    category?: WordCategoryId | 'all';
    gradeBand?: GradeBand;
    autoStart?: boolean;
  }): void {
    this.rule = opts.rule;
    if (opts.cpuDifficulty) this.cpuDifficulty = opts.cpuDifficulty;
    if (typeof opts.versusFaceToFace === 'boolean') this.versusFaceToFace = opts.versusFaceToFace;
    if (opts.category) this.category = opts.category;
    if (opts.gradeBand) this.gradeBand = opts.gradeBand;
    if (opts.autoStart && this.container) {
      this.startRound();
    } else if (this.container) {
      this.render();
    }
  }

  mount(container: HTMLElement): void {
    this.container = container;
    this.phase = 'ready';
    this.resetRoundStats();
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
    if (this.rule !== 'versus') return;
    if (e.repeat) return;

    const key = e.key.toLowerCase();
    if (key === ' ') {
      e.preventDefault();
      this.speakTarget(0);
      return;
    }

    const p1Idx = P1_KEYS.indexOf(key);
    if (p1Idx >= 0 && this.boardWords[p1Idx]) {
      e.preventDefault();
      this.handleVersusTap(1, this.boardWords[p1Idx].id);
      return;
    }

    const p2Idx = P2_KEYS.indexOf(key);
    if (p2Idx >= 0 && this.boardWords[p2Idx]) {
      e.preventDefault();
      this.handleVersusTap(2, this.boardWords[p2Idx].id);
    }
  }

  private resetRoundStats(): void {
    this.timeLeft = ROUND_DURATION_SEC;
    this.score = 0;
    this.cardsTaken = 0;
    this.wrongCount = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.isNewBest = false;
    this.wrongCardId = null;
    this.correctCardId = null;
    this.nextDealTimer = 0;

    this.roundIndex = 1;
    this.cpuCards = 0;
    this.cpuScore = 0;
    this.cpuElapsed = 0;
    this.cpuTargetDuration = 3.0;
    this.cpuTakenCardId = null;
    this.playerLockTimer = 0;

    this.p1Cards = 0;
    this.p2Cards = 0;
    this.p1Score = 0;
    this.p2Score = 0;
    this.p1Combo = 0;
    this.p2Combo = 0;
    this.p1LockTimer = 0;
    this.p2LockTimer = 0;
    this.p1WrongId = null;
    this.p2WrongId = null;
    this.roundWinner = null;
    this.roundElapsed = 0;

    this.lives = SURVIVAL_MAX_LIVES;
    this.cardTimeLimit = 8.0;
    this.cardTimeLeft = 8.0;
    this.survivalTimeoutCardId = null;
  }

  private getSurvivalMultiplier(combo: number): number {
    if (combo >= 10) return 3.0;
    if (combo >= 8) return 2.5;
    if (combo >= 5) return 2.0;
    if (combo >= 3) return 1.5;
    return 1.0;
  }

  private getCpuCharacter() {
    const preset = CPU_PRESETS[this.cpuDifficulty];
    return CHARACTERS.find((c) => c.id === preset.charId) || CHARACTERS[4];
  }

  tick(dt: number): void {
    if (this.phase !== 'playing') return;

    // Handle transition timer between cards
    if (this.nextDealTimer > 0) {
      this.nextDealTimer -= dt;
      if (this.nextDealTimer <= 0) {
        this.nextDealTimer = 0;
        this.advanceAfterCard();
      }
      // In Time Attack, the 60s clock still counts down smoothly
      if (this.rule === 'timeattack') {
        this.tickTimeAttackClock(dt);
      }
      return;
    }

    if (this.rule === 'timeattack') {
      this.tickTimeAttackClock(dt);
    } else if (this.rule === 'cpu') {
      this.tickCpuBattle(dt);
    } else if (this.rule === 'versus') {
      this.tickVersusBattle(dt);
    } else if (this.rule === 'survival') {
      this.tickSurvival(dt);
    }
  }

  private tickTimeAttackClock(dt: number): void {
    const prevSec = Math.ceil(this.timeLeft);
    this.timeLeft = Math.max(0, this.timeLeft - dt);
    const nextSec = Math.ceil(this.timeLeft);

    if (nextSec !== prevSec) {
      const timerEl = this.container?.querySelector<HTMLElement>('.karuta-timer-val');
      if (timerEl) {
        timerEl.textContent = `${nextSec}びょう`;
        timerEl.classList.toggle('is-urgent', nextSec <= 10);
      }
    }
    const barEl = this.container?.querySelector<HTMLElement>('.karuta-time-fill');
    if (barEl) {
      barEl.style.width = `${(this.timeLeft / ROUND_DURATION_SEC) * 100}%`;
    }

    if (this.timeLeft <= 0) {
      this.finishRound();
    }
  }

  private tickCpuBattle(dt: number): void {
    if (this.playerLockTimer > 0) {
      this.playerLockTimer = Math.max(0, this.playerLockTimer - dt);
      if (this.playerLockTimer === 0) {
        this.wrongCardId = null;
        this.render();
      }
    }

    this.cpuElapsed += dt;
    const ratio = Math.min(1, this.cpuElapsed / Math.max(0.2, this.cpuTargetDuration));

    const fillEl = this.container?.querySelector<HTMLElement>('.karuta-cpu-fill');
    if (fillEl) {
      fillEl.style.width = `${ratio * 100}%`;
      fillEl.classList.toggle('is-danger', ratio >= 0.78);
    }
    const statusEl = this.container?.querySelector<HTMLElement>('.karuta-cpu-status');
    if (statusEl) {
      const nextStatus =
        ratio >= 0.78 ? 'ねらってる！！' : ratio >= 0.42 ? 'さがしているよ！' : 'きいているよ…';
      if (statusEl.textContent !== nextStatus) {
        statusEl.textContent = nextStatus;
        statusEl.classList.toggle('is-danger', ratio >= 0.78);
      }
    }

    if (this.cpuElapsed >= this.cpuTargetDuration && this.targetWord) {
      // CPU grabs the card!
      this.cpuCards += 1;
      this.cpuScore += 100;
      this.combo = 0;
      this.cpuTakenCardId = this.targetWord.id;
      this.wrongCardId = null;
      this.playerLockTimer = 0;
      const cpuChar = this.getCpuCharacter();
      this.feedbackText = `${cpuChar.nameJa}（CPU）に取られちゃった！つぎは先にとろう！`;
      this.feedbackType = 'bad';
      recordAnswerResult('karuta', false);
      recordWordResult(this.targetWord.id, 'listen', false);
      sound.playSfx('wrong');
      this.callbacks.onStateChange(this.score, 0, false);
      this.nextDealTimer = 0.95;
      this.render();
    }
  }

  private tickVersusBattle(dt: number): void {
    this.roundElapsed += dt;
    let shouldRender = false;
    if (this.p1LockTimer > 0) {
      this.p1LockTimer = Math.max(0, this.p1LockTimer - dt);
      if (this.p1LockTimer === 0) {
        this.p1WrongId = null;
        shouldRender = true;
      }
    }
    if (this.p2LockTimer > 0) {
      this.p2LockTimer = Math.max(0, this.p2LockTimer - dt);
      if (this.p2LockTimer === 0) {
        this.p2WrongId = null;
        shouldRender = true;
      }
    }
    if (shouldRender) {
      this.render();
    }
  }

  private tickSurvival(dt: number): void {
    this.cardTimeLeft = Math.max(0, this.cardTimeLeft - dt);
    const pct = (this.cardTimeLeft / Math.max(0.5, this.cardTimeLimit)) * 100;
    const barEl = this.container?.querySelector<HTMLElement>('.karuta-time-fill');
    if (barEl) {
      barEl.style.width = `${pct}%`;
      barEl.classList.toggle('is-urgent', this.cardTimeLeft <= 2.2);
    }
    const timerEl = this.container?.querySelector<HTMLElement>('.karuta-timer-val');
    if (timerEl) {
      const displaySec = `${this.cardTimeLeft.toFixed(1)}びょう`;
      timerEl.textContent = displaySec;
      timerEl.classList.toggle('is-urgent', this.cardTimeLeft <= 2.2);
    }

    if (this.cardTimeLeft <= 0 && this.targetWord) {
      this.lives -= 1;
      this.combo = 0;
      this.wrongCount += 1;
      this.survivalTimeoutCardId = this.targetWord.id;
      this.wrongCardId = null;
      this.feedbackText =
        this.lives > 0
          ? `時間ぎれ！こたえは「${this.targetWord.en}」（のこりライフ ${this.lives}）`
          : `時間ぎれ！ライフが0になったよ…`;
      this.feedbackType = 'bad';
      recordAnswerResult('karuta', false);
      recordWordResult(this.targetWord.id, 'listen', false);
      sound.playSfx('wrong');
      this.callbacks.onStateChange(this.score, 0, false);

      if (this.lives <= 0) {
        this.finishRound();
      } else {
        this.nextDealTimer = 0.9;
        this.render();
      }
    }
  }

  private advanceAfterCard(): void {
    this.correctCardId = null;
    this.wrongCardId = null;
    this.cpuTakenCardId = null;
    this.p1WrongId = null;
    this.p2WrongId = null;
    this.p1LockTimer = 0;
    this.p2LockTimer = 0;
    this.playerLockTimer = 0;
    this.roundWinner = null;
    this.survivalTimeoutCardId = null;

    if (this.rule === 'cpu' && this.roundIndex >= CPU_TOTAL_ROUNDS) {
      this.finishRound();
      return;
    }
    if (this.rule === 'versus' && this.roundIndex >= VERSUS_TOTAL_ROUNDS) {
      this.finishRound();
      return;
    }

    if (this.rule === 'cpu' || this.rule === 'versus') {
      this.roundIndex += 1;
    }

    this.dealBoard();
    this.render();
    this.speakTarget(80);
  }

  private speakTarget(delayMs = 0, triggerEl?: HTMLElement | null): void {
    if (!this.targetWord) return;
    const btn = triggerEl ?? this.container?.querySelector<HTMLElement>('[data-action="karuta-speak"]');
    sound.speakWord(this.targetWord.en, { delayMs, triggerEl: btn });
  }

  private startRound(): void {
    celebration.dismiss();
    comboFx.clear();
    this.phase = 'playing';
    this.resetRoundStats();

    const guide = getCharacterForMode('karuta');
    if (this.rule === 'cpu') {
      const cpuChar = this.getCpuCharacter();
      this.feedbackText = `${cpuChar.nameJa}（CPU）より早くカードを取ろう！`;
    } else if (this.rule === 'versus') {
      this.feedbackText = '1P と 2P、先に正しいカードをタップしたほうがポイント！';
    } else if (this.rule === 'survival') {
      this.feedbackText = 'ライフ3つ！すばやく連続正解して倍率アップをねらおう！';
    } else {
      this.feedbackText = guide.greeting;
    }
    this.feedbackType = 'neutral';

    this.dealBoard();
    this.callbacks.onStateChange(0, 0, false);
    sound.playSfx('tap');
    this.render();
    this.speakTarget(120);
  }

  private dealBoard(): void {
    const count = this.rule === 'versus' ? VERSUS_BOARD_SIZE : BOARD_SIZE;
    let pool = getWordsByFilter(this.category, this.gradeBand);
    if (pool.length < count) {
      const sameCat = getWordsByCategory(this.category).filter((w) => !pool.some((p) => p.id === w.id));
      pool = [...pool, ...shuffle(sameCat).slice(0, count - pool.length)];
    }
    if (pool.length < count) {
      const extra = WORDS.filter((w) => !pool.some((p) => p.id === w.id));
      pool = [...pool, ...shuffle(extra).slice(0, count - pool.length)];
    }
    this.boardWords = shuffle(pool).slice(0, count);
    this.targetWord = this.boardWords[Math.floor(Math.random() * this.boardWords.length)];

    this.roundElapsed = 0;
    if (this.rule === 'cpu') {
      const preset = CPU_PRESETS[this.cpuDifficulty];
      this.cpuElapsed = 0;
      this.cpuTargetDuration = preset.minSec + Math.random() * (preset.maxSec - preset.minSec);
    } else if (this.rule === 'survival') {
      this.cardTimeLimit = Math.max(3.5, 8.0 - this.cardsTaken * 0.25);
      this.cardTimeLeft = this.cardTimeLimit;
    }
  }

  private handleCardTap(wordId: string): void {
    if (this.phase !== 'playing' || !this.targetWord || this.nextDealTimer > 0) return;
    if (this.rule === 'cpu' && this.playerLockTimer > 0) return;

    const guide = getCharacterForMode('karuta');

    if (wordId === this.targetWord.id) {
      this.combo += 1;
      this.maxCombo = Math.max(this.maxCombo, this.combo);
      this.cardsTaken += 1;
      this.correctCardId = wordId;
      this.wrongCardId = null;

      if (this.rule === 'survival') {
        const speedRatio = Math.max(0, Math.min(1, this.cardTimeLeft / Math.max(0.5, this.cardTimeLimit)));
        const speedBonus = Math.round(speedRatio * 80);
        const mult = this.getSurvivalMultiplier(this.combo);
        const gained = Math.round((100 + speedBonus) * mult);
        this.score += gained;
        this.feedbackText =
          mult > 1
            ? `ナイス！+${gained}てん（ばいりつ ×${mult.toFixed(1)}）`
            : speedBonus >= 45
              ? `超スピード！+${gained}てん！`
              : `せいかい！+${gained}てん！`;
      } else if (this.rule === 'cpu') {
        const speedRatio = Math.max(0, 1 - this.cpuElapsed / Math.max(0.2, this.cpuTargetDuration));
        const speedBonus = Math.round(speedRatio * 80);
        const comboBonus = Math.min(50, (this.combo - 1) * 10);
        const gained = 100 + speedBonus + comboBonus;
        this.score += gained;
        this.feedbackText =
          speedRatio >= 0.55
            ? `はやい！先取りゲット！+${gained}てん！`
            : `やったね！CPUより先にゲット！+${gained}てん！`;
      } else {
        const bonus = Math.min(50, (this.combo - 1) * 10);
        this.score += 100 + bonus;
        this.feedbackText =
          this.combo >= 3
            ? `${this.combo}コンボ！すごいスピード！`
            : guide.cheerCorrect[this.cardsTaken % guide.cheerCorrect.length];
      }

      this.feedbackType = 'good';
      markWordStudied(this.targetWord.id);
      recordAnswerResult('karuta', true);
      recordWordResult(this.targetWord.id, 'listen', true);
      sound.playComboSfx(this.combo);
      this.callbacks.onStateChange(this.score, this.combo, false);
      this.nextDealTimer = this.rule === 'cpu' ? 0.72 : 0.48;
      this.render();
      const cardEl = this.container?.querySelector<HTMLElement>('.karuta-card.is-correct');
      comboFx.trigger(this.combo, cardEl);
    } else {
      this.combo = 0;
      this.wrongCount += 1;
      this.wrongCardId = wordId;
      this.feedbackType = 'bad';
      recordAnswerResult('karuta', false);
      recordWordResult(this.targetWord.id, 'listen', false);
      sound.playSfx('wrong');
      this.callbacks.onStateChange(this.score, 0, false);

      if (this.rule === 'survival') {
        this.lives -= 1;
        if (this.lives <= 0) {
          this.feedbackText = 'ミス！ライフが0になったよ…';
          this.finishRound();
          return;
        }
        this.feedbackText = `おてつき！ライフ -1（のこり ${this.lives}）`;
      } else if (this.rule === 'cpu') {
        this.playerLockTimer = 0.65;
        this.feedbackText = 'おてつき！ちょっとストップ！よく聴こう！';
      } else {
        this.feedbackText = guide.cheerTryAgain[Math.floor(Math.random() * guide.cheerTryAgain.length)];
      }
      this.render();
    }
  }

  private handleVersusTap(player: 1 | 2, wordId: string): void {
    if (this.phase !== 'playing' || !this.targetWord || this.nextDealTimer > 0) return;
    if (player === 1 && this.p1LockTimer > 0) return;
    if (player === 2 && this.p2LockTimer > 0) return;

    if (wordId === this.targetWord.id) {
      const speedBonus = Math.max(0, Math.round((1 - Math.min(1, this.roundElapsed / 5.0)) * 50));
      if (player === 1) {
        this.p1Cards += 1;
        this.p1Combo += 1;
        this.p2Combo = 0;
        this.p1Score += 100 + speedBonus + Math.min(40, (this.p1Combo - 1) * 10);
        this.combo = this.p1Combo;
      } else {
        this.p2Cards += 1;
        this.p2Combo += 1;
        this.p1Combo = 0;
        this.p2Score += 100 + speedBonus + Math.min(40, (this.p2Combo - 1) * 10);
        this.combo = this.p2Combo;
      }
      this.maxCombo = Math.max(this.maxCombo, this.combo);
      this.score = Math.max(this.p1Score, this.p2Score);
      this.roundWinner = player;
      this.correctCardId = wordId;
      this.p1WrongId = null;
      this.p2WrongId = null;
      this.p1LockTimer = 0;
      this.p2LockTimer = 0;
      this.feedbackText = `${player}P 先取りゲット！（${this.targetWord.en}）`;
      this.feedbackType = 'good';

      markWordStudied(this.targetWord.id);
      recordAnswerResult('karuta', true);
      recordWordResult(this.targetWord.id, 'listen', true);
      sound.playComboSfx(this.combo);
      this.callbacks.onStateChange(this.score, this.combo, false);
      this.nextDealTimer = 0.85;
      this.render();
      const cardEl = this.container?.querySelector<HTMLElement>(
        `.karuta-vs-board.is-p${player} .karuta-card.is-correct`
      );
      comboFx.trigger(this.combo, cardEl);
    } else {
      if (player === 1) {
        this.p1Combo = 0;
        this.p1WrongId = wordId;
        this.p1LockTimer = 0.9;
      } else {
        this.p2Combo = 0;
        this.p2WrongId = wordId;
        this.p2LockTimer = 0.9;
      }
      this.feedbackText = `${player}P おてつき！ちょっとストップ！`;
      this.feedbackType = 'bad';
      sound.playSfx('wrong');
      this.render();
    }
  }

  private finishRound(): void {
    sound.stopSpeech();
    comboFx.clear();
    this.phase = 'result';
    const save = getSave();

    if (this.rule === 'timeattack') {
      if (this.score > save.karutaBestScore || this.cardsTaken > save.karutaBestCards) {
        this.isNewBest = true;
        updateSave((d) => {
          d.karutaBestScore = Math.max(d.karutaBestScore, this.score);
          d.karutaBestCards = Math.max(d.karutaBestCards, this.cardsTaken);
        });
      }
      const isPerfect = this.cardsTaken > 0 && this.wrongCount === 0;
      recordGameCompletion('karuta', isPerfect);
      this.callbacks.onStateChange(this.score, this.combo, true);
      this.render();

      if (isPerfect) {
        celebration.show({
          badgeText: '★ PERFECT KARUTA ★',
          title: 'パーフェクト！全問せいかい！',
          subtitle: `1回もまちがえずに ${this.cardsTaken}まい ゲットしたよ！`,
          stats: [
            { label: 'とったカード', value: `${this.cardsTaken}まい` },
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
      return;
    }

    if (this.rule === 'cpu') {
      const playerWon = this.cardsTaken > this.cpuCards;
      const isPerfect = this.cardsTaken === CPU_TOTAL_ROUNDS && this.wrongCount === 0;
      if (playerWon) {
        updateSave((d) => {
          d.karutaCpuWins = (d.karutaCpuWins || 0) + 1;
        });
      }
      recordGameCompletion('karuta', isPerfect);
      this.callbacks.onStateChange(this.score, this.combo, true);
      this.render();

      if (playerWon) {
        const preset = CPU_PRESETS[this.cpuDifficulty];
        celebration.show({
          badgeText: isPerfect ? '★ PERFECT VICTORY ★' : '★ CPU BATTLE WIN ★',
          title: isPerfect ? 'かんぜんしょうり！すごい！' : 'あなたの勝ち！おめでとう！',
          subtitle: `CPU（${preset.label}）に ${this.cardsTaken} 対 ${this.cpuCards} で勝ったよ！`,
          stats: [
            { label: 'あなた', value: `${this.cardsTaken}まい` },
            { label: 'CPU', value: `${this.cpuCards}まい` },
            { label: 'スコア', value: `${this.score}てん` },
          ],
          primaryLabel: 'もういちど対戦',
          secondaryLabel: 'けっかをみる',
          onPrimary: () => this.startRound(),
        });
      } else {
        sound.playSfx('clear');
      }
      return;
    }

    if (this.rule === 'versus') {
      recordGameCompletion('karuta', false);
      this.callbacks.onStateChange(this.score, this.combo, true);
      this.render();

      if (this.p1Cards !== this.p2Cards) {
        const winner = this.p1Cards > this.p2Cards ? '1P' : '2P';
        celebration.show({
          badgeText: '★ 2P SPEED BATTLE ★',
          title: `${winner} のかち！おめでとう！`,
          subtitle: `1P ${this.p1Cards}まい 対 2P ${this.p2Cards}まい の白熱バトルだったね！`,
          stats: [
            { label: '1P カード', value: `${this.p1Cards}まい` },
            { label: '2P カード', value: `${this.p2Cards}まい` },
          ],
          primaryLabel: 'もういちど対戦',
          secondaryLabel: 'けっかをみる',
          onPrimary: () => this.startRound(),
        });
      } else {
        sound.playSfx('clear');
      }
      return;
    }

    // Survival
    if (
      this.score > (save.karutaSurvivalBestScore || 0) ||
      this.cardsTaken > (save.karutaSurvivalBestCards || 0)
    ) {
      this.isNewBest = true;
      updateSave((d) => {
        d.karutaSurvivalBestScore = Math.max(d.karutaSurvivalBestScore || 0, this.score);
        d.karutaSurvivalBestCards = Math.max(d.karutaSurvivalBestCards || 0, this.cardsTaken);
      });
    }
    const isGreat = this.cardsTaken >= 10;
    recordGameCompletion('karuta', isGreat && this.wrongCount === 0);
    this.callbacks.onStateChange(this.score, this.combo, true);
    this.render();

    if (isGreat || (this.isNewBest && this.cardsTaken >= 5)) {
      celebration.show({
        badgeText: '★ SURVIVAL MASTER ★',
        title: this.isNewBest ? 'サバイバル自己ベスト更新！' : 'サバイバル大記録！',
        subtitle: `${this.cardsTaken}まい連続チャレンジで ${this.score}てん を達成したよ！`,
        stats: [
          { label: 'とったカード', value: `${this.cardsTaken}まい` },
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

    if (this.phase === 'ready') {
      this.renderSetup();
    } else if (this.phase === 'playing' && this.targetWord) {
      if (this.rule === 'versus') {
        this.renderVersusPlaying();
      } else {
        this.renderSingleOrCpuPlaying();
      }
    } else {
      this.renderResult();
    }

    this.bindEvents();
  }

  private renderSetup(): void {
    if (!this.container) return;
    const guide = getCharacterForMode('karuta');
    const save = getSave();
    const activeRule = RULE_DEFS.find((r) => r.id === this.rule) || RULE_DEFS[0];

    const recordPills = `
      <span class="best-pill">タイムアタック：<strong>${save.karutaBestCards}まい</strong></span>
      <span class="best-pill is-cpu">CPU対戦：<strong>${save.karutaCpuWins || 0}しょう</strong></span>
      <span class="best-pill is-survival">サバイバル：<strong>${save.karutaSurvivalBestScore || 0}てん</strong></span>
    `;

    const startLabel =
      this.rule === 'cpu'
        ? 'CPU対戦をスタート！'
        : this.rule === 'versus'
          ? '2人対戦をスタート！'
          : this.rule === 'survival'
            ? 'サバイバルをスタート！'
            : 'タイムアタックをスタート！';

    this.container.innerHTML = `
      <section class="mode-view karuta-view">
        <div class="setup-card">
          <div class="setup-hero">
            <img class="setup-char" src="${guide.image}" alt="${guide.nameJa}" />
            <div class="setup-intro">
              <h2 class="setup-title">英語かるた</h2>
              <p class="setup-desc">${escapeHtml(activeRule.desc)}</p>
              <div class="best-pill-row">${recordPills}</div>
            </div>
          </div>

          <div class="setup-section">
            <label class="setup-label">あそびかた（ルール）をえらぶ</label>
            <div class="karuta-rule-grid">
              ${RULE_DEFS.map(
                (r) => `
                  <button
                    type="button"
                    class="karuta-rule-card ${this.rule === r.id ? 'is-active' : ''}"
                    data-action="karuta-rule"
                    data-rule="${r.id}"
                    style="--rule-accent:${r.accent}; --rule-bg:${r.softBg}"
                  >
                    <div class="karuta-rule-top">
                      <span class="karuta-rule-icon" aria-hidden="true">${r.icon}</span>
                      <span class="karuta-rule-badge">${r.badge}</span>
                    </div>
                    <div class="karuta-rule-title">${r.title}</div>
                    <div class="karuta-rule-desc">${r.desc}</div>
                  </button>
                `
              ).join('')}
            </div>
          </div>

          ${
            this.rule === 'cpu'
              ? `
            <div class="setup-section">
              <label class="setup-label">CPUのつよさをえらぶ</label>
              <div class="karuta-cpu-diff-grid">
                ${(['easy', 'normal', 'hard'] as CpuDifficulty[])
                  .map((diff) => {
                    const p = CPU_PRESETS[diff];
                    const ch = CHARACTERS.find((c) => c.id === p.charId) || CHARACTERS[4];
                    return `
                      <button
                        type="button"
                        class="karuta-diff-btn ${this.cpuDifficulty === diff ? 'is-active' : ''}"
                        data-action="karuta-cpu-diff"
                        data-diff="${diff}"
                        style="--diff-accent:${p.accent}"
                      >
                        <img class="karuta-diff-avatar" src="${ch.image}" alt="${ch.nameJa}" />
                        <div class="karuta-diff-info">
                          <strong>${p.label}（${ch.nameJa}）</strong>
                          <span>${p.desc}</span>
                        </div>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>
          `
              : ''
          }

          ${
            this.rule === 'versus'
              ? `
            <div class="setup-section setup-toggle-row">
              <label class="toggle-chip">
                <input type="checkbox" class="karuta-face-check" ${this.versusFaceToFace ? 'checked' : ''} />
                <span>たいめんモード（向かい合って遊ぶときに2P画面を逆さにする）</span>
              </label>
            </div>
          `
              : ''
          }

          <div class="setup-section">
            <label class="setup-label">学年レベルをえらぶ</label>
            <div class="segmented-control">
              ${GRADE_BANDS.map(
                (g) =>
                  `<button type="button" class="seg-btn ${this.gradeBand === g ? 'is-active' : ''}" data-action="karuta-grade" data-grade="${g}">${GRADE_BAND_LABELS[g]}</button>`
              ).join('')}
            </div>
          </div>

          <div class="setup-section">
            <label class="setup-label">カテゴリをえらぶ</label>
            <div class="category-strip is-wrap">
              <button type="button" class="cat-chip ${this.category === 'all' ? 'is-active' : ''}" data-action="karuta-cat" data-cat="all">すべて（おすすめ）</button>
              ${CATEGORIES.map(
                (c) =>
                  `<button type="button" class="cat-chip ${this.category === c.id ? 'is-active' : ''}" data-action="karuta-cat" data-cat="${c.id}" style="--chip-color:${c.color}; --chip-bg:${c.softBg}">${c.labelJa}</button>`
              ).join('')}
            </div>
          </div>

          <div class="setup-section setup-toggle-row">
            <label class="toggle-chip">
              <input type="checkbox" class="karuta-hint-check" ${this.showJapaneseHint ? 'checked' : ''} />
              <span>日本語ヒントを表示する</span>
            </label>
          </div>

          <div class="setup-actions">
            <button type="button" class="btn-primary btn-lg" data-action="karuta-start">${startLabel}</button>
          </div>
        </div>
      </section>
    `;
  }

  private renderSingleOrCpuPlaying(): void {
    if (!this.container || !this.targetWord) return;
    const guide = getCharacterForMode('karuta');

    let hudHtml = '';
    let trackHtml = '';

    if (this.rule === 'timeattack') {
      const sec = Math.ceil(this.timeLeft);
      hudHtml = `
        <div class="game-hud-bar">
          <div class="hud-stat">
            <span class="hud-label">のこり時間</span>
            <strong class="hud-val karuta-timer-val ${sec <= 10 ? 'is-urgent' : ''}">${sec}びょう</strong>
          </div>
          <div class="hud-stat">
            <span class="hud-label">とった枚数</span>
            <strong class="hud-val">${this.cardsTaken}まい</strong>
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
      `;
      trackHtml = `
        <div class="karuta-time-track">
          <div class="karuta-time-fill" style="width:${(this.timeLeft / ROUND_DURATION_SEC) * 100}%"></div>
        </div>
      `;
    } else if (this.rule === 'cpu') {
      const preset = CPU_PRESETS[this.cpuDifficulty];
      const cpuChar = this.getCpuCharacter();
      const cpuRatio = Math.min(1, this.cpuElapsed / Math.max(0.2, this.cpuTargetDuration));
      hudHtml = `
        <div class="karuta-cpu-hud">
          <div class="karuta-cpu-side is-player">
            <span class="karuta-side-tag">あなた</span>
            <strong class="karuta-side-score">${this.cardsTaken}<small>まい</small></strong>
          </div>
          <div class="karuta-cpu-center">
            <span class="karuta-round-pill">第 ${this.roundIndex} / ${CPU_TOTAL_ROUNDS} もん</span>
            <div class="karuta-cpu-meter-wrap">
              <div class="karuta-cpu-meter-label">
                <span>CPU反応</span>
                <strong class="karuta-cpu-status ${cpuRatio >= 0.78 ? 'is-danger' : ''}">${
                  cpuRatio >= 0.78 ? 'ねらってる！！' : cpuRatio >= 0.42 ? 'さがしているよ！' : 'きいているよ…'
                }</strong>
              </div>
              <div class="karuta-cpu-track">
                <div class="karuta-cpu-fill ${cpuRatio >= 0.78 ? 'is-danger' : ''}" style="width:${cpuRatio * 100}%"></div>
              </div>
            </div>
          </div>
          <div class="karuta-cpu-side is-cpu" style="--diff-accent:${preset.accent}">
            <img class="karuta-cpu-mini-avatar" src="${cpuChar.image}" alt="${cpuChar.nameJa}" />
            <div>
              <span class="karuta-side-tag">CPU（${preset.label}）</span>
              <strong class="karuta-side-score">${this.cpuCards}<small>まい</small></strong>
            </div>
          </div>
        </div>
      `;
    } else if (this.rule === 'survival') {
      const mult = this.getSurvivalMultiplier(this.combo);
      const heartsHtml = Array.from({ length: SURVIVAL_MAX_LIVES })
        .map((_, idx) => `<span class="karuta-heart ${idx < this.lives ? 'is-full' : 'is-lost'}" aria-hidden="true">${idx < this.lives ? '♥' : '♡'}</span>`)
        .join('');
      const pct = (this.cardTimeLeft / Math.max(0.5, this.cardTimeLimit)) * 100;
      hudHtml = `
        <div class="game-hud-bar">
          <div class="hud-stat">
            <span class="hud-label">ライフ</span>
            <div class="karuta-hearts-row" aria-label="のこりライフ ${this.lives}">${heartsHtml}</div>
          </div>
          <div class="hud-stat">
            <span class="hud-label">のこり時間</span>
            <strong class="hud-val karuta-timer-val ${this.cardTimeLeft <= 2.2 ? 'is-urgent' : ''}">${this.cardTimeLeft.toFixed(1)}びょう</strong>
          </div>
          <div class="hud-stat">
            <span class="hud-label">スコア</span>
            <strong class="hud-val">${this.score}</strong>
          </div>
          <div class="hud-stat hud-stat-combo">
            <span class="hud-label">コンボ / ばいりつ</span>
            <div class="hud-combo-row">
              <strong class="hud-val is-combo">${this.combo}</strong>
              <span class="karuta-mult-pill ${mult > 1 ? 'is-boost' : ''}">×${mult.toFixed(1)}</span>
              ${renderComboPillHtml(this.combo)}
            </div>
          </div>
        </div>
      `;
      trackHtml = `
        <div class="karuta-time-track">
          <div class="karuta-time-fill ${this.cardTimeLeft <= 2.2 ? 'is-urgent' : ''}" style="width:${pct}%"></div>
        </div>
      `;
    }

    this.container.innerHTML = `
      <section class="mode-view karuta-view is-playing">
        ${hudHtml}
        ${trackHtml}

        <div class="karuta-prompt-bar">
          <img class="prompt-char" src="${guide.image}" alt="${guide.nameJa}" />
          <div class="karuta-prompt-main">
            <div class="karuta-prompt-top">
              <button type="button" class="btn-speak-large" data-action="karuta-speak">
                ${SPEAKER_ICON_SVG}
                <span>もう一度聴く</span>
              </button>
              ${
                this.showJapaneseHint
                  ? `<div class="karuta-ja-clue">ヒント：<strong>${escapeHtml(this.targetWord.ja)}</strong></div>`
                  : `<div class="karuta-ja-clue is-audio-only">音をよく聴いてカードを選ぼう！</div>`
              }
              <button type="button" class="btn-ghost btn-sm karuta-quit-btn" data-action="karuta-setup">ルール選択へ</button>
            </div>
            <div class="karuta-feedback is-${this.feedbackType}">${escapeHtml(this.feedbackText)}</div>
          </div>
        </div>

        <div class="karuta-board ${this.playerLockTimer > 0 ? 'is-locked' : ''}">
          ${this.boardWords
            .map((w) => {
              const isCorrect = this.correctCardId === w.id;
              const isCpuTaken = this.cpuTakenCardId === w.id;
              const isTimeoutReveal = this.survivalTimeoutCardId === w.id;
              const isWrong = this.wrongCardId === w.id;
              const stateClass = isCorrect
                ? 'is-correct'
                : isCpuTaken
                  ? 'is-cpu-taken'
                  : isTimeoutReveal
                    ? 'is-timeout-reveal'
                    : isWrong
                      ? 'is-wrong'
                      : '';
              const badgeHtml = isCorrect
                ? `<span class="karuta-grab-badge is-player">GET!</span>`
                : isCpuTaken
                  ? `<span class="karuta-grab-badge is-cpu">CPU GET!</span>`
                  : isTimeoutReveal
                    ? `<span class="karuta-grab-badge is-cpu">こたえ</span>`
                    : '';
              return `
                <button type="button" class="karuta-card ${stateClass}" data-action="karuta-pick" data-word-id="${w.id}">
                  ${badgeHtml}
                  <div class="karuta-card-art">${renderWordIllustration(w.illustrationKey, w)}</div>
                  <div class="karuta-card-word">${escapeHtml(w.en)}</div>
                  <div class="karuta-card-fourline">
                    ${renderFourLineSvg({ word: w.en, mode: 'answer', compact: true })}
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      </section>
    `;
  }

  private renderVersusPlaying(): void {
    if (!this.container || !this.targetWord) return;

    const renderPlayerBoard = (player: 1 | 2) => {
      const keys = player === 1 ? P1_KEYS : P2_KEYS;
      const locked = player === 1 ? this.p1LockTimer > 0 : this.p2LockTimer > 0;
      const wrongId = player === 1 ? this.p1WrongId : this.p2WrongId;
      const cardsCount = player === 1 ? this.p1Cards : this.p2Cards;
      const comboCount = player === 1 ? this.p1Combo : this.p2Combo;
      const isFlipped = player === 2 && this.versusFaceToFace;

      return `
        <div class="karuta-vs-panel is-p${player} ${isFlipped ? 'is-flipped' : ''}">
          <div class="karuta-vs-panel-head">
            <span class="karuta-vs-tag is-p${player}">${player}P</span>
            <strong class="karuta-vs-count">${cardsCount}まい</strong>
            ${comboCount >= 2 ? `<span class="karuta-vs-combo">${comboCount}コンボ</span>` : ''}
            ${locked ? `<span class="karuta-vs-lock-pill">おてつき！</span>` : ''}
          </div>
          <div class="karuta-vs-board is-p${player} ${locked ? 'is-locked' : ''}">
            ${this.boardWords
              .map((w, idx) => {
                const isWinnerCard = this.correctCardId === w.id && this.roundWinner === player;
                const isOtherWinnerCard = this.correctCardId === w.id && this.roundWinner !== null && this.roundWinner !== player;
                const isWrong = wrongId === w.id;
                const stateClass = isWinnerCard
                  ? 'is-correct'
                  : isOtherWinnerCard
                    ? 'is-other-taken'
                    : isWrong
                      ? 'is-wrong'
                      : '';
                const badgeHtml = isWinnerCard
                  ? `<span class="karuta-grab-badge is-p${player}">${player}P GET!</span>`
                  : '';
                return `
                  <button
                    type="button"
                    class="karuta-card karuta-vs-card ${stateClass}"
                    data-action="karuta-vs-pick"
                    data-player="${player}"
                    data-word-id="${w.id}"
                  >
                    ${badgeHtml}
                    <span class="karuta-keycap" aria-hidden="true">${keys[idx].toUpperCase()}</span>
                    <div class="karuta-card-art">${renderWordIllustration(w.illustrationKey, w)}</div>
                    <div class="karuta-card-word">${escapeHtml(w.en)}</div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    };

    this.container.innerHTML = `
      <section class="mode-view karuta-view is-playing is-versus">
        <div class="karuta-vs-topbar">
          <div class="karuta-vs-score-strip">
            <div class="karuta-vs-pill is-p1">
              <span>1P</span>
              <strong>${this.p1Cards}</strong>
            </div>
            <span class="karuta-round-pill">第 ${this.roundIndex} / ${VERSUS_TOTAL_ROUNDS} もん</span>
            <div class="karuta-vs-pill is-p2">
              <span>2P</span>
              <strong>${this.p2Cards}</strong>
            </div>
          </div>

          <div class="karuta-vs-prompt-row">
            <button type="button" class="btn-speak-large" data-action="karuta-speak">
              ${SPEAKER_ICON_SVG}
              <span>もう一度聴く</span>
            </button>
            ${
              this.showJapaneseHint
                ? `<div class="karuta-ja-clue">ヒント：<strong>${escapeHtml(this.targetWord.ja)}</strong></div>`
                : `<div class="karuta-ja-clue is-audio-only">音をよく聴いて早押し！</div>`
            }
            <button type="button" class="btn-ghost btn-sm karuta-quit-btn" data-action="karuta-setup">ルール選択へ</button>
          </div>
          <div class="karuta-feedback is-${this.feedbackType}">${escapeHtml(this.feedbackText)}</div>
        </div>

        <div class="karuta-vs-arena ${this.versusFaceToFace ? 'is-face-to-face' : ''}">
          ${renderPlayerBoard(2)}
          ${renderPlayerBoard(1)}
        </div>
      </section>
    `;
  }

  private renderResult(): void {
    if (!this.container) return;
    const guide = getCharacterForMode('karuta');
    const save = getSave();

    let ribbonHtml = '';
    let title = 'おつかれさま！';
    let statsHtml = '';
    let charImg = guide.image;
    let charAlt = guide.nameJa;

    if (this.rule === 'timeattack') {
      const isPerfect = this.cardsTaken > 0 && this.wrongCount === 0;
      if (isPerfect) ribbonHtml += `<div class="perfect-ribbon">★ パーフェクト！ノーミス達成 ★</div>`;
      if (this.isNewBest) ribbonHtml += `<div class="new-best-ribbon">NEW RECORD! 自己ベストこうしん！</div>`;
      title = 'タイムアップ！おつかれさま！';
      statsHtml = `
        <div class="result-stat-box"><span>とったカード</span><strong>${this.cardsTaken} まい</strong></div>
        <div class="result-stat-box"><span>スコア</span><strong>${this.score} てん</strong></div>
        <div class="result-stat-box"><span>最大コンボ</span><strong>${this.maxCombo} れんぞく</strong></div>
        <div class="result-stat-box"><span>自己ベスト</span><strong>${save.karutaBestCards} まい</strong></div>
      `;
    } else if (this.rule === 'cpu') {
      const preset = CPU_PRESETS[this.cpuDifficulty];
      const cpuChar = this.getCpuCharacter();
      const playerWon = this.cardsTaken > this.cpuCards;
      const draw = this.cardsTaken === this.cpuCards;
      if (playerWon) {
        ribbonHtml = `<div class="perfect-ribbon">🏆 あなたの勝ち！（通算 ${save.karutaCpuWins || 0}しょう）</div>`;
        title = `CPU（${preset.label}）に勝ったよ！`;
      } else if (draw) {
        ribbonHtml = `<div class="new-best-ribbon">🤝 ひきわけ！いい勝負だったね！</div>`;
        title = `CPU（${preset.label}）とひきわけ！`;
      } else {
        title = `CPU（${preset.label}）の勝ち…もう一回！`;
        charImg = cpuChar.image;
        charAlt = cpuChar.nameJa;
      }
      statsHtml = `
        <div class="result-stat-box"><span>あなた</span><strong>${this.cardsTaken} まい</strong></div>
        <div class="result-stat-box"><span>CPU（${preset.label}）</span><strong>${this.cpuCards} まい</strong></div>
        <div class="result-stat-box"><span>スコア</span><strong>${this.score} てん</strong></div>
        <div class="result-stat-box"><span>最大コンボ</span><strong>${this.maxCombo} れんぞく</strong></div>
      `;
    } else if (this.rule === 'versus') {
      if (this.p1Cards > this.p2Cards) {
        ribbonHtml = `<div class="perfect-ribbon">🏆 1P のかち！おめでとう！</div>`;
        title = '1P しょうり！';
      } else if (this.p2Cards > this.p1Cards) {
        ribbonHtml = `<div class="perfect-ribbon">🏆 2P のかち！おめでとう！</div>`;
        title = '2P しょうり！';
      } else {
        ribbonHtml = `<div class="new-best-ribbon">🤝 ひきわけ！接戦だったね！</div>`;
        title = 'ひきわけ！もういちど勝負！';
      }
      statsHtml = `
        <div class="result-stat-box"><span>1P カード</span><strong>${this.p1Cards} まい</strong></div>
        <div class="result-stat-box"><span>1P スコア</span><strong>${this.p1Score} てん</strong></div>
        <div class="result-stat-box"><span>2P カード</span><strong>${this.p2Cards} まい</strong></div>
        <div class="result-stat-box"><span>2P スコア</span><strong>${this.p2Score} てん</strong></div>
      `;
    } else {
      // Survival
      if (this.isNewBest) ribbonHtml += `<div class="new-best-ribbon">NEW RECORD! サバイバル自己ベスト！</div>`;
      title = 'サバイバル終了！よくがんばったね！';
      statsHtml = `
        <div class="result-stat-box"><span>とったカード</span><strong>${this.cardsTaken} まい</strong></div>
        <div class="result-stat-box"><span>スコア</span><strong>${this.score} てん</strong></div>
        <div class="result-stat-box"><span>最大コンボ</span><strong>${this.maxCombo} れんぞく</strong></div>
        <div class="result-stat-box"><span>サバイバル最高</span><strong>${save.karutaSurvivalBestScore || 0} てん</strong></div>
      `;
    }

    this.container.innerHTML = `
      <section class="mode-view karuta-view">
        <div class="result-card">
          ${ribbonHtml}
          <img class="result-char" src="${charImg}" alt="${charAlt}" />
          <h2 class="result-title">${title}</h2>
          <div class="result-stats-grid">${statsHtml}</div>
          <div class="result-actions">
            <button type="button" class="btn-primary btn-lg" data-action="karuta-start">もういちど挑戦</button>
            <button type="button" class="btn-secondary" data-action="karuta-setup">ルール・設定をかえる</button>
            <button type="button" class="btn-ghost" data-action="karuta-home">ホームへ</button>
          </div>
        </div>
      </section>
    `;
  }

  private bindEvents(): void {
    if (!this.container) return;

    const hintCheck = this.container.querySelector<HTMLInputElement>('.karuta-hint-check');
    if (hintCheck) {
      hintCheck.addEventListener('change', () => {
        this.showJapaneseHint = hintCheck.checked;
        sound.playSfx('tap');
      });
    }

    const faceCheck = this.container.querySelector<HTMLInputElement>('.karuta-face-check');
    if (faceCheck) {
      faceCheck.addEventListener('change', () => {
        this.versusFaceToFace = faceCheck.checked;
        sound.playSfx('tap');
      });
    }

    this.container.onclick = (e) => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>('[data-action]');
      if (!el) return;
      const action = el.dataset.action;

      if (action === 'karuta-rule') {
        const nextRule = el.dataset.rule as KarutaRuleId | undefined;
        if (nextRule && nextRule !== this.rule) {
          this.rule = nextRule;
          sound.playSfx('tap');
          this.render();
        }
      } else if (action === 'karuta-cpu-diff') {
        const diff = el.dataset.diff as CpuDifficulty | undefined;
        if (diff && diff !== this.cpuDifficulty) {
          this.cpuDifficulty = diff;
          sound.playSfx('tap');
          this.render();
        }
      } else if (action === 'karuta-grade') {
        this.gradeBand = (el.dataset.grade as GradeBand) || 'all';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'karuta-cat') {
        this.category = (el.dataset.cat as WordCategoryId | 'all') || 'all';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'karuta-start') {
        this.startRound();
      } else if (action === 'karuta-setup') {
        sound.stopSpeech();
        celebration.dismiss();
        comboFx.clear();
        this.phase = 'ready';
        this.callbacks.onStateChange(0, 0, false);
        this.render();
      } else if (action === 'karuta-home') {
        this.callbacks.onExitHome();
      } else if (action === 'karuta-speak') {
        this.speakTarget(0, el);
      } else if (action === 'karuta-pick') {
        const id = el.dataset.wordId;
        if (id) this.handleCardTap(id);
      } else if (action === 'karuta-vs-pick') {
        const id = el.dataset.wordId;
        const player = el.dataset.player === '2' ? 2 : 1;
        if (id) this.handleVersusTap(player, id);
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
