import { GradeBand, GradeLevel, LearningStage, WordCategoryId, WordEntry } from '../types';
import { PACK_A_WORDS, RawWordTuple } from './packs/packA';
import { PACK_B_WORDS } from './packs/packB';
import { PACK_C_WORDS } from './packs/packC';
import { PACK_D_WORDS } from './packs/packD';

export const STAGE_LABELS: Record<LearningStage, string> = {
  listen: '聞いて分かる',
  read: '読んで分かる',
  use: '使える',
};

export const GRADE_BANDS: GradeBand[] = ['all', '3-4', '5-6'];

export const GRADE_BAND_LABELS: Record<GradeBand, string> = {
  all: '全学年',
  '3-4': '3・4年生',
  '5-6': '5・6年生',
};

export function getGradeBand(grade: GradeLevel): Exclude<GradeBand, 'all'> {
  return grade <= 4 ? '3-4' : '5-6';
}

function hydrateWords(rows: RawWordTuple[]): WordEntry[] {
  return rows.map(([id, en, ja, category, grade, stage, phonetic, illustrationKey]) => ({
    id,
    en,
    ja,
    category,
    grade,
    stage,
    phonetic,
    illustrationKey: illustrationKey ?? en.toLowerCase().replace(/\s+/g, '_'),
    audioKey: id,
  }));
}

export const WORDS: WordEntry[] = hydrateWords([
  ...PACK_A_WORDS,
  ...PACK_B_WORDS,
  ...PACK_C_WORDS,
  ...PACK_D_WORDS,
]);

const WORDS_BY_ID = new Map<string, WordEntry>(WORDS.map((w) => [w.id, w]));

const WORDS_BY_CATEGORY = new Map<WordCategoryId, WordEntry[]>();
for (const w of WORDS) {
  const bucket = WORDS_BY_CATEGORY.get(w.category);
  if (bucket) {
    bucket.push(w);
  } else {
    WORDS_BY_CATEGORY.set(w.category, [w]);
  }
}

export function getWordsByCategory(category: WordCategoryId | 'all'): WordEntry[] {
  if (category === 'all') return WORDS;
  return WORDS_BY_CATEGORY.get(category) ?? [];
}

export function getWordsByFilter(
  category: WordCategoryId | 'all',
  gradeBand: GradeBand
): WordEntry[] {
  const list = getWordsByCategory(category);
  if (gradeBand === 'all') return [...list];
  return list.filter((w) => getGradeBand(w.grade) === gradeBand);
}

export function getWordById(id: string): WordEntry | undefined {
  return WORDS_BY_ID.get(id);
}

export function getCategoryWordCount(
  category: WordCategoryId | 'all',
  gradeBand: GradeBand = 'all'
): number {
  if (gradeBand === 'all') {
    if (category === 'all') return WORDS.length;
    return WORDS_BY_CATEGORY.get(category)?.length ?? 0;
  }
  return getWordsByFilter(category, gradeBand).length;
}
