import { loadState, saveState, registerAutoSave } from './platform';
import {
  DailyStampData,
  FourLineMode,
  RewardStickerData,
  SaveData,
  StickerUnlockRecord,
  StudyActivityMode,
  StudyRecordData,
  ThemeId,
  MasteryLevel,
  WordProgress,
  WordSkill,
  TimeAttackRecord,
} from './types';
import { REWARD_STICKERS } from './data/stickers';

const SAVE_KEY = 'ewc_progress_v1';
const LOCAL_RANKING_KEY = 'ewc_time_attack_ranking_v1';
const LOCAL_STAMP_KEY = 'ewc_daily_stamps_v1';
const LOCAL_STUDY_RECORD_KEY = 'ewc_study_record_v1';
const LOCAL_STICKER_KEY = 'ewc_reward_stickers_v1';
const LOCAL_WORD_PROGRESS_KEY = 'ewc_word_progress_v1';
export const MAX_RANKING_ENTRIES = 10;

export const STUDY_ACTIVITY_MODES: StudyActivityMode[] = [
  'lesson',
  'encyclopedia',
  'flashcard',
  'listening',
  'karuta',
  'timeattack',
  'memory',
  'spell',
  'wordpuzzle',
  'writing',
];

function createEmptyModeMap(): Record<StudyActivityMode, number> {
  return {
    lesson: 0,
    encyclopedia: 0,
    flashcard: 0,
    listening: 0,
    karuta: 0,
    timeattack: 0,
    memory: 0,
    spell: 0,
    wordpuzzle: 0,
    writing: 0,
  };
}

export const DEFAULT_STUDY_RECORD: StudyRecordData = {
  totalStudySeconds: 0,
  modeStudySeconds: createEmptyModeMap(),
  totalAnswers: 0,
  correctAnswers: 0,
  perfectClears: 0,
  gamesCompleted: 0,
  modeClears: createEmptyModeMap(),
};

const VALID_THEMES: ThemeId[] = ['classic', 'sakura', 'pastel', 'space'];
const YMD_RE = /^\d{4}-\d{2}-\d{2}$/;
const ONE_DAY_MS = 86_400_000;

export const STAMP_MILESTONE_THEMES: { day: number; theme: ThemeId }[] = [
  { day: 3, theme: 'sakura' },
  { day: 5, theme: 'pastel' },
  { day: 7, theme: 'space' },
];

export const DEFAULT_DAILY_STAMPS: DailyStampData = {
  stampedDates: [],
  totalStamps: 0,
  currentStreak: 0,
  bestStreak: 0,
  lastStampDate: null,
  claimedMilestones: [],
  unlockedThemes: ['classic'],
  activeTheme: 'classic',
};

export const DEFAULT_REWARD_STICKERS: RewardStickerData = {
  unlocked: {},
  bestCombo: 0,
  timeAttackNewBestCount: 0,
  unseenIds: [],
};

export const DEFAULT_SAVE: SaveData = {
  schemaVersion: 4,
  karutaBestScore: 0,
  karutaBestCards: 0,
  karutaCpuWins: 0,
  karutaSurvivalBestScore: 0,
  karutaSurvivalBestCards: 0,
  timeAttackBestScore: 0,
  timeAttackRanking: [],
  memoryBestTurns4: null,
  memoryBestTurns6: null,
  spellBestStreak: 0,
  wordPuzzleBestScore: 0,
  wordPuzzleBestStreak: 0,
  listeningBestScore: 0,
  flashcardBestKnown: 0,
  lessonCompletedCount: 0,
  lessonTotalXp: 0,
  lessonBestCombo: 0,
  studiedWordIds: [],
  wordProgress: {},
  muted: false,
  bgmEnabled: true,
  preferredFourLineMode: 'answer',
  dailyStamps: {
    ...DEFAULT_DAILY_STAMPS,
    stampedDates: [],
    claimedMilestones: [],
    unlockedThemes: ['classic'],
  },
  studyRecord: {
    ...DEFAULT_STUDY_RECORD,
    modeStudySeconds: createEmptyModeMap(),
    modeClears: createEmptyModeMap(),
  },
  rewardStickers: {
    unlocked: {},
    bestCombo: 0,
    timeAttackNewBestCount: 0,
    unseenIds: [],
  },
};

export function getLocalDateString(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseYmdUtc(ymd: string): number {
  if (!YMD_RE.test(ymd)) return NaN;
  const [y, m, d] = ymd.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

function computeStreaks(sortedDates: string[], todayStr: string): { current: number; best: number } {
  if (sortedDates.length === 0) return { current: 0, best: 0 };

  let best = 1;
  let run = 1;
  for (let i = 1; i < sortedDates.length; i++) {
    const prevMs = parseYmdUtc(sortedDates[i - 1]);
    const currMs = parseYmdUtc(sortedDates[i]);
    if (currMs - prevMs === ONE_DAY_MS) {
      run += 1;
      if (run > best) best = run;
    } else if (currMs > prevMs) {
      run = 1;
    }
  }

  const todayMs = parseYmdUtc(todayStr);
  const lastMs = parseYmdUtc(sortedDates[sortedDates.length - 1]);
  if (!Number.isFinite(todayMs) || !Number.isFinite(lastMs) || todayMs - lastMs > ONE_DAY_MS) {
    return { current: 0, best };
  }

  let current = 1;
  for (let i = sortedDates.length - 1; i > 0; i--) {
    const currMs = parseYmdUtc(sortedDates[i]);
    const prevMs = parseYmdUtc(sortedDates[i - 1]);
    if (currMs - prevMs === ONE_DAY_MS) {
      current += 1;
    } else {
      break;
    }
  }
  return { current, best: Math.max(best, current) };
}

function cloneDefaultStamps(): DailyStampData {
  return {
    ...DEFAULT_DAILY_STAMPS,
    stampedDates: [],
    claimedMilestones: [],
    unlockedThemes: ['classic'],
  };
}

function cloneDefaultStudyRecord(): StudyRecordData {
  return {
    totalStudySeconds: 0,
    modeStudySeconds: createEmptyModeMap(),
    totalAnswers: 0,
    correctAnswers: 0,
    perfectClears: 0,
    gamesCompleted: 0,
    modeClears: createEmptyModeMap(),
  };
}

function cloneDefaultRewardStickers(): RewardStickerData {
  return {
    unlocked: {},
    bestCombo: 0,
    timeAttackNewBestCount: 0,
    unseenIds: [],
  };
}

function cloneDefaultSave(): SaveData {
  return {
    ...DEFAULT_SAVE,
    timeAttackRanking: [],
    studiedWordIds: [...DEFAULT_SAVE.studiedWordIds],
    wordProgress: {},
    dailyStamps: cloneDefaultStamps(),
    studyRecord: cloneDefaultStudyRecord(),
    rewardStickers: cloneDefaultRewardStickers(),
  };
}

const VALID_STICKER_IDS = new Set(REWARD_STICKERS.map((s) => s.id));

function sanitizeRewardStickers(raw: unknown): RewardStickerData {
  if (!raw || typeof raw !== 'object') {
    return cloneDefaultRewardStickers();
  }
  const obj = raw as Partial<RewardStickerData>;
  const unlocked: Record<string, StickerUnlockRecord> = {};
  if (obj.unlocked && typeof obj.unlocked === 'object') {
    for (const [id, rec] of Object.entries(obj.unlocked)) {
      if (!VALID_STICKER_IDS.has(id) || !rec || typeof rec !== 'object') continue;
      const r = rec as Partial<StickerUnlockRecord>;
      const ts = Number.isFinite(r.timestamp) ? Number(r.timestamp) : Date.now();
      const dateStr =
        typeof r.unlockedAt === 'string' && r.unlockedAt.length > 0
          ? r.unlockedAt.slice(0, 20)
          : formatDateJa(new Date(ts));
      unlocked[id] = { unlockedAt: dateStr, timestamp: ts };
    }
  }
  const unseenIds = Array.isArray(obj.unseenIds)
    ? Array.from(
        new Set(obj.unseenIds.filter((id): id is string => typeof id === 'string' && Boolean(unlocked[id])))
      )
    : [];
  return {
    unlocked,
    bestCombo: Number.isFinite(obj.bestCombo) ? Math.max(0, Math.round(Number(obj.bestCombo))) : 0,
    timeAttackNewBestCount: Number.isFinite(obj.timeAttackNewBestCount)
      ? Math.max(0, Math.round(Number(obj.timeAttackNewBestCount)))
      : 0,
    unseenIds,
  };
}

function mergeRewardStickers(a: RewardStickerData, b: RewardStickerData): RewardStickerData {
  const unlocked: Record<string, StickerUnlockRecord> = { ...a.unlocked };
  for (const [id, rec] of Object.entries(b.unlocked)) {
    if (!unlocked[id] || rec.timestamp < unlocked[id].timestamp) {
      unlocked[id] = rec;
    }
  }
  const unseenSet = new Set<string>([
    ...a.unseenIds.filter((id) => Boolean(unlocked[id])),
    ...b.unseenIds.filter((id) => Boolean(unlocked[id])),
  ]);
  return {
    unlocked,
    bestCombo: Math.max(a.bestCombo, b.bestCombo),
    timeAttackNewBestCount: Math.max(a.timeAttackNewBestCount, b.timeAttackNewBestCount),
    unseenIds: Array.from(unseenSet),
  };
}

function readLocalRewardStickers(): RewardStickerData {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return cloneDefaultRewardStickers();
    const raw = window.localStorage.getItem(LOCAL_STICKER_KEY);
    if (!raw) return cloneDefaultRewardStickers();
    return sanitizeRewardStickers(JSON.parse(raw));
  } catch {
    return cloneDefaultRewardStickers();
  }
}

function writeLocalRewardStickers(data: RewardStickerData): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(LOCAL_STICKER_KEY, JSON.stringify(data));
  } catch {
    // Ignore SecurityError / QuotaExceededError in sandboxed iframes or Safari private mode
  }
}

function sanitizeModeMap(raw: unknown): Record<StudyActivityMode, number> {
  const result = createEmptyModeMap();
  if (!raw || typeof raw !== 'object') return result;
  const obj = raw as Partial<Record<StudyActivityMode, unknown>>;
  for (const m of STUDY_ACTIVITY_MODES) {
    const val = obj[m];
    result[m] = Number.isFinite(val) ? Math.max(0, Math.round(Number(val))) : 0;
  }
  return result;
}

function sanitizeStudyRecord(raw: unknown): StudyRecordData {
  if (!raw || typeof raw !== 'object') {
    return cloneDefaultStudyRecord();
  }
  const obj = raw as Partial<StudyRecordData>;
  const modeStudySeconds = sanitizeModeMap(obj.modeStudySeconds);
  const modeSum = STUDY_ACTIVITY_MODES.reduce((acc, m) => acc + modeStudySeconds[m], 0);
  const totalStudySeconds = Math.max(
    modeSum,
    Number.isFinite(obj.totalStudySeconds) ? Math.max(0, Math.round(Number(obj.totalStudySeconds))) : 0
  );
  const totalAnswers = Number.isFinite(obj.totalAnswers)
    ? Math.max(0, Math.round(Number(obj.totalAnswers)))
    : 0;
  const correctAnswers = Math.min(
    totalAnswers,
    Number.isFinite(obj.correctAnswers) ? Math.max(0, Math.round(Number(obj.correctAnswers))) : 0
  );
  const modeClears = sanitizeModeMap(obj.modeClears);
  const clearSum = STUDY_ACTIVITY_MODES.reduce((acc, m) => acc + modeClears[m], 0);
  const gamesCompleted = Math.max(
    clearSum,
    Number.isFinite(obj.gamesCompleted) ? Math.max(0, Math.round(Number(obj.gamesCompleted))) : 0
  );
  const perfectClears = Number.isFinite(obj.perfectClears)
    ? Math.max(0, Math.round(Number(obj.perfectClears)))
    : 0;

  return {
    totalStudySeconds,
    modeStudySeconds,
    totalAnswers,
    correctAnswers,
    perfectClears,
    gamesCompleted,
    modeClears,
  };
}

function mergeStudyRecords(a: StudyRecordData, b: StudyRecordData): StudyRecordData {
  const modeStudySeconds = createEmptyModeMap();
  const modeClears = createEmptyModeMap();
  for (const m of STUDY_ACTIVITY_MODES) {
    modeStudySeconds[m] = Math.max(a.modeStudySeconds[m], b.modeStudySeconds[m]);
    modeClears[m] = Math.max(a.modeClears[m], b.modeClears[m]);
  }
  const modeSum = STUDY_ACTIVITY_MODES.reduce((acc, m) => acc + modeStudySeconds[m], 0);
  const clearSum = STUDY_ACTIVITY_MODES.reduce((acc, m) => acc + modeClears[m], 0);
  const totalAnswers = Math.max(a.totalAnswers, b.totalAnswers);
  const correctAnswers = Math.min(totalAnswers, Math.max(a.correctAnswers, b.correctAnswers));
  return {
    totalStudySeconds: Math.max(a.totalStudySeconds, b.totalStudySeconds, modeSum),
    modeStudySeconds,
    totalAnswers,
    correctAnswers,
    perfectClears: Math.max(a.perfectClears, b.perfectClears),
    gamesCompleted: Math.max(a.gamesCompleted, b.gamesCompleted, clearSum),
    modeClears,
  };
}

function readLocalStudyRecord(): StudyRecordData {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return cloneDefaultStudyRecord();
    const raw = window.localStorage.getItem(LOCAL_STUDY_RECORD_KEY);
    if (!raw) return cloneDefaultStudyRecord();
    return sanitizeStudyRecord(JSON.parse(raw));
  } catch {
    return cloneDefaultStudyRecord();
  }
}

function writeLocalStudyRecord(data: StudyRecordData): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(LOCAL_STUDY_RECORD_KEY, JSON.stringify(data));
  } catch {
    // Ignore SecurityError / QuotaExceededError in sandboxed iframes or Safari private mode
  }
}

function sanitizeDailyStamps(raw: unknown): DailyStampData {
  if (!raw || typeof raw !== 'object') {
    return cloneDefaultStamps();
  }
  const obj = raw as Partial<DailyStampData>;
  const dateSet = new Set<string>();
  if (Array.isArray(obj.stampedDates)) {
    for (const d of obj.stampedDates) {
      if (typeof d === 'string' && YMD_RE.test(d)) {
        dateSet.add(d);
      }
    }
  }
  if (typeof obj.lastStampDate === 'string' && YMD_RE.test(obj.lastStampDate)) {
    dateSet.add(obj.lastStampDate);
  }
  const stampedDates = Array.from(dateSet).sort().slice(-365);
  const totalStamps = Math.max(
    stampedDates.length,
    Number.isFinite(obj.totalStamps) ? Math.max(0, Math.round(Number(obj.totalStamps))) : 0
  );

  const todayStr = getLocalDateString();
  const streaks = computeStreaks(stampedDates, todayStr);
  const bestStreak = Math.max(
    streaks.best,
    Number.isFinite(obj.bestStreak) ? Math.max(0, Math.round(Number(obj.bestStreak))) : 0
  );

  const claimedSet = new Set<number>();
  if (Array.isArray(obj.claimedMilestones)) {
    for (const m of obj.claimedMilestones) {
      if (Number.isFinite(m) && Number(m) > 0) {
        claimedSet.add(Math.round(Number(m)));
      }
    }
  }

  const themeSet = new Set<ThemeId>(['classic']);
  if (Array.isArray(obj.unlockedThemes)) {
    for (const t of obj.unlockedThemes) {
      if (VALID_THEMES.includes(t as ThemeId)) {
        themeSet.add(t as ThemeId);
      }
    }
  }

  for (const ms of STAMP_MILESTONE_THEMES) {
    if (totalStamps >= ms.day) {
      claimedSet.add(ms.day);
      themeSet.add(ms.theme);
    }
  }

  const activeTheme: ThemeId =
    typeof obj.activeTheme === 'string' && themeSet.has(obj.activeTheme as ThemeId)
      ? (obj.activeTheme as ThemeId)
      : 'classic';

  return {
    stampedDates,
    totalStamps,
    currentStreak: streaks.current,
    bestStreak,
    lastStampDate: stampedDates.length > 0 ? stampedDates[stampedDates.length - 1] : null,
    claimedMilestones: Array.from(claimedSet).sort((a, b) => a - b),
    unlockedThemes: Array.from(themeSet),
    activeTheme,
  };
}

function mergeDailyStamps(a: DailyStampData, b: DailyStampData): DailyStampData {
  const dateSet = new Set<string>([...a.stampedDates, ...b.stampedDates]);
  const stampedDates = Array.from(dateSet).sort().slice(-365);
  const totalStamps = Math.max(a.totalStamps, b.totalStamps, stampedDates.length);
  const todayStr = getLocalDateString();
  const streaks = computeStreaks(stampedDates, todayStr);
  const bestStreak = Math.max(a.bestStreak, b.bestStreak, streaks.best);

  const claimedSet = new Set<number>([...a.claimedMilestones, ...b.claimedMilestones]);
  const themeSet = new Set<ThemeId>(['classic', ...a.unlockedThemes, ...b.unlockedThemes]);

  for (const ms of STAMP_MILESTONE_THEMES) {
    if (totalStamps >= ms.day) {
      claimedSet.add(ms.day);
      themeSet.add(ms.theme);
    }
  }

  const preferredActive =
    b.activeTheme !== 'classic' && themeSet.has(b.activeTheme)
      ? b.activeTheme
      : themeSet.has(a.activeTheme)
        ? a.activeTheme
        : 'classic';

  return {
    stampedDates,
    totalStamps,
    currentStreak: streaks.current,
    bestStreak,
    lastStampDate: stampedDates.length > 0 ? stampedDates[stampedDates.length - 1] : null,
    claimedMilestones: Array.from(claimedSet).sort((x, y) => x - y),
    unlockedThemes: Array.from(themeSet),
    activeTheme: preferredActive,
  };
}

function readLocalStamps(): DailyStampData {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return cloneDefaultStamps();
    const raw = window.localStorage.getItem(LOCAL_STAMP_KEY);
    if (!raw) return cloneDefaultStamps();
    return sanitizeDailyStamps(JSON.parse(raw));
  } catch {
    return cloneDefaultStamps();
  }
}

function writeLocalStamps(data: DailyStampData): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(LOCAL_STAMP_KEY, JSON.stringify(data));
  } catch {
    // Ignore SecurityError / QuotaExceededError in sandboxed iframes or Safari private mode
  }
}

function sortRanking(records: TimeAttackRecord[]): TimeAttackRecord[] {
  return [...records]
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
      if (b.maxCombo !== a.maxCombo) return b.maxCombo - a.maxCombo;
      return b.timestamp - a.timestamp;
    })
    .slice(0, MAX_RANKING_ENTRIES);
}

function sanitizeRanking(raw: unknown): TimeAttackRecord[] {
  if (!Array.isArray(raw)) return [];
  const valid: TimeAttackRecord[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const r = item as Partial<TimeAttackRecord>;
    const score = Number.isFinite(r.score) ? Math.max(0, Math.round(Number(r.score))) : 0;
    if (score <= 0) continue;
    const timestamp = Number.isFinite(r.timestamp) ? Number(r.timestamp) : Date.now();
    valid.push({
      id: typeof r.id === 'string' && r.id.length > 0 ? r.id : `ta_${timestamp}_${score}`,
      score,
      correctCount: Number.isFinite(r.correctCount) ? Math.max(0, Math.round(Number(r.correctCount))) : 0,
      maxCombo: Number.isFinite(r.maxCombo) ? Math.max(0, Math.round(Number(r.maxCombo))) : 0,
      accuracy: Number.isFinite(r.accuracy)
        ? Math.max(0, Math.min(100, Math.round(Number(r.accuracy))))
        : 100,
      categoryLabel: typeof r.categoryLabel === 'string' && r.categoryLabel ? r.categoryLabel.slice(0, 24) : 'すべて',
      gradeLabel: typeof r.gradeLabel === 'string' && r.gradeLabel ? r.gradeLabel.slice(0, 16) : '全学年',
      date: typeof r.date === 'string' && r.date ? r.date.slice(0, 20) : formatDateJa(new Date(timestamp)),
      timestamp,
    });
  }
  return sortRanking(valid);
}

function mergeRankings(a: TimeAttackRecord[], b: TimeAttackRecord[]): TimeAttackRecord[] {
  const map = new Map<string, TimeAttackRecord>();
  for (const r of [...a, ...b]) {
    const key = r.id || `${r.timestamp}_${r.score}`;
    if (!map.has(key)) {
      map.set(key, r);
    }
  }
  return sortRanking(Array.from(map.values()));
}

function readLocalRanking(): TimeAttackRecord[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(LOCAL_RANKING_KEY);
    if (!raw) return [];
    return sanitizeRanking(JSON.parse(raw));
  } catch {
    return [];
  }
}

function writeLocalRanking(records: TimeAttackRecord[]): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(LOCAL_RANKING_KEY, JSON.stringify(records));
  } catch {
    // Ignore SecurityError / QuotaExceededError in sandboxed iframes or Safari private mode
  }
}

function formatDateJa(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}/${m}/${day}`;
}

let currentSave: SaveData = (() => {
  const initial = cloneDefaultSave();
  const localRank = readLocalRanking();
  if (localRank.length > 0) {
    initial.timeAttackRanking = localRank;
    initial.timeAttackBestScore = localRank[0].score;
  }
  initial.dailyStamps = readLocalStamps();
  initial.studyRecord = readLocalStudyRecord();
  initial.rewardStickers = readLocalRewardStickers();
  initial.wordProgress = readLocalWordProgress();
  return initial;
})();

function sanitizeSave(raw: unknown): SaveData {
  const localRank = readLocalRanking();
  const localStamps = readLocalStamps();
  const localStudyRecord = readLocalStudyRecord();
  const localStickers = readLocalRewardStickers();
  const localWordProgress = readLocalWordProgress();
  if (!raw || typeof raw !== 'object') {
    const fallback = cloneDefaultSave();
    fallback.timeAttackRanking = localRank;
    fallback.timeAttackBestScore = localRank[0]?.score ?? 0;
    fallback.dailyStamps = localStamps;
    fallback.studyRecord = localStudyRecord;
    fallback.rewardStickers = localStickers;
    fallback.wordProgress = localWordProgress;
    return fallback;
  }
  const obj = raw as Partial<SaveData>;
  const mode: FourLineMode =
    obj.preferredFourLineMode === 'answer' ||
    obj.preferredFourLineMode === 'hidden' ||
    obj.preferredFourLineMode === 'hint'
      ? obj.preferredFourLineMode
      : 'answer';

  const mergedRanking = mergeRankings(sanitizeRanking(obj.timeAttackRanking), localRank);
  const bestFromRanking = mergedRanking[0]?.score ?? 0;
  const savedBest = Number.isFinite(obj.timeAttackBestScore)
    ? Math.max(0, Number(obj.timeAttackBestScore))
    : 0;

  const mergedStamps = mergeDailyStamps(sanitizeDailyStamps(obj.dailyStamps), localStamps);
  const mergedStudyRecord = mergeStudyRecords(sanitizeStudyRecord(obj.studyRecord), localStudyRecord);
  const mergedStickers = mergeRewardStickers(sanitizeRewardStickers(obj.rewardStickers), localStickers);

  return {
    ...cloneDefaultSave(),
    karutaBestScore: Number.isFinite(obj.karutaBestScore) ? Math.max(0, Number(obj.karutaBestScore)) : 0,
    karutaBestCards: Number.isFinite(obj.karutaBestCards) ? Math.max(0, Number(obj.karutaBestCards)) : 0,
    karutaCpuWins: Number.isFinite(obj.karutaCpuWins) ? Math.max(0, Math.round(Number(obj.karutaCpuWins))) : 0,
    karutaSurvivalBestScore: Number.isFinite(obj.karutaSurvivalBestScore) ? Math.max(0, Math.round(Number(obj.karutaSurvivalBestScore))) : 0,
    karutaSurvivalBestCards: Number.isFinite(obj.karutaSurvivalBestCards) ? Math.max(0, Math.round(Number(obj.karutaSurvivalBestCards))) : 0,
    timeAttackBestScore: Math.max(savedBest, bestFromRanking),
    timeAttackRanking: mergedRanking,
    memoryBestTurns4: Number.isFinite(obj.memoryBestTurns4) ? Number(obj.memoryBestTurns4) : null,
    memoryBestTurns6: Number.isFinite(obj.memoryBestTurns6) ? Number(obj.memoryBestTurns6) : null,
    spellBestStreak: Number.isFinite(obj.spellBestStreak) ? Math.max(0, Number(obj.spellBestStreak)) : 0,
    wordPuzzleBestScore: Number.isFinite(obj.wordPuzzleBestScore) ? Math.max(0, Number(obj.wordPuzzleBestScore)) : 0,
    wordPuzzleBestStreak: Number.isFinite(obj.wordPuzzleBestStreak) ? Math.max(0, Number(obj.wordPuzzleBestStreak)) : 0,
    listeningBestScore: Number.isFinite(obj.listeningBestScore) ? Math.max(0, Number(obj.listeningBestScore)) : 0,
    flashcardBestKnown: Number.isFinite(obj.flashcardBestKnown) ? Math.max(0, Number(obj.flashcardBestKnown)) : 0,
    lessonCompletedCount: Number.isFinite(obj.lessonCompletedCount) ? Math.max(0, Math.round(Number(obj.lessonCompletedCount))) : 0,
    lessonTotalXp: Number.isFinite(obj.lessonTotalXp) ? Math.max(0, Math.round(Number(obj.lessonTotalXp))) : 0,
    lessonBestCombo: Number.isFinite(obj.lessonBestCombo) ? Math.max(0, Math.round(Number(obj.lessonBestCombo))) : 0,
    studiedWordIds: Array.isArray(obj.studiedWordIds)
      ? obj.studiedWordIds.filter((id): id is string => typeof id === 'string').slice(0, 2000)
      : [],
    muted: Boolean(obj.muted),
    bgmEnabled: obj.bgmEnabled === undefined ? true : Boolean(obj.bgmEnabled),
    preferredFourLineMode: mode,
    dailyStamps: mergedStamps,
    studyRecord: mergedStudyRecord,
    rewardStickers: mergedStickers,
    wordProgress: mergeWordProgress(sanitizeWordProgress(obj.wordProgress), localWordProgress),
  };
}

export async function initStorage(): Promise<SaveData> {
  try {
    const loaded = await loadState<SaveData>(SAVE_KEY, DEFAULT_SAVE);
    currentSave = sanitizeSave(loaded);
    // Silently backfill any stickers already earned by returning players
    evaluateAndUnlockStickers({ silent: true });
    if (currentSave.timeAttackRanking.length > 0) {
      writeLocalRanking(currentSave.timeAttackRanking);
    }
    if (currentSave.dailyStamps.totalStamps > 0 || currentSave.dailyStamps.activeTheme !== 'classic') {
      writeLocalStamps(currentSave.dailyStamps);
    }
    if (
      currentSave.studyRecord.totalStudySeconds > 0 ||
      currentSave.studyRecord.totalAnswers > 0 ||
      currentSave.studyRecord.gamesCompleted > 0
    ) {
      writeLocalStudyRecord(currentSave.studyRecord);
    }
    if (
      Object.keys(currentSave.rewardStickers.unlocked).length > 0 ||
      currentSave.rewardStickers.bestCombo > 0
    ) {
      writeLocalRewardStickers(currentSave.rewardStickers);
    }
  } catch {
    currentSave = sanitizeSave(null);
  }
  try {
    registerAutoSave(() => ({ [SAVE_KEY]: currentSave }), { intervalMs: 15000 });
  } catch {
    // Ignore in hostless environments
  }
  return currentSave;
}

export function getSave(): SaveData {
  return currentSave;
}

export function updateSave(updater: (draft: SaveData) => void): SaveData {
  updater(currentSave);
  void saveState(SAVE_KEY, currentSave).catch(() => {});
  return currentSave;
}

export function getTimeAttackRanking(): TimeAttackRecord[] {
  return currentSave.timeAttackRanking;
}

export interface RecordTimeAttackResult {
  record: TimeAttackRecord;
  rank: number | null;
  isNewBest: boolean;
  ranking: TimeAttackRecord[];
}

export function recordTimeAttackScore(entry: {
  score: number;
  correctCount: number;
  maxCombo: number;
  accuracy: number;
  categoryLabel: string;
  gradeLabel: string;
}): RecordTimeAttackResult {
  const now = Date.now();
  const cleanScore = Math.max(0, Math.round(entry.score));
  const record: TimeAttackRecord = {
    id: `ta_${now}_${Math.floor(Math.random() * 10000)}`,
    score: cleanScore,
    correctCount: Math.max(0, Math.round(entry.correctCount)),
    maxCombo: Math.max(0, Math.round(entry.maxCombo)),
    accuracy: Math.max(0, Math.min(100, Math.round(entry.accuracy))),
    categoryLabel: entry.categoryLabel || 'すべて',
    gradeLabel: entry.gradeLabel || '全学年',
    date: formatDateJa(new Date(now)),
    timestamp: now,
  };

  if (cleanScore <= 0) {
    return {
      record,
      rank: null,
      isNewBest: false,
      ranking: currentSave.timeAttackRanking,
    };
  }

  const prevBest = currentSave.timeAttackBestScore;
  const nextRanking = sortRanking([...currentSave.timeAttackRanking, record]);
  const idx = nextRanking.findIndex((r) => r.id === record.id);
  const rank = idx >= 0 ? idx + 1 : null;
  const isNewBest = rank === 1 && cleanScore > prevBest;

  updateSave((d) => {
    d.timeAttackRanking = nextRanking;
    d.timeAttackBestScore = Math.max(d.timeAttackBestScore, cleanScore);
    if (isNewBest) {
      d.rewardStickers.timeAttackNewBestCount = (d.rewardStickers.timeAttackNewBestCount || 0) + 1;
    }
    if (record.maxCombo > (d.rewardStickers.bestCombo || 0)) {
      d.rewardStickers.bestCombo = record.maxCombo;
    }
  });
  writeLocalRanking(nextRanking);
  writeLocalRewardStickers(currentSave.rewardStickers);
  evaluateAndUnlockStickers();

  return {
    record,
    rank,
    isNewBest,
    ranking: nextRanking,
  };
}

export interface AwardStampResult {
  awarded: boolean;
  reason: 'learning' | 'manual';
  date: string;
  totalStamps: number;
  currentStreak: number;
  dayInCard: number;
  weekNumber: number;
  newlyUnlockedThemes: ThemeId[];
  newlyClaimedMilestones: number[];
}

type StampListener = (result: AwardStampResult) => void;
const stampListeners = new Set<StampListener>();

export function onDailyStampAwarded(listener: StampListener): () => void {
  stampListeners.add(listener);
  return () => {
    stampListeners.delete(listener);
  };
}

export function getDailyStamps(): DailyStampData {
  return currentSave.dailyStamps;
}

export function hasStampedToday(now: Date = new Date()): boolean {
  const today = getLocalDateString(now);
  return currentSave.dailyStamps.stampedDates.includes(today);
}

export function awardDailyStamp(
  reason: 'learning' | 'manual' = 'learning',
  now: Date = new Date()
): AwardStampResult {
  const today = getLocalDateString(now);
  const stamps = currentSave.dailyStamps;

  if (stamps.stampedDates.includes(today)) {
    const total = stamps.totalStamps;
    const dayInCard = total > 0 ? ((total - 1) % 7) + 1 : 0;
    const weekNumber = total > 0 ? Math.floor((total - 1) / 7) + 1 : 1;
    return {
      awarded: false,
      reason,
      date: today,
      totalStamps: total,
      currentStreak: stamps.currentStreak,
      dayInCard,
      weekNumber,
      newlyUnlockedThemes: [],
      newlyClaimedMilestones: [],
    };
  }

  const nextDates = Array.from(new Set([...stamps.stampedDates, today])).sort().slice(-365);
  const nextTotal = Math.max(stamps.totalStamps + 1, nextDates.length);
  const streaks = computeStreaks(nextDates, today);
  const nextBestStreak = Math.max(stamps.bestStreak, streaks.best);

  const prevMilestones = new Set(stamps.claimedMilestones);
  const prevThemes = new Set<ThemeId>(stamps.unlockedThemes);
  const newlyClaimedMilestones: number[] = [];
  const newlyUnlockedThemes: ThemeId[] = [];

  for (const ms of STAMP_MILESTONE_THEMES) {
    if (nextTotal >= ms.day) {
      if (!prevMilestones.has(ms.day)) {
        prevMilestones.add(ms.day);
        newlyClaimedMilestones.push(ms.day);
      }
      if (!prevThemes.has(ms.theme)) {
        prevThemes.add(ms.theme);
        newlyUnlockedThemes.push(ms.theme);
      }
    }
  }

  const updatedStamps: DailyStampData = {
    stampedDates: nextDates,
    totalStamps: nextTotal,
    currentStreak: streaks.current,
    bestStreak: nextBestStreak,
    lastStampDate: today,
    claimedMilestones: Array.from(prevMilestones).sort((a, b) => a - b),
    unlockedThemes: Array.from(prevThemes),
    activeTheme: stamps.activeTheme,
  };

  updateSave((d) => {
    d.dailyStamps = updatedStamps;
  });
  writeLocalStamps(updatedStamps);

  const dayInCard = ((nextTotal - 1) % 7) + 1;
  const weekNumber = Math.floor((nextTotal - 1) / 7) + 1;

  const result: AwardStampResult = {
    awarded: true,
    reason,
    date: today,
    totalStamps: nextTotal,
    currentStreak: streaks.current,
    dayInCard,
    weekNumber,
    newlyUnlockedThemes,
    newlyClaimedMilestones,
  };

  stampListeners.forEach((cb) => {
    try {
      cb(result);
    } catch {
      // Isolate listener errors
    }
  });

  evaluateAndUnlockStickers();

  return result;
}

export function setActiveTheme(theme: ThemeId): boolean {
  if (!VALID_THEMES.includes(theme)) return false;
  if (theme !== 'classic' && !currentSave.dailyStamps.unlockedThemes.includes(theme)) {
    return false;
  }
  updateSave((d) => {
    d.dailyStamps.activeTheme = theme;
  });
  writeLocalStamps(currentSave.dailyStamps);
  return true;
}

export function recordLearningActivity(): AwardStampResult {
  return awardDailyStamp('learning');
}

export function markWordStudied(wordId: string): void {
  let added = false;
  if (!currentSave.studiedWordIds.includes(wordId)) {
    added = true;
    updateSave((d) => {
      if (!d.studiedWordIds.includes(wordId)) {
        d.studiedWordIds.push(wordId);
      }
    });
  }
  if (!hasStampedToday()) {
    awardDailyStamp('learning');
  }
  if (added) {
    evaluateAndUnlockStickers();
  }
}

export function getStudyRecord(): StudyRecordData {
  return currentSave.studyRecord;
}

export function getOverallAccuracy(record: StudyRecordData = currentSave.studyRecord): number | null {
  if (record.totalAnswers <= 0) return null;
  return Math.round((record.correctAnswers / record.totalAnswers) * 100);
}

export function addStudySeconds(mode: StudyActivityMode, seconds: number): void {
  const clean = Math.floor(seconds);
  if (!Number.isFinite(clean) || clean <= 0) return;
  updateSave((d) => {
    d.studyRecord.totalStudySeconds += clean;
    d.studyRecord.modeStudySeconds[mode] = (d.studyRecord.modeStudySeconds[mode] || 0) + clean;
  });
  writeLocalStudyRecord(currentSave.studyRecord);
  evaluateAndUnlockStickers();
}

export function recordAnswerResult(_mode: StudyActivityMode, isCorrect: boolean): void {
  updateSave((d) => {
    d.studyRecord.totalAnswers += 1;
    if (isCorrect) {
      d.studyRecord.correctAnswers += 1;
    }
  });
  writeLocalStudyRecord(currentSave.studyRecord);
  evaluateAndUnlockStickers();
}

export function recordGameCompletion(mode: StudyActivityMode, isPerfect: boolean): void {
  updateSave((d) => {
    d.studyRecord.gamesCompleted += 1;
    d.studyRecord.modeClears[mode] = (d.studyRecord.modeClears[mode] || 0) + 1;
    if (isPerfect) {
      d.studyRecord.perfectClears += 1;
    }
  });
  writeLocalStudyRecord(currentSave.studyRecord);
  evaluateAndUnlockStickers();
}


// ===== 単語ごとの習得度・苦手復習・間隔反復 =====
// 段階（聞く・読む・使う）は単語の難易度ではなく学習活動の種類として扱う。
// どの活動で正解したかを単語ごとに記録し、習得度と復習時期を決める。

export const MASTERY_LABELS: Record<MasteryLevel, string> = {
  new: '未学習',
  learning: '学習中',
  meaning: '意味を覚えた',
  listen: '音声で分かる',
  write: 'つづりを書ける',
  mastered: '習得済み',
};

const REVIEW_INTERVALS_DAYS = [1, 2, 4, 7, 14, 30];

function emptyWordProgress(): WordProgress {
  return { seen: 0, correct: 0, wrong: 0, listenOk: 0, readOk: 0, writeOk: 0, meaningOk: 0, streak: 0, intervalDays: 0, dueAt: 0, lastAt: 0 };
}

function sanitizeWordProgress(raw: unknown): Record<string, WordProgress> {
  const out: Record<string, WordProgress> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [id, rec] of Object.entries(raw as Record<string, unknown>)) {
    if (!rec || typeof rec !== 'object' || id.length > 80) continue;
    const r = rec as Partial<WordProgress>;
    const num = (v: unknown) => (Number.isFinite(v) ? Math.max(0, Math.round(Number(v))) : 0);
    out[id] = {
      seen: num(r.seen), correct: num(r.correct), wrong: num(r.wrong),
      listenOk: num(r.listenOk), readOk: num(r.readOk), writeOk: num(r.writeOk), meaningOk: num(r.meaningOk),
      streak: num(r.streak), intervalDays: num(r.intervalDays),
      dueAt: Number.isFinite(r.dueAt) ? Number(r.dueAt) : 0,
      lastAt: Number.isFinite(r.lastAt) ? Number(r.lastAt) : 0,
    };
  }
  return out;
}

function mergeWordProgress(a: Record<string, WordProgress>, b: Record<string, WordProgress>): Record<string, WordProgress> {
  const out: Record<string, WordProgress> = { ...a };
  for (const [id, rec] of Object.entries(b)) {
    const cur = out[id];
    if (!cur) { out[id] = rec; continue; }
    // 新しい記録を優先し、回数は大きい方を残す
    const newer = rec.lastAt >= cur.lastAt ? rec : cur;
    out[id] = {
      ...newer,
      seen: Math.max(cur.seen, rec.seen),
      correct: Math.max(cur.correct, rec.correct),
      wrong: Math.max(cur.wrong, rec.wrong),
      listenOk: Math.max(cur.listenOk, rec.listenOk),
      readOk: Math.max(cur.readOk, rec.readOk),
      writeOk: Math.max(cur.writeOk, rec.writeOk),
      meaningOk: Math.max(cur.meaningOk, rec.meaningOk),
    };
  }
  return out;
}

function readLocalWordProgress(): Record<string, WordProgress> {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return {};
    const raw = window.localStorage.getItem(LOCAL_WORD_PROGRESS_KEY);
    if (!raw) return {};
    return sanitizeWordProgress(JSON.parse(raw));
  } catch { return {}; }
}

function writeLocalWordProgress(data: Record<string, WordProgress>): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(LOCAL_WORD_PROGRESS_KEY, JSON.stringify(data));
  } catch { /* 保存失敗時も学習は続ける */ }
}

export function getWordProgress(wordId: string): WordProgress | undefined {
  return currentSave.wordProgress[wordId];
}

export function getMasteryLevel(wordId: string): MasteryLevel {
  const p = currentSave.wordProgress[wordId];
  const studied = currentSave.studiedWordIds.includes(wordId);
  if (!p || p.seen === 0) return studied ? 'learning' : 'new';
  const skills = [p.listenOk > 0, p.readOk > 0 || p.meaningOk > 0, p.writeOk > 0].filter(Boolean).length;
  // 一度正解しただけでは習得済みにしない：複数活動＋間隔をあけた正解が必要
  if (skills >= 2 && p.streak >= 3 && p.correct >= 4) return 'mastered';
  if (p.writeOk >= 2) return 'write';
  if (p.listenOk >= 2) return 'listen';
  if (p.meaningOk >= 2 || p.readOk >= 2) return 'meaning';
  return 'learning';
}

export function recordWordResult(wordId: string, skill: WordSkill, isCorrect: boolean): void {
  if (!wordId) return;
  const now = Date.now();
  updateSave((d) => {
    const p = d.wordProgress[wordId] ?? emptyWordProgress();
    p.seen += 1;
    p.lastAt = now;
    if (isCorrect) {
      p.correct += 1;
      p.streak += 1;
      if (skill === 'listen') p.listenOk += 1;
      else if (skill === 'read') p.readOk += 1;
      else if (skill === 'write') p.writeOk += 1;
      else p.meaningOk += 1;
      const idx = Math.min(p.streak - 1, REVIEW_INTERVALS_DAYS.length - 1);
      p.intervalDays = REVIEW_INTERVALS_DAYS[idx];
      p.dueAt = now + p.intervalDays * ONE_DAY_MS;
    } else {
      p.wrong += 1;
      p.streak = 0;
      p.intervalDays = 0;
      p.dueAt = now; // 苦手単語は次の学習で優先出題
    }
    d.wordProgress[wordId] = p;
  });
  writeLocalWordProgress(currentSave.wordProgress);
}

/** 復習時期が来ている／苦手な単語ID（優先順） */
export function getReviewWordIds(now: number = Date.now()): string[] {
  return Object.entries(currentSave.wordProgress)
    .filter(([, p]) => p.seen > 0 && p.dueAt <= now && getMasteryLevelFromProgress(p) !== 'mastered')
    .sort((a, b) => (b[1].wrong - a[1].wrong) || (a[1].dueAt - b[1].dueAt))
    .map(([id]) => id);
}

function getMasteryLevelFromProgress(p: WordProgress): MasteryLevel {
  const skills = [p.listenOk > 0, p.readOk > 0 || p.meaningOk > 0, p.writeOk > 0].filter(Boolean).length;
  if (skills >= 2 && p.streak >= 3 && p.correct >= 4) return 'mastered';
  if (p.writeOk >= 2) return 'write';
  if (p.listenOk >= 2) return 'listen';
  if (p.meaningOk >= 2 || p.readOk >= 2) return 'meaning';
  return 'learning';
}

export function getMasteryCounts(wordIds: string[]): Record<MasteryLevel, number> {
  const counts: Record<MasteryLevel, number> = { new: 0, learning: 0, meaning: 0, listen: 0, write: 0, mastered: 0 };
  for (const id of wordIds) counts[getMasteryLevel(id)] += 1;
  return counts;
}

/**
 * 出題プールからcount語を選ぶ。復習時期の単語を最大半分まで優先し、
 * 残りはランダム。問題数は減らさない。
 */
export function pickWordsWithReview<T extends { id: string }>(pool: T[], count: number): T[] {
  const reviewIds = new Set(getReviewWordIds());
  const review = pool.filter((w) => reviewIds.has(w.id));
  const rest = pool.filter((w) => !reviewIds.has(w.id));
  const shuffled = <U,>(arr: U[]): U[] => {
    const c = [...arr];
    for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; }
    return c;
  };
  const reviewTake = Math.min(review.length, Math.ceil(count / 2), count);
  const picked = [...shuffled(review).slice(0, reviewTake)];
  for (const w of shuffled(rest)) {
    if (picked.length >= count) break;
    picked.push(w);
  }
  for (const w of shuffled(review)) {
    if (picked.length >= count) break;
    if (!picked.some((p) => p.id === w.id)) picked.push(w);
  }
  return shuffled(picked).slice(0, count);
}

// ===== REWARD STICKER BOOK =====

type StickerUnlockListener = (newlyUnlockedIds: string[]) => void;
const stickerListeners = new Set<StickerUnlockListener>();

export function onStickersUnlocked(listener: StickerUnlockListener): () => void {
  stickerListeners.add(listener);
  return () => {
    stickerListeners.delete(listener);
  };
}

export function getRewardStickers(): RewardStickerData {
  return currentSave.rewardStickers;
}

export function getUnlockedStickerCount(): number {
  return Object.keys(currentSave.rewardStickers.unlocked).length;
}

export function getUnseenStickerIds(): string[] {
  return currentSave.rewardStickers.unseenIds;
}

export function markStickersSeen(ids?: string[]): void {
  const unseen = currentSave.rewardStickers.unseenIds;
  if (unseen.length === 0) return;
  const next = ids ? unseen.filter((id) => !ids.includes(id)) : [];
  if (next.length === unseen.length) return;
  updateSave((d) => {
    d.rewardStickers.unseenIds = next;
  });
  writeLocalRewardStickers(currentSave.rewardStickers);
}

export function recordComboAchievement(combo: number): void {
  const clean = Math.max(0, Math.round(combo));
  if (clean <= (currentSave.rewardStickers.bestCombo || 0)) return;
  updateSave((d) => {
    d.rewardStickers.bestCombo = Math.max(d.rewardStickers.bestCombo || 0, clean);
  });
  writeLocalRewardStickers(currentSave.rewardStickers);
  evaluateAndUnlockStickers();
}

export function evaluateAndUnlockStickers(opts: { silent?: boolean } = {}): string[] {
  const { silent = false } = opts;
  const stickersData = currentSave.rewardStickers;
  const newlyUnlocked: string[] = [];
  const now = Date.now();
  const dateStr = formatDateJa(new Date(now));

  // Pass 1: evaluate all non-meta stickers
  for (const def of REWARD_STICKERS) {
    if (def.id === 'sticker_half') continue;
    if (stickersData.unlocked[def.id]) continue;
    const ev = def.evaluate(currentSave);
    if (ev.unlocked) {
      stickersData.unlocked[def.id] = { unlockedAt: dateStr, timestamp: now };
      newlyUnlocked.push(def.id);
    }
  }

  // Pass 2: evaluate meta sticker (sticker_half) with updated count
  const metaDef = REWARD_STICKERS.find((s) => s.id === 'sticker_half');
  if (metaDef && !stickersData.unlocked[metaDef.id]) {
    const unlockedBaseCount = Object.keys(stickersData.unlocked).filter((id) => id !== metaDef.id).length;
    const ev = metaDef.evaluate(currentSave, unlockedBaseCount);
    if (ev.unlocked) {
      stickersData.unlocked[metaDef.id] = { unlockedAt: dateStr, timestamp: now };
      newlyUnlocked.push(metaDef.id);
    }
  }

  if (newlyUnlocked.length > 0) {
    if (!silent) {
      const unseenSet = new Set([...stickersData.unseenIds, ...newlyUnlocked]);
      stickersData.unseenIds = Array.from(unseenSet);
    }
    updateSave((d) => {
      d.rewardStickers = { ...stickersData };
    });
    writeLocalRewardStickers(currentSave.rewardStickers);

    if (!silent) {
      stickerListeners.forEach((cb) => {
        try {
          cb([...newlyUnlocked]);
        } catch {
          // Isolate listener errors
        }
      });
    }
  }

  return newlyUnlocked;
}



// ===== 学習記録の書き出し・読み込み（端末変更・データ消去への備え） =====
// 既存キー全部を1つのJSONにまとめる。読み込みは形式を確認してから
// 一括で置き換えるので、壊れたファイルでは今の記録は消えない。

export const RECORD_EXPORT_FORMAT = 'eigo-card-master-records';
const RECORD_KEYS = [
  SAVE_KEY,
  LOCAL_RANKING_KEY,
  LOCAL_STAMP_KEY,
  LOCAL_STUDY_RECORD_KEY,
  LOCAL_STICKER_KEY,
  LOCAL_WORD_PROGRESS_KEY,
  'ewc_muted',
] as const;

export interface RecordExportData {
  format: string;
  version: number;
  exportedAt: string;
  records: Record<string, string>;
}

/** 現在の記録を書き出し用データにする（保存前に最新状態を書き込む） */
export function buildRecordExport(): RecordExportData {
  // メモリ上の最新状態を各キーへ反映してから集める
  try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(currentSave)); } catch { /* ignore */ }
  writeLocalRanking(currentSave.timeAttackRanking);
  writeLocalStamps(currentSave.dailyStamps);
  writeLocalStudyRecord(currentSave.studyRecord);
  writeLocalRewardStickers(currentSave.rewardStickers);
  writeLocalWordProgress(currentSave.wordProgress);
  const records: Record<string, string> = {};
  for (const key of RECORD_KEYS) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) records[key] = raw;
    } catch { /* ignore */ }
  }
  if (!(SAVE_KEY in records)) records[SAVE_KEY] = JSON.stringify(currentSave);
  return {
    format: RECORD_EXPORT_FORMAT,
    version: 1,
    exportedAt: new Date().toISOString(),
    records,
  };
}

export type RecordImportResult =
  | { ok: true; studiedWords: number }
  | { ok: false; reason: string };

/**
 * 書き出したJSON文字列から記録を復元する。
 * 形式・中身を確認できた場合だけ置き換え、失敗時は今の記録に触らない。
 */
export function importRecordExport(text: string): RecordImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, reason: 'ファイルの中身が読めなかったよ。書き出したファイルか確認してね。' };
  }
  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, reason: 'きろくのファイルではないみたい。今のきろくはそのまま残っているよ。' };
  }
  const obj = parsed as Partial<RecordExportData>;
  if (obj.format !== RECORD_EXPORT_FORMAT || !obj.records || typeof obj.records !== 'object') {
    return { ok: false, reason: 'きろくのファイルではないみたい。今のきろくはそのまま残っているよ。' };
  }
  const records = obj.records as Record<string, unknown>;
  // 知らないキーは無視し、既存キーだけを受け付ける。中身がJSONとして
  // 読めることも先に全部確認する（1つでも壊れていたら何も変えない）。
  const accepted: Record<string, string> = {};
  for (const key of RECORD_KEYS) {
    const raw = records[key];
    if (raw === undefined) continue;
    if (typeof raw !== 'string') {
      return { ok: false, reason: 'ファイルが壊れているみたい。今のきろくはそのまま残っているよ。' };
    }
    if (key !== 'ewc_muted') {
      try { JSON.parse(raw); } catch {
        return { ok: false, reason: 'ファイルが壊れているみたい。今のきろくはそのまま残っているよ。' };
      }
    }
    accepted[key] = raw;
  }
  if (!(SAVE_KEY in accepted)) {
    return { ok: false, reason: 'きろく本体が入っていないファイルだよ。今のきろくはそのまま残っているよ。' };
  }
  // ここまで確認できたら一括で置き換える
  try {
    for (const key of RECORD_KEYS) {
      if (key in accepted) window.localStorage.setItem(key, accepted[key]);
      else if (key !== SAVE_KEY) window.localStorage.removeItem(key);
    }
  } catch {
    return { ok: false, reason: '保存できなかったよ。端末の空き容量を確認してね。' };
  }
  // メモリ上の状態も読み直す
  let saveRaw: unknown = null;
  try { saveRaw = JSON.parse(accepted[SAVE_KEY]); } catch { /* 上で確認済み */ }
  currentSave = sanitizeSave(saveRaw);
  try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(currentSave)); } catch { /* ignore */ }
  return { ok: true, studiedWords: currentSave.studiedWordIds.length };
}
