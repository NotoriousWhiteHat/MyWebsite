import { useEffect, useRef, useState } from "react";

/**
 * Counts a figure like "3.5B+" or "592.3K+" or "27" up from zero the first
 * time it scrolls into view. Prefix/suffix and decimal places are kept.
 */
const CountUp = ({ value, duration = 1400 }: { value: string; duration?: number }) => {
  const m = value.match(/^(\D*)([\d.,]+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!m || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, pre, num, post] = m;
    const target = Number(num.replace(/,/g, ""));
    const decimals = (num.split(".")[1] ?? "").length;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(`${pre}${(target * eased).toFixed(decimals)}${post}`);
          if (t < 1) raf = requestAnimationFrame(step);
          else setShown(value);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    setShown(`${pre}${(0).toFixed(decimals)}${post}`);
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums" aria-label={value}>
      {shown}
    </span>
  );
};

export default CountUp;
