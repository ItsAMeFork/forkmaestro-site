import { createSurface, LIGHTNING, Particles, pick, rand, STARDUST } from './particles';

/** One-shot bursts over the slot cabinet. The loop only runs while something is in the air. */
export function createBurst(canvas: HTMLCanvasElement) {
  const surface = createSurface(canvas);
  if (!surface) return null;
  const particles = new Particles(460);
  let raf = 0;
  let last = 0;

  const tick = (now: number) => {
    const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
    last = now;
    particles.step(dt);
    surface.clear();
    particles.draw(surface.ctx);
    raf = particles.size && !document.hidden ? requestAnimationFrame(tick) : 0;
    if (!raf) surface.clear();
  };
  const wake = () => {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };

  /** Canvas position of a point in `el`, as fractions of its box. */
  const locate = (el: Element, fx: number, fy: number) => {
    const box = el.getBoundingClientRect();
    const own = canvas.getBoundingClientRect();
    return {
      x: box.left - own.left + box.width * fx,
      y: box.top - own.top + box.height * fy,
      w: box.width,
    };
  };

  return {
    /** Brass sparks from both ends of the payline when a reel slams home. */
    slam(reel: Element) {
      for (const side of [0, 1]) {
        const at = locate(reel, side, 0.5);
        for (let i = 0; i < 9; i++) {
          particles.add({
            shape: 'streak',
            x: at.x,
            y: at.y + rand(-14, 14),
            vx: (side ? -1 : 1) * rand(30, 200),
            vy: rand(-170, 60),
            gravity: 520,
            size: rand(1, 2.4),
            life: rand(0.2, 0.5),
            color: pick(STARDUST),
          });
        }
      }
      wake();
    },
    /** Coins and light thrown out of the winning reels. */
    win(reels: Element[], kind: 'triple' | 'fusion') {
      const each = Math.round((kind === 'triple' ? 260 : 190) / Math.max(reels.length, 1));
      for (const reel of reels) {
        const at = locate(reel, 0.5, 0.5);
        const reach = Math.max(at.w / 200, 0.62);
        for (let i = 0; i < each; i++) {
          const angle = rand(-Math.PI, 0) + rand(-0.4, 0.4);
          const speed = rand(160, 680) * reach;
          const coin = i % 2 === 0;
          const arc = kind === 'fusion' && i % 6 === 1;
          particles.add({
            shape: coin ? 'coin' : arc ? 'streak' : 'ember',
            x: at.x + rand(-0.3, 0.3) * at.w,
            y: at.y + rand(-0.2, 0.2) * at.w,
            vx: Math.cos(angle) * speed * 0.8,
            vy: Math.sin(angle) * speed,
            gravity: 560 * reach,
            drag: 1.1,
            size: coin ? rand(8, 15) * Math.max(reach, 0.8) : rand(2, 5),
            life: rand(1.2, 2.2),
            color: pick(arc ? LIGHTNING : STARDUST),
          });
        }
      }
      wake();
    },
    dispose() {
      cancelAnimationFrame(raf);
      surface.dispose();
    },
  };
}

export type Burst = NonNullable<ReturnType<typeof createBurst>>;
