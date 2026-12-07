import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { projects } from "@/data/projects";

const img = (title: string) => projects.find((p) => p.title.trim().startsWith(title))?.image ?? "";

const ROWS = [
  {
    n: "01",
    title: "Game dev",
    desc: "Full systems, gameplay and UI. Lead dev or sole scripter on:",
    games: ["Survive Lava For Anime Fruits", "Climb Staircase For Brainrots", "The Mexican Border", "Escape Maze For Brainrots"],
  },
  {
    n: "02",
    title: "Live ops",
    desc: "Keeping hits growing after launch with regular updates. Live ops on:",
    games: ["Steal with Spider Arms", "Lucky Islands", "Throw Key for Cars", "PlaneNG"],
  },
  {
    n: "03",
    title: "Anti-cheat",
    desc: "I started out finding exploits, so I know where to look. Patched kill-all, gun mods, silent aim, fly, speed hacks and autofarms on:",
    games: ["Dungeon Quest", "Virus Border Roleplay", "Slap Duels", "The Lost Front"],
  },
];

/**
 * Three huge rows. Hovering one slides its title, fills it red, dims the others,
 * and a thumbnail of a relevant game follows the cursor, cycling through games.
 */
export const SERVICE_IMAGES = ROWS.flatMap((r) => r.games.map(img));

const ServiceRows = ({ onArt }: { onArt?: (src: string | null) => void }) => {
  const [active, setActive] = useState<number | null>(null);
  const [frame, setFrame] = useState(0);
  const follower = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const fine = useRef(false);

  useEffect(() => {
    fine.current = window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine.current) return;
    let raf = 0;
    const loop = () => {
      const p = pos.current;
      const t = target.current;
      const dx = t.x - p.x;
      p.x += dx * 0.15;
      p.y += (t.y - p.y) * 0.15;
      if (follower.current) {
        // tilt a little in the direction of travel
        follower.current.style.transform = `translate3d(${p.x}px,${p.y}px,0) translate(-50%,-50%) rotate(${Math.max(-8, Math.min(8, dx * 0.08))}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // cycle the thumbnail while hovering a row
  useEffect(() => {
    if (active == null) return;
    setFrame(0);
    const id = setInterval(() => setFrame((f) => f + 1), 900);
    return () => clearInterval(id);
  }, [active]);

  const onMove = (e: React.MouseEvent) => {
    target.current = { x: e.clientX, y: e.clientY };
    if (pos.current.x === 0 && pos.current.y === 0) pos.current = { ...target.current };
  };

  const games = active != null ? ROWS[active].games : [];

  // tell the section which game art to glow behind the rows
  useEffect(() => {
    onArt?.(active != null ? img(ROWS[active].games[frame % ROWS[active].games.length]) : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, frame]);

  return (
    <div onMouseMove={onMove} onMouseLeave={() => setActive(null)} className="relative">
      <ul className="border-b border-[var(--line)]">
        {ROWS.map((r, i) => {
          const dim = active != null && active !== i;
          return (
            <li
              key={r.n}
              onMouseEnter={() => setActive(i)}
              className={`group grid items-center gap-x-8 gap-y-3 border-t border-[var(--line)] py-5 transition-opacity duration-300 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,22rem)] md:py-[min(1.75rem,2.5svh)] ${
                dim ? "opacity-35" : "opacity-100"
              }`}
            >
              <span className="font-display text-sm text-zinc-500 transition-colors group-hover:text-[var(--red)]">{r.n}</span>
              <h3
                className={`font-display text-[clamp(2.5rem,min(6.5vw,9svh),6rem)] leading-none transition-all duration-500 ease-out ${
                  active === i ? "translate-x-6 text-[var(--red)]" : "text-white"
                }`}
              >
                {r.title}
              </h3>
              <div className="text-sm leading-relaxed text-zinc-400">
                <p>{r.desc}</p>
                <p className="mt-1 text-zinc-200">{r.games.join(" · ")}</p>
              </div>
            </li>
          );
        })}
      </ul>

      {/* cursor-following thumbnail (mouse only); portaled so transformed parents can't offset it */}
      {typeof document !== "undefined" &&
        createPortal(
      <div
        ref={follower}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
        style={{ transform: "translate3d(-999px,-999px,0)" }}
      >
        <div
          className={`relative h-[180px] w-[320px] overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.6)] transition-[opacity,transform] duration-300 ${
            active != null && fine.current ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
        >
          {ROWS.flatMap((r, ri) =>
            r.games.map((g, gi) => (
              <img
                key={`${ri}-${gi}`}
                src={img(g)}
                alt=""
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                  active === ri && games[frame % games.length] === g ? "opacity-100" : "opacity-0"
                }`}
              />
            ))
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-3 pb-2 pt-8 text-xs font-semibold text-white">
            {games[frame % (games.length || 1)]}
          </div>
        </div>
      </div>,
          document.body
        )}
    </div>
  );
};

export default ServiceRows;
