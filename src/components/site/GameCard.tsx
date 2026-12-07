import { formatCompact, type GameLiveStats } from "@/hooks/useRobloxStats";
import type { Project } from "@/data/projects";
import LiveDot from "./LiveDot";

interface Props extends Project {
  live?: GameLiveStats;
  peak: number;
  size?: "lg" | "md";
  rank?: number;
}

const GameCard = ({ title, image, visits, live, peak, role, gameLink, groupLink, size = "md", rank }: Props) => {
  const isLive = !!live;
  const visitsLabel = isLive ? formatCompact(live!.visits) : visits;
  const lg = size === "lg";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--ink-2)] transition-colors duration-300 hover:border-white/20">
      <a
        href={gameLink}
        target="_blank"
        rel="noopener noreferrer"
        className={`relative block w-full overflow-hidden ${lg ? "aspect-[16/10]" : "aspect-video"}`}
        aria-label={`Play ${title} on Roblox`}
      >
        <img
          src={image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute right-3 top-3 flex items-center gap-2 rounded-full border border-white/10 bg-black/75 px-3 py-1.5 backdrop-blur-sm">
          <LiveDot on={isLive && live!.playing > 0} />
          <span className="text-xs font-bold tabular-nums text-white">{isLive ? formatCompact(live!.playing) : "—"}</span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">playing</span>
        </div>
      </a>

      <div className={`flex flex-1 flex-col ${lg ? "p-5 md:p-6" : "p-4"}`}>
        <div className="flex items-start gap-3">
          {rank != null && <span className="font-display text-xl leading-tight text-[var(--red)] md:text-2xl">{String(rank).padStart(2, "0")}</span>}
          <h3 className={`font-display leading-tight text-white ${lg ? "text-xl md:text-2xl" : "text-base"}`}>
            <a href={gameLink} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--red)]">
              {title}
            </a>
          </h3>
        </div>

        <dl className="mb-4 mt-3 flex items-center gap-5 text-sm">
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Peak CCU</dt>
            <dd className="font-bold tabular-nums text-white">{formatCompact(peak)}</dd>
          </div>
          <div className="h-7 w-px bg-[var(--line)]" />
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Visits</dt>
            <dd className="font-bold tabular-nums text-white">{visitsLabel}</dd>
          </div>
        </dl>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-[var(--line)] pt-3">
          <p className="text-sm leading-snug text-zinc-400">{role}</p>
          {groupLink && (
            <a
              href={groupLink}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-colors hover:text-[var(--red)]"
            >
              Group ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default GameCard;
