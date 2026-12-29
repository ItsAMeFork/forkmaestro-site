import { runWhileVisible } from './motion';
import {
  ARCANE,
  BLOOD,
  createSurface,
  drawGlow,
  FIRE,
  FROST,
  MOLTEN,
  type Particle,
  Particles,
  pick,
  rand,
  STARDUST,
} from './particles';

export type ArenaMood = 'twilight' | 'frost' | 'molten' | 'stardust' | 'abyss';

/** Ellipse in the window: centre and radii as fractions of its width and height. */
interface Light {
  at: readonly [number, number];
  size: readonly [number, number];
}

interface Mood {
  colors: readonly string[];
  /** Painted light that glows and breathes. */
  lights: readonly Light[];
  rate: number;
  make: (w: number, h: number) => Particle;
}

const ember = (colors: readonly string[], x: number, y: number): Particle => ({
  shape: 'ember',
  x,
  y,
  vx: rand(-10, 10),
  vy: rand(-80, -26),
  gravity: -12,
  sway: 22,
  size: rand(1.4, 3.4),
  life: rand(1.4, 3.6),
  color: pick(colors),
});

const MOODS: Record<ArenaMood, Mood> = {
  // Two braziers burn at the gates; violet motes hang in the evening air.
  twilight: {
    colors: FIRE,
    lights: [
      { at: [0.035, 0.7], size: [0.13, 0.2] },
      { at: [0.965, 0.7], size: [0.13, 0.2] },
    ],
    rate: 30,
    make: (w, h) =>
      Math.random() < 0.6
        ? ember(FIRE, w * (Math.random() < 0.5 ? 0.035 : 0.965) + rand(-9, 9), h * rand(0.66, 0.74))
        : {
            shape: 'ember',
            x: w * rand(0.1, 0.95),
            y: h * rand(0.2, 0.85),
            vx: rand(-26, -6),
            vy: rand(-12, 6),
            sway: 16,
            size: rand(1, 2.4),
            life: rand(2.5, 5),
            color: pick(ARCANE),
          },
  },
  // Snow blows across the ledge.
  frost: {
    colors: FROST,
    lights: [{ at: [0.4, 0.26], size: [0.3, 0.26] }],
    rate: 42,
    make: (w, h) => ({
      shape: 'ember',
      x: w * rand(0, 1.15),
      y: h * rand(-0.05, 0.6),
      vx: rand(-60, -18),
      vy: rand(26, 74),
      sway: 26,
      size: rand(1.2, 3),
      life: rand(2.4, 5),
      color: pick(FROST),
    }),
  },
  // Embers rise out of the rift.
  molten: {
    colors: MOLTEN,
    lights: [{ at: [0.61, 0.55], size: [0.3, 0.3] }],
    rate: 42,
    make: (w, h) => ember(MOLTEN, w * rand(0.05, 0.95), h * rand(0.55, 1)),
  },
  // Dust falls slowly out of the star map.
  stardust: {
    colors: STARDUST,
    lights: [{ at: [0.395, 0.23], size: [0.13, 0.2] }],
    rate: 26,
    make: (w, h) => ({
      shape: 'star',
      x: w * rand(0.2, 0.82),
      y: h * rand(0, 0.7),
      vx: rand(-8, 8),
      vy: rand(8, 30),
      sway: 10,
      size: rand(1.2, 3),
      life: rand(3, 6),
      color: pick(STARDUST),
    }),
  },
  // The rose window glows, and bleeds sparks.
  abyss: {
    colors: BLOOD,
    lights: [{ at: [0.507, 0.255], size: [0.26, 0.42] }],
    rate: 30,
    make: (w, h) => ({
      shape: 'ember',
      x: w * rand(0.3, 0.72),
      y: h * rand(0.15, 0.6),
      vx: rand(-24, 24),
      vy: rand(16, 60),
      sway: 18,
      size: rand(1.4, 3.2),
      life: rand(2, 4.4),
      color: pick(BLOOD),
    }),
  },
};

export function startArenaFx(canvas: HTMLCanvasElement, first: ArenaMood, reduced: boolean) {
  const surface = createSurface(canvas);
  if (!surface) return null;
  const small = surface.width < 600;
  const particles = new Particles(small ? 110 : 240);
  let mood = MOODS[first];
  let presence = 1;

  const make = (width: number, height: number) => {
    const particle = mood.make(width, height);
    if (small) particle.size *= 0.65;
    return particle;
  };

  const render = (dt: number, time: number) => {
    const { ctx, width, height } = surface;
    presence = Math.min(1, presence + dt * 1.6);
    particles.emit('air', mood.rate * (small ? 0.5 : 1), dt, () => make(width, height));
    particles.step(dt);
    surface.clear();
    ctx.globalCompositeOperation = 'lighter';
    mood.lights.forEach(({ at, size }, i) => {
      const flicker = 0.24 + 0.05 * Math.sin(time * 2.3 + i * 2) + 0.03 * Math.sin(time * 9 + i);
      drawGlow(
        ctx,
        mood.colors[1] as string,
        width * at[0],
        height * at[1],
        width * size[0],
        height * size[1],
        flicker * presence,
      );
    });
    particles.draw(ctx);
  };
  const still = () => {
    for (let i = 0; i < 60; i++) render(0.05, 2);
  };

  let stop = () => {};
  let observer: ResizeObserver | undefined;
  if (reduced) {
    observer = new ResizeObserver(() => render(0, 2));
    observer.observe(canvas);
    still();
  } else {
    stop = runWhileVisible(canvas, render);
  }

  return {
    setMood(next: ArenaMood) {
      if (MOODS[next] === mood) return;
      mood = MOODS[next];
      if (reduced) {
        for (let i = 0; i < 4; i++) particles.step(2);
        presence = 1;
        still();
        return;
      }
      // The new light starts dark and the new air arrives in one gust.
      presence = 0;
      particles.fade(0.7);
      for (let i = 0; i < (small ? 18 : 40); i++) {
        particles.add(make(surface.width, surface.height));
      }
    },
    dispose() {
      stop();
      observer?.disconnect();
      surface.dispose();
    },
  };
}
