import { runWhileVisible } from './motion';
import {
  ARCANE,
  createSurface,
  MOLTEN,
  type Particle,
  Particles,
  pick,
  rand,
  STARDUST,
  Vortex,
} from './particles';

export type ArenaMood = 'arcane' | 'molten' | 'stardust';

interface Mood {
  colors: readonly string[];
  /** Centre of the painted portal, as a fraction of the painting. */
  portal: readonly [number, number];
  rate: number;
  make: (w: number, h: number) => Particle;
}

const MOODS: Record<ArenaMood, Mood> = {
  // Loose magic leaves the portal and drifts across the courtyard.
  arcane: {
    colors: ARCANE,
    portal: [0.91, 0.47],
    rate: 24,
    make: (w, h) => ({
      shape: 'ember',
      x: w * rand(0.55, 1),
      y: h * rand(0.25, 0.85),
      vx: rand(-46, -10),
      vy: rand(-22, 8),
      sway: 20,
      size: rand(1.2, 3.2),
      life: rand(2.5, 5),
      color: pick(ARCANE),
    }),
  },
  // Embers rise out of the lava cracks in the floor.
  molten: {
    colors: MOLTEN,
    portal: [0.915, 0.5],
    rate: 40,
    make: (w, h) => ({
      shape: 'ember',
      x: w * rand(0, 1),
      y: h * rand(0.74, 1),
      vx: rand(-10, 10),
      vy: rand(-90, -30),
      gravity: -14,
      sway: 24,
      size: rand(1.5, 3.8),
      life: rand(1.6, 4),
      color: pick(MOLTEN),
    }),
  },
  // Dust falls slowly from the golden rings.
  stardust: {
    colors: STARDUST,
    portal: [0.925, 0.47],
    rate: 26,
    make: (w, h) => ({
      shape: 'star',
      x: w * rand(0.05, 1),
      y: h * rand(0, 0.6),
      vx: rand(-8, 8),
      vy: rand(8, 30),
      sway: 10,
      size: rand(1.2, 3),
      life: rand(3, 6),
      color: pick(STARDUST),
    }),
  },
};

export function startArenaFx(canvas: HTMLCanvasElement, first: ArenaMood, reduced: boolean) {
  const surface = createSurface(canvas);
  if (!surface) return null;
  const small = surface.width < 600;
  const particles = new Particles(small ? 110 : 240);
  const vortex = new Vortex(small ? 50 : 90);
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
    vortex.step(dt);
    surface.clear();
    vortex.draw(
      ctx,
      mood.colors,
      {
        x: width * mood.portal[0],
        y: height * mood.portal[1],
        rx: width * 0.05,
        ry: height * 0.2,
      },
      time,
      presence,
    );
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
