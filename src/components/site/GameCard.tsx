import { formatCompact, type GameLiveStats } from "@/hooks/useRobloxStats";
import type { Project } from "@/data/projects";
import LiveDot from "./LiveDot";

interface Props extends Project {
  live?: GameLiveStats;
  peak: number;
  size?: "lg" | "md";
  rank?: number;
}

const PeopleIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden>
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
  </svg>
);
const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden>
    <path d="M8 5v14l11-7z" />
  </svg>
);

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
        className={`relative block w-full overflow-hidden ${lg ? "aspect-[4/3]" : "aspect-video"}`}
        aria-label={`Play ${title} on Roblox`}
      >
        <img
          src={image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

        {rank != null && (
          <span className="font-display absolute left-4 top-3 text-5xl text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] md:text-6xl">
            {String(rank).padStart(2, "0")}
          </span>
        )}

        <div className="absolute right-3 top-3 flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 backdrop-blur-sm">
          <LiveDot on={isLive && live!.playing > 0} />
          <span className="text-xs font-bold tabular-nums text-white">{isLive ? formatCompact(live!.playing) : "—"}</span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">playing</span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
          <h3 className={`font-display leading-tight text-white ${lg ? "text-2xl md:text-3xl" : "text-lg"}`}>{title}</h3>
          <div className="mt-2 flex items-center gap-4 text-xs font-semibold text-zinc-300">
            <span className="flex items-center gap-1.5">
              <PeopleIcon />
              <span className="tabular-nums text-white">{formatCompact(peak)}</span> peak
            </span>
            <span className="flex items-center gap-1.5">
              <PlayIcon />
              <span className="tabular-nums text-white">{visitsLabel}</span> visits
            </span>
          </div>
        </div>
      </a>

      <div className="flex flex-1 items-end justify-between gap-3 border-t border-[var(--line)] px-4 py-3 md:px-5">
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
    </article>
  );
};

export default GameCard;
