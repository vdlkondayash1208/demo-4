import { useEffect, useRef, useState } from 'react';

/**
 * Reveal-on-scroll hook.
 *
 * Replaces the `revealObs` IntersectionObserver in script.js. Returns a ref to
 * attach to the element and a `visible` flag that flips true the first time the
 * element crosses `threshold` of the viewport. Once revealed it stays revealed.
 *
 * @param {object} options  IntersectionObserver options (threshold, rootMargin…).
 * @returns {[React.RefObject, boolean]}
 */
export default function useScrollReveal(options = { threshold: 0.15 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // If IntersectionObserver is unavailable, just show the element.
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, options);

    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, visible];
}
