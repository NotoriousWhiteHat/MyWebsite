import { useEffect, useRef } from "react";
import { useScrollProgress, prefersReducedMotion } from "@/hooks/useScrollProgress";

/** A giant outlined word that fills with red, left to right, as it scrolls into view. */
const FillWord = ({ word }: { word: string }) => {
  const ref = useRef<HTMLHeadingElement>(null);

  useScrollProgress(ref, () => {
    const el = ref.current;
    if (!el) return;
    // fills as the word rises from the bottom 10% of the screen to the middle,
    // so it completes even though it sits at the very end of the page
    const top = el.getBoundingClientRect().top;
    const vh = window.innerHeight;
    const t = (vh * 0.95 - top) / (vh * 0.33);
    const p = prefersReducedMotion() ? 100 : Math.max(0, Math.min(1, t)) * 100;
    el.style.setProperty("--p", `${p}%`);
  });

  // Always fit the word to the container width, so it never runs off small screens.
  useEffect(() => {
    const el = ref.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    const fit = () => {
      el.style.fontSize = "100px";
      const w = el.scrollWidth;
      const target = Math.min(box.clientWidth / w, 1.36) * 100; // cap ~136px (8.5rem)
      el.style.fontSize = `${Math.floor(target * 0.98)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [word]);

  return (
    <h2
      ref={ref}
      className="font-display inline-block whitespace-nowrap uppercase leading-none"
      style={{
        color: "transparent",
        WebkitTextStroke: "1.5px rgba(243,239,233,0.45)",
        backgroundImage: "linear-gradient(90deg, #ff2e4d var(--p,0%), transparent var(--p,0%))",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
      }}
    >
      {word}
    </h2>
  );
};

export default FillWord;
