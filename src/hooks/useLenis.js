import { useEffect, useRef } from 'react';

export function useLenis() {
  const lenisRef = useRef(null);

  useEffect(() => {
    // Skip entirely on touch devices — coarse pointer means no scroll wheel
    // to smooth, and this also saves the RAF loop's CPU/battery cost for
    // the page's whole lifetime, which otherwise runs unconditionally on
    // every device including mobile.
    if (window.matchMedia?.('(pointer: coarse)').matches) return undefined;

    // Lenis is loaded on demand: it is never needed for first paint, and on
    // touch devices it is never needed at all, so it stays out of the entry
    // bundle that every visitor must download and parse before seeing anything.
    let cancelled = false;
    let lenis = null;
    let rafId = 0;

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;

      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.2,
      });
      lenisRef.current = lenis;

      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}
