import { useEffect, useRef, useState } from 'react';

/**
 * Animated count-up for a numeric stat.
 *
 * Mirrors the original `animateCounter` in script.js: the number eases from 0
 * up to `target` over `duration` ms using an ease-out cubic, formatted with
 * Indian digit grouping. The animation starts the first time the returned ref
 * scrolls into view (IntersectionObserver), and only runs once.
 *
 * @param {number} target  Final number to count to.
 * @param {number} duration Animation length in ms (default 2000).
 * @returns {[React.RefObject, number]}  [ref to attach to the number element, current value]
 */
export default function useCountUp(target, duration = 2000) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect users who prefer reduced motion — show the final value immediately.
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || startedRef.current) return;
          startedRef.current = true;

          const start = performance.now();
          const tick = (now) => {
            const elapsed = Math.min(now - start, duration);
            const eased = 1 - Math.pow(1 - elapsed / duration, 3);
            setValue(Math.floor(eased * target));
            if (elapsed < duration) requestAnimationFrame(tick);
            else setValue(target);
          };
          requestAnimationFrame(tick);

          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  const display = value.toLocaleString('en-IN');
  return [ref, display];
}
