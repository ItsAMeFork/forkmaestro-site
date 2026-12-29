import { approach, runWhileVisible } from './motion';
import {
  createSurface,
  drawGlow,
  FIRE,
  LIGHTNING,
  Particles,
  pick,
  rand,
  STARDUST,
  Vortex,
} from './particles';

const PERSPECTIVE = 1400;
const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)');

/** The most the stage turns, in radians. */
const MAX_YAW = 0.052;
const MAX_PITCH = 0.034;

/**
 * Depth in px, how far a plane slides sideways when looking fully to one side (px, on a
 * 1440px scene) and how far it slides per px of scroll. Far planes slide against the pointer
 * and near planes with it: the turn alone hardly moves sprites that stand near the pivot.
 */
const PLANES = {
  sky: { z: -420, slide: -22, scroll: 0.24 },
  title: { z: -190, slide: -4, scroll: 0.1 },
  boss: { z: -70, slide: 26, scroll: 0.07 },
  back: { z: -20, slide: 16, scroll: 0.04 },
  middle: { z: 70, slide: 28, scroll: -0.02 },
  front: { z: 160, slide: 44, scroll: -0.07 },
};
export type PlaneName = keyof typeof PLANES;
const NAMES = Object.keys(PLANES) as PlaneName[];

/** Points in the art, as fractions of the picture they are painted in. */
const FLAME_TIP = [0.04, 0.66] as const;
const FLAME_MOUTH = [0.23, 0.45] as const;
const ORB = [0.87, 0.21] as const;
const FIREBALL = [0.78, 0.33] as const;
const SUN = [0.507, 0.2] as const;
/** Radius of the black sun, as a fraction of the width of its canvas. */
const SUN_RADIUS = 0.158;

const snap = (value: number) => {
  const dpr = window.devicePixelRatio || 1;
  return Math.round(value * dpr) / dpr;
};

type Point = { x: number; y: number };
type Box = { x: number; y: number; w: number; h: number };

interface HeroElements {
  scene: HTMLElement;
  planes: Record<PlaneName, HTMLElement>;
  portalCanvas: HTMLCanvasElement;
  frontCanvas: HTMLCanvasElement;
}

/** One soft bank of mist, painted once. */
function paintMist() {
  const bank = document.createElement('canvas');
  bank.width = 320;
  bank.height = 96;
  const ctx = bank.getContext('2d');
  if (ctx) {
    for (let i = 0; i < 46; i++) {
      const reach = Math.random() * 2 - 1;
      const size = rand(22, 46) * (1 - Math.abs(reach) * 0.5);
      const x = 160 + reach * 108;
      drawGlow(ctx, '#7a6a96', x, 50 + rand(-12, 14), size * 1.4, size * 0.72, 0.16);
    }
  }
  return bank;
}

function bolt(ctx: CanvasRenderingContext2D, from: Point, to: Point, rough: number) {
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  for (let i = 1; i < 8; i++) {
    const t = i / 8;
    ctx.lineTo(
      from.x + (to.x - from.x) * t + rand(-rough, rough),
      from.y + (to.y - from.y) * t + rand(-rough, rough),
    );
  }
  ctx.lineTo(to.x, to.y);
}

export function startHeroStage(el: HeroElements, reduced: boolean) {
  // Rest layout, measured on resize only. offset* ignores transforms, so this never drifts.
  let boxes: Record<'sky' | 'boss' | 'back' | 'middle', Box> | null = null;
  /** Sideways slide relative to a 1440px scene. */
  let reach = 1;
  const boxOf = (plane: HTMLElement, selector: string): Box => {
    const art = plane.querySelector<HTMLElement>(selector);
    return {
      x: art?.offsetLeft ?? 0,
      y: art?.offsetTop ?? 0,
      w: art?.offsetWidth ?? 0,
      h: art?.offsetHeight ?? 0,
    };
  };
  function measure() {
    reach = Math.min(Math.max(el.scene.offsetWidth / 1440, 0.5), 1.25);
    boxes = {
      sky: boxOf(el.planes.sky, '.scene-stage'),
      boss: boxOf(el.planes.boss, '.sprite'),
      back: boxOf(el.planes.back, '.sprite'),
      middle: boxOf(el.planes.middle, '.sprite'),
    };
  }

  const front = createSurface(el.frontCanvas, () => measure());
  const portal = createSurface(el.portalCanvas);
  if (!front || !portal) return () => {};
  portal.setQuality(1.5);

  const small = el.scene.offsetWidth < 900;
  const particles = new Particles(small ? 190 : 380);
  const vortex = new Vortex(small ? 64 : 120);
  const mist = paintMist();
  const banks = Array.from({ length: small ? 5 : 8 }, (_, i) => ({
    x: (i + Math.random()) / (small ? 5 : 8),
    y: rand(0.84, 1),
    speed: rand(0.008, 0.022) * (i % 3 === 0 ? -1 : 1),
    width: rand(0.5, 0.85),
    alpha: rand(0.26, 0.5),
  }));

  let lookX = 0;
  let lookY = 0;
  let yaw = 0;
  let pitch = 0;
  let aimX = 0;
  let aimY = 0;
  let scroll = 0;

  /** Where a plane has slid to, before the camera turns. */
  const offset = (name: PlaneName) => {
    const { slide, scroll: drift } = PLANES[name];
    return { x: lookX * slide * reach, y: lookY * slide * reach * 0.2 + scroll * drift };
  };

  /** Same maths as the CSS transforms, so effects stay glued to the art while it tilts. */
  const project = (
    name: 'sky' | 'boss' | 'back' | 'middle',
    [fx, fy]: readonly [number, number],
  ): Point => {
    const box = (boxes as NonNullable<typeof boxes>)[name];
    const { z } = PLANES[name];
    const slid = offset(name);
    const fit = (PERSPECTIVE - z) / PERSPECTIVE;
    const cx = front.width / 2;
    const cy = front.height / 2;
    const x = (box.x + box.w * fx - cx) * fit + slid.x;
    const y = (box.y + box.h * fy - cy) * fit + slid.y;
    const x1 = x * Math.cos(yaw) + z * Math.sin(yaw);
    const z1 = z * Math.cos(yaw) - x * Math.sin(yaw);
    const y1 = y * Math.cos(pitch) - z1 * Math.sin(pitch);
    const z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch);
    const scale = PERSPECTIVE / (PERSPECTIVE - z2);
    return { x: cx + x1 * scale, y: cy + y1 * scale };
  };

  const pose = (dt: number, time: number) => {
    // Without a mouse the stage looks around by itself, one sweep in about nine seconds.
    const idle = FINE_POINTER.matches ? 0.12 : 0.85;
    lookX = approach(lookX, aimX + Math.sin(time * 0.7) * idle, 5, dt);
    lookY = approach(lookY, aimY + Math.sin(time * 0.45 + 1) * idle * 0.35, 5, dt);
    yaw = lookX * MAX_YAW;
    pitch = -lookY * MAX_PITCH;
    scroll = approach(scroll, Math.min(window.scrollY, 1200), 14, dt);
    // Every plane carries the full camera itself. One shared preserve-3d rig looks identical,
    // but makes the browser depth-sort all layers each frame, which cost most of the frame rate.
    const camera = `perspective(${PERSPECTIVE}px) rotateX(${pitch.toFixed(5)}rad) rotateY(${yaw.toFixed(5)}rad)`;
    for (const name of NAMES) {
      const { z } = PLANES[name];
      const { x, y } = offset(name);
      if (name === 'title') {
        // Lettering only slides, on whole device pixels, so its edges stay sharp.
        el.planes.title.style.transform = `translate3d(${snap(x + z * Math.sin(yaw))}px, ${snap(y - z * Math.sin(pitch))}px, 0)`;
        continue;
      }
      const fit = (PERSPECTIVE - z) / PERSPECTIVE;
      el.planes[name].style.transform =
        `${camera} translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z}px) scale(${fit})`;
    }
  };

  let arcs: { angle: number; reach: number; until: number }[] = [];

  const render = (dt: number, time: number, paint = true) => {
    if (!boxes) return;
    const { ctx, width, height } = front;
    const unit = boxes.boss.w / 512;
    const orbSize = boxes.back.w * 0.15;
    const tip = project('boss', FLAME_TIP);
    const mouth = project('boss', FLAME_MOUTH);
    const orb = project('back', ORB);
    const sun = project('sky', SUN);
    const fireball = project('middle', FIREBALL);
    const cast = boxes.middle.w;

    particles.emit('fire', small ? 34 : 64, dt, () => {
      const t = Math.random();
      return {
        shape: 'ember',
        x: tip.x + (mouth.x - tip.x) * t + rand(-22, 22) * unit,
        y: tip.y + (mouth.y - tip.y) * t + rand(-16, 16) * unit,
        vx: rand(-90, 14) * unit,
        vy: rand(-170, -50) * unit,
        gravity: -26 * unit,
        sway: 26 * unit,
        size: rand(1.5, 5) * Math.max(unit, 0.6),
        life: rand(0.7, 2.8),
        color: pick(FIRE),
      };
    });
    particles.emit('orb', small ? 12 : 20, dt, () => {
      const angle = Math.random() * 6.28;
      const speed = rand(30, 130) * (orbSize / 38);
      return {
        shape: 'streak',
        x: orb.x + Math.cos(angle) * orbSize * 0.7,
        y: orb.y + Math.sin(angle) * orbSize * 0.7,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 90,
        size: rand(1, 2.2),
        life: rand(0.25, 0.7),
        color: pick(LIGHTNING),
      };
    });
    // Sparks fly off the Pyromancer's hand.
    particles.emit('fireball', small ? 10 : 20, dt, () => ({
      shape: 'ember',
      x: fireball.x + rand(-0.1, 0.14) * cast,
      y: fireball.y + rand(-0.1, 0.1) * cast,
      vx: rand(6, 60),
      vy: rand(-66, -14),
      sway: 18,
      size: rand(1.2, 3),
      life: rand(0.6, 1.7),
      color: pick(FIRE),
    }));
    // Ash and gold dust rain out of the eclipse over the whole stage.
    particles.emit('ash', small ? 10 : 22, dt, () => ({
      shape: 'ember',
      x: sun.x + rand(-0.55, 0.55) * width,
      y: rand(-0.02, 0.6) * height,
      vx: rand(-26, 10),
      vy: rand(10, 40),
      sway: 20,
      size: rand(1, 2.6),
      life: rand(3, 6),
      color: pick(Math.random() < 0.6 ? FIRE : STARDUST),
    }));
    particles.step(dt);
    vortex.step(dt);
    if (!paint) return;

    portal.clear();
    const centre = portal.width / 2;
    const radius = portal.width * SUN_RADIUS;
    const corona = { x: centre, y: centre, rx: radius * 1.9, ry: radius * 1.9 };
    vortex.draw(portal.ctx, FIRE, corona, time, 0.5);
    // The sun itself stays black: the light only circles around it.
    portal.ctx.globalCompositeOperation = 'destination-out';
    portal.ctx.beginPath();
    portal.ctx.arc(centre, centre, radius, 0, 6.2832);
    portal.ctx.fill();
    portal.ctx.globalCompositeOperation = 'source-over';

    front.clear();
    // Mist rolls over the flagstones, behind the light.
    for (const bank of banks) {
      bank.x += bank.speed * dt;
      const span = 1 + bank.width;
      const x = (((bank.x % span) + span) % span) - bank.width;
      const w = bank.width * Math.max(width, 700);
      ctx.globalAlpha = bank.alpha * (0.8 + 0.2 * Math.sin(time * 0.4 + bank.width * 40));
      ctx.drawImage(mist, x * width, bank.y * height - w * 0.13, w, w * 0.24);
    }

    // Firelight: two slow waves and one fast one read as a flicker, never as a strobe.
    ctx.globalCompositeOperation = 'lighter';
    const flicker =
      0.72 +
      0.13 * Math.sin(time * 7.3) +
      0.09 * Math.sin(time * 12.7 + 1) +
      0.06 * Math.sin(time * 23);
    const fire = { x: (tip.x + mouth.x) / 2, y: (tip.y + mouth.y) / 2 };
    drawGlow(ctx, '#e8641f', fire.x, fire.y, 190 * unit, 160 * unit, 0.62 * flicker);
    drawGlow(ctx, '#f0862e', fire.x, height * 0.92, 270 * unit, 52 * unit, 0.46 * flicker);
    drawGlow(ctx, '#f0862e', fireball.x, fireball.y, cast * 0.4, cast * 0.34, 0.4 * flicker);

    drawGlow(
      ctx,
      '#4fb8cc',
      orb.x,
      orb.y,
      orbSize * 2.4,
      orbSize * 2.4,
      0.36 + 0.1 * Math.sin(time * 5.1),
    );
    arcs = arcs.filter((arc) => arc.until > time);
    while (arcs.length < 4) {
      arcs.push({
        angle: Math.random() * 6.28,
        reach: rand(0.8, 1.55),
        until: time + rand(0.08, 0.3),
      });
    }
    ctx.lineJoin = 'round';
    for (const arc of arcs) {
      const end = {
        x: orb.x + Math.cos(arc.angle) * orbSize * arc.reach,
        y: orb.y + Math.sin(arc.angle) * orbSize * arc.reach,
      };
      bolt(ctx, orb, end, orbSize * 0.17);
      ctx.globalAlpha = 0.45;
      ctx.strokeStyle = '#2f93b8';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.globalAlpha = 0.95;
      ctx.strokeStyle = '#e4fbf8';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    particles.draw(ctx);
  };

  if (reduced) {
    // One painted still: no movement, but the scene keeps its light.
    for (const name of NAMES) el.planes[name].style.transform = '';
    for (let i = 0; i < 50; i++) render(0.04, i * 0.04, false);
    const still = () => {
      measure();
      render(0, 2);
    };
    still();
    const observer = new ResizeObserver(still);
    observer.observe(el.scene);
    return () => {
      observer.disconnect();
      front.dispose();
      portal.dispose();
    };
  }

  const look = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    aimX = (event.clientX / window.innerWidth) * 2 - 1;
    aimY = Math.min((event.clientY / window.innerHeight) * 2 - 1, 1);
  };
  const rest = () => {
    aimX = 0;
    aimY = 0;
  };
  window.addEventListener('pointermove', look, { passive: true });
  document.documentElement.addEventListener('pointerleave', rest);

  // Quality governor: a device that cannot hold the pace gets a lighter canvas, once.
  let frames = 0;
  let slow = 0;
  const stop = runWhileVisible(el.scene, (dt, time) => {
    pose(dt, time);
    render(dt, time);
    frames++;
    if (dt > 0.024) slow++;
    if (frames === 90) {
      if (slow > 45) {
        front.setQuality(1);
        portal.setQuality(1);
      }
      frames = -100000;
    }
  });

  return () => {
    stop();
    window.removeEventListener('pointermove', look);
    document.documentElement.removeEventListener('pointerleave', rest);
    front.dispose();
    portal.dispose();
  };
}
