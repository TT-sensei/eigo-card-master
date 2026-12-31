import { FourLineMode } from '../types';

export interface FourLineOptions {
  word: string;
  mode: FourLineMode;
  revealed?: boolean;
  compact?: boolean;
  interactive?: boolean;
  customText?: string; // Used in Spell Challenge to show typed/assembled letters so far
  showPlaceholderSlots?: number; // Number of empty slots for Spell Challenge
}

/**
 * Renders a typographically accurate Japanese elementary school 4-line English guide (4線).
 *
 * Line positions in viewBox (height = 68):
 *   Line 1 (Ascender top):   y = 12  (dashed slate-navy) -> reached by b, d, f, h, k, l, t
 *   Line 2 (x-height mid):   y = 29  (dashed slate-navy) -> top of a, c, e, m, n, o, r, s, u, v, w, x, z
 *   Line 3 (Baseline):       y = 47  (solid warm coral-red #E05252) -> all letters rest here
 *   Line 4 (Descender bot):  y = 60  (light slate-navy) -> reached by g, j, p, q, y
 *
 * Font calibration for VarelaRound:
 *   At font-size = 31px on alphabetic baseline y = 47:
 *   - x-height ≈ 17.5px -> reaches y = 29.5 (right on Line 2)
 *   - ascender ≈ 23-24px -> reaches y = 23..13 (cleanly fills Line 1-Line 2 zone)
 *   - descender ≈ 11-12px -> reaches y = 58..60 (cleanly fills Line 3-Line 4 zone)
 */
export function renderFourLineSvg(opts: FourLineOptions): string {
  const {
    word,
    mode,
    revealed = false,
    compact = false,
    customText,
    showPlaceholderSlots,
  } = opts;

  const displayWord = customText !== undefined ? customText : word;
  const len = word.length;
  const vbWidth = compact ? 220 : 320;
  const vbHeight = 68;
  const fontSize = compact
    ? len > 24
      ? 11.5
      : len > 18
        ? 14
        : len > 13
          ? 17
          : len > 10
            ? 21
            : len > 8
              ? 25
              : 32
    : len > 24
      ? 15
      : len > 18
        ? 18
        : len > 13
          ? 21
          : len > 10
            ? 24
            : len > 8
              ? 29
              : 36;

  // Calibrated for VarelaRound on alphabetic baseline y = 48:
  // x-height ≈ 0.54 * fontSize, ascender ≈ 0.76 * fontSize, descender ≈ 0.25 * fontSize
  const baselineY = 48;
  const xHeightY = Number((baselineY - fontSize * 0.54).toFixed(1));
  const topLineY = Number((baselineY - fontSize * 0.78).toFixed(1));
  const bottomLineY = Number((baselineY + fontSize * 0.28).toFixed(1));

  let textMarkup = '';

  if (customText !== undefined) {
    // Spell challenge mode: render assembled characters + faint slot dots for remaining letters
    const safeText = escapeXml(displayWord);
    const totalSlots = showPlaceholderSlots ?? word.length;
    const remaining = Math.max(0, totalSlots - displayWord.length);
    const dots = remaining > 0 ? ' ' + '·'.repeat(remaining) : '';
    textMarkup = `
      <text x="${vbWidth / 2}" y="${baselineY}" text-anchor="middle" dominant-baseline="alphabetic"
        font-family="'VarelaRound', 'Hiragino Maru Gothic ProN', sans-serif"
        font-size="${fontSize}" font-weight="400" letter-spacing="1.5" fill="#2A2438">
        <tspan fill="#2A2438">${safeText}</tspan><tspan fill="#CBD5E1">${escapeXml(dots)}</tspan>
      </text>`;
  } else if (mode === 'answer' || revealed) {
    textMarkup = `
      <text x="${vbWidth / 2}" y="${baselineY}" text-anchor="middle" dominant-baseline="alphabetic"
        font-family="'VarelaRound', 'Hiragino Maru Gothic ProN', sans-serif"
        font-size="${fontSize}" font-weight="400" letter-spacing="1" fill="#2A2438">${escapeXml(displayWord)}</text>`;
  } else if (mode === 'hint') {
    const chars = displayWord.split('');
    const firstChar = chars[0] || '';
    const restMasked = chars
      .slice(1)
      .map((c) => (c === ' ' ? ' ' : '_'))
      .join('');
    textMarkup = `
      <text x="${vbWidth / 2}" y="${baselineY}" text-anchor="middle" dominant-baseline="alphabetic"
        font-family="'VarelaRound', 'Hiragino Maru Gothic ProN', sans-serif"
        font-size="${fontSize}" font-weight="400" letter-spacing="1.5">
        <tspan fill="#C2410C">${escapeXml(firstChar)}</tspan><tspan fill="#94A3B8" font-size="${Math.round(fontSize * 0.85)}">${escapeXml(restMasked)}</tspan>
      </text>`;
  } else {
    // Hidden mode: show empty 4 lines with subtle Japanese prompt
    textMarkup = `
      <text x="${vbWidth / 2}" y="${baselineY - 4}" text-anchor="middle" dominant-baseline="alphabetic"
        font-family="'Hiragino Maru Gothic ProN', 'Yu Gothic UI', sans-serif"
        font-size="${compact ? 11 : 12}" font-weight="700" fill="#94A3B8">タップして答えを見る</text>`;
  }

  return `
    <svg class="four-line-svg ${compact ? 'is-compact' : ''}" viewBox="0 0 ${vbWidth} ${vbHeight}" preserveAspectRatio="xMidYMid meet" aria-label="${escapeXml(word)}">
      <!-- Subtle soft band between x-height and baseline -->
      <rect x="6" y="${xHeightY}" width="${vbWidth - 12}" height="${baselineY - xHeightY}" fill="#F8FAFC" opacity="0.85" rx="2" />
      <!-- Line 1: Top / Ascender line -->
      <line x1="6" y1="${topLineY}" x2="${vbWidth - 6}" y2="${topLineY}" stroke="#94A3B8" stroke-width="1.15" />
      <!-- Line 2: Middle / x-height line (dashed) -->
      <line x1="6" y1="${xHeightY}" x2="${vbWidth - 6}" y2="${xHeightY}" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="4 3" />
      <!-- Line 3: Baseline (prominent red-coral line) -->
      <line x1="6" y1="${baselineY}" x2="${vbWidth - 6}" y2="${baselineY}" stroke="#E05252" stroke-width="1.8" />
      <!-- Line 4: Bottom / Descender line -->
      <line x1="6" y1="${bottomLineY}" x2="${vbWidth - 6}" y2="${bottomLineY}" stroke="#CBD5E1" stroke-width="1.1" />
      ${textMarkup}
    </svg>
  `;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
