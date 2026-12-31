import { DailyStampData, ThemeId } from '../types';
import { AwardStampResult, hasStampedToday } from '../storage';
import { escapeHtml } from './wordCard';

export interface ThemeMeta {
  id: ThemeId;
  nameJa: string;
  descJa: string;
  unlockDay: number;
  icon: string;
  previewGradient: string;
  accent: string;
}

export const STAMP_THEMES: ThemeMeta[] = [
  {
    id: 'classic',
    nameJa: 'ノート',
    descJa: 'おちついたクリーム色の4線ノート',
    unlockDay: 0,
    icon: '📓',
    previewGradient: 'linear-gradient(135deg, #F7F4EC 0%, #EDE5D4 100%)',
    accent: '#0F766E',
  },
  {
    id: 'sakura',
    nameJa: 'さくら',
    descJa: 'やさしい桜いろ＆舞う花びら',
    unlockDay: 3,
    icon: '🌸',
    previewGradient: 'linear-gradient(135deg, #FFF5F8 0%, #FBCFE8 100%)',
    accent: '#DB2777',
  },
  {
    id: 'pastel',
    nameJa: 'パステル',
    descJa: 'ゆめいろグラデーション＆きらきら',
    unlockDay: 5,
    icon: '🍬',
    previewGradient: 'linear-gradient(135deg, #EDE9FE 0%, #FCE7F3 50%, #CCFBF1 100%)',
    accent: '#7C3AED',
  },
  {
    id: 'space',
    nameJa: 'うちゅう',
    descJa: 'きらめく夜空と星空のテーマ',
    unlockDay: 7,
    icon: '🚀',
    previewGradient: 'linear-gradient(135deg, #141B34 0%, #26234E 100%)',
    accent: '#4F46E5',
  },
];

export function getThemeMeta(id: ThemeId): ThemeMeta {
  return STAMP_THEMES.find((t) => t.id === id) || STAMP_THEMES[0];
}

interface DaySlotMeta {
  day: number;
  icon: string;
  label: string;
  stampColor: string;
  milestoneLabel?: string;
  milestoneIcon?: string;
}

const DAY_SLOTS: DaySlotMeta[] = [
  { day: 1, icon: '⭐', label: '1日目', stampColor: '#EA580C' },
  { day: 2, icon: '🍎', label: '2日目', stampColor: '#DC2626' },
  {
    day: 3,
    icon: '🌸',
    label: '3日目',
    stampColor: '#DB2777',
    milestoneLabel: 'さくら',
    milestoneIcon: '🌸',
  },
  { day: 4, icon: '🎵', label: '4日目', stampColor: '#0D9488' },
  {
    day: 5,
    icon: '🍬',
    label: '5日目',
    stampColor: '#7C3AED',
    milestoneLabel: 'パステル',
    milestoneIcon: '🍬',
  },
  { day: 6, icon: '🌈', label: '6日目', stampColor: '#2563EB' },
  {
    day: 7,
    icon: '👑',
    label: '7日目',
    stampColor: '#D97706',
    milestoneLabel: 'うちゅう',
    milestoneIcon: '🚀',
  },
];

export interface StampModalOptions {
  data: DailyStampData;
  justStampedDay?: number | null;
  newlyUnlockedThemes?: ThemeId[];
}

/**
 * Computes which 7-day week card to display and how many stamps are filled on it.
 * When a player earns their 7th stamp today, all 7 slots stay filled on Week 1
 * so they can celebrate the completed card; on the next day it advances to Week 2.
 */
export function getStampCardProgress(
  totalStamps: number,
  stampedToday: boolean
): { weekNumber: number; filledInCard: number; nextSlotIndex: number } {
  if (totalStamps <= 0) {
    return { weekNumber: 1, filledInCard: 0, nextSlotIndex: 1 };
  }
  const mod = totalStamps % 7;
  if (mod === 0) {
    if (stampedToday) {
      return {
        weekNumber: Math.floor((totalStamps - 1) / 7) + 1,
        filledInCard: 7,
        nextSlotIndex: 0,
      };
    }
    return {
      weekNumber: Math.floor(totalStamps / 7) + 1,
      filledInCard: 0,
      nextSlotIndex: 1,
    };
  }
  return {
    weekNumber: Math.floor(totalStamps / 7) + 1,
    filledInCard: mod,
    nextSlotIndex: stampedToday ? 0 : mod + 1,
  };
}

export function renderDailyStampModal(opts: StampModalOptions): string {
  const { data, justStampedDay = null, newlyUnlockedThemes = [] } = opts;
  const stampedToday = hasStampedToday();
  const { weekNumber, filledInCard, nextSlotIndex } = getStampCardProgress(
    data.totalStamps,
    stampedToday
  );

  const unlockNoticeHtml =
    newlyUnlockedThemes.length > 0
      ? `
        <div class="stamp-unlock-banner" role="status">
          <span class="stamp-unlock-sparkle" aria-hidden="true">🎉</span>
          <div>
            <strong>ごほうびテーマ解放！</strong>
            <span>${newlyUnlockedThemes.map((t) => `「${getThemeMeta(t).icon} ${getThemeMeta(t).nameJa}」`).join('・')} が使えるようになったよ！</span>
          </div>
        </div>
      `
      : '';

  return `
    <div class="modal-backdrop stamp-modal-backdrop" data-stamp-action="close">
      <div class="stamp-modal" role="dialog" aria-modal="true" aria-label="デイリーログインスタンプ">
        <div class="stamp-modal-header">
          <div class="stamp-modal-heading">
            <span class="stamp-modal-badge">DAILY STAMP</span>
            <h2>📅 デイリーログインスタンプ</h2>
          </div>
          <button type="button" class="icon-close-btn" data-stamp-action="close" aria-label="とじる">✕</button>
        </div>

        <div class="stamp-modal-body">
          <div class="stamp-stats-row">
            <div class="stamp-stat-pill is-streak">
              <span class="stamp-stat-label">連続ログイン</span>
              <strong>🔥 ${data.currentStreak}日</strong>
            </div>
            <div class="stamp-stat-pill is-total">
              <span class="stamp-stat-label">ごうけい</span>
              <strong>💮 ${data.totalStamps}こ</strong>
            </div>
            <div class="stamp-stat-pill is-week">
              <span class="stamp-stat-label">スタンプカード</span>
              <strong>第${weekNumber}しゅう（${filledInCard}/7）</strong>
            </div>
          </div>

          ${unlockNoticeHtml}

          <div class="stamp-cta-banner ${stampedToday ? 'is-done' : 'is-ready'}">
            ${
              stampedToday
                ? `
                  <div class="stamp-cta-text">
                    <strong>✅ きょうのスタンプをゲットずみ！</strong>
                    <span>またあしたも英単語を学んでスタンプを集めよう！</span>
                  </div>
                `
                : `
                  <div class="stamp-cta-text">
                    <strong>きょうのスタンプがもらえるよ！</strong>
                    <span>ボタンを押すか、図鑑・ミニゲームで遊ぶと自動でおされるよ。</span>
                  </div>
                  <button type="button" class="btn-accent stamp-claim-btn" data-stamp-action="claim-today">
                    💮 きょうのスタンプをおす！
                  </button>
                `
            }
          </div>

          <div class="stamp-card-sheet">
            <div class="stamp-card-sheet-head">
              <span>7日間スタンプカード（第${weekNumber}しゅう）</span>
              <span>3・5・7こでテーマ解放！</span>
            </div>
            <div class="stamp-grid" role="list" aria-label="7日間スタンプカード">
              ${DAY_SLOTS.map((slot) => {
                const isStamped = slot.day <= filledInCard;
                const isNextTarget = !stampedToday && slot.day === nextSlotIndex;
                const isJustStamped = justStampedDay === slot.day;
                const globalDayNum = (weekNumber - 1) * 7 + slot.day;
                const showMilestone = weekNumber === 1 && Boolean(slot.milestoneLabel);
                return `
                  <div
                    class="stamp-cell ${isStamped ? 'is-stamped' : ''} ${isNextTarget ? 'is-today-target' : ''} ${isJustStamped ? 'is-just-stamped' : ''} ${showMilestone ? 'has-milestone' : ''}"
                    role="listitem"
                    style="--stamp-color:${slot.stampColor}"
                  >
                    <div class="stamp-cell-top">
                      <span class="stamp-day-label">${weekNumber === 1 ? slot.label : `${globalDayNum}日目`}</span>
                      ${isNextTarget ? `<span class="stamp-today-tag">きょう</span>` : ''}
                    </div>
                    <div class="stamp-circle">
                      ${
                        isStamped
                          ? `
                            <div class="stamp-hanko" aria-label="スタンプ獲得済み">
                              <span class="stamp-hanko-icon">${slot.icon}</span>
                              <span class="stamp-hanko-text">OK!</span>
                            </div>
                            ${isJustStamped ? `<span class="stamp-burst-ring" aria-hidden="true"></span>` : ''}
                          `
                          : `
                            <span class="stamp-placeholder-icon" aria-hidden="true">${showMilestone ? slot.milestoneIcon : slot.icon}</span>
                          `
                      }
                    </div>
                    ${
                      showMilestone
                        ? `<div class="stamp-milestone-pill ${isStamped ? 'is-unlocked' : ''}">🎁 ${escapeHtml(slot.milestoneLabel || '')}</div>`
                        : `<div class="stamp-cell-foot">${isStamped ? 'ゲット！' : '未獲得'}</div>`
                    }
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="stamp-themes-section">
            <div class="stamp-themes-head">
              <h3>🎨 ごほうびテーマ（きせかえ）</h3>
              <span>スタンプを集めて背景を着せかえよう！</span>
            </div>
            <div class="theme-grid">
              ${STAMP_THEMES.map((theme) => {
                const isUnlocked =
                  theme.unlockDay === 0 || data.unlockedThemes.includes(theme.id);
                const isActive = data.activeTheme === theme.id;
                const remaining = Math.max(0, theme.unlockDay - data.totalStamps);
                return `
                  <button
                    type="button"
                    class="theme-card ${isActive ? 'is-active' : ''} ${isUnlocked ? 'is-unlocked' : 'is-locked'}"
                    data-stamp-action="select-theme"
                    data-theme-id="${theme.id}"
                    ${!isUnlocked ? 'disabled' : ''}
                    aria-pressed="${isActive ? 'true' : 'false'}"
                  >
                    <div class="theme-swatch" style="background:${theme.previewGradient}">
                      <span class="theme-swatch-icon">${theme.icon}</span>
                      ${!isUnlocked ? `<span class="theme-lock-badge">🔒</span>` : ''}
                    </div>
                    <div class="theme-card-info">
                      <strong>${escapeHtml(theme.nameJa)}</strong>
                      <span>${escapeHtml(theme.descJa)}</span>
                    </div>
                    <div class="theme-card-status">
                      ${
                        isActive
                          ? `<span class="theme-pill is-equipped">✓ そうび中</span>`
                          : isUnlocked
                            ? `<span class="theme-pill is-ready">これにする</span>`
                            : `<span class="theme-pill is-locked">あと${remaining}こ</span>`
                      }
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="stamp-modal-footer">
          <button type="button" class="btn-secondary" data-stamp-action="close">とじる</button>
        </div>
      </div>
    </div>
  `;
}

export function renderStampToast(result: AwardStampResult): string {
  const unlockedText =
    result.newlyUnlockedThemes.length > 0
      ? `・${result.newlyUnlockedThemes.map((t) => `${getThemeMeta(t).icon}${getThemeMeta(t).nameJa}テーマ解放！`).join(' ')}`
      : '';
  return `
    <div class="stamp-toast" role="status" aria-live="polite">
      <div class="stamp-toast-icon" aria-hidden="true">💮</div>
      <div class="stamp-toast-body">
        <strong>きょうのスタンプをゲット！（${result.totalStamps}こめ）</strong>
        <span>連続${result.currentStreak}日目${escapeHtml(unlockedText)}</span>
      </div>
      <button type="button" class="stamp-toast-btn" data-toast-action="open-stamp">みる</button>
    </div>
  `;
}
