export type WordCategoryId =
  | 'animals'
  | 'food'
  | 'colors'
  | 'numbers'
  | 'school'
  | 'family'
  | 'body'
  | 'actions'
  | 'feelings'
  | 'nature'
  | 'places'
  | 'sports'
  | 'calendar'
  | 'everyday'
  | 'expressions'
  | 'alphabet';

export type LearningStage = 'listen' | 'read' | 'use';

// 学習活動の種類（単語の難易度ではなく、どんな活動で確かめたか）
export type WordSkill = 'listen' | 'read' | 'write' | 'meaning';

export type MasteryLevel =
  | 'new'        // 未学習
  | 'learning'   // 学習中
  | 'meaning'    // 意味を覚えた
  | 'listen'     // 音声で分かる
  | 'write'      // つづりを書ける
  | 'mastered';  // 習得済み

export interface WordProgress {
  seen: number;
  correct: number;
  wrong: number;
  listenOk: number;
  readOk: number;
  writeOk: number;
  meaningOk: number;
  streak: number;       // 連続正解（間隔反復の段階）
  intervalDays: number; // 次回までの間隔（日）
  dueAt: number;        // 次に復習する時刻（ms）
  lastAt: number;
}

export type FourLineMode = 'answer' | 'hidden' | 'hint';

export type AppMode =
  | 'home'
  | 'lesson'
  | 'battle'
  | 'records'
  | 'stickerbook'
  | 'encyclopedia'
  | 'flashcard'
  | 'listening'
  | 'karuta'
  | 'timeattack'
  | 'memory'
  | 'spell'
  | 'wordpuzzle'
  | 'writing';

export type StickerCategoryId = 'minigames' | 'learning' | 'records' | 'special';

export interface StickerUnlockRecord {
  unlockedAt: string;
  timestamp: number;
}

export interface RewardStickerData {
  unlocked: Record<string, StickerUnlockRecord>;
  bestCombo: number;
  timeAttackNewBestCount: number;
  unseenIds: string[];
}

export type StudyActivityMode =
  | 'lesson'
  | 'encyclopedia'
  | 'flashcard'
  | 'listening'
  | 'karuta'
  | 'timeattack'
  | 'memory'
  | 'spell'
  | 'wordpuzzle'
  | 'writing';

export interface CategoryInfo {
  id: WordCategoryId;
  labelJa: string;
  color: string;
  softBg: string;
  iconSvg: string;
}

export type GradeLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type GradeBand = 'all' | '3-4' | '5-6';

export interface WordEntry {
  id: string;
  en: string;
  ja: string;
  category: WordCategoryId;
  grade: GradeLevel;
  stage: LearningStage;
  phonetic: string;
  illustrationKey: string;
  audioKey: string;
}

export interface TimeAttackRecord {
  id: string;
  score: number;
  correctCount: number;
  maxCombo: number;
  accuracy: number;
  categoryLabel: string;
  gradeLabel: string;
  date: string;
  timestamp: number;
}

export type ThemeId = 'classic' | 'sakura' | 'pastel' | 'space';

export interface DailyStampData {
  stampedDates: string[];
  totalStamps: number;
  currentStreak: number;
  bestStreak: number;
  lastStampDate: string | null;
  claimedMilestones: number[];
  unlockedThemes: ThemeId[];
  activeTheme: ThemeId;
}

export interface StudyRecordData {
  totalStudySeconds: number;
  modeStudySeconds: Record<StudyActivityMode, number>;
  totalAnswers: number;
  correctAnswers: number;
  perfectClears: number;
  gamesCompleted: number;
  modeClears: Record<StudyActivityMode, number>;
}

export interface SaveData {
  schemaVersion: number;
  karutaBestScore: number;
  karutaBestCards: number;
  karutaCpuWins: number;
  karutaSurvivalBestScore: number;
  karutaSurvivalBestCards: number;
  timeAttackBestScore: number;
  timeAttackRanking: TimeAttackRecord[];
  memoryBestTurns4: number | null;
  memoryBestTurns6: number | null;
  spellBestStreak: number;
  wordPuzzleBestScore: number;
  wordPuzzleBestStreak: number;
  listeningBestScore: number;
  flashcardBestKnown: number;
  lessonCompletedCount: number;
  lessonTotalXp: number;
  lessonBestCombo: number;
  studiedWordIds: string[];
  wordProgress: Record<string, WordProgress>;
  muted: boolean;
  bgmEnabled: boolean;
  preferredFourLineMode: FourLineMode;
  dailyStamps: DailyStampData;
  studyRecord: StudyRecordData;
  rewardStickers: RewardStickerData;
}

export interface GameStateSnapshot {
  screen: 'title' | 'playing' | 'gameover';
  mode: AppMode;
  score: number;
  lives: number;
  player: {
    studiedCount: number;
    karutaBest: number;
    timeAttackBest: number;
    combo: number;
    totalStamps: number;
    stampStreak: number;
    stampedToday: boolean;
    activeTheme: ThemeId;
    totalStudySeconds: number;
    accuracyRate: number | null;
    unlockedBadges: number;
    stickerCount: number;
    stickerTotal: number;
  };
  paused: boolean;
  muted: boolean;
  [key: string]: unknown;
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  openMode(mode: AppMode): void;
  startApp(): void;
  openStampModal?: () => void;
  previewStickerUnlock?: (stickerIds?: string[]) => void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
