import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@";

/**
 * Text that "decrypts" into place once on load: each letter cycles through
 * random glyphs, then locks in from left to right. Every letter keeps the
 * width of its final character, so the layout never jumps.
 */
const DecodeText = ({ text, duration = 1100, delay = 0 }: { text: string; duration?: number; delay?: number }) => {
  const [locked, setLocked] = useState(0);
  const [noise, setNoise] = useState<string[]>(() => text.split("").map(() => ""));

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setLocked(text.length);
      return;
    }
    const start = performance.now() + delay;
    let raf = 0;
    let lastSwap = 0;
    const tick = (now: number) => {
      const t = Math.max(0, Math.min(1, (now - start) / duration));
      const n = Math.floor(t * text.length);
      setLocked(n);
      if (now - lastSwap > 45) {
        lastSwap = now;
        setNoise(text.split("").map(() => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]));
      }
      if (t < 1) raf = requestAnimationFrame(tick);
      else setLocked(text.length);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, duration, delay]);

  return (
    <span aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} aria-hidden className="relative inline-block">
          <span className={i < locked ? "" : "invisible"}>{ch}</span>
          {i >= locked && (
            <span className="absolute inset-0 flex justify-center overflow-hidden text-[var(--red)]">{noise[i]}</span>
          )}
        </span>
      ))}
    </span>
  );
};

export default DecodeText;
