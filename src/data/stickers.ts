import { AppMode, SaveData, StickerCategoryId, StudyActivityMode } from '../types';
import { CATEGORIES } from './categories';
import { getWordsByCategory } from './words';

export type StickerShape = 'circle' | 'star' | 'scallop' | 'shield' | 'ribbon' | 'hexagon';

export interface StickerCategoryMeta {
  id: StickerCategoryId;
  labelJa: string;
  pageLabel: string;
  icon: string;
  accent: string;
  softBg: string;
  paperTint: string;
  subtitle: string;
}

export interface StickerEvaluation {
  unlocked: boolean;
  progressText: string;
  current: number;
  target: number;
}

export interface RewardStickerDef {
  id: string;
  category: StickerCategoryId;
  title: string;
  hint: string;
  comment: string;
  rarity: 1 | 2 | 3;
  shape: StickerShape;
  bgColor: string;
  bgColor2: string;
  borderColor: string;
  accentColor: string;
  emblemText?: string;
  tiltDeg: number;
  targetMode?: AppMode;
  artKey: string;
  evaluate: (save: SaveData, unlockedCountSoFar?: number) => StickerEvaluation;
}

export const STICKER_CATEGORIES: StickerCategoryMeta[] = [
  {
    id: 'minigames',
    labelJa: 'ミニゲーム',
    pageLabel: '1ページ',
    icon: '🎮',
    accent: '#EA580C',
    softBg: '#FFF1E6',
    paperTint: '#FFFBF5',
    subtitle: 'いろいろなミニゲームにチャレンジしてあつめよう！',
  },
  {
    id: 'learning',
    labelJa: '学習・暗記',
    pageLabel: '2ページ',
    icon: '📚',
    accent: '#0F766E',
    softBg: '#E6F7F5',
    paperTint: '#F5FCFA',
    subtitle: '英単語をたくさんおぼえてシールをふやそう！',
  },
  {
    id: 'records',
    labelJa: '連続・きろく',
    pageLabel: '3ページ',
    icon: '🔥',
    accent: '#DB2777',
    softBg: '#FCE7F3',
    paperTint: '#FFF7FB',
    subtitle: 'コンボやノーミス、毎日ログインのきろくごほうび！',
  },
  {
    id: 'special',
    labelJa: 'スペシャル',
    pageLabel: '4ページ',
    icon: '✨',
    accent: '#7C3AED',
    softBg: '#F3E8FF',
    paperTint: '#FAF7FF',
    subtitle: 'ハイスコアやスゴわざ達成でもらえるレアシール！',
  },
];

const MINI_GAME_MODES: StudyActivityMode[] = [
  'karuta',
  'memory',
  'spell',
  'wordpuzzle',
  'writing',
  'listening',
  'timeattack',
  'flashcard',
];

function countCompletedCategories(studiedWordIds: string[]): number {
  const studiedSet = new Set(studiedWordIds);
  let completed = 0;
  for (const cat of CATEGORIES) {
    const words = getWordsByCategory(cat.id);
    if (words.length > 0 && words.every((w) => studiedSet.has(w.id))) {
      completed += 1;
    }
  }
  return completed;
}

function getBestCombo(save: SaveData): number {
  const taMax = save.timeAttackRanking.reduce((m, r) => Math.max(m, r.maxCombo || 0), 0);
  return Math.max(
    save.rewardStickers?.bestCombo || 0,
    save.spellBestStreak || 0,
    save.wordPuzzleBestStreak || 0,
    taMax
  );
}

export const REWARD_STICKERS: RewardStickerDef[] = [
  // ===== PAGE 1: MINIGAMES (8 stickers) =====
  {
    id: 'karuta_first',
    category: 'minigames',
    title: 'かるたデビュー',
    hint: '英語かるたを1かいクリアしよう',
    comment: '英語かるた初クリアおめでとう！すばやい反応がカッコいいよ！',
    rarity: 1,
    shape: 'circle',
    bgColor: '#FFEDD5',
    bgColor2: '#FDBA74',
    borderColor: '#EA580C',
    accentColor: '#C2410C',
    tiltDeg: -3,
    targetMode: 'karuta',
    artKey: 'karuta',
    evaluate: (save) => {
      const c = save.studyRecord.modeClears.karuta || 0;
      const unlocked = c >= 1 || save.karutaBestCards > 0;
      return { unlocked, progressText: unlocked ? 'クリア！' : 'あと1かい', current: unlocked ? 1 : 0, target: 1 };
    },
  },
  {
    id: 'memory_first',
    category: 'minigames',
    title: 'ペアはっけん！',
    hint: '神経衰弱を1かいクリアしよう',
    comment: 'カードの位置をよくおぼえていたね！ナイス記憶力！',
    rarity: 1,
    shape: 'scallop',
    bgColor: '#FEF3C7',
    bgColor2: '#FCD34D',
    borderColor: '#D97706',
    accentColor: '#B45309',
    tiltDeg: 2.5,
    targetMode: 'memory',
    artKey: 'memory',
    evaluate: (save) => {
      const c = save.studyRecord.modeClears.memory || 0;
      const unlocked = c >= 1 || save.memoryBestTurns4 !== null || save.memoryBestTurns6 !== null;
      return { unlocked, progressText: unlocked ? 'クリア！' : 'あと1かい', current: unlocked ? 1 : 0, target: 1 };
    },
  },
  {
    id: 'spell_first',
    category: 'minigames',
    title: 'スペルの達人',
    hint: 'スペルチャレンジを1かいクリアしよう',
    comment: '4線を見ながらバッチリつづりを並べられたね！',
    rarity: 1,
    shape: 'shield',
    bgColor: '#DBEAFE',
    bgColor2: '#93C5FD',
    borderColor: '#2563EB',
    accentColor: '#1D4ED8',
    tiltDeg: -2,
    targetMode: 'spell',
    artKey: 'spell',
    evaluate: (save) => {
      const c = save.studyRecord.modeClears.spell || 0;
      const unlocked = c >= 1 || save.spellBestStreak > 0;
      return { unlocked, progressText: unlocked ? 'クリア！' : 'あと1かい', current: unlocked ? 1 : 0, target: 1 };
    },
  },
  {
    id: 'writing_first',
    category: 'minigames',
    title: 'きれいな文字',
    hint: '書く練習で1語せいかいしよう',
    comment: 'ていねいに4線へ書けたね！バランスもすごくきれい！',
    rarity: 1,
    shape: 'circle',
    bgColor: '#E0E7FF',
    bgColor2: '#A5B4FC',
    borderColor: '#4F46E5',
    accentColor: '#3730A3',
    tiltDeg: 3,
    targetMode: 'writing',
    artKey: 'writing',
    evaluate: (save) => {
      const c = save.studyRecord.modeClears.writing || 0;
      const unlocked = c >= 1;
      return { unlocked, progressText: unlocked ? `${c}語せいかい` : 'あと1語', current: Math.min(1, c), target: 1 };
    },
  },
  {
    id: 'listening_first',
    category: 'minigames',
    title: 'みみの名探偵',
    hint: 'リスニングクイズを1かいクリアしよう',
    comment: '英語の発音をしっかり聴きとれたね！耳がとってもいいよ！',
    rarity: 1,
    shape: 'scallop',
    bgColor: '#CCFBF1',
    bgColor2: '#5EEAD4',
    borderColor: '#0D9488',
    accentColor: '#0F766E',
    tiltDeg: -2.5,
    targetMode: 'listening',
    artKey: 'listening',
    evaluate: (save) => {
      const c = save.studyRecord.modeClears.listening || 0;
      const unlocked = c >= 1 || save.listeningBestScore > 0;
      return { unlocked, progressText: unlocked ? 'クリア！' : 'あと1かい', current: unlocked ? 1 : 0, target: 1 };
    },
  },
  {
    id: 'timeattack_first',
    category: 'minigames',
    title: 'スピードスター',
    hint: 'タイムアタックを1かいクリアしよう',
    comment: '60秒スピード勝負をやりきったね！つぎはハイスコアを狙おう！',
    rarity: 1,
    shape: 'hexagon',
    bgColor: '#FFE4E6',
    bgColor2: '#FDA4AF',
    borderColor: '#E11D48',
    accentColor: '#BE123C',
    tiltDeg: 2,
    targetMode: 'timeattack',
    artKey: 'timeattack',
    evaluate: (save) => {
      const c = save.studyRecord.modeClears.timeattack || 0;
      const unlocked = c >= 1 || save.timeAttackBestScore > 0;
      return { unlocked, progressText: unlocked ? 'クリア！' : 'あと1かい', current: unlocked ? 1 : 0, target: 1 };
    },
  },
  {
    id: 'flashcard_first',
    category: 'minigames',
    title: 'カードめくり名人',
    hint: '暗記カードテストを1かいクリアしよう',
    comment: 'じぶんのペースでコツコツ復習できたね！すごいぞ！',
    rarity: 1,
    shape: 'circle',
    bgColor: '#F3E8FF',
    bgColor2: '#D8B4FE',
    borderColor: '#7C3AED',
    accentColor: '#6D28D9',
    tiltDeg: -1.5,
    targetMode: 'flashcard',
    artKey: 'flashcard',
    evaluate: (save) => {
      const c = save.studyRecord.modeClears.flashcard || 0;
      const unlocked = c >= 1 || save.flashcardBestKnown > 0;
      return { unlocked, progressText: unlocked ? 'クリア！' : 'あと1かい', current: unlocked ? 1 : 0, target: 1 };
    },
  },
  {
    id: 'wordpuzzle_first',
    category: 'minigames',
    title: 'パズル名人',
    hint: 'ワードパズルを1かいクリアしよう',
    comment: 'バラバラの文字をバッチリならびかえたね！ひらめきバツグン！',
    rarity: 1,
    shape: 'hexagon',
    bgColor: '#DCFCE7',
    bgColor2: '#86EFAC',
    borderColor: '#16A34A',
    accentColor: '#15803D',
    tiltDeg: 2.5,
    targetMode: 'wordpuzzle',
    artKey: 'wordpuzzle',
    evaluate: (save) => {
      const c = save.studyRecord.modeClears.wordpuzzle || 0;
      const unlocked = c >= 1 || save.wordPuzzleBestScore > 0;
      return { unlocked, progressText: unlocked ? 'クリア！' : 'あと1かい', current: unlocked ? 1 : 0, target: 1 };
    },
  },
  {
    id: 'all_games_played',
    category: 'minigames',
    title: '全ゲーム制覇',
    hint: '8つのミニゲームをすべて1かい以上クリアしよう',
    comment: 'すべてのミニゲームを制覇！キミはほんもののオールラウンダーだ！',
    rarity: 3,
    shape: 'star',
    bgColor: '#FEF9C3',
    bgColor2: '#FDE047',
    borderColor: '#CA8A04',
    accentColor: '#A16207',
    tiltDeg: 1.5,
    targetMode: 'home',
    artKey: 'crown_game',
    evaluate: (save) => {
      let clearedModes = 0;
      for (const m of MINI_GAME_MODES) {
        if ((save.studyRecord.modeClears[m] || 0) >= 1) clearedModes += 1;
      }
      const unlocked = clearedModes >= MINI_GAME_MODES.length;
      return {
        unlocked,
        progressText: unlocked ? '全制覇！' : `${clearedModes}/${MINI_GAME_MODES.length}モード`,
        current: clearedModes,
        target: MINI_GAME_MODES.length,
      };
    },
  },

  // ===== PAGE 2: LEARNING & MEMORY (7 stickers) =====
  {
    id: 'words_1',
    category: 'learning',
    title: 'はじめの一歩',
    hint: '英単語を1語おぼえよう',
    comment: 'さいしょの英単語をゲット！ここからたくさんの単語に出会おうね！',
    rarity: 1,
    shape: 'circle',
    bgColor: '#DCFCE7',
    bgColor2: '#86EFAC',
    borderColor: '#16A34A',
    accentColor: '#15803D',
    tiltDeg: -2.5,
    targetMode: 'encyclopedia',
    artKey: 'sprout',
    evaluate: (save) => {
      const n = save.studiedWordIds.length;
      return { unlocked: n >= 1, progressText: n >= 1 ? 'ゲット！' : 'あと1語', current: Math.min(1, n), target: 1 };
    },
  },
  {
    id: 'words_10',
    category: 'learning',
    title: 'たんご10ご達成',
    hint: '英単語を10語おぼえよう',
    comment: '10語おぼえたよ！毎日の積み重ねがパワーになっているね！',
    rarity: 1,
    shape: 'scallop',
    bgColor: '#FEE2E2',
    bgColor2: '#FCA5A5',
    borderColor: '#DC2626',
    accentColor: '#B91C1C',
    emblemText: '10',
    tiltDeg: 2.5,
    targetMode: 'encyclopedia',
    artKey: 'apple_10',
    evaluate: (save) => {
      const n = save.studiedWordIds.length;
      return { unlocked: n >= 10, progressText: n >= 10 ? '10語達成！' : `あと${10 - n}語`, current: Math.min(10, n), target: 10 };
    },
  },
  {
    id: 'words_30',
    category: 'learning',
    title: 'たんご30ご達成',
    hint: '英単語を30語おぼえよう',
    comment: '30語クリア！英語のことばがどんどん身についているね！',
    rarity: 2,
    shape: 'shield',
    bgColor: '#E0F2FE',
    bgColor2: '#7DD3FC',
    borderColor: '#0284C7',
    accentColor: '#0369A1',
    emblemText: '30',
    tiltDeg: -2,
    targetMode: 'encyclopedia',
    artKey: 'book_30',
    evaluate: (save) => {
      const n = save.studiedWordIds.length;
      return { unlocked: n >= 30, progressText: n >= 30 ? '30語達成！' : `あと${30 - n}語`, current: Math.min(30, n), target: 30 };
    },
  },
  {
    id: 'words_50',
    category: 'learning',
    title: 'たんごマスター50',
    hint: '英単語を50語おぼえよう',
    comment: '50語もマスター！いろんなカテゴリの単語が読めるようになったね！',
    rarity: 2,
    shape: 'star',
    bgColor: '#FEF3C7',
    bgColor2: '#FBBF24',
    borderColor: '#D97706',
    accentColor: '#B45309',
    emblemText: '50',
    tiltDeg: 3,
    targetMode: 'encyclopedia',
    artKey: 'star_50',
    evaluate: (save) => {
      const n = save.studiedWordIds.length;
      return { unlocked: n >= 50, progressText: n >= 50 ? '50語達成！' : `あと${50 - n}語`, current: Math.min(50, n), target: 50 };
    },
  },
  {
    id: 'words_100',
    category: 'learning',
    title: '100語の大台！',
    hint: '英単語を100語おぼえよう',
    comment: 'ついに100語突破！すごい努力だね、きらめく金メダルをおくるよ！',
    rarity: 3,
    shape: 'ribbon',
    bgColor: '#FFEDD5',
    bgColor2: '#FB923C',
    borderColor: '#EA580C',
    accentColor: '#9A3412',
    emblemText: '100',
    tiltDeg: -3,
    targetMode: 'encyclopedia',
    artKey: 'medal_100',
    evaluate: (save) => {
      const n = save.studiedWordIds.length;
      return { unlocked: n >= 100, progressText: n >= 100 ? '100語達成！' : `あと${100 - n}語`, current: Math.min(100, n), target: 100 };
    },
  },
  {
    id: 'words_300',
    category: 'learning',
    title: '英単語はかせ',
    hint: '英単語を300語おぼえよう',
    comment: '300語マスター！キミはもう立派な英単語はかせだよ！',
    rarity: 3,
    shape: 'hexagon',
    bgColor: '#EDE9FE',
    bgColor2: '#C4B5FD',
    borderColor: '#7C3AED',
    accentColor: '#5B21B6',
    emblemText: '300',
    tiltDeg: 2,
    targetMode: 'encyclopedia',
    artKey: 'grad_300',
    evaluate: (save) => {
      const n = save.studiedWordIds.length;
      return { unlocked: n >= 300, progressText: n >= 300 ? '300語達成！' : `あと${300 - n}語`, current: Math.min(300, n), target: 300 };
    },
  },
  {
    id: 'category_master',
    category: 'learning',
    title: 'カテゴリ制覇',
    hint: 'どれか1つのカテゴリをぜんぶおぼえよう',
    comment: 'ひとつのカテゴリをコンプリート！ぜんぶ覚えきったね！',
    rarity: 2,
    shape: 'scallop',
    bgColor: '#CCFBF1',
    bgColor2: '#2DD4BF',
    borderColor: '#0F766E',
    accentColor: '#115E59',
    tiltDeg: -1.5,
    targetMode: 'encyclopedia',
    artKey: 'wreath',
    evaluate: (save) => {
      const c = countCompletedCategories(save.studiedWordIds);
      return { unlocked: c >= 1, progressText: c >= 1 ? `${c}カテゴリ制覇` : 'あと1カテゴリ', current: Math.min(1, c), target: 1 };
    },
  },

  // ===== PAGE 3: STREAKS & RECORDS (7 stickers) =====
  {
    id: 'combo_5',
    category: 'records',
    title: '5コンボの星',
    hint: 'ミニゲームで5コンボを達成しよう',
    comment: '5れんぞく正解！リズムにのってどんどん答えられたね！',
    rarity: 1,
    shape: 'star',
    bgColor: '#FEF3C7',
    bgColor2: '#FDBA74',
    borderColor: '#EA580C',
    accentColor: '#C2410C',
    emblemText: '5',
    tiltDeg: -3,
    targetMode: 'karuta',
    artKey: 'combo_5',
    evaluate: (save) => {
      const best = getBestCombo(save);
      return { unlocked: best >= 5, progressText: best >= 5 ? `最大${best}コンボ` : `いま ${best}/5`, current: Math.min(5, best), target: 5 };
    },
  },
  {
    id: 'combo_10',
    category: 'records',
    title: '10コンボの稲妻',
    hint: 'ミニゲームで10コンボを達成しよう',
    comment: '10れんぞく正解！電光石火の集中力にびっくりだよ！',
    rarity: 3,
    shape: 'hexagon',
    bgColor: '#FEF9C3',
    bgColor2: '#FACC15',
    borderColor: '#CA8A04',
    accentColor: '#A16207',
    emblemText: '10',
    tiltDeg: 2.5,
    targetMode: 'timeattack',
    artKey: 'combo_10',
    evaluate: (save) => {
      const best = getBestCombo(save);
      return { unlocked: best >= 10, progressText: best >= 10 ? `最大${best}コンボ` : `いま ${best}/10`, current: Math.min(10, best), target: 10 };
    },
  },
  {
    id: 'perfect_1',
    category: 'records',
    title: 'ノーミスはなまる',
    hint: 'ミニゲームをノーミスで1かいクリアしよう',
    comment: '1もんもまちがえずにクリア！大きな赤いはなまるをあげるよ！',
    rarity: 2,
    shape: 'scallop',
    bgColor: '#FFE4E6',
    bgColor2: '#FDA4AF',
    borderColor: '#E11D48',
    accentColor: '#BE123C',
    tiltDeg: -2,
    targetMode: 'listening',
    artKey: 'hanamaru',
    evaluate: (save) => {
      const p = save.studyRecord.perfectClears || 0;
      return { unlocked: p >= 1, progressText: p >= 1 ? `${p}かい達成！` : 'あと1かい', current: Math.min(1, p), target: 1 };
    },
  },
  {
    id: 'perfect_3',
    category: 'records',
    title: 'パーフェクト3連',
    hint: 'ミニゲームをノーミスで3かいクリアしよう',
    comment: 'ノーミスを3かいも達成！バツグンの正確さだね！',
    rarity: 3,
    shape: 'shield',
    bgColor: '#E0F2FE',
    bgColor2: '#60A5FA',
    borderColor: '#2563EB',
    accentColor: '#1E40AF',
    tiltDeg: 3,
    targetMode: 'spell',
    artKey: 'diamond_3',
    evaluate: (save) => {
      const p = save.studyRecord.perfectClears || 0;
      return { unlocked: p >= 3, progressText: p >= 3 ? `${p}かい達成！` : `いま ${p}/3`, current: Math.min(3, p), target: 3 };
    },
  },
  {
    id: 'streak_3',
    category: 'records',
    title: '3日れんぞく',
    hint: 'デイリースタンプを3日れんぞくでゲットしよう',
    comment: '3日つづけて学習したね！いい習慣がついてきたよ！',
    rarity: 2,
    shape: 'circle',
    bgColor: '#FCE7F3',
    bgColor2: '#F9A8D4',
    borderColor: '#DB2777',
    accentColor: '#9D174D',
    tiltDeg: -2.5,
    artKey: 'sakura_3',
    evaluate: (save) => {
      const best = Math.max(save.dailyStamps.bestStreak, save.dailyStamps.currentStreak);
      return { unlocked: best >= 3, progressText: best >= 3 ? `${best}日れんぞく！` : `いま ${best}/3日`, current: Math.min(3, best), target: 3 };
    },
  },
  {
    id: 'streak_7',
    category: 'records',
    title: '7日れんぞく王',
    hint: 'デイリースタンプを7日れんぞくでゲットしよう',
    comment: '1しゅうかん毎日がんばったね！コツコツ続けるキミは最高だよ！',
    rarity: 3,
    shape: 'ribbon',
    bgColor: '#F3E8FF',
    bgColor2: '#F472B6',
    borderColor: '#A21CAF',
    accentColor: '#86198F',
    tiltDeg: 2,
    artKey: 'rainbow_7',
    evaluate: (save) => {
      const best = Math.max(save.dailyStamps.bestStreak, save.dailyStamps.currentStreak);
      return { unlocked: best >= 7, progressText: best >= 7 ? `${best}日れんぞく！` : `いま ${best}/7日`, current: Math.min(7, best), target: 7 };
    },
  },
  {
    id: 'study_10min',
    category: 'records',
    title: 'コツコツ10分',
    hint: 'ごうけい10ぷん以上べんきょうしよう',
    comment: '10ぷん以上しっかり学習できたね！集中力がすばらしいよ！',
    rarity: 2,
    shape: 'circle',
    bgColor: '#E0E7FF',
    bgColor2: '#818CF8',
    borderColor: '#4338CA',
    accentColor: '#312E81',
    tiltDeg: -1.5,
    targetMode: 'encyclopedia',
    artKey: 'clock_10',
    evaluate: (save) => {
      const sec = save.studyRecord.totalStudySeconds || 0;
      const mins = Math.floor(sec / 60);
      return {
        unlocked: sec >= 600,
        progressText: sec >= 600 ? `${mins}ふん達成！` : `あと${Math.max(1, 10 - mins)}ふん`,
        current: Math.min(600, sec),
        target: 600,
      };
    },
  },

  // ===== PAGE 4: SPECIAL (6 stickers) =====
  {
    id: 'timeattack_best',
    category: 'special',
    title: 'ハイスコア更新！',
    hint: 'タイムアタックでハイスコアを記録しよう',
    comment: 'タイムアタックで新記録をマーク！スピードと正確さが光るね！',
    rarity: 2,
    shape: 'ribbon',
    bgColor: '#FFE4E6',
    bgColor2: '#FB7185',
    borderColor: '#E11D48',
    accentColor: '#9F1239',
    tiltDeg: -2.5,
    targetMode: 'timeattack',
    artKey: 'rocket_best',
    evaluate: (save) => {
      const unlocked =
        (save.rewardStickers?.timeAttackNewBestCount || 0) >= 1 || save.timeAttackBestScore > 0;
      return {
        unlocked,
        progressText: unlocked ? `${save.timeAttackBestScore.toLocaleString()}てん` : 'タイムアタックに挑戦',
        current: unlocked ? 1 : 0,
        target: 1,
      };
    },
  },
  {
    id: 'timeattack_1000',
    category: 'special',
    title: '1000てん突破',
    hint: 'タイムアタックで1000てん以上をとろう',
    comment: '1000てんオーバーのスーパープレイ！ランキング上位もねらえるよ！',
    rarity: 3,
    shape: 'star',
    bgColor: '#FEF3C7',
    bgColor2: '#F59E0B',
    borderColor: '#B45309',
    accentColor: '#78350F',
    emblemText: '1000',
    tiltDeg: 2.5,
    targetMode: 'timeattack',
    artKey: 'trophy_1000',
    evaluate: (save) => {
      const best = save.timeAttackBestScore || 0;
      return {
        unlocked: best >= 1000,
        progressText: best >= 1000 ? `${best.toLocaleString()}てん！` : `いま ${best}てん`,
        current: Math.min(1000, best),
        target: 1000,
      };
    },
  },
  {
    id: 'karuta_10',
    category: 'special',
    title: 'かるた名人',
    hint: '英語かるたで10まい以上とろう',
    comment: '10まい以上ゲット！英語かるたの達人だね！',
    rarity: 2,
    shape: 'hexagon',
    bgColor: '#FFEDD5',
    bgColor2: '#FB923C',
    borderColor: '#C2410C',
    accentColor: '#9A3412',
    emblemText: '10',
    tiltDeg: -2,
    targetMode: 'karuta',
    artKey: 'fan_karuta',
    evaluate: (save) => {
      const best = save.karutaBestCards || 0;
      return {
        unlocked: best >= 10,
        progressText: best >= 10 ? `ベスト${best}まい` : `いま ${best}/10まい`,
        current: Math.min(10, best),
        target: 10,
      };
    },
  },
  {
    id: 'accuracy_80',
    category: 'special',
    title: 'せいかい名人',
    hint: '10もん以上といて正答率80%いじょうにしよう',
    comment: '正答率80%いじょう！しっかり理解して答えられている証拠だよ！',
    rarity: 2,
    shape: 'circle',
    bgColor: '#E0F2FE',
    bgColor2: '#38BDF8',
    borderColor: '#0369A1',
    accentColor: '#075985',
    tiltDeg: 2,
    targetMode: 'listening',
    artKey: 'target_80',
    evaluate: (save) => {
      const total = save.studyRecord.totalAnswers || 0;
      const acc = total > 0 ? Math.round((save.studyRecord.correctAnswers / total) * 100) : 0;
      const unlocked = total >= 10 && acc >= 80;
      return {
        unlocked,
        progressText: unlocked ? `正答率 ${acc}%！` : total < 10 ? `あと${10 - total}もん` : `いま ${acc}%`,
        current: unlocked ? 100 : Math.min(99, total < 10 ? total * 8 : acc),
        target: 100,
      };
    },
  },
  {
    id: 'games_10',
    category: 'special',
    title: 'チャレンジ10回',
    hint: 'ミニゲームを合計10かいクリアしよう',
    comment: '10かいもミニゲームをクリア！楽しみながら英語力がグングン伸びてるよ！',
    rarity: 2,
    shape: 'scallop',
    bgColor: '#FCE7F3',
    bgColor2: '#F472B6',
    borderColor: '#BE185D',
    accentColor: '#9D174D',
    tiltDeg: -3,
    targetMode: 'home',
    artKey: 'firework_10',
    evaluate: (save) => {
      const g = save.studyRecord.gamesCompleted || 0;
      return { unlocked: g >= 10, progressText: g >= 10 ? `${g}かいクリア！` : `いま ${g}/10かい`, current: Math.min(10, g), target: 10 };
    },
  },
  {
    id: 'sticker_half',
    category: 'special',
    title: 'シールコレクター',
    hint: 'ごほうびシールを14まい以上あつめよう',
    comment: 'ごほうび帳の半分以上があつまったよ！コンプリートをめざそう！',
    rarity: 3,
    shape: 'shield',
    bgColor: '#EDE9FE',
    bgColor2: '#A78BFA',
    borderColor: '#6D28D9',
    accentColor: '#4C1D95',
    tiltDeg: 1.5,
    artKey: 'chest_collector',
    evaluate: (save, unlockedCountSoFar) => {
      const baseCount =
        unlockedCountSoFar !== undefined
          ? unlockedCountSoFar
          : Object.keys(save.rewardStickers?.unlocked || {}).filter((id) => id !== 'sticker_half').length;
      const unlocked = baseCount >= 14;
      return {
        unlocked,
        progressText: unlocked ? `${baseCount}まい達成！` : `いま ${baseCount}/14まい`,
        current: Math.min(14, baseCount),
        target: 14,
      };
    },
  },
];

export function getStickerById(id: string): RewardStickerDef | undefined {
  return REWARD_STICKERS.find((s) => s.id === id);
}

export function getStickerCategoryMeta(id: StickerCategoryId): StickerCategoryMeta {
  return STICKER_CATEGORIES.find((c) => c.id === id) || STICKER_CATEGORIES[0];
}

function renderStickerShapePath(shape: StickerShape): string {
  switch (shape) {
    case 'star':
      return `<path d="M50 5 L61 27 L86 30 L68 47 L73 72 L50 60 L27 72 L32 47 L14 30 L39 27 Z" transform="translate(0 7) scale(1 1.04)"/>`;
    case 'scallop':
      return `<path d="M50 6 C57 6 61 11 67 13 C73 15 79 13 84 18 C89 23 87 29 89 35 C91 41 96 45 96 52 C96 59 91 63 89 69 C87 75 89 81 84 86 C79 91 73 89 67 91 C61 93 57 98 50 98 C43 98 39 93 33 91 C27 89 21 91 16 86 C11 81 13 75 11 69 C9 63 4 59 4 52 C4 45 9 41 11 35 C13 29 11 23 16 18 C21 13 27 15 33 13 C39 11 43 6 50 6 Z"/>`;
    case 'shield':
      return `<path d="M50 7 L86 19 V51 C86 73 69 87 50 95 C31 87 14 73 14 51 V19 Z"/>`;
    case 'ribbon':
      return `<path d="M50 7 A36 36 0 1 1 49.9 7 Z M33 73 L24 95 L38 89 L46 96 L48 76 Z M67 73 L76 95 L62 89 L54 96 L52 76 Z"/>`;
    case 'hexagon':
      return `<path d="M50 6 L88 26 V74 L50 94 L12 74 V26 Z"/>`;
    case 'circle':
    default:
      return `<circle cx="50" cy="50" r="42"/>`;
  }
}

function renderStickerEmblem(artKey: string, accent: string, emblemText?: string): string {
  switch (artKey) {
    case 'karuta':
      return `
        <rect x="26" y="28" width="26" height="34" rx="5" fill="#FFFDF9" stroke="${accent}" stroke-width="2.6" transform="rotate(-12 39 45)"/>
        <rect x="44" y="30" width="28" height="36" rx="5" fill="#FFFFFF" stroke="${accent}" stroke-width="2.8" transform="rotate(8 58 48)"/>
        <text x="58" y="53" text-anchor="middle" font-size="16" font-weight="800" fill="${accent}" font-family="VarelaRound, sans-serif" transform="rotate(8 58 48)">Aa</text>
        <path d="M31 24 L33 29 L38 30 L33 32 L31 37 L29 32 L24 30 L29 29 Z" fill="#FACC15" stroke="#B45309" stroke-width="1.2"/>
      `;
    case 'memory':
      return `
        <rect x="25" y="30" width="25" height="34" rx="5" fill="#FEF9C3" stroke="${accent}" stroke-width="2.5" transform="rotate(-10 37 47)"/>
        <text x="37" y="52" text-anchor="middle" font-size="14" font-weight="800" fill="${accent}" transform="rotate(-10 37 47)">EN</text>
        <rect x="49" y="31" width="25" height="34" rx="5" fill="#FFFFFF" stroke="${accent}" stroke-width="2.5" transform="rotate(10 61 48)"/>
        <text x="61" y="52" text-anchor="middle" font-size="14" font-weight="800" fill="#EA580C" transform="rotate(10 61 48)">あ</text>
        <circle cx="50" cy="24" r="4.5" fill="#FDE047" stroke="#B45309" stroke-width="1.4"/>
      `;
    case 'spell':
      return `
        <rect x="24" y="38" width="16" height="18" rx="4" fill="#FFFFFF" stroke="${accent}" stroke-width="2.4"/>
        <rect x="42" y="33" width="16" height="18" rx="4" fill="#FEF08A" stroke="${accent}" stroke-width="2.4"/>
        <rect x="60" y="38" width="16" height="18" rx="4" fill="#FFFFFF" stroke="${accent}" stroke-width="2.4"/>
        <text x="32" y="51" text-anchor="middle" font-size="12" font-weight="800" fill="${accent}">A</text>
        <text x="50" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">B</text>
        <text x="68" y="51" text-anchor="middle" font-size="12" font-weight="800" fill="${accent}">C</text>
        <line x1="24" y1="64" x2="76" y2="64" stroke="#E05252" stroke-width="2.4" stroke-linecap="round"/>
      `;
    case 'wordpuzzle':
      return `
        <rect x="24" y="30" width="20" height="20" rx="5" fill="#FFFFFF" stroke="${accent}" stroke-width="2.4" transform="rotate(-8 34 40)"/>
        <text x="34" y="45" text-anchor="middle" font-size="13" font-weight="800" fill="${accent}" transform="rotate(-8 34 40)">W</text>
        <rect x="54" y="28" width="20" height="20" rx="5" fill="#FEF08A" stroke="${accent}" stroke-width="2.4" transform="rotate(8 64 38)"/>
        <text x="64" y="43" text-anchor="middle" font-size="13" font-weight="800" fill="#B45309" transform="rotate(8 64 38)">O</text>
        <rect x="30" y="53" width="20" height="20" rx="5" fill="#BBF7D0" stroke="${accent}" stroke-width="2.4" transform="rotate(5 40 63)"/>
        <text x="40" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="${accent}" transform="rotate(5 40 63)">R</text>
        <rect x="52" y="53" width="20" height="20" rx="5" fill="#FFFFFF" stroke="${accent}" stroke-width="2.4" transform="rotate(-5 62 63)"/>
        <text x="62" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="${accent}" transform="rotate(-5 62 63)">D</text>
      `;
    case 'writing':
      return `
        <rect x="25" y="28" width="44" height="40" rx="6" fill="#FFFFFF" stroke="${accent}" stroke-width="2.4"/>
        <line x1="30" y1="40" x2="64" y2="40" stroke="#CBD5E1" stroke-width="1.6"/>
        <line x1="30" y1="50" x2="64" y2="50" stroke="#E05252" stroke-width="2"/>
        <line x1="30" y1="58" x2="64" y2="58" stroke="#CBD5E1" stroke-width="1.6"/>
        <path d="M55 54 L73 30 L80 35 L62 59 L53 61 Z" fill="#FACC15" stroke="#854D0E" stroke-width="2" stroke-linejoin="round"/>
        <path d="M71 33 L78 38" stroke="#EF4444" stroke-width="3"/>
      `;
    case 'listening':
      return `
        <path d="M30 52 V45 A20 20 0 0 1 70 45 V52" fill="none" stroke="${accent}" stroke-width="5.5" stroke-linecap="round"/>
        <rect x="24" y="47" width="11" height="19" rx="5" fill="#FFFFFF" stroke="${accent}" stroke-width="2.6"/>
        <rect x="65" y="47" width="11" height="19" rx="5" fill="#FFFFFF" stroke="${accent}" stroke-width="2.6"/>
        <path d="M47 56 V40 L58 37 V51" fill="none" stroke="#F59E0B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="44" cy="57" r="4" fill="#F59E0B"/>
        <circle cx="55" cy="52" r="4" fill="#F59E0B"/>
      `;
    case 'timeattack':
      return `
        <circle cx="50" cy="53" r="21" fill="#FFFFFF" stroke="${accent}" stroke-width="3"/>
        <rect x="44" y="25" width="12" height="5" rx="2.5" fill="${accent}"/>
        <line x1="50" y1="53" x2="50" y2="40" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
        <line x1="50" y1="53" x2="60" y2="57" stroke="#EA580C" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M68 25 L61 36 H68 L62 46" fill="none" stroke="#FACC15" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      `;
    case 'flashcard':
      return `
        <rect x="27" y="34" width="42" height="32" rx="6" fill="#E9D5FF" stroke="${accent}" stroke-width="2.4" transform="rotate(-7 48 50)"/>
        <rect x="31" y="32" width="42" height="32" rx="6" fill="#FFFFFF" stroke="${accent}" stroke-width="2.6" transform="rotate(4 52 48)"/>
        <circle cx="52" cy="48" r="10" fill="#FEF08A" stroke="#D97706" stroke-width="2"/>
        <path d="M47 48 L51 52 L58 44" fill="none" stroke="#15803D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      `;
    case 'crown_game':
      return `
        <path d="M25 62 L29 36 L41 47 L50 29 L59 47 L71 36 L75 62 Z" fill="#FACC15" stroke="#B45309" stroke-width="2.8" stroke-linejoin="round"/>
        <rect x="25" y="61" width="50" height="8" rx="3.5" fill="#F59E0B" stroke="#B45309" stroke-width="2.2"/>
        <circle cx="50" cy="49" r="4" fill="#EF4444"/>
        <circle cx="37" cy="53" r="3" fill="#3B82F6"/>
        <circle cx="63" cy="53" r="3" fill="#10B981"/>
      `;
    case 'sprout':
      return `
        <path d="M50 70 V42" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>
        <path d="M50 47 C36 47 28 36 30 27 C42 27 50 35 50 47 Z" fill="#4ADE80" stroke="#15803D" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M50 43 C64 43 72 32 70 23 C58 23 50 31 50 43 Z" fill="#22C55E" stroke="#15803D" stroke-width="2.4" stroke-linejoin="round"/>
        <ellipse cx="50" cy="71" rx="16" ry="5" fill="#A16207"/>
      `;
    case 'apple_10':
      return `
        <path d="M50 31 C40 25 27 33 28 49 C29 63 39 73 50 71 C61 73 71 63 72 49 C73 33 60 25 50 31 Z" fill="#EF4444" stroke="#991B1B" stroke-width="2.6"/>
        <path d="M50 31 C52 24 57 20 62 21" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
        <path d="M53 27 C58 22 66 23 65 29 C60 31 55 30 53 27 Z" fill="#22C55E" stroke="#15803D" stroke-width="1.6"/>
        <text x="50" y="57" text-anchor="middle" font-size="18" font-weight="900" fill="#FFFFFF" font-family="SpaceMono, monospace">${emblemText || '10'}</text>
      `;
    case 'book_30':
      return `
        <path d="M26 32 C34 29 44 31 50 36 C56 31 66 29 74 32 V65 C66 62 56 64 50 68 C44 64 34 62 26 65 Z" fill="#FFFFFF" stroke="${accent}" stroke-width="2.8" stroke-linejoin="round"/>
        <line x1="50" y1="36" x2="50" y2="68" stroke="${accent}" stroke-width="2.2"/>
        <text x="50" y="56" text-anchor="middle" font-size="17" font-weight="900" fill="${accent}" font-family="SpaceMono, monospace">${emblemText || '30'}</text>
      `;
    case 'star_50':
      return `
        <polygon points="50,24 57,41 75,43 61,55 65,73 50,64 35,73 39,55 25,43 43,41" fill="#FFFBEB" stroke="${accent}" stroke-width="2.6" stroke-linejoin="round"/>
        <text x="50" y="58" text-anchor="middle" font-size="16" font-weight="900" fill="${accent}" font-family="SpaceMono, monospace">${emblemText || '50'}</text>
      `;
    case 'medal_100':
      return `
        <circle cx="50" cy="46" r="22" fill="#FEF08A" stroke="#B45309" stroke-width="3"/>
        <circle cx="50" cy="46" r="16" fill="#FACC15" stroke="#D97706" stroke-width="1.8"/>
        <text x="50" y="52" text-anchor="middle" font-size="15" font-weight="900" fill="#7C2D12" font-family="SpaceMono, monospace">${emblemText || '100'}</text>
      `;
    case 'grad_300':
      return `
        <polygon points="50,26 78,39 50,51 22,39" fill="#4C1D95" stroke="#2E1065" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M34 45 V57 C34 62 66 62 66 57 V45" fill="#6D28D9" stroke="#2E1065" stroke-width="2.2"/>
        <line x1="74" y1="41" x2="74" y2="57" stroke="#FACC15" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="74" cy="59" r="3" fill="#FACC15"/>
        <text x="50" y="75" text-anchor="middle" font-size="14" font-weight="900" fill="${accent}" font-family="SpaceMono, monospace">${emblemText || '300'}</text>
      `;
    case 'wreath':
      return `
        <circle cx="50" cy="50" r="21" fill="none" stroke="#10B981" stroke-width="6" stroke-dasharray="6 4"/>
        <path d="M40 40 H60 L57 55 C56 60 53 63 50 63 C47 63 44 60 43 55 Z" fill="#FACC15" stroke="#B45309" stroke-width="2.2"/>
        <rect x="45" y="63" width="10" height="6" rx="2" fill="#B45309"/>
      `;
    case 'combo_5':
      return `
        <path d="M50 22 C60 32 68 42 66 55 C64 66 57 72 50 72 C43 72 36 66 34 55 C32 43 40 33 50 22 Z" fill="#FB923C" stroke="#C2410C" stroke-width="2.6"/>
        <path d="M50 36 C56 43 59 50 58 58 C56 64 53 67 50 67 C47 67 44 64 42 58 C41 50 44 43 50 36 Z" fill="#FEF08A"/>
        <text x="50" y="60" text-anchor="middle" font-size="19" font-weight="900" fill="#9A3412" font-family="SpaceMono, monospace">5</text>
      `;
    case 'combo_10':
      return `
        <polygon points="56,21 33,52 48,52 42,78 68,45 53,45" fill="#FFFBEB" stroke="#B45309" stroke-width="2.8" stroke-linejoin="round"/>
        <text x="50" y="57" text-anchor="middle" font-size="15" font-weight="900" fill="#9A3412" font-family="SpaceMono, monospace">10</text>
      `;
    case 'hanamaru':
      return `
        <path d="M50 26 C55 21 63 24 63 31 C70 31 74 39 69 45 C74 51 70 59 63 59 C63 66 55 70 50 65 C45 70 37 66 37 59 C30 59 26 51 31 45 C26 39 30 31 37 31 C37 24 45 21 50 26 Z" fill="#FFFFFF" stroke="#E11D48" stroke-width="3.2"/>
        <circle cx="50" cy="46" r="12" fill="none" stroke="#E11D48" stroke-width="3"/>
        <circle cx="50" cy="46" r="6" fill="none" stroke="#FB7185" stroke-width="2.5"/>
        <text x="50" y="79" text-anchor="middle" font-size="11" font-weight="900" fill="#BE123C">PERFECT</text>
      `;
    case 'diamond_3':
      return `
        <polygon points="50,24 69,43 50,70 31,43" fill="#FFFFFF" stroke="${accent}" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="50,24 60,43 50,70 40,43" fill="#BFDBFE"/>
        <line x1="31" y1="43" x2="69" y2="43" stroke="${accent}" stroke-width="2"/>
        <text x="50" y="54" text-anchor="middle" font-size="13" font-weight="900" fill="${accent}">×3</text>
      `;
    case 'sakura_3':
      return `
        <g fill="#FFFFFF" stroke="#DB2777" stroke-width="2.2">
          <ellipse cx="50" cy="33" rx="8" ry="12"/>
          <ellipse cx="64" cy="44" rx="8" ry="12" transform="rotate(72 64 44)"/>
          <ellipse cx="59" cy="61" rx="8" ry="12" transform="rotate(144 59 61)"/>
          <ellipse cx="41" cy="61" rx="8" ry="12" transform="rotate(216 41 61)"/>
          <ellipse cx="36" cy="44" rx="8" ry="12" transform="rotate(288 36 44)"/>
        </g>
        <circle cx="50" cy="49" r="9" fill="#FDE047" stroke="#DB2777" stroke-width="2"/>
        <text x="50" y="54" text-anchor="middle" font-size="12" font-weight="900" fill="#9D174D">3</text>
      `;
    case 'rainbow_7':
      return `
        <path d="M24 58 A26 26 0 0 1 76 58" fill="none" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/>
        <path d="M30 58 A20 20 0 0 1 70 58" fill="none" stroke="#FACC15" stroke-width="5" stroke-linecap="round"/>
        <path d="M36 58 A14 14 0 0 1 64 58" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
        <text x="50" y="65" text-anchor="middle" font-size="16" font-weight="900" fill="${accent}" font-family="SpaceMono, monospace">7DAYS</text>
      `;
    case 'clock_10':
      return `
        <circle cx="50" cy="52" r="20" fill="#FFFFFF" stroke="${accent}" stroke-width="3"/>
        <circle cx="34" cy="34" r="6" fill="#FACC15" stroke="${accent}" stroke-width="2.2"/>
        <circle cx="66" cy="34" r="6" fill="#FACC15" stroke="${accent}" stroke-width="2.2"/>
        <line x1="50" y1="52" x2="50" y2="40" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
        <line x1="50" y1="52" x2="60" y2="52" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
        <circle cx="50" cy="52" r="3" fill="${accent}"/>
      `;
    case 'rocket_best':
      return `
        <path d="M50 22 C60 30 63 45 61 60 H39 C37 45 40 30 50 22 Z" fill="#FFFFFF" stroke="${accent}" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="50" cy="43" r="6" fill="#38BDF8" stroke="${accent}" stroke-width="2"/>
        <path d="M39 52 L29 61 L39 61 Z" fill="#F59E0B" stroke="${accent}" stroke-width="2"/>
        <path d="M61 52 L71 61 L61 61 Z" fill="#F59E0B" stroke="${accent}" stroke-width="2"/>
        <path d="M44 62 L50 74 L56 62 Z" fill="#FACC15" stroke="#EA580C" stroke-width="1.8"/>
      `;
    case 'trophy_1000':
      return `
        <path d="M34 32 H66 L62 52 C61 59 56 63 50 63 C44 63 39 59 38 52 Z" fill="#FFFBEB" stroke="#B45309" stroke-width="2.6"/>
        <path d="M34 36 C25 36 25 49 36 50" fill="none" stroke="#B45309" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M66 36 C75 36 75 49 64 50" fill="none" stroke="#B45309" stroke-width="3.2" stroke-linecap="round"/>
        <rect x="46" y="62" width="8" height="7" fill="#B45309"/>
        <rect x="38" y="68" width="24" height="6" rx="2.5" fill="#78350F"/>
        <text x="50" y="50" text-anchor="middle" font-size="11" font-weight="900" fill="#B45309">1000</text>
      `;
    case 'fan_karuta':
      return `
        <path d="M50 68 L24 44 C32 30 68 30 76 44 Z" fill="#FFFFFF" stroke="${accent}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M50 68 L36 35 M50 68 L50 32 M50 68 L64 35" stroke="#F59E0B" stroke-width="2"/>
        <circle cx="50" cy="48" r="8" fill="#EF4444"/>
        <text x="50" y="52" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">10</text>
      `;
    case 'target_80':
      return `
        <circle cx="50" cy="50" r="22" fill="#FFFFFF" stroke="#EF4444" stroke-width="3.5"/>
        <circle cx="50" cy="50" r="14" fill="#FEE2E2" stroke="#EF4444" stroke-width="3"/>
        <circle cx="50" cy="50" r="6" fill="#EF4444"/>
        <line x1="68" y1="30" x2="52" y2="48" stroke="#1E3A8A" stroke-width="3" stroke-linecap="round"/>
        <polygon points="65,27 72,26 71,33" fill="#FACC15" stroke="#1E3A8A" stroke-width="1.4"/>
      `;
    case 'firework_10':
      return `
        <g stroke-linecap="round" stroke-width="3.4">
          <line x1="50" y1="50" x2="50" y2="25" stroke="#EF4444"/>
          <line x1="50" y1="50" x2="70" y2="33" stroke="#F59E0B"/>
          <line x1="50" y1="50" x2="74" y2="55" stroke="#10B981"/>
          <line x1="50" y1="50" x2="62" y2="73" stroke="#3B82F6"/>
          <line x1="50" y1="50" x2="38" y2="73" stroke="#8B5CF6"/>
          <line x1="50" y1="50" x2="26" y2="55" stroke="#EC4899"/>
          <line x1="50" y1="50" x2="30" y2="33" stroke="#FACC15"/>
        </g>
        <circle cx="50" cy="50" r="9" fill="#FFFFFF" stroke="${accent}" stroke-width="2.4"/>
        <text x="50" y="54" text-anchor="middle" font-size="11" font-weight="900" fill="${accent}">10</text>
      `;
    case 'chest_collector':
    default:
      return `
        <rect x="27" y="42" width="46" height="27" rx="5" fill="#F59E0B" stroke="#78350F" stroke-width="2.6"/>
        <path d="M25 43 C25 32 34 27 50 27 C66 27 75 32 75 43 Z" fill="#FBBF24" stroke="#78350F" stroke-width="2.6"/>
        <rect x="45" y="42" width="10" height="12" rx="2.5" fill="#FEF08A" stroke="#78350F" stroke-width="2"/>
        <path d="M36 22 L38 26 L42 27 L38 29 L36 33 L34 29 L30 27 L34 26 Z" fill="#FFFFFF"/>
        <path d="M67 21 L68.5 24 L72 25 L68.5 26.5 L67 30 L65.5 26.5 L62 25 L65.5 24 Z" fill="#FEF08A"/>
      `;
  }
}

/**
 * Renders a glossy die-cut vinyl sticker SVG (or dashed silhouette when locked).
 */
export function renderStickerSvg(
  sticker: RewardStickerDef,
  unlocked: boolean,
  sizePx = 88
): string {
  const gradId = `stk_g_${sticker.id}`;
  const shineId = `stk_s_${sticker.id}`;
  const shapeMarkup = renderStickerShapePath(sticker.shape);

  if (!unlocked) {
    return `
      <svg class="reward-sticker-svg is-silhouette" viewBox="0 0 100 100" width="${sizePx}" height="${sizePx}" aria-hidden="true">
        <g fill="rgba(148, 163, 184, 0.14)" stroke="rgba(100, 116, 139, 0.48)" stroke-width="3" stroke-dasharray="6 5">
          ${shapeMarkup}
        </g>
        <text x="50" y="59" text-anchor="middle" font-size="28" font-weight="800" fill="rgba(100, 116, 139, 0.45)" font-family="VarelaRound, sans-serif">?</text>
      </svg>
    `;
  }

  return `
    <svg class="reward-sticker-svg is-unlocked" viewBox="0 0 100 100" width="${sizePx}" height="${sizePx}" aria-hidden="true">
      <defs>
        <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${sticker.bgColor}"/>
          <stop offset="100%" stop-color="${sticker.bgColor2}"/>
        </linearGradient>
        <linearGradient id="${shineId}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <!-- White die-cut vinyl sticker outline -->
      <g fill="#FFFFFF" stroke="#FFFFFF" stroke-width="8" stroke-linejoin="round">
        ${shapeMarkup}
      </g>
      <!-- Main colored sticker body -->
      <g fill="url(#${gradId})" stroke="${sticker.borderColor}" stroke-width="3" stroke-linejoin="round">
        ${shapeMarkup}
      </g>
      <!-- Glossy top highlight -->
      <ellipse cx="47" cy="28" rx="24" ry="11" fill="url(#${shineId})"/>
      <!-- Center illustration emblem -->
      ${renderStickerEmblem(sticker.artKey, sticker.accentColor, sticker.emblemText)}
      <!-- Rare sparkle accents -->
      ${
        sticker.rarity >= 2
          ? `<path d="M18 22 L20 26 L24 27.5 L20 29 L18 33 L16 29 L12 27.5 L16 26 Z" fill="#FFFFFF" opacity="0.9"/>`
          : ''
      }
      ${
        sticker.rarity >= 3
          ? `<path d="M83 18 L85 22 L89 23.5 L85 25 L83 29 L81 25 L77 23.5 L81 22 Z" fill="#FEF08A" stroke="#CA8A04" stroke-width="0.8"/>`
          : ''
      }
    </svg>
  `;
}
