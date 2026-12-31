import { WordCategoryId } from '../types';
import { WORDS } from '../data/words';

/**
 * Glossy Cel-Shaded Raster Illustration Library for all vocabulary words.
 *
 * Illustrations are organized by category subfolder under `assets/cards/<category>/<key>.png`
 * featuring bold dark-brown/navy outlines, glossy cel-shading, and cute chibi-style characters.
 */

interface WordArtHint {
  en: string;
  ja: string;
  category: WordCategoryId;
}

const CARD_FOLDER_BY_KEY = new Map<string, WordCategoryId>();
for (const w of WORDS) {
  if (!CARD_FOLDER_BY_KEY.has(w.illustrationKey)) {
    CARD_FOLDER_BY_KEY.set(w.illustrationKey, w.category);
  }
}

export function getWordIllustrationPath(key: string): string {
  const folder = CARD_FOLDER_BY_KEY.get(key);
  if (folder) {
    return `assets/cards/${folder}/${key}.webp`;
  }
  return 'assets/cards/food/apple.webp';
}

export function renderWordIllustration(key: string, _wordHint?: WordArtHint): string {
  const src = getWordIllustrationPath(key);
  return `<img class="word-art-img" src="${src}" alt="" loading="lazy" decoding="async" />`;
}
