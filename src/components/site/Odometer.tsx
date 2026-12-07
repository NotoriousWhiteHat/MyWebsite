import { useEffect, useState } from "react";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/** Rolling-digit counter. Each digit is a vertical strip that slides to its value. */
const Odometer = ({ value, className = "" }: { value: number | null; className?: string }) => {
  // Start every digit at 0 so the first real value rolls in.
  const [shown, setShown] = useState<string>("0");

  useEffect(() => {
    if (value == null) return;
    const id = requestAnimationFrame(() => setShown(Math.max(0, Math.round(value)).toLocaleString("en-US")));
    return () => cancelAnimationFrame(id);
  }, [value]);

  const target = value == null ? null : Math.max(0, Math.round(value)).toLocaleString("en-US");
  // Render the target's shape, but animate positions from `shown`.
  const chars = (target ?? shown).split("");
  const shownChars = shown.padStart(chars.length, "0").slice(-chars.length).split("");

  return (
    <span className={`inline-flex tabular-nums ${className}`} aria-label={target ?? "loading"}>
      {chars.map((ch, i) => {
        if (!/\d/.test(ch)) {
          return (
            <span key={`sep-${i}`} aria-hidden className="inline-block" style={{ width: "0.32em" }}>
              {ch}
            </span>
          );
        }
        const d = /\d/.test(shownChars[i]) ? Number(shownChars[i]) : 0;
        return (
          <span key={`d-${chars.length - i}`} aria-hidden className="odometer-digit">
            <span className="odometer-strip" style={{ transform: `translateY(-${d * 1.2}em)`, transitionDelay: `${i * 60}ms` }}>
              {DIGITS.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
};

export default Odometer;
