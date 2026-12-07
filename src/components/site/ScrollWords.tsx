import { useRef, Fragment } from "react";
import { useScrollProgress, prefersReducedMotion } from "@/hooks/useScrollProgress";

/** A paragraph-set whose words light up from grey to white as you scroll through it.
 *  Wrap a word in *asterisks* to make it a highlight (lights up red). */
const ScrollWords = ({ paragraphs, className = "" }: { paragraphs: string[]; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  useScrollProgress(ref, () => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>("[data-w]");
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    // light words as the block moves from 85% of the screen up to 35%
    const t = prefersReducedMotion() ? 1 : Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height + vh * 0.5)));
    const lit = Math.round(t * words.length);
    words.forEach((w, i) => w.classList.toggle("is-lit", i < lit));
  });

  return (
    <div ref={ref} className={className}>
      {paragraphs.map((p, pi) => (
        <p key={pi}>
          {p.split(" ").map((w, wi) => {
            const hi = w.startsWith("*");
            const clean = w.replace(/\*/g, "");
            return (
              <Fragment key={wi}>
                <span data-w className={`scroll-word ${hi ? "scroll-word-hi" : ""}`}>
                  {clean}
                </span>{" "}
              </Fragment>
            );
          })}
        </p>
      ))}
    </div>
  );
};

export default ScrollWords;
