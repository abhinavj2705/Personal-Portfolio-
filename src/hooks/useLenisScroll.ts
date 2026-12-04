import { useEffect } from 'react';
import Lenis from 'lenis';
import { prefersReducedMotion, scrollToTarget } from '../utils/scroll';

export const useLenisScroll = () => {
  useEffect(() => {
    // Native touch scrolling is smoother and cheaper on phones/tablets.
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion() || coarsePointer) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
    });

    window.__lenis = lenis;

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    // Stop the animation loop while the tab is hidden so it does not burn
    // frames/CPU in the background.
    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else if (frame === 0) {
        frame = requestAnimationFrame(raf);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const handleAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const anchor = (event.target as HTMLElement | null)?.closest('a');
      if (!anchor || anchor.target === '_blank') return;

      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('#') || href.length < 2) return;

      if (href === '#home' || href === '#top') {
        event.preventDefault();
        scrollToTarget(0);
        return;
      }

      const id = href.startsWith('#') ? href.slice(1) : href;
      if (!document.getElementById(id)) return;

      event.preventDefault();
      scrollToTarget(href);
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      document.removeEventListener('visibilitychange', handleVisibility);
      cancelAnimationFrame(frame);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);
};
