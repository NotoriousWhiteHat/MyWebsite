import { useEffect, type RefObject } from "react";

/**
 * Calls `onProgress(t)` with how far `ref` has travelled through the viewport:
 * 0 when its top meets the bottom of the screen, 1 when its bottom meets the top.
 * Runs on scroll via rAF and never re-renders the component.
 */
export const useScrollProgress = (ref: RefObject<HTMLElement>, onProgress: (t: number) => void) => {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const t = (vh - r.top) / (vh + r.height);
      onProgress(Math.max(0, Math.min(1, t)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
