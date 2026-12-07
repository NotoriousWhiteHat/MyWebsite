import { useRef, type ReactNode } from "react";

/**
 * A grid where a soft red spotlight follows the cursor across every card at once,
 * lighting up card borders as it passes over them.
 */
const SpotlightGrid = ({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const grid = ref.current;
    if (!grid) return;
    grid.querySelectorAll<HTMLElement>("[data-spot]").forEach((card) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--sx", `${e.clientX - r.left}px`);
      card.style.setProperty("--sy", `${e.clientY - r.top}px`);
    });
    grid.style.setProperty("--spot", "1");
  };

  return (
    <div id={id} ref={ref} onMouseMove={onMove} onMouseLeave={() => ref.current?.style.setProperty("--spot", "0")} className={className}>
      {children}
    </div>
  );
};

/** Wrap each card. Adds the border glow + faint inner glow driven by the grid. */
export const Spot = ({ children }: { children: ReactNode }) => (
  <div data-spot className="relative h-full rounded-2xl">
    {children}
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
      style={{
        opacity: "var(--spot,0)",
        padding: 1,
        background: "radial-gradient(300px circle at var(--sx,-500px) var(--sy,-500px), rgba(255,46,77,0.9), transparent 60%)",
        WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
      }}
    />
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
      style={{
        opacity: "var(--spot,0)",
        background: "radial-gradient(260px circle at var(--sx,-500px) var(--sy,-500px), rgba(255,46,77,0.09), transparent 60%)",
      }}
    />
  </div>
);

export default SpotlightGrid;
