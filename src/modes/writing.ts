import { FourLineMode, GradeBand, WordCategoryId, WordEntry } from '../types';
import { CATEGORIES } from '../data/categories';
import { GRADE_BANDS, GRADE_BAND_LABELS, getWordsByCategory, getWordsByFilter } from '../data/words';
import { getCharacterForMode } from '../data/characters';
import { renderWordIllustration } from '../art/illustrations';
import { SPEAKER_ICON_SVG, escapeHtml } from '../components/wordCard';
import { celebration } from '../components/celebrationOverlay';
import { comboFx, renderComboPillHtml } from '../components/comboEffects';
import { sound } from '../audio/soundManager';
import { markWordStudied, recordAnswerResult, recordGameCompletion, recordWordResult } from '../storage';
import { ModeController } from './encyclopedia';
import {
  HandwritingStroke,
  StrokePoint,
  WordJudgeResult,
  computeLetterSlots,
  findSlotForStroke,
  judgeWrittenWord,
} from '../utils/handwritingRecognizer';
import { preloadHandwritingModel } from '../utils/emnistModel';

export class WritingMode implements ModeController {
  private container: HTMLElement | null = null;
  private category: WordCategoryId | 'all' = 'all';
  private gradeBand: GradeBand = 'all';
  private words: WordEntry[] = [];
  private index = 0;
  private guideMode: FourLineMode = 'answer';
  private penColor = '#2A2438';
  private strokes: HandwritingStroke[] = [];
  private activeStroke: HandwritingStroke | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private cheerMessage = '';
  private judgeResult: WordJudgeResult | null = null;
  private celebrateBurst = false;
  private combo = 0;
  private maxCombo = 0;
  private onStatsChanged: (combo?: number) => void;
  private resizeHandler: (() => void) | null = null;

  constructor(onStatsChanged: (combo?: number) => void) {
    this.onStatsChanged = onStatsChanged;
  }

  private refreshWordList(): void {
    // Filter to words with pure English letters/spaces (max 14 letters) so 4-line handwriting recognition works cleanly
    const isWritable = (w: WordEntry) =>
      /^[a-zA-Z\s]+$/.test(w.en) && w.en.replace(/\s+/g, '').length <= 14;
    let pool = getWordsByFilter(this.category, this.gradeBand).filter(isWritable);
    if (pool.length === 0) {
      pool = getWordsByCategory(this.category).filter(isWritable);
    }
    if (pool.length === 0) {
      pool = getWordsByCategory('all').filter(isWritable);
    }
    this.words = pool;
  }

  mount(container: HTMLElement): void {
    // Lazy-load the EMNIST handwriting model only when this mode opens.
    // If it fails, judging falls back to the template recognizer.
    void preloadHandwritingModel();
    this.container = container;
    this.refreshWordList();
    this.index = 0;
    this.strokes = [];
    this.judgeResult = null;
    this.celebrateBurst = false;
    this.combo = 0;
    this.maxCombo = 0;
    this.cheerMessage = getCharacterForMode('writing').greeting;
    this.render();

    this.resizeHandler = () => this.setupCanvas();
    window.addEventListener('resize', this.resizeHandler);
  }

  unmount(): void {
    sound.stopSpeech();
    celebration.dismiss();
    comboFx.clear();
    if (this.resizeHandler) {
      window.removeEventListener('resize', this.resizeHandler);
      this.resizeHandler = null;
    }
    this.container = null;
    this.canvas = null;
    this.ctx = null;
  }

  private getCurrentWord(): WordEntry {
    return this.words[this.index] || getWordsByCategory('all')[0];
  }

  private speakCurrent(delayMs = 0, triggerEl?: HTMLElement | null): void {
    const word = this.getCurrentWord();
    const btn = triggerEl ?? this.container?.querySelector<HTMLElement>('[data-action="wr-speak"]');
    sound.speakWord(word.en, { delayMs, triggerEl: btn });
  }

  private stepWord(delta: number): void {
    if (this.words.length === 0) return;
    celebration.dismiss();
    this.index = (this.index + delta + this.words.length) % this.words.length;
    this.strokes = [];
    this.judgeResult = null;
    this.celebrateBurst = false;
    this.cheerMessage = getCharacterForMode('writing').greeting;
    sound.playSfx('flip');
    this.render();
    this.speakCurrent(160);
  }

  private clearSlot(slotIndex: number): void {
    const slots = computeLetterSlots(this.getCurrentWord().en);
    this.strokes = this.strokes.filter((s) => findSlotForStroke(s, slots) !== slotIndex);
    this.judgeResult = null;
    this.celebrateBurst = false;
    this.cheerMessage = `${slotIndex + 1}文字目を消したよ！もう一度書いて「判定する」を押してね。`;
    sound.playSfx('tap');
    this.render();
  }

  private async runJudge(): Promise<void> {
    // Wait for the model if it is still downloading; on failure this
    // resolves false and judgeWrittenWord uses the template fallback.
    const wordAtStart = this.getCurrentWord();
    await preloadHandwritingModel();
    if (!this.container || this.getCurrentWord().id !== wordAtStart.id) return;
    const word = this.getCurrentWord();
    const rect = this.canvas?.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect?.width || 640));
    const h = Math.max(190, Math.round(rect?.height || 240));

    const result = judgeWrittenWord(word.en, this.strokes, w, h);
    this.judgeResult = result;
    this.cheerMessage = result.summaryJa;

    if (result.allCorrect) {
      this.celebrateBurst = true;
      this.combo += 1;
      this.maxCombo = Math.max(this.maxCombo, this.combo);
      markWordStudied(word.id);
      recordAnswerResult('writing', true);
      recordWordResult(word.id, 'write', true);
      recordGameCompletion('writing', false);
      this.onStatsChanged(this.combo);
      this.render();
      if (this.combo >= 2) {
        const frameEl = this.container?.querySelector<HTMLElement>('.writing-canvas-frame');
        comboFx.trigger(this.combo, frameEl);
      }
      celebration.show({
        badgeText: this.combo >= 2 ? `★ ${this.combo}コンボ！PERFECT WRITING ★` : '★ PERFECT WRITING ★',
        title: 'パーフェクト！全文字せいかい！',
        subtitle: `「${word.en}」（${word.ja}）を 4線にていねいに書けたよ！`,
        stats:
          this.combo >= 2
            ? [
                { label: '連続せいかい', value: `${this.combo}コンボ` },
                { label: '最大コンボ', value: `${this.maxCombo}れんぞく` },
              ]
            : undefined,
        primaryLabel: 'つぎの単語へ ▶',
        secondaryLabel: 'とじる',
        onPrimary: () => this.stepWord(1),
      });
      this.speakCurrent(1150);
    } else {
      this.combo = 0;
      this.celebrateBurst = false;
      recordAnswerResult('writing', false);
      recordWordResult(word.id, 'write', false);
      this.onStatsChanged(0);
      sound.playSfx('wrong');
      this.render();
    }
  }

  private renderJudgeFeedback(): string {
    if (!this.judgeResult) {
      return `
        <div class="writing-judge-idle">
          1文字ずつ枠の中に書いたら、<strong>「判定する」</strong>ボタンでチェックしよう！
        </div>
      `;
    }

    const r = this.judgeResult;
    return `
      <div class="writing-judge-panel ${r.allCorrect ? 'is-all-ok' : 'is-needs-fix'}">
        <div class="writing-judge-banner">
          <span class="writing-judge-badge">${r.allCorrect ? '★ せいかい！' : 'チェック結果'}</span>
          <span class="writing-judge-summary">${escapeHtml(r.summaryJa)}</span>
        </div>
        <div class="writing-slot-results">
          ${r.slots
            .map((s) => {
              const statusClass =
                s.status === 'ok' ? 'is-ok' : s.status === 'empty' ? 'is-empty' : 'is-wrong';
              const badge =
                s.status === 'ok'
                  ? '○'
                  : s.status === 'empty'
                    ? '未'
                    : `× (${escapeHtml(s.recognizedChar || '?')})`;
              return `
                <div class="writing-slot-chip ${statusClass}">
                  <span class="slot-chip-pos">${s.slotIndex + 1}</span>
                  <strong class="slot-chip-char">${escapeHtml(s.expectedChar)}</strong>
                  <span class="slot-chip-state">${badge}</span>
                  ${
                    s.status === 'wrong'
                      ? `<button type="button" class="slot-clear-btn" data-action="wr-clear-slot" data-slot="${s.slotIndex}" title="この文字だけ消す">書き直す</button>`
                      : ''
                  }
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  private render(): void {
    if (!this.container) return;
    const word = this.getCurrentWord();
    const guide = getCharacterForMode('writing');

    this.container.innerHTML = `
      <section class="mode-view writing-view">
        <div class="enc-grade-row">
          <span class="enc-mode-label">学年レベル：</span>
          <div class="segmented-control">
            ${GRADE_BANDS.map(
              (g) => `<button type="button" class="seg-btn ${this.gradeBand === g ? 'is-active' : ''}" data-action="wr-grade" data-grade="${g}">${GRADE_BAND_LABELS[g]}</button>`
            ).join('')}
          </div>
          <span class="enc-result-pill">対象：<strong class="enc-result-count">${this.words.length}語</strong></span>
        </div>

        <div class="category-strip">
          <button type="button" class="cat-chip ${this.category === 'all' ? 'is-active' : ''}" data-action="wr-cat" data-cat="all">すべて</button>
          ${CATEGORIES.map(
            (c) => `<button type="button" class="cat-chip ${this.category === c.id ? 'is-active' : ''}" data-action="wr-cat" data-cat="${c.id}" style="--chip-color:${c.color}; --chip-bg:${c.softBg}">${c.labelJa}</button>`
          ).join('')}
        </div>

        <div class="writing-header-card">
          <div class="writing-word-info">
            <div class="writing-mini-art">${renderWordIllustration(word.illustrationKey, word)}</div>
            <div class="writing-word-meta">
              <div class="writing-ja">${escapeHtml(word.ja)} <span class="writing-counter">${this.index + 1} / ${this.words.length}</span> ${renderComboPillHtml(this.combo)}</div>
              <div class="writing-en-sub">${this.guideMode === 'hidden' ? '（自分で思い出して書いてみよう！）' : escapeHtml(word.en)}</div>
            </div>
            <button type="button" class="btn-speak-large" data-action="wr-speak">
              ${SPEAKER_ICON_SVG}
              <span>発音を聴く</span>
            </button>
          </div>
          <div class="writing-guide-cheer">
            <img class="prompt-char" src="${guide.image}" alt="${guide.nameJa}" />
            <span class="writing-cheer-text">${escapeHtml(this.cheerMessage)}</span>
          </div>
        </div>

        <div class="writing-tools-bar">
          <div class="writing-tool-group">
            <span class="tool-label">お手本：</span>
            <div class="segmented-control">
              <button type="button" class="seg-btn ${this.guideMode === 'answer' ? 'is-active' : ''}" data-action="wr-guide" data-mode="answer">うすく表示</button>
              <button type="button" class="seg-btn ${this.guideMode === 'hint' ? 'is-active' : ''}" data-action="wr-guide" data-mode="hint">ヒント</button>
              <button type="button" class="seg-btn ${this.guideMode === 'hidden' ? 'is-active' : ''}" data-action="wr-guide" data-mode="hidden">なし</button>
            </div>
          </div>

          <div class="writing-tool-group">
            <span class="tool-label">ペン：</span>
            <button type="button" class="pen-swatch ${this.penColor === '#2A2438' ? 'is-active' : ''}" data-action="wr-color" data-color="#2A2438" style="background:#2A2438" aria-label="えんぴつ黒"></button>
            <button type="button" class="pen-swatch ${this.penColor === '#1D4ED8' ? 'is-active' : ''}" data-action="wr-color" data-color="#1D4ED8" style="background:#1D4ED8" aria-label="あおペン"></button>
            <button type="button" class="pen-swatch ${this.penColor === '#DC2626' ? 'is-active' : ''}" data-action="wr-color" data-color="#DC2626" style="background:#DC2626" aria-label="あかペン"></button>
          </div>

          <div class="writing-tool-group">
            <button type="button" class="btn-secondary btn-sm" data-action="wr-random">ランダム</button>
            <button type="button" class="btn-secondary btn-sm" data-action="wr-undo">もどす</button>
            <button type="button" class="btn-secondary btn-sm" data-action="wr-clear">ぜんぶ消す</button>
          </div>
        </div>

        <div class="writing-canvas-frame ${this.celebrateBurst ? 'is-celebrating' : ''}">
          <canvas class="writing-canvas" aria-label="4線書き取り練習キャンバス"></canvas>
        </div>

        ${this.renderJudgeFeedback()}

        <div class="writing-footer-bar">
          <button type="button" class="btn-secondary" data-action="wr-prev">◀ まえの単語</button>
          <div class="writing-footer-center">
            <button type="button" class="btn-accent btn-lg" data-action="wr-judge">判定する ✓</button>
            ${
              this.celebrateBurst
                ? `<button type="button" class="btn-primary btn-lg" data-action="wr-next">つぎの単語へ ▶</button>`
                : `<button type="button" class="btn-primary" data-action="wr-done">できた！つぎへ ★</button>`
            }
          </div>
          <button type="button" class="btn-secondary" data-action="wr-next">つぎの単語 ▶</button>
        </div>
      </section>
    `;

    this.bindEvents();
    this.setupCanvas();
  }

  private setupCanvas(): void {
    if (!this.container) return;
    const canvas = this.container.querySelector<HTMLCanvasElement>('.writing-canvas');
    if (!canvas) return;
    this.canvas = canvas;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(300, Math.round(rect.width));
    const height = Math.max(190, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx = ctx;

    this.bindCanvasPointer(canvas);
    this.redrawCanvas();
  }

  private bindCanvasPointer(canvas: HTMLCanvasElement): void {
    const getPos = (e: PointerEvent): StrokePoint => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
        y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
      };
    };

    canvas.onpointerdown = (e) => {
      e.preventDefault();
      canvas.setPointerCapture?.(e.pointerId);
      const pt = getPos(e);
      if (this.judgeResult) {
        this.judgeResult = null;
        this.celebrateBurst = false;
      }
      this.activeStroke = {
        color: this.penColor,
        width: 5.5,
        points: [pt],
      };
      this.strokes.push(this.activeStroke);
      this.redrawCanvas();
    };

    canvas.onpointermove = (e) => {
      if (!this.activeStroke) return;
      e.preventDefault();
      const pt = getPos(e);
      this.activeStroke.points.push(pt);
      this.redrawCanvas();
    };

    const endStroke = () => {
      this.activeStroke = null;
    };
    canvas.onpointerup = endStroke;
    canvas.onpointercancel = endStroke;
  }

  private redrawCanvas(): void {
    if (!this.canvas || !this.ctx) return;
    const ctx = this.ctx;
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width));
    const h = Math.max(190, Math.round(rect.height));

    ctx.clearRect(0, 0, w, h);

    // Paper background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    // 4-line coordinates matching our SVG proportions
    const topY = h * 0.18;
    const xHeightY = h * 0.43;
    const baseY = h * 0.70;
    const bottomY = h * 0.89;

    // Soft x-height guide band
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(16, xHeightY, w - 32, baseY - xHeightY);

    // Per-letter writing slots
    const word = this.getCurrentWord().en.toLowerCase();
    const slots = computeLetterSlots(word);

    for (const slot of slots) {
      const sx0 = slot.x0 * w;
      const sw = (slot.x1 - slot.x0) * w;
      const slotRes = this.judgeResult?.slots[slot.index];

      if (slotRes) {
        if (slotRes.status === 'ok') {
          ctx.fillStyle = 'rgba(34, 197, 94, 0.10)';
          ctx.fillRect(sx0, topY - 12, sw, bottomY - topY + 20);
        } else if (slotRes.status === 'wrong') {
          ctx.fillStyle = 'rgba(239, 68, 68, 0.11)';
          ctx.fillRect(sx0, topY - 12, sw, bottomY - topY + 20);
        } else {
          ctx.fillStyle = 'rgba(245, 158, 11, 0.10)';
          ctx.fillRect(sx0, topY - 12, sw, bottomY - topY + 20);
        }
      }

      // Subtle slot box border
      ctx.save();
      ctx.strokeStyle = slotRes
        ? slotRes.status === 'ok'
          ? 'rgba(22, 163, 74, 0.45)'
          : slotRes.status === 'wrong'
            ? 'rgba(220, 38, 38, 0.55)'
            : 'rgba(217, 119, 6, 0.5)'
        : 'rgba(148, 163, 184, 0.30)';
      ctx.lineWidth = slotRes ? 1.6 : 1;
      ctx.setLineDash(slotRes ? [] : [4, 4]);
      ctx.strokeRect(sx0 + 1, topY - 8, Math.max(4, sw - 2), bottomY - topY + 14);
      ctx.restore();

      // Status mark above each slot after judging
      if (slotRes) {
        ctx.save();
        ctx.font = '700 13px "Hiragino Maru Gothic ProN", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle =
          slotRes.status === 'ok'
            ? '#15803D'
            : slotRes.status === 'wrong'
              ? '#DC2626'
              : '#D97706';
        const mark =
          slotRes.status === 'ok' ? '○' : slotRes.status === 'wrong' ? '×' : '？';
        ctx.fillText(mark, slot.centerX * w, Math.max(10, topY - 16));
        ctx.restore();
      }
    }

    // Line 1: Top / Ascender
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(16, topY);
    ctx.lineTo(w - 16, topY);
    ctx.stroke();

    // Line 2: x-height (dashed)
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(16, xHeightY);
    ctx.lineTo(w - 16, xHeightY);
    ctx.stroke();

    // Line 3: Baseline (red-coral solid)
    ctx.strokeStyle = '#E05252';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(16, baseY);
    ctx.lineTo(w - 16, baseY);
    ctx.stroke();

    // Line 4: Descender
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(16, bottomY);
    ctx.lineTo(w - 16, bottomY);
    ctx.stroke();

    // Faint per-slot trace guide letters on the exact baseline
    if (this.guideMode !== 'hidden' && slots.length > 0) {
      const slotW = (slots[0].x1 - slots[0].x0) * w;
      const fontSize = Math.min(h * 0.49, slotW * 0.92);
      ctx.font = `400 ${Math.round(fontSize)}px "VarelaRound", "Hiragino Maru Gothic ProN", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';

      for (const slot of slots) {
        const showChar = this.guideMode === 'answer' || slot.index === 0;
        ctx.fillStyle = showChar ? 'rgba(100, 116, 139, 0.22)' : 'rgba(148, 163, 184, 0.16)';
        ctx.fillText(showChar ? slot.expectedChar : '_', slot.centerX * w, baseY);
      }
    }

    // Draw user strokes smoothly
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const stroke of this.strokes) {
      if (stroke.points.length === 0) continue;
      ctx.strokeStyle = stroke.color;
      ctx.fillStyle = stroke.color;
      ctx.lineWidth = stroke.width;

      if (stroke.points.length === 1) {
        const p = stroke.points[0];
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, stroke.width * 0.5, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }

      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x * w, stroke.points[0].y * h);
      for (let i = 1; i < stroke.points.length - 1; i++) {
        const curr = stroke.points[i];
        const next = stroke.points[i + 1];
        const midX = ((curr.x + next.x) / 2) * w;
        const midY = ((curr.y + next.y) / 2) * h;
        ctx.quadraticCurveTo(curr.x * w, curr.y * h, midX, midY);
      }
      const last = stroke.points[stroke.points.length - 1];
      ctx.lineTo(last.x * w, last.y * h);
      ctx.stroke();
    }
  }

  private bindEvents(): void {
    if (!this.container) return;
    this.container.onclick = (e) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-action]');
      if (!el) return;
      const action = el.dataset.action;

      if (action === 'wr-grade') {
        this.gradeBand = (el.dataset.grade as GradeBand) || 'all';
        this.refreshWordList();
        this.index = 0;
        this.strokes = [];
        this.judgeResult = null;
        this.celebrateBurst = false;
        sound.playSfx('tap');
        this.render();
      } else if (action === 'wr-cat') {
        this.category = (el.dataset.cat as WordCategoryId | 'all') || 'all';
        this.refreshWordList();
        this.index = 0;
        this.strokes = [];
        this.judgeResult = null;
        this.celebrateBurst = false;
        sound.playSfx('tap');
        this.render();
      } else if (action === 'wr-speak') {
        this.speakCurrent(0, el);
      } else if (action === 'wr-guide') {
        this.guideMode = (el.dataset.mode as FourLineMode) || 'answer';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'wr-color') {
        this.penColor = el.dataset.color || '#2A2438';
        sound.playSfx('tap');
        this.render();
      } else if (action === 'wr-random') {
        if (this.words.length > 1) {
          let next = Math.floor(Math.random() * this.words.length);
          if (next === this.index) next = (next + 1) % this.words.length;
          this.index = next;
          this.strokes = [];
          this.judgeResult = null;
          this.celebrateBurst = false;
          this.cheerMessage = getCharacterForMode('writing').greeting;
          sound.playSfx('flip');
          this.render();
          this.speakCurrent(160);
        }
      } else if (action === 'wr-undo') {
        this.strokes.pop();
        this.judgeResult = null;
        this.celebrateBurst = false;
        sound.playSfx('tap');
        this.render();
      } else if (action === 'wr-clear') {
        this.strokes = [];
        this.judgeResult = null;
        this.celebrateBurst = false;
        sound.playSfx('tap');
        this.render();
      } else if (action === 'wr-clear-slot') {
        const slotIdx = Number(el.dataset.slot);
        if (Number.isFinite(slotIdx)) {
          this.clearSlot(slotIdx);
        }
      } else if (action === 'wr-judge') {
        void this.runJudge();
      } else if (action === 'wr-prev') {
        this.stepWord(-1);
      } else if (action === 'wr-next') {
        this.stepWord(1);
      } else if (action === 'wr-done') {
        const w = this.getCurrentWord();
        markWordStudied(w.id);
        this.onStatsChanged();
        const guide = getCharacterForMode('writing');
        this.cheerMessage = guide.cheerCorrect[this.index % guide.cheerCorrect.length];
        sound.playSfx('correct');
        this.stepWord(1);
      }
    };
  }
}
