/** Shared canvas toolkit. Colours follow the inked v12 art, see DESIGN_SYSTEM.md. */
export const FIRE = ['#ffd98a', '#f0862e', '#c93a1a'];
export const ARCANE = ['#e2cdf2', '#a678d0', '#6c4a9c'];
export const LIGHTNING = ['#e4fbf8', '#6fd9e0', '#2f93b8'];
export const MOLTEN = ['#ffb27a', '#e8502a', '#a81e22'];
export const STARDUST = ['#faf0d8', '#e4be6a', '#c8963e'];
export const FROST = ['#eef8ff', '#a9d8ea', '#5fc7ae'];
export const BLOOD = ['#ff9a8c', '#d8283c', '#7c1022'];

export const rand = (min: number, max: number) => min + Math.random() * (max - min);
export const pick = <T>(list: readonly T[]): T =>
  list[Math.floor(Math.random() * list.length)] as T;

const stamps = new Map<string, HTMLCanvasElement>();

/** A soft light in one colour, painted once and reused for every particle. */
function glow(color: string) {
  const cached = stamps.get(color);
  if (cached) return cached;
  const stamp = document.createElement('canvas');
  stamp.width = stamp.height = 64;
  const ctx = stamp.getContext('2d');
  if (ctx) {
    const light = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    light.addColorStop(0, color);
    light.addColorStop(0.35, `${color}66`);
    light.addColorStop(1, `${color}00`);
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, 64, 64);
  }
  stamps.set(color, stamp);
  return stamp;
}

export function drawGlow(
  ctx: CanvasRenderingContext2D,
  color: string,
  x: number,
  y: number,
  rx: number,
  ry: number,
  alpha: number,
) {
  ctx.globalAlpha = Math.min(Math.max(alpha, 0), 1);
  ctx.drawImage(glow(color), x - rx, y - ry, rx * 2, ry * 2);
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  color: string;
  shape: 'ember' | 'streak' | 'star' | 'coin';
  gravity?: number;
  drag?: number;
  /** Sideways wobble in px per second. */
  sway?: number;
  age?: number;
  phase?: number;
}

export class Particles {
  private items: Particle[] = [];
  private debt = new Map<string, number>();

  constructor(private limit: number) {}

  get size() {
    return this.items.length;
  }

  add(particle: Particle) {
    if (this.items.length >= this.limit) return;
    particle.age = 0;
    particle.phase = Math.random() * 6.28;
    this.items.push(particle);
  }

  /** Lets everything in the air die out quickly. */
  fade(seconds: number) {
    for (const p of this.items) p.life = Math.min(p.life, (p.age ?? 0) + rand(0.2, seconds));
  }

  /** Steady emitter: `rate` particles per second, whatever the frame rate. */
  emit(name: string, rate: number, dt: number, make: () => Particle) {
    let due = (this.debt.get(name) ?? 0) + rate * dt;
    for (; due >= 1; due--) this.add(make());
    this.debt.set(name, due);
  }

  step(dt: number) {
    const list = this.items;
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i] as Particle;
      p.age = (p.age ?? 0) + dt;
      if (p.age >= p.life) {
        list[i] = list[list.length - 1] as Particle;
        list.pop();
        continue;
      }
      const keep = p.drag ? Math.exp(-p.drag * dt) : 1;
      p.vx *= keep;
      p.vy = p.vy * keep + (p.gravity ?? 0) * dt;
      p.x += (p.vx + Math.sin(p.age * 5 + (p.phase ?? 0)) * (p.sway ?? 0)) * dt;
      p.y += p.vy * dt;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.globalCompositeOperation = 'lighter';
    for (const p of this.items) {
      const age = p.age ?? 0;
      const left = 1 - age / p.life;
      const alpha = Math.min(1, age * 8) * Math.min(1, left * 1.8);
      const s = p.size;
      if (p.shape === 'coin') {
        // A struck coin that flips in the air, with the ink outline of the art.
        const flip = Math.abs(Math.cos(age * 11 + (p.phase ?? 0)));
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, Math.max((s * flip) / 2, 1), s / 2, 0, 0, 6.2832);
        ctx.fillStyle = flip > 0.75 ? '#f2d58a' : '#c8963e';
        ctx.fill();
        ctx.strokeStyle = '#0b0910';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.globalCompositeOperation = 'lighter';
        continue;
      }
      if (p.shape === 'streak') {
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = s;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.045, p.y - p.vy * 0.045);
        ctx.stroke();
        continue;
      }
      const twinkle =
        p.shape === 'star' ? 0.45 + 0.55 * Math.abs(Math.sin(age * 2.4 + (p.phase ?? 0))) : 1;
      drawGlow(ctx, p.color, p.x, p.y, s * 5, s * 5, alpha * twinkle * 0.75);
      ctx.globalAlpha = alpha * twinkle;
      ctx.fillStyle = p.color;
      if (p.shape === 'star') {
        const arm = s * 2 * twinkle;
        ctx.fillRect(p.x - arm, p.y - 0.5, arm * 2, 1);
        ctx.fillRect(p.x - 0.5, p.y - arm, 1, arm * 2);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, s / 2, 0, 6.2832);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
}

/** Light that spirals around a point in the painting. Coordinates are canvas pixels. */
export class Vortex {
  private motes: { angle: number; radius: number; speed: number; width: number; tone: number }[];

  constructor(count: number) {
    this.motes = Array.from({ length: count }, () => ({
      angle: Math.random() * 6.28,
      radius: rand(0.15, 1.25),
      speed: rand(0.7, 1.3),
      width: rand(1, 3.6),
      tone: Math.floor(Math.random() * 3),
    }));
  }

  step(dt: number) {
    for (const m of this.motes) {
      m.angle += ((1.5 * m.speed) / (m.radius + 0.35)) * dt;
      m.radius -= 0.16 * m.speed * dt;
      if (m.radius < 0.12) {
        m.radius = rand(1, 1.3);
        m.angle = Math.random() * 6.28;
      }
    }
  }

  draw(
    ctx: CanvasRenderingContext2D,
    colors: readonly string[],
    at: { x: number; y: number; rx: number; ry: number },
    time: number,
    alpha = 1,
  ) {
    ctx.globalCompositeOperation = 'lighter';
    const pulse = 0.38 + 0.12 * Math.sin(time * 1.7);
    drawGlow(ctx, colors[1] as string, at.x, at.y, at.rx * 2.3, at.ry * 1.5, pulse * alpha);
    const thin = Math.min(1, Math.max(0.4, at.rx / 60)); // Finer strokes on a small portal.
    ctx.lineCap = 'round';
    for (const m of this.motes) {
      const edge = Math.min(1, (1.3 - m.radius) * 4) * Math.min(1, m.radius * 4);
      const tail = 0.5 / (m.radius + 0.4);
      ctx.globalAlpha = Math.max(0, edge) * alpha;
      ctx.strokeStyle = colors[m.tone] as string;
      ctx.lineWidth = m.width * thin;
      ctx.beginPath();
      ctx.ellipse(at.x, at.y, at.rx * m.radius, at.ry * m.radius, 0, m.angle - tail, m.angle);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
}

export interface Surface {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  clear: () => void;
  /** Trade sharpness for speed on slow devices. */
  setQuality: (maxDpr: number) => void;
  dispose: () => void;
}

/** Keeps a canvas at its CSS size (transforms ignored), with the pixel ratio capped at 2. */
export function createSurface(canvas: HTMLCanvasElement, onResize?: () => void): Surface | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  let cap = 2;
  const surface: Surface = {
    ctx,
    width: 0,
    height: 0,
    clear: () => ctx.clearRect(0, 0, surface.width, surface.height),
    setQuality: (maxDpr) => {
      cap = maxDpr;
      fit();
    },
    dispose: () => observer.disconnect(),
  };
  const fit = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, cap);
    surface.width = canvas.offsetWidth;
    surface.height = canvas.offsetHeight;
    canvas.width = Math.round(surface.width * dpr);
    canvas.height = Math.round(surface.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    onResize?.();
  };
  const observer = new ResizeObserver(fit);
  observer.observe(canvas);
  fit();
  return surface;
}
