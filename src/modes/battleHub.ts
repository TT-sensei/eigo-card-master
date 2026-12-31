import { GradeBand, WordCategoryId } from '../types';
import { CATEGORIES } from '../data/categories';
import { GRADE_BANDS, GRADE_BAND_LABELS } from '../data/words';
import { CHARACTERS, getCharacterForMode } from '../data/characters';
import { escapeHtml } from '../components/wordCard';
import { sound } from '../audio/soundManager';
import { getSave } from '../storage';
import { ModeController } from './encyclopedia';
import { CpuDifficulty, KarutaRuleId } from './karuta';

export interface BattleLaunchOptions {
  rule: KarutaRuleId;
  cpuDifficulty?: CpuDifficulty;
  versusFaceToFace?: boolean;
  category: WordCategoryId | 'all';
  gradeBand: GradeBand;
  autoStart: boolean;
}

export interface BattleHubCallbacks {
  onLaunchBattle: (opts: BattleLaunchOptions) => void;
  onExitHome: () => void;
}

export class BattleHubMode implements ModeController {
  private container: HTMLElement | null = null;
  private category: WordCategoryId | 'all' = 'all';
  private gradeBand: GradeBand = 'all';
  private cpuDifficulty: CpuDifficulty = 'normal';
  private versusFaceToFace = false;
  private callbacks: BattleHubCallbacks;

  constructor(callbacks: BattleHubCallbacks) {
    this.callbacks = callbacks;
  }

  mount(container: HTMLElement): void {
    this.container = container;
    this.render();
  }

  unmount(): void {
    this.container = null;
  }

  private render(): void {
    if (!this.container) return;
    const save = getSave();
    const guide = getCharacterForMode('battle');
    const cpuChar = CHARACTERS.find((c) => c.id === 'char_4') || CHARACTERS[0];
    const vsChar = CHARACTERS.find((c) => c.id === 'char_3') || CHARACTERS[0];

    const catOptions = [
      `<option value="all" ${this.category === 'all' ? 'selected' : ''}>すべてのカテゴリ</option>`,
      ...CATEGORIES.map(
        (c) => `<option value="${c.id}" ${this.category === c.id ? 'selected' : ''}>${escapeHtml(c.labelJa)}</option>`
      ),
    ].join('');

    this.container.innerHTML = `
      <section class="mode-view battle-hub-view">
        <div class="battle-hub-hero">
          <img class="battle-hub-char" src="${guide.image}" alt="${guide.nameJa}" />
          <div class="battle-hub-intro">
            <div class="battle-kicker">SPEED BATTLE ARENA</div>
            <h2 class="battle-hub-title">⚔️ 対戦モード（たいせん）</h2>
            <p class="battle-hub-desc">${escapeHtml(guide.greeting)}</p>
            <div class="battle-hub-filters">
              <label class="battle-filter-item">
                <span>カテゴリ</span>
                <select class="lesson-select" data-battle-select="category">${catOptions}</select>
              </label>
              <div class="battle-filter-item">
                <span>学年</span>
                <div class="lesson-pill-row">
                  ${GRADE_BANDS.map(
                    (g) => `
                      <button type="button" class="lesson-pill-btn ${this.gradeBand === g ? 'is-active' : ''}" data-battle-grade="${g}">
                        ${GRADE_BAND_LABELS[g]}
                      </button>
                    `
                  ).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="battle-cards-grid">
          <div class="battle-option-card is-cpu">
            <div class="battle-option-head">
              <div>
                <span class="battle-option-badge">全10もん ・ CPUしょうり ${save.karutaCpuWins || 0}かい</span>
                <h3 class="battle-option-title">🤖 CPUスピード対戦</h3>
              </div>
              <img class="battle-option-char" src="${cpuChar.image}" alt="${cpuChar.nameJa}" />
            </div>
            <p class="battle-option-desc">CPUより早く正しい英単語カードを取ろう！つよさは3段階からえらべるよ。</p>
            <div class="battle-sub-options">
              <span class="battle-sub-label">CPUのつよさ</span>
              <div class="lesson-pill-row">
                <button type="button" class="lesson-pill-btn ${this.cpuDifficulty === 'easy' ? 'is-active' : ''}" data-battle-cpu="easy">🌱 やさしい</button>
                <button type="button" class="lesson-pill-btn ${this.cpuDifficulty === 'normal' ? 'is-active' : ''}" data-battle-cpu="normal">⚡ ふつう</button>
                <button type="button" class="lesson-pill-btn ${this.cpuDifficulty === 'hard' ? 'is-active' : ''}" data-battle-cpu="hard">🔥 つよい</button>
              </div>
            </div>
            <button type="button" class="btn-battle-launch is-cpu" data-battle-action="start-cpu">
              🤖 CPU対戦スタート！ ▶
            </button>
          </div>

          <div class="battle-option-card is-versus">
            <div class="battle-option-head">
              <div>
                <span class="battle-option-badge">1P vs 2P ・ 全10もん</span>
                <h3 class="battle-option-title">🆚 2人対戦（対面モード対応）</h3>
              </div>
              <img class="battle-option-char" src="${vsChar.image}" alt="${vsChar.nameJa}" />
            </div>
            <p class="battle-option-desc">1台のスマホ・タブレット・PCで、友だちや家族と早押しバトル！向かい合わせで遊べる対面モードつき。</p>
            <div class="battle-sub-options">
              <span class="battle-sub-label">画面のむき</span>
              <div class="lesson-pill-row">
                <button type="button" class="lesson-pill-btn ${!this.versusFaceToFace ? 'is-active' : ''}" data-battle-face="off">📱 ふつう（ならんで対戦）</button>
                <button type="button" class="lesson-pill-btn ${this.versusFaceToFace ? 'is-active' : ''}" data-battle-face="on">🔄 対面モード（むかい合わせ）</button>
              </div>
            </div>
            <button type="button" class="btn-battle-launch is-versus" data-battle-action="start-versus">
              🆚 2人対戦スタート！ ▶
            </button>
          </div>
        </div>

        <div class="battle-hub-footer">
          <button type="button" class="btn-secondary" data-battle-action="home">ホームへもどる</button>
        </div>
      </section>
    `;

    const sel = this.container.querySelector<HTMLSelectElement>('[data-battle-select="category"]');
    if (sel) {
      sel.onchange = () => {
        this.category = sel.value as WordCategoryId | 'all';
        sound.playSfx('tap');
      };
    }

    this.container.onclick = (e) => {
      const target = e.target as HTMLElement | null;
      const gradeBtn = target?.closest<HTMLElement>('[data-battle-grade]');
      if (gradeBtn) {
        this.gradeBand = (gradeBtn.dataset.battleGrade as GradeBand) || 'all';
        sound.playSfx('tap');
        this.render();
        return;
      }
      const cpuBtn = target?.closest<HTMLElement>('[data-battle-cpu]');
      if (cpuBtn) {
        this.cpuDifficulty = (cpuBtn.dataset.battleCpu as CpuDifficulty) || 'normal';
        sound.playSfx('tap');
        this.render();
        return;
      }
      const faceBtn = target?.closest<HTMLElement>('[data-battle-face]');
      if (faceBtn) {
        this.versusFaceToFace = faceBtn.dataset.battleFace === 'on';
        sound.playSfx('tap');
        this.render();
        return;
      }
      const actionEl = target?.closest<HTMLElement>('[data-battle-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.battleAction;
      if (action === 'start-cpu') {
        sound.playSfx('tap');
        this.callbacks.onLaunchBattle({
          rule: 'cpu',
          cpuDifficulty: this.cpuDifficulty,
          category: this.category,
          gradeBand: this.gradeBand,
          autoStart: true,
        });
      } else if (action === 'start-versus') {
        sound.playSfx('tap');
        this.callbacks.onLaunchBattle({
          rule: 'versus',
          versusFaceToFace: this.versusFaceToFace,
          category: this.category,
          gradeBand: this.gradeBand,
          autoStart: true,
        });
      } else if (action === 'home') {
        sound.playSfx('tap');
        this.callbacks.onExitHome();
      }
    };
  }
}
