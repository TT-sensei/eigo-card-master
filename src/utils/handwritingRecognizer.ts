/**
 * Pure in-browser lowercase English handwriting recognizer for the 4-line Writing Practice mode.
 *
 * The main letter judge is the EMNIST-trained MLP in emnistModel.ts
 * (lazy-loaded; EMNIST (Cohen et al., 2017) / NIST Special Database 19).
 * This file keeps the geometric checks that produce educational hints
 * (4-line zone, i/j dots, b/d and p/q mirror pairs, uppercase-shape notes)
 * and doubles as the fallback recognizer when the model cannot be loaded.
 *
 * Zero external APIs — 100% client-side hybrid engine inspired by lightweight online
 * point-cloud ($P) + directional-gradient (HOG) recognizers:
 * 1. Divides the target word into per-letter slots on the 4-line canvas (spaces become word gaps).
 * 2. Assigns each user stroke to the slot containing its horizontal centroid.
 * 3. Extracts three complementary features per slot:
 *    a) 32-point resampled online point-cloud + undirected tangent Chamfer similarity against
 *       40+ elementary-school manuscript stroke templates covering all 26 letters a-z
 *       (stroke-order & stroke-direction invariant).
 *    b) Normalized 24x24 soft-blurred silhouette + 6x6 4-orientation gradient (HOG) cosine
 *       similarity against both manuscript and printed font templates.
 *    c) 4-line vertical zone cues (ascender / x-height / descender), dot detection (i/j),
 *       and aspect-ratio cues to produce accurate, actionable Japanese feedback.
 */

import { recognizeLetterStrokes } from './emnistModel';

export interface StrokePoint {
  x: number; // normalized 0..1 of canvas width
  y: number; // normalized 0..1 of canvas height
}

export interface HandwritingStroke {
  color: string;
  width: number;
  points: StrokePoint[];
}

export interface LetterSlotLayout {
  index: number; // 0-based index among non-space letters
  expectedChar: string; // lowercase 'a'..'z'
  x0: number; // normalized 0..1 left edge
  x1: number; // normalized 0..1 right edge
  centerX: number; // normalized 0..1 center
}

export type SlotJudgeStatus = 'ok' | 'wrong' | 'empty';

export interface SlotJudgeResult {
  slotIndex: number;
  expectedChar: string;
  recognizedChar: string; // 'a'..'z' or '' if empty or '?' if unrecognizable
  status: SlotJudgeStatus;
  confidence: number;
  hintJa: string;
  /** Gentle note shown even when the letter passes (e.g. uppercase-like shape, missing dot). */
  noteJa?: string;
}

export interface WordJudgeResult {
  allCorrect: boolean;
  recognizedWord: string;
  slots: SlotJudgeResult[];
  summaryJa: string;
}

const GRID_SIZE = 24;
const INNER_SIZE = 20;
const PAD = (GRID_SIZE - INNER_SIZE) / 2;
const CLOUD_POINTS = 32;
const HOG_CELLS = 6; // 6x6 cells * 4 orientations = 144 features

const ASCENDERS = new Set(['b', 'd', 'f', 'h', 'k', 'l', 't']);
const DESCENDERS = new Set(['g', 'j', 'p', 'q', 'y']);
const DOTTED_LETTERS = new Set(['i', 'j']);
const NARROW_LETTERS = new Set(['i', 'l', 'j', 'f', 't', 'r']);
const WIDE_LETTERS = new Set(['m', 'w']);
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz'.split('');
// Letters whose uppercase shape differs a lot from the lowercase shape.
// EMNIST merges the two cases, so these get a gentle lowercase hint when the
// drawing looks uppercase-like (tall x-height letter, or a shape the
// lowercase templates barely match while the model is confident).
const DISTINCT_UPPERCASE = new Set('abdefghklmnqrty'.split(''));
const MIRROR_PAIRS: Record<string, string> = { b: 'd', d: 'b', p: 'q', q: 'p' };

type LetterZone = 'ascender' | 'xheight' | 'descender';

function getLetterZone(ch: string): LetterZone {
  if (ASCENDERS.has(ch)) return 'ascender';
  if (DESCENDERS.has(ch)) return 'descender';
  return 'xheight';
}

/**
 * Computes evenly spaced per-letter slots on the 4-line canvas.
 * Spaces between words (e.g. "jump rope", "pencil case") render as a 0.55-slot visual gap.
 */
export function computeLetterSlots(word: string): LetterSlotLayout[] {
  const clean = word.toLowerCase().trim();
  const tokens = clean.split('');
  const weights = tokens.map((ch) => (ch === ' ' ? 0.55 : 1));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  if (totalWeight <= 0) return [];

  // Keep comfortable left/right margins and cap slot width for short words like "dog"
  const maxContentSpan = Math.min(0.92, Math.max(0.52, totalWeight * 0.145));
  const startX = (1 - maxContentSpan) / 2;

  const slots: LetterSlotLayout[] = [];
  let cursor = startX;
  let letterIdx = 0;

  for (let i = 0; i < tokens.length; i++) {
    const ch = tokens[i];
    const span = (weights[i] / totalWeight) * maxContentSpan;
    if (ch !== ' ') {
      const gapPad = span * 0.04;
      const x0 = cursor + gapPad;
      const x1 = cursor + span - gapPad;
      slots.push({
        index: letterIdx++,
        expectedChar: ch,
        x0,
        x1,
        centerX: (x0 + x1) / 2,
      });
    }
    cursor += span;
  }

  return slots;
}

/**
 * Finds the best slot index for a given stroke based on its horizontal centroid.
 */
export function findSlotForStroke(
  stroke: HandwritingStroke,
  slots: LetterSlotLayout[]
): number {
  if (slots.length === 0 || stroke.points.length === 0) return -1;
  let sumX = 0;
  for (const p of stroke.points) {
    sumX += p.x;
  }
  const midX = sumX / stroke.points.length;

  for (const s of slots) {
    if (midX >= s.x0 && midX <= s.x1) {
      return s.index;
    }
  }

  // Fallback to nearest slot center
  let bestIdx = 0;
  let bestDist = Infinity;
  for (const s of slots) {
    const d = Math.abs(midX - s.centerX);
    if (d < bestDist) {
      bestDist = d;
      bestIdx = s.index;
    }
  }
  return bestIdx;
}

interface CloudPt {
  x: number;
  y: number;
  tx: number;
  ty: number;
}

interface BitmapFeatures {
  vec: Float32Array;
  norm: number;
  hog: Float32Array;
  hogNorm: number;
}

interface BitmapTemplateEntry {
  char: string;
  feat: BitmapFeatures;
}

interface CloudTemplateEntry {
  char: string;
  cloud: CloudPt[];
}

type Polyline = Array<[number, number]>;

/**
 * Curated elementary-school manuscript stroke templates for all 26 lowercase letters a-z.
 * Each letter has 1-2 natural handwriting variants (in normalized 0..1 box coordinates).
 */
const MANUSCRIPT_TEMPLATES: Record<string, Polyline[][]> = {
  a: [
    // Single-story 'a': oval + right vertical stem
    [
      [
        [0.74, 0.30], [0.55, 0.16], [0.26, 0.24], [0.18, 0.54],
        [0.30, 0.84], [0.58, 0.84], [0.76, 0.64],
      ],
      [[0.78, 0.18], [0.78, 0.88]],
    ],
    // Single-story 'a' with small tail
    [
      [
        [0.72, 0.28], [0.46, 0.16], [0.20, 0.36], [0.22, 0.72],
        [0.48, 0.86], [0.74, 0.68], [0.76, 0.20], [0.78, 0.86], [0.88, 0.88],
      ],
    ],
  ],
  b: [
    [
      [[0.24, 0.08], [0.24, 0.90]],
      [
        [0.24, 0.52], [0.44, 0.38], [0.72, 0.44], [0.80, 0.64],
        [0.70, 0.86], [0.44, 0.90], [0.24, 0.80],
      ],
    ],
  ],
  c: [
    [
      [
        [0.78, 0.28], [0.58, 0.16], [0.30, 0.24], [0.18, 0.50],
        [0.30, 0.78], [0.58, 0.86], [0.78, 0.74],
      ],
    ],
  ],
  d: [
    [
      [
        [0.76, 0.50], [0.56, 0.38], [0.28, 0.46], [0.20, 0.66],
        [0.30, 0.86], [0.56, 0.90], [0.76, 0.78],
      ],
      [[0.76, 0.08], [0.76, 0.90]],
    ],
  ],
  e: [
    // Continuous elementary 'e': horizontal bar then counter-clockwise loop
    [
      [
        [0.22, 0.52], [0.80, 0.52], [0.76, 0.28], [0.52, 0.16],
        [0.24, 0.28], [0.18, 0.56], [0.30, 0.82], [0.60, 0.86], [0.78, 0.76],
      ],
    ],
    // 2-stroke 'e'
    [
      [[0.22, 0.48], [0.78, 0.48]],
      [
        [0.78, 0.44], [0.68, 0.20], [0.42, 0.16], [0.20, 0.36],
        [0.22, 0.72], [0.48, 0.86], [0.78, 0.78],
      ],
    ],
  ],
  f: [
    [
      [[0.74, 0.16], [0.58, 0.08], [0.44, 0.18], [0.42, 0.42], [0.42, 0.90]],
      [[0.22, 0.42], [0.68, 0.42]],
    ],
  ],
  g: [
    [
      [
        [0.75, 0.26], [0.50, 0.14], [0.22, 0.26], [0.22, 0.50],
        [0.50, 0.60], [0.75, 0.48],
      ],
      [[0.76, 0.16], [0.76, 0.80], [0.60, 0.94], [0.30, 0.88]],
    ],
  ],
  h: [
    [
      [[0.24, 0.08], [0.24, 0.90]],
      [[0.24, 0.54], [0.44, 0.40], [0.68, 0.44], [0.76, 0.62], [0.76, 0.90]],
    ],
  ],
  i: [
    [
      [[0.50, 0.36], [0.50, 0.90]],
      [[0.49, 0.14], [0.51, 0.18]],
    ],
  ],
  j: [
    [
      [[0.56, 0.32], [0.56, 0.80], [0.44, 0.92], [0.26, 0.86]],
      [[0.55, 0.12], [0.57, 0.16]],
    ],
  ],
  k: [
    // 3-stroke 'k'
    [
      [[0.24, 0.08], [0.24, 0.90]],
      [[0.74, 0.40], [0.26, 0.64]],
      [[0.38, 0.58], [0.76, 0.90]],
    ],
    // 2-stroke 'k'
    [
      [[0.24, 0.08], [0.24, 0.90]],
      [[0.74, 0.40], [0.26, 0.64], [0.76, 0.90]],
    ],
  ],
  l: [
    [
      [[0.50, 0.08], [0.50, 0.92]],
    ],
    // Slight curved foot 'l'
    [
      [[0.46, 0.08], [0.46, 0.84], [0.58, 0.92]],
    ],
  ],
  m: [
    [
      [[0.12, 0.24], [0.12, 0.86]],
      [[0.12, 0.40], [0.28, 0.22], [0.46, 0.26], [0.50, 0.46], [0.50, 0.86]],
      [[0.50, 0.40], [0.66, 0.22], [0.84, 0.26], [0.88, 0.46], [0.88, 0.86]],
    ],
    // Continuous 1-stroke 'm'
    [
      [
        [0.12, 0.24], [0.12, 0.86], [0.14, 0.40], [0.32, 0.22], [0.50, 0.36],
        [0.50, 0.86], [0.52, 0.40], [0.70, 0.22], [0.88, 0.36], [0.88, 0.86],
      ],
    ],
  ],
  n: [
    [
      [[0.22, 0.22], [0.22, 0.88]],
      [[0.22, 0.40], [0.42, 0.20], [0.68, 0.24], [0.78, 0.44], [0.78, 0.88]],
    ],
    [
      [
        [0.22, 0.22], [0.22, 0.88], [0.24, 0.40], [0.46, 0.20],
        [0.72, 0.26], [0.78, 0.48], [0.78, 0.88],
      ],
    ],
  ],
  o: [
    [
      [
        [0.50, 0.16], [0.24, 0.26], [0.16, 0.50], [0.24, 0.76],
        [0.50, 0.86], [0.76, 0.76], [0.84, 0.50], [0.76, 0.26], [0.50, 0.16],
      ],
    ],
  ],
  p: [
    [
      [[0.24, 0.14], [0.24, 0.94]],
      [
        [0.24, 0.24], [0.46, 0.14], [0.72, 0.20], [0.80, 0.38],
        [0.70, 0.56], [0.44, 0.60], [0.24, 0.50],
      ],
    ],
  ],
  q: [
    [
      [
        [0.75, 0.26], [0.48, 0.14], [0.20, 0.28], [0.22, 0.52],
        [0.50, 0.60], [0.75, 0.48],
      ],
      [[0.76, 0.16], [0.76, 0.94]],
    ],
  ],
  r: [
    [
      [[0.30, 0.22], [0.30, 0.88]],
      [[0.30, 0.44], [0.46, 0.24], [0.68, 0.20], [0.78, 0.28]],
    ],
  ],
  s: [
    [
      [
        [0.74, 0.26], [0.54, 0.16], [0.28, 0.22], [0.24, 0.38],
        [0.48, 0.50], [0.74, 0.60], [0.72, 0.78], [0.46, 0.86], [0.24, 0.78],
      ],
    ],
  ],
  t: [
    [
      [[0.46, 0.10], [0.46, 0.84], [0.62, 0.90], [0.74, 0.84]],
      [[0.22, 0.36], [0.74, 0.36]],
    ],
    // Straight cross 't'
    [
      [[0.50, 0.10], [0.50, 0.90]],
      [[0.22, 0.36], [0.78, 0.36]],
    ],
  ],
  u: [
    [
      [[0.22, 0.20], [0.22, 0.66], [0.34, 0.84], [0.56, 0.84], [0.76, 0.64]],
      [[0.78, 0.20], [0.78, 0.86]],
    ],
    // Simple 1-stroke 'u'
    [
      [[0.22, 0.20], [0.22, 0.68], [0.38, 0.86], [0.62, 0.86], [0.78, 0.68], [0.78, 0.20]],
    ],
  ],
  v: [
    [
      [[0.18, 0.20], [0.50, 0.86], [0.82, 0.20]],
    ],
  ],
  w: [
    [
      [[0.10, 0.22], [0.28, 0.86], [0.50, 0.34], [0.72, 0.86], [0.90, 0.22]],
    ],
  ],
  x: [
    [
      [[0.20, 0.20], [0.80, 0.84]],
      [[0.80, 0.20], [0.20, 0.84]],
    ],
  ],
  y: [
    // Angular elementary 'y'
    [
      [[0.22, 0.18], [0.50, 0.56]],
      [[0.80, 0.18], [0.34, 0.94]],
    ],
    // Curved 'y'
    [
      [[0.22, 0.18], [0.24, 0.48], [0.46, 0.58], [0.74, 0.46]],
      [[0.76, 0.18], [0.76, 0.78], [0.58, 0.94], [0.30, 0.88]],
    ],
  ],
  z: [
    [
      [[0.20, 0.22], [0.80, 0.22], [0.20, 0.84], [0.82, 0.84]],
    ],
  ],
};

let cachedBitmapTemplates: BitmapTemplateEntry[] | null = null;
let cachedCloudTemplates: CloudTemplateEntry[] | null = null;

/**
 * Resamples a set of polylines into N evenly spaced points with undirected tangent vectors,
 * normalized to [-1, 1] preserving aspect ratio (with gentle floor on narrow letters).
 */
function buildPointCloud(polylines: Array<Array<{ x: number; y: number }>>): CloudPt[] | null {
  const segLengths: number[] = [];
  let totalLen = 0;

  for (const poly of polylines) {
    let len = 0;
    for (let i = 1; i < poly.length; i++) {
      len += Math.hypot(poly[i].x - poly[i - 1].x, poly[i].y - poly[i - 1].y);
    }
    segLengths.push(len);
    totalLen += len;
  }

  if (totalLen < 1e-4) return null;

  const rawPts: CloudPt[] = [];

  for (let s = 0; s < polylines.length; s++) {
    const poly = polylines[s];
    if (poly.length === 0) continue;
    const strokeLen = segLengths[s];
    const count = Math.max(
      poly.length === 1 || strokeLen < 1e-4 ? 2 : 3,
      Math.round((strokeLen / totalLen) * CLOUD_POINTS)
    );

    if (poly.length === 1 || strokeLen < 1e-4) {
      for (let k = 0; k < count; k++) {
        rawPts.push({ x: poly[0].x, y: poly[0].y, tx: 0, ty: 0 });
      }
      continue;
    }

    const step = strokeLen / Math.max(1, count - 1);
    let distAcc = 0;
    let segIdx = 0;
    let prev = poly[0];

    // Push start point
    const firstDx = poly[1].x - poly[0].x;
    const firstDy = poly[1].y - poly[0].y;
    const firstNorm = Math.hypot(firstDx, firstDy) || 1;
    rawPts.push({ x: poly[0].x, y: poly[0].y, tx: firstDx / firstNorm, ty: firstDy / firstNorm });

    let nextTarget = step;
    while (rawPts.length < CLOUD_POINTS + 16 && segIdx < poly.length - 1) {
      const curr = poly[segIdx + 1];
      const d = Math.hypot(curr.x - prev.x, curr.y - prev.y);
      if (d > 1e-6 && distAcc + d >= nextTarget) {
        const t = (nextTarget - distAcc) / d;
        const nx = prev.x + (curr.x - prev.x) * t;
        const ny = prev.y + (curr.y - prev.y) * t;
        rawPts.push({
          x: nx,
          y: ny,
          tx: (curr.x - prev.x) / d,
          ty: (curr.y - prev.y) / d,
        });
        prev = { x: nx, y: ny };
        distAcc = 0;
        nextTarget = step;
      } else {
        distAcc += d;
        prev = curr;
        segIdx++;
      }
    }
  }

  if (rawPts.length < 2) return null;

  // Subsample / pad to exact CLOUD_POINTS
  const sampled: CloudPt[] = [];
  for (let i = 0; i < CLOUD_POINTS; i++) {
    const idx = Math.min(rawPts.length - 1, Math.floor((i * rawPts.length) / CLOUD_POINTS));
    sampled.push({ ...rawPts[idx] });
  }

  // Normalize to [-1, 1] centered, preserving aspect ratio
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const p of sampled) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }

  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const scale = Math.max(maxX - minX, maxY - minY, 1e-4) / 2;

  for (const p of sampled) {
    p.x = (p.x - cx) / scale;
    p.y = (p.y - cy) / scale;
  }

  return sampled;
}

/**
 * Symmetric Chamfer similarity between two normalized point clouds with tangent orientation
 * alignment. Completely stroke-order and stroke-direction invariant.
 */
function pointCloudSimilarity(a: CloudPt[], b: CloudPt[]): number {
  const oneWay = (src: CloudPt[], dst: CloudPt[]): number => {
    let sum = 0;
    for (let i = 0; i < src.length; i++) {
      const p = src[i];
      let best = Infinity;
      for (let j = 0; j < dst.length; j++) {
        const q = dst[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const spatial = Math.sqrt(dx * dx + dy * dy);
        // Undirected tangent penalty (0 when parallel, 0.22 when perpendicular)
        const dot = Math.abs(p.tx * q.tx + p.ty * q.ty);
        const dirPenalty = (1 - dot) * 0.22;
        const cost = spatial + dirPenalty;
        if (cost < best) best = cost;
      }
      sum += best;
    }
    return sum / src.length;
  };

  const dist = 0.5 * (oneWay(a, b) + oneWay(b, a));
  // Convert mean Chamfer distance (0 = identical, ~0.45 = moderate, >1.0 = poor) into 0..1 similarity
  return Math.exp(-dist * 1.95);
}

function extractBitmapFeatures(raw: Float32Array): BitmapFeatures {
  // 1. 3x3 Gaussian-like blur to tolerate natural hand jitter
  const out = new Float32Array(GRID_SIZE * GRID_SIZE);
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      let sum = 0;
      let weight = 0;
      for (let dy = -1; dy <= 1; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= GRID_SIZE) continue;
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          if (nx < 0 || nx >= GRID_SIZE) continue;
          const w = dx === 0 && dy === 0 ? 4 : dx === 0 || dy === 0 ? 2 : 1;
          sum += raw[ny * GRID_SIZE + nx] * w;
          weight += w;
        }
      }
      out[y * GRID_SIZE + x] = sum / weight;
    }
  }
  let sq = 0;
  for (let i = 0; i < out.length; i++) {
    sq += out[i] * out[i];
  }

  // 2. 6x6 spatial cells x 4 undirected gradient orientations (HOG)
  const hog = new Float32Array(HOG_CELLS * HOG_CELLS * 4);
  const cellSize = GRID_SIZE / HOG_CELLS; // 4px per cell

  for (let y = 1; y < GRID_SIZE - 1; y++) {
    for (let x = 1; x < GRID_SIZE - 1; x++) {
      const gx = out[y * GRID_SIZE + (x + 1)] - out[y * GRID_SIZE + (x - 1)];
      const gy = out[(y + 1) * GRID_SIZE + x] - out[(y - 1) * GRID_SIZE + x];
      const mag = Math.hypot(gx, gy);
      if (mag < 1e-4) continue;

      let angle = Math.atan2(gy, gx);
      if (angle < 0) angle += Math.PI; // undirected 0..PI
      const bin = Math.min(3, Math.floor((angle / Math.PI) * 4));
      const cx = Math.min(HOG_CELLS - 1, Math.floor(x / cellSize));
      const cy = Math.min(HOG_CELLS - 1, Math.floor(y / cellSize));
      hog[(cy * HOG_CELLS + cx) * 4 + bin] += mag;
    }
  }

  let hogSq = 0;
  for (let i = 0; i < hog.length; i++) {
    hogSq += hog[i] * hog[i];
  }

  return {
    vec: out,
    norm: Math.sqrt(sq) || 1,
    hog,
    hogNorm: Math.sqrt(hogSq) || 1,
  };
}

function rasterizeCanvasToFeatures(srcCanvas: HTMLCanvasElement): BitmapFeatures | null {
  const sCtx = srcCanvas.getContext('2d');
  if (!sCtx) return null;
  const sw = srcCanvas.width;
  const sh = srcCanvas.height;
  const img = sCtx.getImageData(0, 0, sw, sh).data;

  // Tight alpha bounding box
  let minX = sw;
  let maxX = -1;
  let minY = sh;
  let maxY = -1;
  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const a = img[(y * sw + x) * 4 + 3];
      if (a > 24) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) return null;

  const bw = Math.max(1, maxX - minX + 1);
  const bh = Math.max(1, maxY - minY + 1);
  const scale = INNER_SIZE / Math.max(bw, bh);
  const dw = bw * scale;
  const dh = bh * scale;
  const ox = PAD + (INNER_SIZE - dw) / 2;
  const oy = PAD + (INNER_SIZE - dh) / 2;

  const gridCanvas = document.createElement('canvas');
  gridCanvas.width = GRID_SIZE;
  gridCanvas.height = GRID_SIZE;
  const gCtx = gridCanvas.getContext('2d');
  if (!gCtx) return null;
  gCtx.clearRect(0, 0, GRID_SIZE, GRID_SIZE);
  gCtx.drawImage(srcCanvas, minX, minY, bw, bh, ox, oy, dw, dh);

  const gData = gCtx.getImageData(0, 0, GRID_SIZE, GRID_SIZE).data;
  const raw = new Float32Array(GRID_SIZE * GRID_SIZE);
  for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
    raw[i] = gData[i * 4 + 3] / 255;
  }
  return extractBitmapFeatures(raw);
}

function buildTemplates(): {
  bitmaps: BitmapTemplateEntry[];
  clouds: CloudTemplateEntry[];
} {
  if (cachedBitmapTemplates && cachedCloudTemplates) {
    return { bitmaps: cachedBitmapTemplates, clouds: cachedCloudTemplates };
  }

  const bitmaps: BitmapTemplateEntry[] = [];
  const clouds: CloudTemplateEntry[] = [];

  const off = typeof document !== 'undefined' ? document.createElement('canvas') : null;
  const ctx = off ? off.getContext('2d') : null;
  if (off) {
    off.width = 96;
    off.height = 96;
  }

  const fontFamilies = [
    '400 66px "VarelaRound", "Hiragino Maru Gothic ProN", sans-serif',
    '400 66px Arial, Helvetica, sans-serif',
  ];

  for (const ch of ALPHABET) {
    // 1. Printed font templates (bitmap + HOG)
    if (off && ctx) {
      for (const font of fontFamilies) {
        ctx.clearRect(0, 0, off.width, off.height);
        ctx.fillStyle = '#000';
        ctx.font = font;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(ch, 48, 50);
        const feat = rasterizeCanvasToFeatures(off);
        if (feat) {
          bitmaps.push({ char: ch, feat });
        }
      }
    }

    // 2. Manuscript stroke templates (both point-cloud AND bitmap+HOG)
    const variants = MANUSCRIPT_TEMPLATES[ch] || [];
    for (const strokes of variants) {
      const polyObjs = strokes.map((poly) => poly.map(([x, y]) => ({ x, y })));
      const cloud = buildPointCloud(polyObjs);
      if (cloud) {
        clouds.push({ char: ch, cloud });
      }

      if (off && ctx) {
        ctx.clearRect(0, 0, off.width, off.height);
        ctx.strokeStyle = '#000';
        ctx.fillStyle = '#000';
        ctx.lineWidth = 7.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const poly of strokes) {
          if (poly.length === 0) continue;
          if (poly.length === 1) {
            ctx.beginPath();
            ctx.arc(14 + poly[0][0] * 68, 14 + poly[0][1] * 68, 3.8, 0, Math.PI * 2);
            ctx.fill();
            continue;
          }
          ctx.beginPath();
          ctx.moveTo(14 + poly[0][0] * 68, 14 + poly[0][1] * 68);
          for (let i = 1; i < poly.length; i++) {
            ctx.lineTo(14 + poly[i][0] * 68, 14 + poly[i][1] * 68);
          }
          ctx.stroke();
        }
        const feat = rasterizeCanvasToFeatures(off);
        if (feat) {
          bitmaps.push({ char: ch, feat });
        }
      }
    }
  }

  cachedBitmapTemplates = bitmaps;
  cachedCloudTemplates = clouds;
  return { bitmaps, clouds };
}

function cosineSimilarity(a: Float32Array, normA: number, b: Float32Array, normB: number): number {
  let dot = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
  }
  return dot / (normA * normB);
}

interface AnalyzedUserSlot {
  feat: BitmapFeatures | null;
  cloud: CloudPt[] | null;
  minY: number;
  maxY: number;
  aspectRatio: number;
  inkLength: number;
  hasTopDot: boolean;
  lowerMassCenterX: number; // 0..1 relative to bbox width
  upperMassCenterX: number; // 0..1 relative to bbox width
}

/**
 * Extracts bitmap+HOG, online point cloud, and geometric cues from a slot's user strokes.
 */
function analyzeUserStrokes(
  strokes: HandwritingStroke[],
  canvasW: number,
  canvasH: number
): AnalyzedUserSlot | null {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  let inkLength = 0;

  const pixelPolys: Array<Array<{ x: number; y: number }>> = [];
  const strokeStats: Array<{ minY: number; maxY: number; len: number }> = [];

  for (const s of strokes) {
    if (s.points.length === 0) continue;
    const pts: Array<{ x: number; y: number }> = [];
    let sMinY = Infinity;
    let sMaxY = -Infinity;
    let sLen = 0;

    for (let i = 0; i < s.points.length; i++) {
      const px = s.points[i].x * canvasW;
      const py = s.points[i].y * canvasH;
      pts.push({ x: px, y: py });
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
      if (py < sMinY) sMinY = py;
      if (py > sMaxY) sMaxY = py;
      if (i > 0) {
        const prev = pts[i - 1];
        const seg = Math.hypot(px - prev.x, py - prev.y);
        sLen += seg;
        inkLength += seg;
      }
    }

    pixelPolys.push(pts);
    strokeStats.push({ minY: sMinY, maxY: sMaxY, len: sLen });
  }

  if (!Number.isFinite(minX) || inkLength < 12) return null;

  const bw = Math.max(8, maxX - minX);
  const bh = Math.max(8, maxY - minY);
  const aspectRatio = bw / bh;

  // Detect a separate dot stroke above a taller stem (for 'i' and 'j')
  let hasTopDot = false;
  if (strokeStats.length >= 2) {
    for (let i = 0; i < strokeStats.length; i++) {
      const st = strokeStats[i];
      const isSmallDot = st.len < bh * 0.35 && (st.maxY - st.minY) < bh * 0.28;
      if (!isSmallDot) continue;
      // Check if there's another taller stroke clearly below this dot
      const hasStemBelow = strokeStats.some(
        (other, j) => j !== i && other.minY > st.maxY - bh * 0.04 && (other.maxY - other.minY) > bh * 0.35
      );
      if (hasStemBelow) {
        hasTopDot = true;
        break;
      }
    }
  }

  // Compute upper vs lower horizontal ink center (helps separate b/d and p/q)
  const midY = (minY + maxY) / 2;
  let upperSumX = 0;
  let upperCount = 0;
  let lowerSumX = 0;
  let lowerCount = 0;
  for (const poly of pixelPolys) {
    for (const p of poly) {
      const rx = (p.x - minX) / bw;
      if (p.y <= midY) {
        upperSumX += rx;
        upperCount++;
      } else {
        lowerSumX += rx;
        lowerCount++;
      }
    }
  }

  const cloud = buildPointCloud(pixelPolys);

  let feat: BitmapFeatures | null = null;
  if (typeof document !== 'undefined') {
    const off = document.createElement('canvas');
    off.width = 96;
    off.height = 96;
    const ctx = off.getContext('2d');
    if (ctx) {
      const scale = 72 / Math.max(bw, bh);
      const ox = (96 - bw * scale) / 2;
      const oy = (96 - bh * scale) / 2;

      ctx.clearRect(0, 0, 96, 96);
      ctx.strokeStyle = '#000';
      ctx.fillStyle = '#000';
      ctx.lineWidth = 7.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (const poly of pixelPolys) {
        if (poly.length === 0) continue;
        if (poly.length === 1) {
          ctx.beginPath();
          ctx.arc(ox + (poly[0].x - minX) * scale, oy + (poly[0].y - minY) * scale, 3.8, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }
        ctx.beginPath();
        ctx.moveTo(ox + (poly[0].x - minX) * scale, oy + (poly[0].y - minY) * scale);
        for (let i = 1; i < poly.length; i++) {
          ctx.lineTo(ox + (poly[i].x - minX) * scale, oy + (poly[i].y - minY) * scale);
        }
        ctx.stroke();
      }
      feat = rasterizeCanvasToFeatures(off);
    }
  }

  if (!feat && !cloud) return null;

  return {
    feat,
    cloud,
    minY: minY / canvasH,
    maxY: maxY / canvasH,
    aspectRatio,
    inkLength,
    hasTopDot,
    lowerMassCenterX: lowerCount > 0 ? lowerSumX / lowerCount : 0.5,
    upperMassCenterX: upperCount > 0 ? upperSumX / upperCount : 0.5,
  };
}

/**
 * Evaluates all strokes written on the 4-line canvas against the target word.
 */
export function judgeWrittenWord(
  word: string,
  strokes: HandwritingStroke[],
  canvasW: number,
  canvasH: number
): WordJudgeResult {
  const slots = computeLetterSlots(word);
  const { bitmaps, clouds } = buildTemplates();

  // 4-line normalized Y positions matching WritingMode.redrawCanvas
  const xHeightY = 0.43;
  const baseY = 0.70;
  const bottomY = 0.89;
  const xZoneHeight = baseY - xHeightY; // 0.27

  // Bucket strokes into letter slots
  const slotStrokes: HandwritingStroke[][] = slots.map(() => []);
  for (const stroke of strokes) {
    const idx = findSlotForStroke(stroke, slots);
    if (idx >= 0 && idx < slotStrokes.length) {
      slotStrokes[idx].push(stroke);
    }
  }

  const results: SlotJudgeResult[] = [];

  for (const slot of slots) {
    const sList = slotStrokes[slot.index];
    const analyzed = analyzeUserStrokes(sList, canvasW, canvasH);

    if (!analyzed) {
      results.push({
        slotIndex: slot.index,
        expectedChar: slot.expectedChar,
        recognizedChar: '',
        status: 'empty',
        confidence: 0,
        hintJa: `${slot.index + 1}文字目「${slot.expectedChar}」がまだ書けていないよ`,
      });
      continue;
    }

    const hasAscender = analyzed.minY < xHeightY - xZoneHeight * 0.26;
    const hasDescender = analyzed.maxY > baseY + (bottomY - baseY) * 0.24;
    const userZone: LetterZone = hasDescender
      ? 'descender'
      : hasAscender
        ? 'ascender'
        : 'xheight';

    // 1. Best bitmap + HOG similarity per letter
    const bestBitmapPerChar = new Map<string, number>();
    if (analyzed.feat) {
      for (const tpl of bitmaps) {
        const silSim = cosineSimilarity(
          analyzed.feat.vec,
          analyzed.feat.norm,
          tpl.feat.vec,
          tpl.feat.norm
        );
        const hogSim = cosineSimilarity(
          analyzed.feat.hog,
          analyzed.feat.hogNorm,
          tpl.feat.hog,
          tpl.feat.hogNorm
        );
        const fused = silSim * 0.55 + hogSim * 0.45;
        const prev = bestBitmapPerChar.get(tpl.char) ?? -1;
        if (fused > prev) bestBitmapPerChar.set(tpl.char, fused);
      }
    }

    // 2. Best online point-cloud ($P) Chamfer similarity per letter
    const bestCloudPerChar = new Map<string, number>();
    if (analyzed.cloud) {
      for (const tpl of clouds) {
        const sim = pointCloudSimilarity(analyzed.cloud, tpl.cloud);
        const prev = bestCloudPerChar.get(tpl.char) ?? -1;
        if (sim > prev) bestCloudPerChar.set(tpl.char, sim);
      }
    }

    // 3. Fuse shape signals + 4-line vertical zone + dot + geometric cues
    const rawShapePerChar = new Map<string, number>();
    const ranked = ALPHABET.map((ch) => {
      const bSim = bestBitmapPerChar.get(ch);
      const cSim = bestCloudPerChar.get(ch);
      const rawShape =
        bSim !== undefined && cSim !== undefined
          ? cSim * 0.52 + bSim * 0.48
          : (cSim ?? bSim ?? 0);
      rawShapePerChar.set(ch, rawShape);

      let score = rawShape;
      const zone = getLetterZone(ch);

      // 4-line vertical zone guidance (note: dotted 'i' can extend slightly above x-height due to its dot)
      if (ch === 'i' && analyzed.hasTopDot && !hasDescender) {
        score += 0.08;
      } else if (ch === 'j' && analyzed.hasTopDot && hasDescender) {
        score += 0.09;
      } else if (zone === userZone) {
        score += 0.065;
      } else if (
        (zone === 'ascender' && userZone === 'descender') ||
        (zone === 'descender' && userZone === 'ascender')
      ) {
        score -= 0.13;
      } else {
        score -= 0.045;
      }

      // Separate dot cue for i / j vs non-dotted vertical letters
      if (analyzed.hasTopDot && DOTTED_LETTERS.has(ch)) {
        score += 0.05;
      } else if (!analyzed.hasTopDot && ch === 'i') {
        score -= 0.05;
      }

      // Aspect ratio sanity for narrow vs wide letters
      if (NARROW_LETTERS.has(ch) && analyzed.aspectRatio > 1.05) score -= 0.09;
      if (WIDE_LETTERS.has(ch) && analyzed.aspectRatio < 0.65) score -= 0.09;
      if (ch === 'l' && analyzed.aspectRatio > 0.58) score -= 0.11;

      // Mirror-pair disambiguation (b/d and p/q) via lower/upper ink center
      if (ch === 'b' && analyzed.lowerMassCenterX < 0.42) score -= 0.06;
      if (ch === 'd' && analyzed.lowerMassCenterX > 0.58) score -= 0.06;
      if (ch === 'p' && analyzed.upperMassCenterX < 0.42) score -= 0.06;
      if (ch === 'q' && analyzed.upperMassCenterX > 0.58) score -= 0.06;

      return { char: ch, score };
    }).sort((a, b) => b.score - a.score);

    const top1 = ranked[0];
    const top2 = ranked[1];
    const expectedEntry = ranked.find((r) => r.char === slot.expectedChar);
    const expectedScore = expectedEntry?.score ?? 0;
    const expectedRawSim = rawShapePerChar.get(slot.expectedChar) ?? 0;

    // ---- Main judge: EMNIST MLP (when loaded), geometry for hints ----
    // Acceptance is kid-friendly: the expected letter passes when it is the
    // model's top-1 with decent probability, or inside the top-3 with enough
    // probability. Geometric cues rescue the known weak spots (dotted i/j
    // read as l, mirror pairs) and produce the educational hints.
    const mlp = recognizeLetterStrokes(sList, canvasW, canvasH);
    const expected = slot.expectedChar;
    const expectedZone = getLetterZone(expected);

    let zoneTip = '';
    if (expectedZone === 'ascender' && !hasAscender) {
      zoneTip = '（上の線までのばしてみよう！）';
    } else if (expectedZone === 'descender' && !hasDescender) {
      zoneTip = '（赤い線より下までのばしてみよう！）';
    } else if (DOTTED_LETTERS.has(expected) && !analyzed.hasTopDot) {
      zoneTip = '（上の点もわすれずに書こう！）';
    }

    // Gentle notes that never turn a pass into a fail: uppercase-like shape
    // (EMNIST merges cases) and a missing dot on i/j.
    const notes: string[] = [];
    if (DOTTED_LETTERS.has(expected) && !analyzed.hasTopDot) {
      notes.push(`${slot.index + 1}文字目「${expected}」は上の点も書くとバッチリだよ`);
    }
    const tallForXHeight =
      expectedZone === 'xheight' && expected !== 'i' && hasAscender && !hasDescender;
    const shapeUnlikeLowercase =
      DISTINCT_UPPERCASE.has(expected) &&
      mlp !== null &&
      mlp[0].char === expected &&
      mlp[0].prob >= 0.5 &&
      expectedRawSim < 0.34;
    if (tallForXHeight || shapeUnlikeLowercase) {
      notes.push(
        `${slot.index + 1}文字目は大文字「${expected.toUpperCase()}」みたいに書けたね。小文字「${expected}」の形も書いてみよう`
      );
    }
    const noteJa = notes.length > 0 ? notes.join('。') + '。' : undefined;

    let passed = false;
    let recognized = '?';
    let confidence = Math.min(1, Math.max(0, expectedRawSim));

    if (mlp && mlp.length > 0) {
      const rank = mlp.findIndex((r) => r.char === expected);
      const prob = rank >= 0 ? mlp[rank].prob : 0;
      confidence = prob;
      recognized = mlp[0].prob >= 0.15 ? mlp[0].char : '?';

      passed =
        (rank === 0 && prob >= 0.2) || (rank >= 0 && rank < 3 && prob >= 0.1);

      // Dotted i/j: the model often reads a dotted stem as 'l'. A separate
      // dot above the stem is decisive geometric evidence for i/j.
      if (
        !passed &&
        DOTTED_LETTERS.has(expected) &&
        analyzed.hasTopDot &&
        mlp.slice(0, 3).some((r) => r.char === expected || r.char === 'l' || r.char === 'j')
      ) {
        passed = true;
      }
      // A clear dot rules out 'l' even when the model prefers it.
      if (expected === 'l' && analyzed.hasTopDot && recognized === 'i') {
        passed = false;
      }
      // Template rescue: a strong lowercase-template match still passes when
      // the model is unsure (e.g. manuscript forms EMNIST rarely shows).
      if (!passed && top1.char === expected && expectedRawSim >= 0.58) {
        passed = true;
        confidence = Math.max(confidence, expectedRawSim);
      }
    } else {
      // Fallback (model not loaded / failed): original template acceptance.
      const isTop1Match = top1.char === expected && expectedRawSim >= 0.38;
      const isCloseTop2Match =
        top2 &&
        top2.char === expected &&
        expectedRawSim >= 0.48 &&
        top1.score - expectedScore <= 0.05;
      passed = isTop1Match || isCloseTop2Match;
      recognized = (rawShapePerChar.get(top1.char) ?? 0) >= 0.3 ? top1.char : '?';
    }

    if (passed) {
      results.push({
        slotIndex: slot.index,
        expectedChar: expected,
        recognizedChar: expected,
        status: 'ok',
        confidence,
        hintJa: 'バッチリ！',
        noteJa,
      });
    } else {
      let mirrorTip = '';
      if (MIRROR_PAIRS[expected] && recognized === MIRROR_PAIRS[expected]) {
        mirrorTip = `（「${expected}」と「${recognized}」は左右が反対だよ。まるの位置を見てみよう！）`;
      }
      const hintJa =
        recognized !== '?' && recognized !== expected
          ? `${slot.index + 1}文字目が「${recognized}」に見えるよ。「${expected}」に直してみよう！${mirrorTip}${zoneTip}`
          : `${slot.index + 1}文字目が読みとりにくいよ。「${expected}」をていねいに書き直してみよう！${zoneTip}`;

      results.push({
        slotIndex: slot.index,
        expectedChar: expected,
        recognizedChar: recognized,
        status: 'wrong',
        confidence,
        hintJa,
      });
    }
  }

  const allCorrect = results.length > 0 && results.every((r) => r.status === 'ok');
  const recognizedWord = results
    .map((r) => (r.status === 'empty' ? '_' : r.recognizedChar || '?'))
    .join('');

  let summaryJa = '';
  if (allCorrect) {
    summaryJa = `「${word.toLowerCase()}」大せいかい！ぜんぶの文字がきれいに書けたよ！`;
    const firstNote = results.find((r) => r.noteJa)?.noteJa;
    if (firstNote) summaryJa += firstNote;
  } else {
    const firstIssue = results.find((r) => r.status !== 'ok');
    const okCount = results.filter((r) => r.status === 'ok').length;
    if (okCount > 0 && firstIssue) {
      summaryJa = `あと少し！（${okCount}/${results.length}文字OK）${firstIssue.hintJa}`;
    } else if (firstIssue) {
      summaryJa = firstIssue.hintJa;
    }
  }

  return {
    allCorrect,
    recognizedWord,
    slots: results,
    summaryJa,
  };
}
