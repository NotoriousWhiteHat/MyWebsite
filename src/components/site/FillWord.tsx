import { useRef } from "react";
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

  return (
    <h2
      ref={ref}
      className="font-display whitespace-nowrap text-[clamp(2.25rem,8.4vw,8.5rem)] uppercase leading-none"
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
