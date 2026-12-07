import { useEffect, useRef } from "react";
import { projects } from "@/data/projects";

const tiles = [...projects, ...projects].slice(0, 36);

const Wall = ({ className }: { className: string }) => (
  <div className={`absolute left-1/2 top-1/2 grid w-[160%] -translate-x-1/2 -translate-y-1/2 -rotate-[8deg] grid-cols-4 gap-4 md:w-[130%] md:grid-cols-6 ${className}`}>
    {tiles.map((p, i) => (
      <img
        key={i}
        src={p.image}
        alt=""
        loading="eager"
        decoding="async"
        className="tile-in aspect-video w-full rounded-xl object-cover"
        style={{ animationDelay: `${(i % 6) * 40 + Math.floor(i / 6) * 60}ms` }}
      />
    ))}
  </div>
);

/**
 * Grayscale wall of game thumbnails. On mouse devices a soft circle follows
 * the cursor and reveals the same wall in full colour underneath.
 */
const HeroWall = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = (el?.closest("header") as HTMLElement | null) ?? el?.parentElement;
    if (!el || !host) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    // Ease the circle toward the cursor so it glides instead of snapping.
    let tx = -999,
      ty = -999,
      x = -999,
      y = -999,
      r = 0,
      tr = 0,
      raf = 0;
    const loop = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      r += (tr - r) * 0.1;
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
      el.style.setProperty("--r", `${r}px`);
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: MouseEvent) => {
      const b = host.getBoundingClientRect();
      tx = e.clientX - b.left;
      ty = e.clientY - b.top;
      if (x < -900) {
        x = tx;
        y = ty;
      }
      tr = 260;
    };
    const onLeave = () => (tr = 0);
    host.addEventListener("mousemove", onMove);
    host.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      host.removeEventListener("mousemove", onMove);
      host.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const mask = "radial-gradient(circle var(--r,0px) at var(--x,-999px) var(--y,-999px), #000 0%, #000 45%, transparent 100%)";

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <Wall className="opacity-[0.22] grayscale" />
      <div className="absolute inset-0" style={{ WebkitMaskImage: mask, maskImage: mask }}>
        <Wall className="opacity-90 saturate-[1.15]" />
        <div className="absolute inset-0 mix-blend-screen" style={{ background: "radial-gradient(circle var(--r,0px) at var(--x,-999px) var(--y,-999px), rgba(255,46,77,0.28), transparent 70%)" }} />
      </div>
    </div>
  );
};

export default HeroWall;
