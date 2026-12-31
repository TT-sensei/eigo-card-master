import { TimeAttackRecord } from '../types';
import { escapeHtml } from './wordCard';

export interface RankingBoardOptions {
  records: TimeAttackRecord[];
  highlightId?: string | null;
  title?: string;
  compact?: boolean;
  emptyMessage?: string;
}

function renderRankMedal(rank: number): string {
  if (rank === 1) {
    return `<span class="rank-medal is-gold" aria-label="1位">1</span>`;
  }
  if (rank === 2) {
    return `<span class="rank-medal is-silver" aria-label="2位">2</span>`;
  }
  if (rank === 3) {
    return `<span class="rank-medal is-bronze" aria-label="3位">3</span>`;
  }
  return `<span class="rank-medal is-other" aria-label="${rank}位">${rank}</span>`;
}

/**
 * Renders the Time Attack High Score Ranking leaderboard table.
 */
export function renderRankingBoard(opts: RankingBoardOptions): string {
  const {
    records,
    highlightId = null,
    title = 'ハイスコアランキング（TOP 10）',
    compact = false,
    emptyMessage = 'まだきろくがありません。タイムアタックに挑戦して、さいしょのチャンピオンをめざそう！',
  } = opts;

  if (!records || records.length === 0) {
    return `
      <div class="ranking-board ${compact ? 'is-compact' : ''}">
        <div class="ranking-board-head">
          <span class="ranking-trophy-icon" aria-hidden="true">🏆</span>
          <h3 class="ranking-board-title">${escapeHtml(title)}</h3>
        </div>
        <div class="ranking-empty">
          <p>${escapeHtml(emptyMessage)}</p>
        </div>
      </div>
    `;
  }

  return `
    <div class="ranking-board ${compact ? 'is-compact' : ''}">
      <div class="ranking-board-head">
        <span class="ranking-trophy-icon" aria-hidden="true">🏆</span>
        <h3 class="ranking-board-title">${escapeHtml(title)}</h3>
        <span class="ranking-count-pill">全${records.length}件</span>
      </div>
      <div class="ranking-list" role="list" aria-label="${escapeHtml(title)}">
        ${records
          .map((rec, idx) => {
            const rank = idx + 1;
            const isNew = Boolean(highlightId && rec.id === highlightId);
            return `
              <div class="ranking-row ${rank <= 3 ? `is-top-${rank}` : ''} ${isNew ? 'is-current-run' : ''}" role="listitem">
                <div class="ranking-col-rank">
                  ${renderRankMedal(rank)}
                </div>
                <div class="ranking-col-score">
                  <div class="ranking-score-val">
                    <strong>${rec.score.toLocaleString()}</strong><span>てん</span>
                    ${isNew ? `<span class="ranking-new-tag">NEW!</span>` : ''}
                  </div>
                  <div class="ranking-meta-tags">
                    <span>せいかい ${rec.correctCount}もん</span>
                    <span>最大${rec.maxCombo}コンボ</span>
                    <span>${escapeHtml(rec.categoryLabel)}</span>
                  </div>
                </div>
                <div class="ranking-col-date">
                  <span class="ranking-date">${escapeHtml(rec.date)}</span>
                  <span class="ranking-acc">正答率 ${rec.accuracy}%</span>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

/**
 * Renders a modal dialog displaying the Time Attack High Score Ranking (used from Title screen).
 */
export function renderRankingModal(records: TimeAttackRecord[]): string {
  return `
    <div class="modal-backdrop ranking-modal-backdrop" data-title-action="close-ranking">
      <div class="ranking-modal" role="dialog" aria-modal="true" aria-label="タイムアタック ハイスコアランキング">
        <div class="ranking-modal-header">
          <div class="ranking-modal-heading">
            <span class="ranking-modal-badge">TIME ATTACK</span>
            <h2>ハイスコアランキング</h2>
          </div>
          <button type="button" class="icon-close-btn" data-title-action="close-ranking" aria-label="とじる">✕</button>
        </div>

        <div class="ranking-modal-body">
          ${renderRankingBoard({
            records,
            title: 'タイムアタック 歴代ベスト（TOP 10）',
          })}
        </div>

        <div class="ranking-modal-footer">
          <button type="button" class="btn-accent btn-lg" data-title-action="play-timeattack">タイムアタックに挑戦 ▶</button>
          <button type="button" class="btn-secondary" data-title-action="close-ranking">とじる</button>
        </div>
      </div>
    </div>
  `;
}
