import { AppMode, SaveData } from '../types';
import { CATEGORIES } from '../data/categories';
import { getWordsByCategory, getWordById, WORDS } from '../data/words';
import { getCharacterForMode } from '../data/characters';
import { escapeHtml } from '../components/wordCard';
import { sound } from '../audio/soundManager';
import { buildRecordExport, getMasteryCounts, getMasteryLevel, getOverallAccuracy, getReviewWordIds, getSave, importRecordExport, MASTERY_LABELS } from '../storage';
import { ModeController } from './encyclopedia';

export interface StudyBadge {
  id: string;
  icon: string;
  title: string;
  desc: string;
  unlocked: boolean;
  progressText: string;
  accent: string;
  softBg: string;
}

export interface CategoryProgressItem {
  id: string;
  labelJa: string;
  color: string;
  softBg: string;
  iconSvg: string;
  studied: number;
  total: number;
  percent: number;
}

export interface StudyRecordsCallbacks {
  onOpenMode: (mode: AppMode) => void;
  onOpenStampModal: () => void;
}

export function formatStudyDurationJa(totalSeconds: number): string {
  const sec = Math.max(0, Math.floor(totalSeconds));
  if (sec < 60) {
    return `${sec}びょう`;
  }
  const hours = Math.floor(sec / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const remSec = sec % 60;
  if (hours > 0) {
    return mins > 0 ? `${hours}じかん ${mins}ふん` : `${hours}じかん`;
  }
  if (mins < 10 && remSec > 0) {
    return `${mins}ふん ${remSec}びょう`;
  }
  return `${mins}ふん`;
}

export function computeCategoryProgress(studiedWordIds: string[]): CategoryProgressItem[] {
  const studiedSet = new Set(studiedWordIds);
  return CATEGORIES.map((cat) => {
    const words = getWordsByCategory(cat.id);
    let studied = 0;
    for (const w of words) {
      if (studiedSet.has(w.id)) studied += 1;
    }
    const total = words.length;
    const percent = total > 0 ? Math.round((studied / total) * 100) : 0;
    return {
      id: cat.id,
      labelJa: cat.labelJa,
      color: cat.color,
      softBg: cat.softBg,
      iconSvg: cat.iconSvg,
      studied,
      total,
      percent,
    };
  });
}

export function computeStudyBadges(save: SaveData): StudyBadge[] {
  const studied = save.studiedWordIds.length;
  const rec = save.studyRecord;
  const stamps = save.dailyStamps;
  const bestStreak = Math.max(stamps.bestStreak, stamps.currentStreak);
  const accuracy = getOverallAccuracy(rec);
  const catProgress = computeCategoryProgress(save.studiedWordIds);
  const completedCats = catProgress.filter((c) => c.total > 0 && c.studied >= c.total).length;
  const studyMins = Math.floor(rec.totalStudySeconds / 60);

  return [
    {
      id: 'first_step',
      icon: '🌱',
      title: '初めの一歩',
      desc: 'はじめて英単語を1語まなんだ',
      unlocked: studied >= 1,
      progressText: studied >= 1 ? 'ゲット！' : 'あと1語',
      accent: '#15803D',
      softBg: '#DCFCE7',
    },
    {
      id: 'words_10',
      icon: '📘',
      title: 'たんごチャレンジャー',
      desc: '英単語を10語おぼえた',
      unlocked: studied >= 10,
      progressText: studied >= 10 ? 'ゲット！' : `あと${10 - studied}語`,
      accent: '#2563EB',
      softBg: '#DBEAFE',
    },
    {
      id: 'words_50',
      icon: '🌟',
      title: '単語マスター50',
      desc: '英単語を50語おぼえた',
      unlocked: studied >= 50,
      progressText: studied >= 50 ? 'ゲット！' : `あと${50 - studied}語`,
      accent: '#D97706',
      softBg: '#FEF3C7',
    },
    {
      id: 'words_100',
      icon: '🏆',
      title: '100語達成',
      desc: '英単語を100語おぼえた',
      unlocked: studied >= 100,
      progressText: studied >= 100 ? 'ゲット！' : `あと${100 - studied}語`,
      accent: '#EA580C',
      softBg: '#FFEDD5',
    },
    {
      id: 'words_300',
      icon: '👑',
      title: '単語はかせ300',
      desc: '英単語を300語おぼえた',
      unlocked: studied >= 300,
      progressText: studied >= 300 ? 'ゲット！' : `あと${300 - studied}語`,
      accent: '#7C3AED',
      softBg: '#EDE9FE',
    },
    {
      id: 'streak_3',
      icon: '🔥',
      title: '3日連続ログイン',
      desc: '3日れんぞくでスタンプをゲット',
      unlocked: bestStreak >= 3,
      progressText: bestStreak >= 3 ? 'ゲット！' : `あと${3 - bestStreak}日`,
      accent: '#DC2626',
      softBg: '#FEE2E2',
    },
    {
      id: 'streak_7',
      icon: '🌈',
      title: '7日連続ログイン',
      desc: '7日れんぞくでスタンプをゲット',
      unlocked: bestStreak >= 7,
      progressText: bestStreak >= 7 ? 'ゲット！' : `あと${7 - bestStreak}日`,
      accent: '#DB2777',
      softBg: '#FCE7F3',
    },
    {
      id: 'perfect_clear',
      icon: '✨',
      title: 'ノーミス達成',
      desc: 'ミニゲームを1回もまちがえずにクリア',
      unlocked: rec.perfectClears >= 1,
      progressText: rec.perfectClears >= 1 ? `${rec.perfectClears}かい達成！` : 'あと1かい',
      accent: '#0D9488',
      softBg: '#CCFBF1',
    },
    {
      id: 'accuracy_80',
      icon: '🎯',
      title: 'せいかい名人',
      desc: '10もん以上といて正答率80%いじょう',
      unlocked: rec.totalAnswers >= 10 && accuracy !== null && accuracy >= 80,
      progressText:
        rec.totalAnswers >= 10 && accuracy !== null && accuracy >= 80
          ? `正答率 ${accuracy}%！`
          : rec.totalAnswers < 10
            ? `あと${10 - rec.totalAnswers}もん`
            : `いま ${accuracy ?? 0}%`,
      accent: '#0369A1',
      softBg: '#E0F2FE',
    },
    {
      id: 'study_10min',
      icon: '⏰',
      title: 'コツコツ10分学習',
      desc: 'ごうけい10ぷん以上べんきょうした',
      unlocked: rec.totalStudySeconds >= 600,
      progressText: rec.totalStudySeconds >= 600 ? 'ゲット！' : `あと${Math.max(1, 10 - studyMins)}ふん`,
      accent: '#4338CA',
      softBg: '#E0E7FF',
    },
    {
      id: 'games_5',
      icon: '🎮',
      title: 'ミニゲーム好き',
      desc: 'ミニゲームを5かいクリアした',
      unlocked: rec.gamesCompleted >= 5,
      progressText: rec.gamesCompleted >= 5 ? `${rec.gamesCompleted}かいクリア！` : `あと${5 - rec.gamesCompleted}かい`,
      accent: '#BE123C',
      softBg: '#FFE4E6',
    },
    {
      id: 'cat_complete',
      icon: '📚',
      title: 'カテゴリ制覇',
      desc: 'どれか1つのカテゴリをぜんぶおぼえた',
      unlocked: completedCats >= 1,
      progressText: completedCats >= 1 ? `${completedCats}カテゴリ制覇！` : 'あと1カテゴリ',
      accent: '#0F766E',
      softBg: '#E6F7F5',
    },
  ];
}

function getEncouragementMessage(save: SaveData): string {
  const studied = save.studiedWordIds.length;
  if (studied === 0 && save.studyRecord.totalStudySeconds < 10) {
    return 'まずは カード図鑑 や ミニゲーム で たんごを 1つ まなんでみよう！';
  }
  if (studied >= 100) {
    return `すごい！もう ${studied}語も おぼえたね！ほんものの 英単語マスターだよ！`;
  }
  if (studied >= 50) {
    return `すばらしい！${studied}語を クリア！つぎは 100語をめざしてみよう！`;
  }
  if (save.dailyStamps.currentStreak >= 3) {
    return `${save.dailyStamps.currentStreak}日れんぞくログイン中！コツコツつづけていて えらいね！`;
  }
  return 'これまでに がんばった きろくが まとまっているよ！バッジあつめも たのしもう！';
}

export class StudyRecordsMode implements ModeController {
  private container: HTMLElement | null = null;
  private callbacks: StudyRecordsCallbacks;

  constructor(callbacks: StudyRecordsCallbacks) {
    this.callbacks = callbacks;
  }

  mount(container: HTMLElement): void {
    this.container = container;
    this.render();
  }

  unmount(): void {
    if (this.container) {
      this.container.onclick = null;
    }
    this.container = null;
  }

  refresh(): void {
    if (this.container) {
      this.render();
    }
  }

  private renderMasteryRingSvg(studied: number, total: number): string {
    const pct = total > 0 ? Math.min(100, (studied / total) * 100) : 0;
    const radius = 48;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference * (1 - pct / 100);
    const pctLabel = pct > 0 && pct < 1 ? pct.toFixed(1) : `${Math.round(pct)}`;

    return `
      <div class="records-ring-wrap" aria-label="おぼえた単語のわりあい ${pctLabel}%">
        <svg class="records-ring-svg" viewBox="0 0 120 120" width="120" height="120">
          <defs>
            <linearGradient id="recordsRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#14B8A6" />
              <stop offset="100%" stop-color="#2563EB" />
            </linearGradient>
          </defs>
          <circle class="records-ring-bg" cx="60" cy="60" r="${radius}" />
          <circle
            class="records-ring-fill"
            cx="60"
            cy="60"
            r="${radius}"
            stroke="url(#recordsRingGrad)"
            stroke-dasharray="${circumference.toFixed(2)}"
            stroke-dashoffset="${dashOffset.toFixed(2)}"
          />
        </svg>
        <div class="records-ring-center">
          <strong class="records-ring-pct">${pctLabel}%</strong>
          <span class="records-ring-sub">${studied} / ${total}</span>
        </div>
      </div>
    `;
  }

  private render(): void {
    if (!this.container) return;
    const save = getSave();
    const rec = save.studyRecord;
    const stamps = save.dailyStamps;
    const guide = getCharacterForMode('records');
    const studiedCount = save.studiedWordIds.length;
    const totalWords = WORDS.length;
    const accuracy = getOverallAccuracy(rec);
    const badges = computeStudyBadges(save);
    const unlockedBadgeCount = badges.filter((b) => b.unlocked).length;
    const catProgress = computeCategoryProgress(save.studiedWordIds);
    const masteryCounts = getMasteryCounts(WORDS.map((w) => w.id));
    const reviewWords = getReviewWordIds().map((id) => getWordById(id)).filter(Boolean).slice(0, 24);
    const completedCatCount = catProgress.filter((c) => c.total > 0 && c.studied >= c.total).length;
    const stampByCat = new Map<string, number>();
    for (const w of WORDS) {
      const lv = getMasteryLevel(w.id);
      if (lv === 'meaning' || lv === 'listen' || lv === 'write' || lv === 'mastered') {
        stampByCat.set(w.category, (stampByCat.get(w.category) || 0) + 1);
      }
    }
    const totalStamps = [...stampByCat.values()].reduce((a, b) => a + b, 0);

    const modeRecords: {
      id: AppMode;
      label: string;
      icon: string;
      bestText: string;
      clearCount: number;
      accent: string;
      softBg: string;
    }[] = [
      {
        id: 'lesson',
        label: 'ステップレッスン',
        icon: '🌟',
        bestText:
          save.lessonTotalXp > 0
            ? `Lv.${Math.floor(save.lessonTotalXp / 100) + 1}（${save.lessonTotalXp} XP）`
            : 'まだきろくなし',
        clearCount: Math.max(rec.modeClears.lesson || 0, save.lessonCompletedCount || 0),
        accent: '#16A34A',
        softBg: '#DCFCE7',
      },
      {
        id: 'flashcard',
        label: '暗記カードテスト',
        icon: '🗂️',
        bestText: save.flashcardBestKnown > 0 ? `さいこう ${save.flashcardBestKnown}まい` : 'まだきろくなし',
        clearCount: rec.modeClears.flashcard,
        accent: '#7C3AED',
        softBg: '#F3E8FF',
      },
      {
        id: 'listening',
        label: 'リスニング',
        icon: '🎧',
        bestText: save.listeningBestScore > 0 ? `ベスト ${save.listeningBestScore}てん` : 'まだきろくなし',
        clearCount: rec.modeClears.listening,
        accent: '#0D9488',
        softBg: '#CCFBF1',
      },
      {
        id: 'timeattack',
        label: 'タイムアタック',
        icon: '⚡',
        bestText: save.timeAttackBestScore > 0 ? `1位 ${save.timeAttackBestScore.toLocaleString()}てん` : 'まだきろくなし',
        clearCount: rec.modeClears.timeattack,
        accent: '#BE123C',
        softBg: '#FFE4E6',
      },
      {
        id: 'karuta',
        label: '英語かるた',
        icon: '🃏',
        bestText: save.karutaBestCards > 0 ? `ベスト ${save.karutaBestCards}まい` : 'まだきろくなし',
        clearCount: rec.modeClears.karuta,
        accent: '#EA580C',
        softBg: '#FFF1E6',
      },
      {
        id: 'memory',
        label: '神経衰弱',
        icon: '🧩',
        bestText:
          save.memoryBestTurns6 !== null
            ? `6ペア ${save.memoryBestTurns6}手`
            : save.memoryBestTurns4 !== null
              ? `4ペア ${save.memoryBestTurns4}手`
              : 'まだきろくなし',
        clearCount: rec.modeClears.memory,
        accent: '#B45309',
        softBg: '#FEF7E0',
      },
      {
        id: 'spell',
        label: 'スペル',
        icon: '🔤',
        bestText: save.spellBestStreak > 0 ? `連続 ${save.spellBestStreak}もん` : 'まだきろくなし',
        clearCount: rec.modeClears.spell,
        accent: '#1D4ED8',
        softBg: '#EBF3FF',
      },
      {
        id: 'wordpuzzle',
        label: 'ワードパズル',
        icon: '🔠',
        bestText: save.wordPuzzleBestScore > 0 ? `ベスト ${save.wordPuzzleBestScore}てん` : 'まだきろくなし',
        clearCount: rec.modeClears.wordpuzzle,
        accent: '#15803D',
        softBg: '#DCFCE7',
      },
      {
        id: 'writing',
        label: '書く練習',
        icon: '✏️',
        bestText: rec.modeClears.writing > 0 ? `${rec.modeClears.writing}語 せいかい` : '4線なぞり練習',
        clearCount: rec.modeClears.writing,
        accent: '#4338CA',
        softBg: '#EEF0FF',
      },
    ];

    this.container.innerHTML = `
      <section class="mode-view records-view">
        <div class="records-hero-card">
          <div class="records-hero-left">
            <img class="records-hero-char" src="${guide.image}" alt="${guide.nameJa}" />
            <div class="records-hero-text">
              <div class="records-kicker">MY STUDY RECORD</div>
              <h2 class="records-title">📊 学習のきろく</h2>
              <p class="records-desc">${escapeHtml(getEncouragementMessage(save))}</p>
              <div class="records-hero-actions">
                <button type="button" class="btn-secondary btn-sm" data-rec-action="open-mode" data-mode="stickerbook">📒 ごほうび帳</button>
                <button type="button" class="btn-secondary btn-sm" data-rec-action="open-stamp">📅 スタンプカード</button>
                <button type="button" class="btn-primary btn-sm" data-rec-action="open-mode" data-mode="encyclopedia">📚 カード図鑑でまなぶ</button>
              </div>
            </div>
          </div>
          ${this.renderMasteryRingSvg(studiedCount, totalWords)}
        </div>

        <div class="records-section-card">
          <h3>単語の習得度</h3>
          <p>聞く・読む・書くなど、いろいろな活動で正解すると習得度が上がるよ。一度正解しただけでは「習得済み」にはならないよ。</p>
          <div class="mastery-summary">
            ${(['learning','meaning','listen','write','mastered','new'] as const).map((lv) => `<span class="mastery-chip">${MASTERY_LABELS[lv]}<strong>${masteryCounts[lv]}</strong>語</span>`).join('')}
          </div>
          <h3>今日の復習（${reviewWords.length}語）</h3>
          ${reviewWords.length ? `<div class="review-word-list">${reviewWords.map((w) => `<span class="review-word-chip">${escapeHtml(w!.en)}（${escapeHtml(w!.ja)}）</span>`).join('')}</div><p>リスニングやレッスンで優先して出るよ。</p>` : '<p>復習の時期の単語はまだないよ。間違えた単語はここに出て、次の学習で優先されるよ。</p>'}
        </div>

        <div class="records-kpi-grid" aria-label="学習のまとめ">
          <div class="records-kpi-card is-words">
            <div class="records-kpi-head">
              <span class="records-kpi-icon" aria-hidden="true">📖</span>
              <span class="records-kpi-label">おぼえた単語</span>
            </div>
            <strong class="records-kpi-val">${studiedCount}<span class="records-kpi-unit"> / ${totalWords}語</span></strong>
            <span class="records-kpi-sub">図鑑・ミニゲームで学んだ数</span>
          </div>

          <div class="records-kpi-card is-time">
            <div class="records-kpi-head">
              <span class="records-kpi-icon" aria-hidden="true">⏱️</span>
              <span class="records-kpi-label">学習時間</span>
            </div>
            <strong class="records-kpi-val">${escapeHtml(formatStudyDurationJa(rec.totalStudySeconds))}</strong>
            <span class="records-kpi-sub">これまでのごうけい時間</span>
          </div>

          <div class="records-kpi-card is-accuracy">
            <div class="records-kpi-head">
              <span class="records-kpi-icon" aria-hidden="true">🎯</span>
              <span class="records-kpi-label">正答率</span>
            </div>
            <strong class="records-kpi-val">${accuracy !== null ? `${accuracy}%` : '--%'}</strong>
            <span class="records-kpi-sub">${
              rec.totalAnswers > 0
                ? `せいかい ${rec.correctAnswers} / ${rec.totalAnswers}もん`
                : 'ミニゲームであそぶとわかるよ'
            }</span>
          </div>

          <div class="records-kpi-card is-streak">
            <div class="records-kpi-head">
              <span class="records-kpi-icon" aria-hidden="true">🔥</span>
              <span class="records-kpi-label">連続ログイン</span>
            </div>
            <strong class="records-kpi-val">${stamps.currentStreak}<span class="records-kpi-unit">日</span></strong>
            <span class="records-kpi-sub">さいこう ${stamps.bestStreak}日・スタンプ ${stamps.totalStamps}こ</span>
          </div>
        </div>

        <div class="records-section-card">
          <div class="records-section-head">
            <div>
              <h3 class="records-section-title">🏅 ごほうびバッジ</h3>
              <p class="records-section-sub">たんごをおぼえたり、ミニゲームをクリアしてバッジを集めよう！</p>
            </div>
            <span class="records-count-pill">${unlockedBadgeCount} / ${badges.length} ゲット</span>
          </div>

          <div class="records-badge-grid" role="list" aria-label="ごほうびバッジ一覧">
            ${badges
              .map(
                (b) => `
                  <div
                    class="records-badge-card ${b.unlocked ? 'is-unlocked' : 'is-locked'}"
                    role="listitem"
                    style="--badge-accent:${b.accent}; --badge-bg:${b.softBg}"
                  >
                    <div class="records-badge-emblem">
                      <span class="records-badge-icon" aria-hidden="true">${b.icon}</span>
                      ${!b.unlocked ? `<span class="records-badge-lock" aria-label="未獲得">🔒</span>` : ''}
                    </div>
                    <div class="records-badge-info">
                      <strong class="records-badge-name">${escapeHtml(b.title)}</strong>
                      <span class="records-badge-desc">${escapeHtml(b.desc)}</span>
                    </div>
                    <span class="records-badge-status ${b.unlocked ? 'is-done' : ''}">${escapeHtml(b.progressText)}</span>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>

        <div class="records-section-card">
          <div class="records-section-head">
            <div>
              <h3 class="records-section-title">📚 カテゴリ別マスター度</h3>
              <p class="records-section-sub">全${CATEGORIES.length}カテゴリの学習すすみぐあい（コンプリート ${completedCatCount}/${CATEGORIES.length}）・図鑑スタンプ ${totalStamps} / ${totalWords}語</p>
            </div>
            <span class="records-count-pill">全 ${totalWords}語</span>
          </div>

          <div class="records-cat-grid" role="list" aria-label="カテゴリ別マスター度">
            ${catProgress
              .map(
                (cat) => `
                  <div class="records-cat-row ${cat.percent === 100 ? 'is-complete' : ''}" role="listitem" style="--cat-color:${cat.color}; --cat-bg:${cat.softBg}">
                    <div class="records-cat-top">
                      <div class="records-cat-name-wrap">
                        <span class="records-cat-icon">${cat.iconSvg}</span>
                        <strong class="records-cat-name">${escapeHtml(cat.labelJa)}</strong>
                        ${cat.percent === 100 ? `<span class="records-cat-crown">👑</span>` : ''}
                      </div>
                      <div class="records-cat-nums">
                        <strong>${cat.studied} / ${cat.total}</strong>
                        <span>(${cat.percent}%)</span>
                        <span class="records-cat-stamp" title="覚えた単語のスタンプ">⭐ ${stampByCat.get(cat.id) || 0}/${cat.total}${(stampByCat.get(cat.id) || 0) >= cat.total && cat.total > 0 ? ' コンプリート！' : ''}</span>
                      </div>
                    </div>
                    <div class="records-cat-bar-track" role="progressbar" aria-valuenow="${cat.percent}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(cat.labelJa)}の進捗">
                      <div class="records-cat-bar-fill" style="width:${cat.percent}%"></div>
                    </div>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>

        <div class="records-section-card">
          <div class="records-section-head">
            <div>
              <h3 class="records-section-title">🎮 ミニゲーム別きろく</h3>
              <p class="records-section-sub">これまでのベストスコアとクリア回数（ノーミス達成：${rec.perfectClears}かい）</p>
            </div>
            <span class="records-count-pill">合計 ${rec.gamesCompleted}かいクリア</span>
          </div>

          <div class="records-mode-grid">
            ${modeRecords
              .map(
                (m) => `
                  <button
                    type="button"
                    class="records-mode-card"
                    data-rec-action="open-mode"
                    data-mode="${m.id}"
                    style="--mode-accent:${m.accent}; --mode-bg:${m.softBg}"
                  >
                    <div class="records-mode-top">
                      <span class="records-mode-icon" aria-hidden="true">${m.icon}</span>
                      <strong>${escapeHtml(m.label)}</strong>
                    </div>
                    <div class="records-mode-best">${escapeHtml(m.bestText)}</div>
                    <div class="records-mode-foot">
                      <span>クリア ${m.clearCount}かい</span>
                      <span class="records-mode-go">あそぶ ▶</span>
                    </div>
                  </button>
                `
              )
              .join('')}
          </div>
        </div>

        <div class="records-section-card records-backup-card">
          <div class="records-section-head">
            <div>
              <h3 class="records-section-title">💾 きろくの保存と読み込み</h3>
              <p class="records-section-sub">タブレットを変えるときや、きろくが消えないようにしたいときは、ファイルに保存しておこう。読み込むと、そのファイルのきろくに戻るよ。</p>
            </div>
          </div>
          <div class="records-backup-actions">
            <button type="button" class="btn-primary" data-rec-action="export-records">きろくを保存する</button>
            <button type="button" class="btn-secondary" data-rec-action="import-records">きろくを読み込む</button>
            <input type="file" class="records-import-input" accept=".json,application/json" hidden aria-label="きろくファイルを選ぶ" />
          </div>
          <p class="records-backup-status" role="status" aria-live="polite"></p>
        </div>
      </section>
    `;

    this.bindEvents();
  }

  private setBackupStatus(text: string, isError = false): void {
    const el = this.container?.querySelector<HTMLElement>('.records-backup-status');
    if (el) {
      el.textContent = text;
      el.classList.toggle('is-error', isError);
    }
  }

  private exportRecords(): void {
    try {
      const data = buildRecordExport();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const d = new Date();
      const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
      a.href = url;
      a.download = `eigo-card-master-kiroku-${ymd}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      this.setBackupStatus('きろくをファイルに保存したよ。大切にしまっておいてね。');
    } catch {
      this.setBackupStatus('保存できなかったよ。もう一度ためしてみてね。', true);
    }
  }

  private async importRecords(file: File): Promise<void> {
    try {
      const text = await file.text();
      const result = importRecordExport(text);
      if (!result.ok) {
        this.setBackupStatus(result.reason, true);
        sound.playSfx('wrong');
        return;
      }
      sound.playSfx('stamp');
      this.render();
      this.setBackupStatus(`きろくを読み込んだよ。おぼえた単語は ${result.studiedWords}語だよ。`);
    } catch {
      this.setBackupStatus('ファイルが読めなかったよ。今のきろくはそのまま残っているよ。', true);
    }
  }

  private bindEvents(): void {
    if (!this.container) return;
    const fileInput = this.container.querySelector<HTMLInputElement>('.records-import-input');
    if (fileInput) {
      fileInput.onchange = () => {
        const file = fileInput.files?.[0];
        fileInput.value = '';
        if (file) void this.importRecords(file);
      };
    }
    this.container.onclick = (e) => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>('[data-rec-action]');
      if (!el) return;
      const action = el.dataset.recAction;
      if (action === 'open-stamp') {
        sound.playSfx('tap');
        this.callbacks.onOpenStampModal();
      } else if (action === 'export-records') {
        sound.playSfx('tap');
        this.exportRecords();
      } else if (action === 'import-records') {
        sound.playSfx('tap');
        this.container?.querySelector<HTMLInputElement>('.records-import-input')?.click();
      } else if (action === 'open-mode') {
        const mode = el.dataset.mode as AppMode | undefined;
        if (mode) {
          sound.playSfx('tap');
          this.callbacks.onOpenMode(mode);
        }
      }
    };
  }
}
