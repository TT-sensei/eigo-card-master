import { ThemeId } from './types';

interface FloatingShape {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  color: string;
  kind: 'dot' | 'star' | 'ring' | 'petal';
  phase: number;
  rot: number;
  vrot: number;
}

const THEME_PALETTES: Record<ThemeId, string[]> = {
  classic: [
    'rgba(251, 191, 36, 0.22)',
    'rgba(56, 189, 248, 0.20)',
    'rgba(244, 114, 182, 0.18)',
    'rgba(52, 211, 153, 0.20)',
    'rgba(167, 139, 250, 0.18)',
  ],
  sakura: [
    'rgba(244, 114, 182, 0.34)',
    'rgba(251, 146, 195, 0.36)',
    'rgba(253, 186, 210, 0.42)',
    'rgba(249, 168, 212, 0.30)',
    'rgba(254, 205, 211, 0.40)',
  ],
  pastel: [
    'rgba(167, 139, 250, 0.26)',
    'rgba(244, 114, 182, 0.22)',
    'rgba(94, 234, 212, 0.28)',
    'rgba(253, 224, 71, 0.26)',
    'rgba(125, 211, 252, 0.28)',
  ],
  space: [
    'rgba(253, 224, 71, 0.55)',
    'rgba(147, 197, 253, 0.45)',
    'rgba(196, 181, 253, 0.42)',
    'rgba(244, 114, 182, 0.32)',
    'rgba(255, 255, 255, 0.50)',
  ],
};

export class AmbientCanvas {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private shapes: FloatingShape[] = [];
  private width = 1280;
  private height = 720;
  private time = 0;
  private theme: ThemeId = 'classic';
  private resizeBound: () => void;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.resizeBound = () => this.resize();
    this.resize();
    this.seedShapes();
    window.addEventListener('resize', this.resizeBound);
  }

  setTheme(theme: ThemeId): void {
    if (this.theme === theme) return;
    this.theme = theme;
    this.seedShapes();
  }

  private resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = window.innerWidth || document.documentElement.clientWidth || 360;
    const vh = window.innerHeight || document.documentElement.clientHeight || 640;
    this.width = Math.max(320, vw);
    this.height = Math.max(320, vh);
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  private seedShapes(): void {
    this.shapes = [];
    const palette = THEME_PALETTES[this.theme] || THEME_PALETTES.classic;
    const count = this.theme === 'space' ? 36 : 26;

    for (let i = 0; i < count; i++) {
      let kind: FloatingShape['kind'] = 'dot';
      let vx = (i % 2 === 0 ? 1 : -1) * (5 + (i % 4) * 2.5);
      let vy = -4 - (i % 3) * 3;
      let r = 6 + (i % 5) * 4.5;

      if (this.theme === 'sakura') {
        kind = i % 4 === 0 ? 'star' : 'petal';
        vx = 8 + (i % 5) * 3;
        vy = 10 + (i % 4) * 4;
        r = 7 + (i % 4) * 3;
      } else if (this.theme === 'pastel') {
        const kinds: FloatingShape['kind'][] = ['dot', 'star', 'ring'];
        kind = kinds[i % kinds.length];
        vx = (i % 2 === 0 ? 1 : -1) * (4 + (i % 3) * 2);
        vy = -6 - (i % 4) * 2.5;
        r = 7 + (i % 5) * 4.8;
      } else if (this.theme === 'space') {
        kind = i % 6 === 0 ? 'ring' : i % 2 === 0 ? 'star' : 'dot';
        vx = (i % 2 === 0 ? 1 : -1) * (2 + (i % 3) * 1.2);
        vy = -2 - (i % 3) * 1.5;
        r = kind === 'ring' ? 10 + (i % 3) * 4 : 2.5 + (i % 4) * 2.2;
      } else {
        const kinds: FloatingShape['kind'][] = ['dot', 'star', 'ring'];
        kind = kinds[i % kinds.length];
      }

      this.shapes.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r,
        vx,
        vy,
        color: palette[i % palette.length],
        kind,
        phase: i * 0.7,
        rot: (i * 0.9) % (Math.PI * 2),
        vrot: (i % 2 === 0 ? 1 : -1) * (0.4 + (i % 3) * 0.25),
      });
    }
  }

  step(dt: number): void {
    this.time += dt;
    for (const s of this.shapes) {
      const sway = this.theme === 'sakura' ? Math.sin(this.time * 1.5 + s.phase) * 12 : 0;
      s.x += (s.vx + sway) * dt;
      s.y += s.vy * dt;
      s.rot += s.vrot * dt;

      if (s.y < -30) s.y = this.height + 30;
      if (s.y > this.height + 30) s.y = -30;
      if (s.x < -30) s.x = this.width + 30;
      if (s.x > this.width + 30) s.x = -30;
    }
  }

  draw(): void {
    const ctx = this.ctx;
    if (!ctx) return;

    if (this.theme === 'sakura') {
      const grad = ctx.createLinearGradient(0, 0, 0, this.height);
      grad.addColorStop(0, '#FFF5F8');
      grad.addColorStop(1, '#FCE7F3');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.width, this.height);
    } else if (this.theme === 'pastel') {
      const grad = ctx.createLinearGradient(0, 0, this.width, this.height);
      grad.addColorStop(0, '#F3EEFF');
      grad.addColorStop(0.5, '#FDF2F8');
      grad.addColorStop(1, '#E6FAF5');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.width, this.height);
    } else if (this.theme === 'space') {
      const grad = ctx.createLinearGradient(0, 0, 0, this.height);
      grad.addColorStop(0, '#141B34');
      grad.addColorStop(0.55, '#1D274A');
      grad.addColorStop(1, '#26234E');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.width, this.height);
    } else {
      ctx.fillStyle = '#F7F4EC';
      ctx.fillRect(0, 0, this.width, this.height);
    }

    // Subtle background dot-grid / starfield texture
    ctx.fillStyle =
      this.theme === 'space'
        ? 'rgba(226, 232, 240, 0.14)'
        : this.theme === 'sakura'
          ? 'rgba(219, 39, 119, 0.08)'
          : 'rgba(148, 163, 184, 0.16)';
    const gap = this.theme === 'space' ? 54 : 36;
    for (let gx = 18; gx < this.width; gx += gap) {
      for (let gy = 18; gy < this.height; gy += gap) {
        ctx.fillRect(gx, gy, 2, 2);
      }
    }

    for (const s of this.shapes) {
      const pulse = 1 + Math.sin(this.time * (this.theme === 'space' ? 2.4 : 1.4) + s.phase) * 0.16;
      const r = s.r * pulse;
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.fillStyle = s.color;
      ctx.strokeStyle = s.color;
      if (s.kind === 'dot') {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
      } else if (s.kind === 'ring') {
        ctx.lineWidth = this.theme === 'space' ? 2 : 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
      } else if (s.kind === 'petal') {
        ctx.rotate(s.rot);
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.bezierCurveTo(r * 0.85, -r * 0.4, r * 0.7, r * 0.75, 0, r);
        ctx.bezierCurveTo(-r * 0.7, r * 0.75, -r * 0.85, -r * 0.4, 0, -r);
        ctx.fill();
      } else {
        // 4-point sparkle
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.quadraticCurveTo(0, 0, r, 0);
        ctx.quadraticCurveTo(0, 0, 0, r);
        ctx.quadraticCurveTo(0, 0, -r, 0);
        ctx.quadraticCurveTo(0, 0, 0, -r);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  destroy(): void {
    window.removeEventListener('resize', this.resizeBound);
  }
}
