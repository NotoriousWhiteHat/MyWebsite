import { useEffect, useRef } from "react";
import { formatCompact, type GameLiveStats } from "@/hooks/useRobloxStats";
import { prefersReducedMotion } from "@/hooks/useScrollProgress";
import type { Project } from "@/data/projects";
import LiveDot from "./LiveDot";

type Item = Project & { peak: number; live?: GameLiveStats };

const TOP = 96; // px below the nav where cards pin
const STEP = 18; // each card pins a little lower than the last

/**
 * Big feature cards that pin while you scroll; each next card slides up over
 * the previous one, which shrinks and dims slightly behind it.
 */
const StackedGames = ({ items }: { items: Item[] }) => {
  const wraps = useRef<(HTMLDivElement | null)[]>([]);
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      items.forEach((_, i) => {
        const card = cards.current[i];
        const next = wraps.current[i + 1];
        if (!card || !next) return;
        const pinTop = TOP + i * STEP;
        const h = card.offsetHeight;
        const t = Math.max(0, Math.min(1, 1 - (next.getBoundingClientRect().top - pinTop) / h));
        card.style.transform = `scale(${1 - 0.06 * t})`;
        card.style.filter = `brightness(${1 - 0.45 * t})`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items]);

  return (
    <div className="relative">
      {items.map((g, i) => {
        const isLive = !!g.live;
        return (
          <div
            key={g.universeId}
            ref={(el) => (wraps.current[i] = el)}
            className="sticky pb-8"
            style={{ top: TOP + i * STEP }}
          >
            <div
              ref={(el) => (cards.current[i] = el)}
              className="grid origin-top overflow-hidden rounded-3xl md:h-[min(540px,calc(100svh-150px))] border border-[var(--line)] bg-[var(--ink-2)] shadow-[0_-20px_60px_rgba(0,0,0,0.6)] will-change-transform md:grid-cols-[1.35fr_1fr]"
            >
              <a href={g.gameLink} target="_blank" rel="noopener noreferrer" className="group relative block aspect-video overflow-hidden md:aspect-auto md:h-full">
                <img src={g.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/75 px-3 py-1.5 backdrop-blur-sm">
                  <LiveDot on={isLive && g.live!.playing > 0} />
                  <span className="text-xs font-bold tabular-nums text-white">{isLive ? formatCompact(g.live!.playing) : "—"}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">playing now</span>
                </div>
              </a>

              <div className="flex flex-col p-5 md:p-10">
                <span className="font-display text-4xl leading-none text-[var(--red)] md:text-8xl">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display mt-3 text-2xl leading-[1.05] text-white md:mt-6 md:text-4xl">{g.title}</h3>
                <p className="mt-2 text-sm text-zinc-400 md:mt-3 md:text-base">{g.role}</p>

                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-4 md:mt-8 md:gap-6 md:pt-6">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Peak CCU</dt>
                    <dd className="font-display mt-1 text-2xl text-white md:text-3xl">{formatCompact(g.peak)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Visits</dt>
                    <dd className="font-display mt-1 text-2xl text-white md:text-3xl">{isLive ? formatCompact(g.live!.visits) : g.visits}</dd>
                  </div>
                </dl>

                <div className="mt-auto flex gap-3 pt-5 md:pt-8">
                  <a
                    href={g.gameLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[var(--bone)] px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-white"
                  >
                    Play on Roblox
                  </a>
                  {g.groupLink && (
                    <a
                      href={g.groupLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/40"
                    >
                      Group ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StackedGames;
