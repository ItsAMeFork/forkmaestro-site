import { useSyncExternalStore } from 'react';

const query = window.matchMedia('(prefers-reduced-motion: reduce)');

const subscribe = (notify: () => void) => {
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
};

export const useReducedMotion = () => useSyncExternalStore(subscribe, () => query.matches);

/** Calls `frame` every animation frame, only while `el` is on screen and the tab is visible. */
export function runWhileVisible(el: Element, frame: (dt: number, time: number) => void) {
  let raf = 0;
  let last = 0;
  let time = 0;
  let onScreen = false;

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
    last = now;
    time += dt;
    frame(dt, time);
  };
  const sync = () => {
    const run = onScreen && !document.hidden;
    if (run && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    } else if (!run && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  const observer = new IntersectionObserver((entries) => {
    onScreen = entries.at(-1)?.isIntersecting ?? false;
    sync();
  });
  observer.observe(el);
  document.addEventListener('visibilitychange', sync);

  return () => {
    cancelAnimationFrame(raf);
    observer.disconnect();
    document.removeEventListener('visibilitychange', sync);
  };
}

/** Frame-rate independent easing towards a target. */
export const approach = (from: number, to: number, speed: number, dt: number) =>
  from + (to - from) * (1 - Math.exp(-speed * dt));
