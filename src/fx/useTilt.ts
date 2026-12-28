import { type RefObject, useEffect } from 'react';
import { approach, useReducedMotion } from './motion';

/**
 * Tilts a card towards the pointer and sweeps its `.glare`. Children with translateZ pop
 * out through `data-tilting`, and a `.tilt-far` picture slides back behind its window. Sleeps when the card is back at rest.
 */
export function useTilt(ref: RefObject<HTMLElement | null>, maxDegrees: number) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const glare = el.querySelector<HTMLElement>('.glare-light');
    const far = el.querySelector<HTMLElement>('.tilt-far');
    let raf = 0;
    let last = 0;
    let box = el.getBoundingClientRect();
    const now = { x: 0, y: 0, light: 0 };
    const aim = { x: 0, y: 0, light: 0 };

    const tick = (time: number) => {
      const dt = Math.min(Math.max((time - last) / 1000, 0), 0.05);
      last = time;
      now.x = approach(now.x, aim.x, 11, dt);
      now.y = approach(now.y, aim.y, 11, dt);
      now.light = approach(now.light, aim.light, 9, dt);
      const moving =
        Math.abs(now.x - aim.x) + Math.abs(now.y - aim.y) + Math.abs(now.light - aim.light) > 0.004;
      if (!moving && !aim.light) {
        el.style.transform = '';
        if (glare) glare.style.opacity = '0';
        if (far) far.style.transform = '';
        now.x = now.y = now.light = raf = 0;
        return;
      }
      el.style.transform =
        `perspective(1000px) rotateX(${(-now.y * maxDegrees).toFixed(2)}deg) ` +
        `rotateY(${(now.x * maxDegrees).toFixed(2)}deg)`;
      if (far) {
        far.style.transform = `translate3d(${(now.x * -12).toFixed(1)}px, ${(now.y * -8).toFixed(1)}px, 0)`;
      }
      if (glare) {
        glare.style.opacity = now.light.toFixed(3);
        glare.style.transform = `translate3d(${(now.x * 20).toFixed(1)}%, ${(now.y * 8).toFixed(1)}%, 0)`;
      }
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const enter = () => {
      // Measured at rest, so the tilt itself cannot feed back into the pointer position.
      if (!raf && !aim.light) box = el.getBoundingClientRect();
      aim.light = 1;
      el.dataset.tilting = '';
    };
    const move = (event: PointerEvent) => {
      if (!aim.light) enter();
      const top = box.top + startScroll - window.scrollY;
      aim.x = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width) * 2 - 1));
      aim.y = Math.max(-1, Math.min(1, ((event.clientY - top) / box.height) * 2 - 1));
      wake();
    };
    let startScroll = window.scrollY;
    const begin = (event: PointerEvent) => {
      if (!aim.light && !raf) startScroll = window.scrollY;
      enter();
      move(event);
    };
    const leave = () => {
      aim.x = aim.y = aim.light = 0;
      delete el.dataset.tilting;
      wake();
    };

    el.addEventListener('pointerenter', begin);
    el.addEventListener('pointerdown', begin);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('pointercancel', leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerenter', begin);
      el.removeEventListener('pointerdown', begin);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('pointercancel', leave);
      el.style.transform = '';
      if (far) far.style.transform = '';
      delete el.dataset.tilting;
    };
  }, [ref, maxDegrees, reduced]);
}
