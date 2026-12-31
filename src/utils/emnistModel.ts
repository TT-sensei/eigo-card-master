/**
 * EMNIST-trained handwriting letter recognizer (MLP 784-256-128-26).
 *
 * The model weights live in `assets/models/handwriting-model.json` and are
 * fetched lazily the first time the Writing Practice mode is opened, so the
 * initial page load stays light. Inference is plain in-browser JavaScript:
 * no external APIs, no keys, no data leaves the device.
 *
 * Trained on EMNIST (Cohen et al., 2017) / NIST Special Database 19.
 * EMNIST Letters merges upper- and lowercase into 26 classes, so this model
 * judges "which letter" while the geometric checks in handwritingRecognizer
 * keep handling 4-line position, dots, and lowercase-shape hints.
 */

export interface RankedLetter {
  char: string;
  prob: number;
}

interface ModelLayerJson {
  W: { shape: [number, number]; scale: number; data: string };
  b: number[];
}

interface ModelJson {
  classes: string;
  layers: ModelLayerJson[];
}

interface DecodedLayer {
  w: Float32Array;
  rows: number;
  cols: number;
  b: Float32Array;
}

const MODEL_URL = 'assets/models/handwriting-model.json';

let decodedLayers: DecodedLayer[] | null = null;
let modelClasses = 'abcdefghijklmnopqrstuvwxyz';
let loadPromise: Promise<boolean> | null = null;
let loadFailed = false;

function decodeLayer(layer: ModelLayerJson): DecodedLayer {
  const bin = atob(layer.W.data);
  const [rows, cols] = layer.W.shape;
  const w = new Float32Array(rows * cols);
  for (let i = 0; i < bin.length && i < w.length; i++) {
    const q = (bin.charCodeAt(i) << 24) >> 24; // signed int8
    w[i] = q * layer.W.scale;
  }
  return { w, rows, cols, b: Float32Array.from(layer.b) };
}

/**
 * Starts (or returns) the lazy model download. Resolves true when the model
 * is ready, false when loading failed (callers fall back to the template
 * recognizer). Safe to call repeatedly; the fetch happens at most once
 * unless it failed, in which case a later call retries.
 */
export function preloadHandwritingModel(): Promise<boolean> {
  if (decodedLayers) return Promise.resolve(true);
  if (loadPromise) return loadPromise;
  loadFailed = false;
  loadPromise = (async () => {
    try {
      const res = await fetch(MODEL_URL);
      if (!res.ok) throw new Error(`model fetch ${res.status}`);
      const model = (await res.json()) as ModelJson;
      if (!model || !Array.isArray(model.layers) || model.layers.length === 0) {
        throw new Error('model format');
      }
      if (typeof model.classes === 'string' && model.classes.length === 26) {
        modelClasses = model.classes;
      }
      decodedLayers = model.layers.map(decodeLayer);
      return true;
    } catch {
      decodedLayers = null;
      loadFailed = true;
      loadPromise = null; // allow a retry next time the mode opens
      return false;
    }
  })();
  return loadPromise;
}

export function isHandwritingModelReady(): boolean {
  return decodedLayers !== null;
}

export function didHandwritingModelFail(): boolean {
  return loadFailed;
}

function recognizeInput(input: Float32Array): RankedLetter[] | null {
  if (!decodedLayers) return null;
  let h: Float32Array = input;
  for (let li = 0; li < decodedLayers.length; li++) {
    const { w, rows, cols, b } = decodedLayers[li];
    const out = new Float32Array(cols);
    for (let j = 0; j < cols; j++) out[j] = b[j];
    for (let i = 0; i < rows; i++) {
      const v = h[i];
      if (v === 0) continue;
      const base = i * cols;
      for (let j = 0; j < cols; j++) out[j] += v * w[base + j];
    }
    if (li < decodedLayers.length - 1) {
      for (let j = 0; j < cols; j++) if (out[j] < 0) out[j] = 0;
    }
    h = out;
  }
  let max = -Infinity;
  for (let i = 0; i < h.length; i++) if (h[i] > max) max = h[i];
  let sum = 0;
  const probs = new Float32Array(h.length);
  for (let i = 0; i < h.length; i++) {
    const e = Math.exp(h[i] - max);
    probs[i] = e;
    sum += e;
  }
  const ranked: RankedLetter[] = [];
  for (let i = 0; i < h.length; i++) {
    ranked.push({ char: modelClasses[i] || '?', prob: probs[i] / sum });
  }
  ranked.sort((a, b2) => b2.prob - a.prob);
  return ranked;
}

/**
 * Rasterizes one letter slot's strokes to the 28x28 EMNIST-style input:
 * tight bounding box fitted into 20x20, centered, soft round brush.
 * Stroke points are normalized 0..1 per axis, so they are first converted
 * to canvas pixels to preserve the true aspect ratio of the drawing.
 */
export function strokesToModelInput(
  strokes: Array<{ points: Array<{ x: number; y: number }> }>,
  canvasW: number,
  canvasH: number
): Float32Array | null {
  const S = 28;
  const INNER = 20;
  const PAD = (S - INNER) / 2;
  const polys = strokes
    .filter((s) => s.points.length > 0)
    .map((s) => s.points.map((p) => [p.x * canvasW, p.y * canvasH] as [number, number]));
  if (polys.length === 0) return null;

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const pts of polys) {
    for (const [x, y] of pts) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  const bw = Math.max(1e-4, maxX - minX);
  const bh = Math.max(1e-4, maxY - minY);
  const scale = INNER / Math.max(bw, bh);
  const ox = PAD + (INNER - bw * scale) / 2;
  const oy = PAD + (INNER - bh * scale) / 2;

  const img = new Float32Array(S * S);
  // Brush radius in grid px. A single tap (the dot of i/j) must stay clearly
  // visible, so the stamp is a soft disk rather than a single pixel.
  const R = 1.0;
  const stamp = (cx: number, cy: number) => {
    for (let y = Math.floor(cy - R - 1); y <= cy + R + 1; y++) {
      for (let x = Math.floor(cx - R - 1); x <= cx + R + 1; x++) {
        if (x < 0 || y < 0 || x >= S || y >= S) continue;
        const d = Math.hypot(x - cx, y - cy);
        const v = Math.max(0, 1 - Math.max(0, d - R + 0.5));
        const idx = y * S + x;
        if (v > img[idx]) img[idx] = v;
      }
    }
  };

  for (const poly of polys) {
    const pts = poly.map(
      ([x, y]) => [ox + (x - minX) * scale, oy + (y - minY) * scale] as [number, number]
    );
    if (pts.length === 1) {
      stamp(pts[0][0], pts[0][1]);
      continue;
    }
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 0.4));
      for (let k = 0; k <= steps; k++) {
        stamp(x0 + ((x1 - x0) * k) / steps, y0 + ((y1 - y0) * k) / steps);
      }
    }
  }
  return img;
}

/**
 * Recognizes one letter slot's strokes. Returns ranked candidates with
 * probabilities, or null when the model is not loaded (yet / failed).
 */
export function recognizeLetterStrokes(
  strokes: Array<{ points: Array<{ x: number; y: number }> }>,
  canvasW: number,
  canvasH: number
): RankedLetter[] | null {
  if (!decodedLayers) return null;
  const input = strokesToModelInput(strokes, canvasW, canvasH);
  if (!input) return null;
  return recognizeInput(input);
}
