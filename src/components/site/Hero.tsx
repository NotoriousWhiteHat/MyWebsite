import { useRef, type ReactNode } from "react";
import { useScrollProgress, prefersReducedMotion } from "@/hooks/useScrollProgress";
import HeroWall from "./HeroWall";
import DecodeText from "./DecodeText";
import Odometer from "./Odometer";
import LiveDot from "./LiveDot";

interface Props {
  playing: number | null;
  gamesCount: number;
  discordUrl: string;
  discordIcon: ReactNode;
  onSeeWork: () => void;
}

/**
 * Landing screen. Split top (statement + actions left, live card right) with a giant
 * edge-to-edge NOTORIOUS. anchored to the bottom. Loads in: tiles → title decode →
 * copy/buttons/card. Scrolling away parallaxes the title and fades/zooms the wall.
 */
const Hero = ({ playing, gamesCount, discordUrl, discordIcon, onSeeWork }: Props) => {
  const header = useRef<HTMLElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const wall = useRef<HTMLDivElement>(null);

  useScrollProgress(header, () => {
    if (prefersReducedMotion()) return;
    const h = header.current?.offsetHeight || 1;
    const s = Math.max(0, Math.min(1, window.scrollY / h));
    if (title.current) {
      title.current.style.transform = `translate3d(0,${-s * 140}px,0)`;
      title.current.style.letterSpacing = `${s * 0.05}em`;
    }
    if (wall.current) {
      wall.current.style.transform = `scale(${1 + s * 0.08})`;
      wall.current.style.opacity = `${Math.max(0, 1 - s / 0.6)}`;
    }
  });

  return (
    <header ref={header} data-snap className="grain relative flex min-h-[100svh] flex-col overflow-hidden">
      <div ref={wall} className="absolute inset-0 will-change-transform">
        <HeroWall />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_120%,rgba(255,46,77,0.25),transparent_55%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--ink)]/70 via-[var(--ink)]/20 to-[var(--ink)]/80" />

      {/* top split */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] flex-1 items-center gap-10 px-6 pb-8 pt-28 md:px-[6vw] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div>
          <p className="hero-in mb-5 text-[11px] font-semibold uppercase tracking-[0.25em] text-zinc-400 sm:text-xs" style={{ animationDelay: "700ms" }}>
            Roblox scripter · Live ops · Anti-cheat
          </p>
          <p className="hero-in max-w-[22ch] text-[clamp(1.75rem,3.2vw,3rem)] font-semibold leading-[1.1] tracking-tight text-zinc-400" style={{ animationDelay: "770ms" }}>
            I learned how games break. <span className="text-white">Now I make them unbreakable.</span>
          </p>
          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "840ms" }}>
            <a
              href={discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[var(--red)] px-7 font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              {discordIcon}
              Message me on Discord
            </a>
            <button
              onClick={onSeeWork}
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-7 font-semibold text-white transition-colors hover:border-white/40"
            >
              See the work ↓
            </button>
          </div>
        </div>

        <div className="hero-in w-full max-w-[380px] justify-self-start rounded-3xl border border-[var(--line)] bg-black/55 p-6 backdrop-blur-md lg:justify-self-end" style={{ animationDelay: "910ms" }}>
          <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
            <LiveDot on={playing != null} />
            Playing my games right now
          </div>
          <div className="font-display mt-4 text-[clamp(3rem,5vw,4.75rem)] leading-none text-white">
            <Odometer value={playing} />
          </div>
          <div className="mt-4 border-t border-[var(--line)] pt-3 text-xs text-zinc-500">Across {gamesCount} games · updates every minute</div>
        </div>
      </div>

      {/* giant bottom title */}
      <div ref={title} className="relative z-10 w-full px-[2vw] pb-[1.5vw] text-center will-change-transform">
        <h1 className="font-display whitespace-nowrap text-[11.2vw] leading-[0.95] text-white">
          <DecodeText text="NOTORIOUS" delay={350} />
          <span className="text-[var(--red)]">.</span>
        </h1>
      </div>
    </header>
  );
};

export default Hero;
