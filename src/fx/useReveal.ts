import { useEffect } from 'react';
import { useReducedMotion } from './motion';

/**
 * Staggered scroll reveals for [data-reveal] blocks and the children of [data-reveal-group].
 * Content is visible by default. Only this script hides it, only below the first screen, and
 * only after the observer that will show it again exists.
 */
export function useReveal() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !('IntersectionObserver' in window)) return;
    const items = [
      ...document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-group] > *'),
    ];
    const timers: number[] = [];
    const show = (el: HTMLElement) => {
      if (el.dataset.reveal === 'hidden') el.dataset.reveal = 'shown';
    };
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          // Also show what a jump link skipped.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          el.style.transitionDelay = `${Math.min(order++, 6) * 70}ms`;
          show(el);
          observer.unobserve(el);
          // Hand the element back untouched, so its own transitions keep their timing.
          timers.push(
            window.setTimeout(() => {
              el.style.transitionDelay = '';
              el.dataset.reveal = '';
            }, 1400),
          );
        }
      },
      { rootMargin: '0px 0px -7% 0px' },
    );
    for (const el of items) {
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      el.dataset.reveal = 'hidden';
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      timers.forEach(window.clearTimeout);
      for (const el of items) {
        show(el);
        el.style.transitionDelay = '';
      }
    };
  }, [reduced]);
}
