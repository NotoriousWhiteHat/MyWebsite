import { useRef } from "react";
import { useScrollProgress, prefersReducedMotion } from "@/hooks/useScrollProgress";

const WORDS = ["Scripting", "Live ops", "Anti-cheat", "Game dev"];

/** Two rows of giant words that slide in opposite directions as you scroll. */
const ScrollType = () => {
  const section = useRef<HTMLElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);

  useScrollProgress(section, (t) => {
    if (prefersReducedMotion()) return;
    const shift = (t - 0.5) * 40; // vw
    if (a.current) a.current.style.transform = `translate3d(${-shift - 10}vw,0,0)`;
    if (b.current) b.current.style.transform = `translate3d(${shift - 30}vw,0,0)`;
  });

  const row = (outlined: boolean) =>
    [...WORDS, ...WORDS, ...WORDS].map((w, i) => (
      <span key={i} className="flex items-center">
        <span className={`px-[0.25em] ${outlined ? "text-outline" : "text-[var(--bone)]"}`}>{w}</span>
        <span className="text-[0.35em] text-[var(--red)]">✦</span>
      </span>
    ));

  return (
    <section ref={section} aria-label="Scripting, live ops, anti-cheat, game dev" className="overflow-hidden bg-[var(--ink)] py-16 md:py-24">
      <div aria-hidden className="font-display select-none whitespace-nowrap text-[clamp(3.5rem,11vw,10rem)] uppercase leading-[1.05]">
        <div ref={a} className="flex w-max will-change-transform">
          {row(false)}
        </div>
        <div ref={b} className="flex w-max will-change-transform">
          {row(true)}
        </div>
      </div>
    </section>
  );
};

export default ScrollType;
