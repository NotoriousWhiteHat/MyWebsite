import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { useRobloxStats, formatCompact, formatNumber } from "@/hooks/useRobloxStats";
import { projects, workedWith } from "@/data/projects";
import robloxLogo from "@/assets/roblox-logo.png";
import GameCard from "@/components/site/GameCard";
import Reveal from "@/components/site/Reveal";
import LiveDot from "@/components/site/LiveDot";
import CountUp from "@/components/site/CountUp";
import HeroWall from "@/components/site/HeroWall";
import DecodeText from "@/components/site/DecodeText";
import Odometer from "@/components/site/Odometer";
import ScrollType from "@/components/site/ScrollType";
import StackedGames from "@/components/site/StackedGames";
import FillWord from "@/components/site/FillWord";
import ServiceRows, { SERVICE_IMAGES } from "@/components/site/ServiceRows";
import AmbientArt from "@/components/site/AmbientArt";
import SpotlightGrid, { Spot } from "@/components/site/SpotlightGrid";
import ScrollWords from "@/components/site/ScrollWords";
import Crowd from "@/components/site/crowd/Crowd";
import Lenis from "lenis";
import { spiderArmsCcu, spiderArmsSummary } from "@/data/growth";

const GrowthChart = lazy(() => import("@/components/site/GrowthChart"));

const art = (title: string) => projects.find((p) => p.title.trim().startsWith(title))?.image ?? "";

const DISCORD_URL = "https://discord.com/users/959238547133595648";
const ROBLOX_URL = "https://www.roblox.com/users/37294166/profile";

const DiscordIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.6 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.74 19.74 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-1.99a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13l.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01l.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.36 1.22 1.99a.08.08 0 0 0 .08.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42z"/>
  </svg>
);

let lenis: Lenis | null = null;
const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el);
  else el.scrollIntoView({ behavior: "smooth" });
};
const scrollTop = () => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Nav ---------- */
const NAV = [
  ["work", "Work"],
  ["services", "Services"],
  ["about", "About"],
] as const;

const Nav = () => {
  const [active, setActive] = useState<string>("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent">
        <div className="h-full origin-left bg-[var(--red)]" style={{ transform: `scaleX(${progress})` }} />
      </div>
      <nav className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <div className="flex items-center gap-1 rounded-full border border-[var(--line)] bg-black/60 p-1.5 pl-5 backdrop-blur-md">
          <button onClick={scrollTop} className="font-display mr-3 text-sm text-white" aria-label="Back to top">
            N<span className="text-[var(--red)]">.</span>
          </button>
          {NAV.map(([id, label]) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`hidden rounded-full px-3 py-1.5 text-sm font-medium transition-colors md:block ${
                active === id ? "bg-white/10 text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 rounded-full bg-[var(--bone)] px-4 py-1.5 text-sm font-semibold text-black transition-colors hover:bg-white"
          >
            Hire me
          </a>
        </div>
      </nav>
    </>
  );
};

/* ---------- Worked with marquee ---------- */
const WorkedWith = () => {
  const row = [...workedWith, ...workedWith, ...workedWith];
  return (
    <div aria-label="Worked with" className="relative border-y border-[var(--line)] bg-[var(--ink)] py-8">
      <div className="mx-auto mb-5 flex max-w-7xl 2xl:max-w-[1500px] items-center gap-3 px-6 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
        <span className="h-px w-8 bg-[var(--red)]" />
        Worked with
      </div>
      <div className="marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="marquee-track flex items-center">
          {[...row, ...row].map((item, i) => (
            <li key={i} className="flex items-center">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={i < workedWith.length ? 0 : -1}
                aria-hidden={i < workedWith.length ? undefined : true}
                className={`font-display whitespace-nowrap px-8 text-5xl uppercase transition-colors duration-200 md:text-7xl ${
                  i % 2 === 0 ? "text-[var(--bone)] hover:text-[var(--red)]" : "text-outline hover:[-webkit-text-stroke-color:var(--red)]"
                }`}
              >
                {item.name}
              </a>
              <span className="text-2xl text-[var(--red)]" aria-hidden>
                ✦
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/* ---------- Section heading ---------- */
const Heading = ({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) => (
  <Reveal className="mb-8 md:mb-10">
    <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
      <span className="h-px w-8 bg-[var(--red)]" />
      {kicker}
    </div>
    <h2 className="font-display max-w-4xl text-4xl leading-[1.05] text-white md:text-5xl">{title}</h2>
    {sub && <p className="mt-4 max-w-xl text-base text-zinc-400 md:text-lg">{sub}</p>}
  </Reveal>
);

/* ---------- Services ---------- */

const Services = () => {
  const [art, setArt] = useState<string | null>(null);
  return (
  <section id="services" data-snap className="relative flex min-h-[100svh] flex-col justify-center bg-[var(--ink)] px-6 pb-10 pt-20">
    <AmbientArt images={SERVICE_IMAGES} active={art ?? SERVICE_IMAGES[0]} strength={art ? 0.38 : 0.22} position="35% 60%" />
    <div className="relative mx-auto w-full max-w-7xl 2xl:max-w-[1500px]">
      <Heading kicker="What I do" title="Three jobs. One guy who knows the game from both sides." />
      <Reveal>
        <ServiceRows onArt={setArt} />
      </Reveal>
    </div>
  </section>
  );
};

/* ---------- Roblox profile ---------- */
const RobloxCard = ({ profile }: { profile?: { followers: number; friends: number; following: number; avatarUrl: string | null } | null }) => {
  const followers = profile?.followers || 12124;
  const friends = profile?.friends || 136;
  const avatarUrl =
    profile?.avatarUrl ||
    "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-21B65258ED72E97A85B9871F0D4643CE-Png/420/420/AvatarHeadshot/Png/noFilter";
  return (
    <a
      href={ROBLOX_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-5 rounded-2xl border border-[var(--line)] bg-[var(--ink-2)] p-5 transition-colors hover:border-white/20"
    >
      <img src={avatarUrl} alt="Roblox avatar" className="h-16 w-16 rounded-full border border-[var(--line)] bg-zinc-900 object-cover" />
      <div className="min-w-0 flex-1">
        <div className="font-display text-lg text-white">notorious</div>
        <div className="text-sm text-zinc-500">@FGIBxBaconBit</div>
      </div>
      <div className="text-right">
        <div className="font-display text-xl text-white tabular-nums">{formatCompact(followers)}</div>
        <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">followers</div>
      </div>
      <div className="hidden text-right sm:block">
        <div className="font-display text-xl text-white tabular-nums">{formatCompact(friends)}</div>
        <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">friends</div>
      </div>
    </a>
  );
};

/* ---------- Page ---------- */
const Index = () => {
  const { stats, isLoading } = useRobloxStats();
  const [showAll, setShowAll] = useState(false);
  const [hoverArt, setHoverArt] = useState<string | null>(null);

  // Smooth, weighted scrolling (off for reduced motion and touch, which scrolls natively).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    if (!location.hash) lenis.scrollTo(0, { immediate: true });
    let raf = 0;
    const loop = (t: number) => {
      lenis?.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
  const liveGames = stats?.games ?? {};
  const livePeaks = stats?.peaks ?? {};
  const peakOf = (id: string, base: number) => Math.max(base, livePeaks[id] ?? 0);

  const { featured, rest } = useMemo(() => {
    const byPeak = [...projects].sort((a, b) => peakOf(b.universeId, b.peakCcu) - peakOf(a.universeId, a.peakCcu));
    const featured = byPeak.slice(0, 3);
    // every game, top 3 included, sorted by who's playing right now
    const rest = [...byPeak].sort(
        (a, b) =>
          (liveGames[b.universeId]?.playing ?? -1) - (liveGames[a.universeId]?.playing ?? -1) ||
          peakOf(b.universeId, b.peakCcu) - peakOf(a.universeId, a.peakCcu)
      );
    return { featured, rest };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stats]);

  // When live data re-sorts the swipe row on phones, start it back at the first card.
  const order = rest.map((p) => p.universeId).join(",");
  useEffect(() => {
    const row = document.getElementById("more-games");
    if (row) row.scrollLeft = 0;
  }, [order]);

  const playing = !isLoading && stats && stats.currentlyPlaying > 0 ? stats.currentlyPlaying : null;
  const sessions = stats?.playSessions ? formatNumber(stats.playSessions) : "3.5B+";
  const peak = stats?.peakCCU ? formatNumber(stats.peakCCU) : "592K+";

  const proof = [
    { v: sessions, l: "Play sessions", s: "Across every game I've shipped code in." },
    { v: peak, l: "Combined peak CCU", s: "Players online at once, at each game's best." },
    { v: `${projects.length}`, l: "Games", s: "From lead dev to live ops to anti-cheat." },
    { v: "6+", l: "Years scripting", s: "Started at 11 by finding exploits." },
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--ink)] text-[var(--bone)]">
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[45]" />
      <Nav />

      {/* HERO */}
      <header data-snap className="grain relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pb-10 pt-28 sm:px-6">
        <HeroWall />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_110%,rgba(255,46,77,0.22),transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--ink)]/60 via-transparent to-[var(--ink)]" />

        <div className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center">
          <p className="hero-in mb-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400 sm:text-xs sm:tracking-[0.3em]" style={{ animationDelay: "250ms" }}>
            Roblox scripter · Live ops · Anti-cheat
          </p>
          <h1 className="font-display text-[clamp(1.9rem,min(11vw,17svh),9.5rem)] leading-[0.9] text-white">
            <span className="whitespace-nowrap">
              <DecodeText text="NOTORIOUS" delay={350} />
              <span className="text-[var(--red)]">.</span>
            </span>
          </h1>
          <p className="hero-in mt-6 max-w-3xl text-lg font-medium text-zinc-300 md:text-2xl" style={{ animationDelay: "900ms" }}>
            I learned how games break. <span className="text-white">Now I make them unbreakable.</span>
          </p>

          <div style={{ animationDelay: "1000ms" }} className="hero-in mt-[min(3.5rem,5svh)] w-full max-w-3xl rounded-3xl border border-[var(--line)] bg-black/40 px-6 py-[min(2rem,3.5svh)] backdrop-blur-sm md:px-10">
            <div className="flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">
              <LiveDot on={playing != null} />
              <span>Playing games I've <br className="sm:hidden" />worked on right now</span>
            </div>
            <div className="font-display mt-4 text-[clamp(3rem,min(11vw,13svh),7.5rem)] leading-none text-white">
              <Odometer value={playing} />
            </div>
          </div>

          <div className="hero-in mt-[min(2.5rem,4svh)] flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "1100ms" }}>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--red)] px-7 py-3.5 font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              <DiscordIcon />
              Message me on Discord
            </a>
            <button
              onClick={() => scrollTo("work")}
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-7 py-3.5 font-semibold text-white transition-colors hover:border-white/40"
            >
              See the work ↓
            </button>
          </div>
        </div>
      </header>

      {/* THE CROWD: one dot per person playing right now */}
      <Crowd live={liveGames} />

      {/* WORKED WITH + PROOF */}
      <section data-snap className="relative flex min-h-[100svh] flex-col justify-center gap-16 bg-[var(--ink)] py-24 md:gap-24">
        <AmbientArt
          strength={0.3}
          blobs={[
            { src: art("Steal with Spider"), x: "12%", y: "75%", size: "min(700px,60vw)" },
            { src: art("Lucky Islands"), x: "88%", y: "70%", size: "min(650px,55vw)" },
          ]}
        />
        <div className="relative">
          <WorkedWith />
        </div>
        <div className="relative mx-auto grid w-full max-w-7xl 2xl:max-w-[1500px] px-6 grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-8">
          {proof.map((p, i) => (
            <Reveal key={p.l} delay={i * 80} className="border-t border-[var(--line)] pt-6">
              <div className="mb-5 h-1.5 w-1.5 rounded-full bg-[var(--red)]" />
              <div className="font-display whitespace-nowrap text-[clamp(1.25rem,7vw,1.875rem)] text-white sm:text-4xl xl:text-5xl"><CountUp value={p.v} /></div>
              <div className="mt-3 font-semibold text-white">{p.l}</div>
              <p className="mt-1 text-sm text-zinc-500">{p.s}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <ScrollType />

      {/* GROWTH */}
      <section data-snap className="relative flex min-h-[100svh] flex-col justify-center bg-[var(--ink)] px-6 pb-12 pt-24">
        <AmbientArt images={[art("Steal with Spider")]} active={art("Steal with Spider")} strength={0.3} position="72% 55%" />
        <div className="relative mx-auto grid w-full max-w-7xl 2xl:max-w-[1500px] items-center gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
          <div>
            <Reveal>
              <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                <span className="h-px w-8 bg-[var(--red)]" />
                Growth · Steal with Spider Arms
              </div>
              <h2 className="font-display text-4xl leading-[1.05] text-white xl:text-5xl">
                Joined three days after launch. Helped grow it to 174K players online.
              </h2>
              <p className="mt-4 text-zinc-400">
                Peak concurrent players per day, from the game's Roblox analytics. I came on for live ops on Nov 26.
              </p>
            </Reveal>
            <Reveal delay={80} className="mt-8 grid grid-cols-2 gap-3">
              {[
                { v: spiderArmsSummary.peak.toLocaleString("en-US"), l: "Peak hour (Dec 5, 16:00 UTC)" },
                { v: "59.7K", l: "Peak on Nov 28, 2 days after I joined" },
                { v: "54–58K", l: "Daily peak every day, Dec 1–4" },
                { v: `${spiderArmsSummary.avgD1}%`, l: "Day-1 retention (avg)" },
              ].map((x) => (
                <div key={x.l} className="min-w-0 rounded-2xl border border-[var(--line)] bg-[var(--ink-2)] px-3 py-3 sm:px-4">
                  <div className="font-display whitespace-nowrap text-[clamp(1rem,5.4vw,1.5rem)] text-white sm:text-2xl">{x.v}</div>
                  <div className="mt-0.5 text-xs text-zinc-500">{x.l}</div>
                </div>
              ))}
            </Reveal>
          </div>
          <Reveal delay={120} className="rounded-2xl border border-[var(--line)] bg-[var(--ink-2)] p-4 pt-6 md:p-6">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 px-2 md:px-0">
              <span className="font-semibold text-white">Peak players online, per day</span>
              <span className="text-xs text-zinc-500">{spiderArmsSummary.period} · UTC</span>
            </div>
            <Suspense fallback={<div className="h-[260px] md:h-[min(380px,45svh)]" />}>
              <GrowthChart data={spiderArmsCcu} marker={{ day: spiderArmsSummary.joined, label: "I joined" }} />
            </Suspense>
          </Reveal>
        </div>
      </section>

      {/* WORK */}
      <section id="work" data-snap className="bg-[var(--ink)] px-6 pt-24">
        <div className="mx-auto max-w-7xl 2xl:max-w-[1500px]">
          <Heading
            kicker="Selected work"
            title="The biggest games I've worked on."
            sub="Ranked by peak concurrent players. Live counts update every minute."
          />
          <StackedGames items={featured.map((p) => ({ ...p, peak: peakOf(p.universeId, p.peakCcu), live: liveGames[p.universeId] }))} />

        </div>
      </section>

      {/* EVERYTHING ELSE */}
      <section data-snap className="relative flex min-h-[100svh] flex-col justify-center bg-[var(--ink)] px-6 pb-6 pt-20">
        <span id="all-games" className="absolute top-0" aria-hidden />
        <AmbientArt images={rest.map((p) => p.image)} active={hoverArt ?? rest[0]?.image ?? null} strength={hoverArt ? 0.38 : 0.26} />
        <div className="relative mx-auto w-full max-w-7xl 2xl:max-w-[1340px]">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h3 className="font-display text-2xl text-white md:text-3xl">
              All games <span className="ml-1 align-middle text-xs font-sans font-semibold text-zinc-500 sm:hidden">swipe →</span>
            </h3>
            <span className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 sm:flex">
              <LiveDot /> Sorted by players now
            </span>
          </div>
          <SpotlightGrid id="more-games" className="-mx-6 flex scroll-px-6 snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-4">
            {(showAll ? rest : rest.slice(0, 8)).map((p, i) => (
              <Reveal
                key={p.universeId}
                delay={(i % 8) * 70}
                onHover={(on) => setHoverArt(on ? p.image : null)}
                className={`w-[78vw] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none ${!showAll && i >= 4 ? "lg:[@media(max-height:1000px)]:hidden" : ""}`}
              >
                <Spot>
                  <GameCard {...p} peak={peakOf(p.universeId, p.peakCcu)} live={liveGames[p.universeId]} />
                </Spot>
              </Reveal>
            ))}
          </SpotlightGrid>
          {rest.length > 8 && (
            <div className="mt-6 flex justify-center">
              <button
                onClick={() => {
                  if (showAll) scrollTo("all-games");
                  setShowAll((v) => !v);
                }}
                className="rounded-full border border-white/15 px-7 py-3 font-semibold text-white transition-colors hover:border-white/40"
              >
                {showAll ? "Show fewer" : `Show all ${projects.length} games`}
              </button>
            </div>
          )}
        </div>
      </section>

      <Services />

      {/* ABOUT */}
      <section id="about" data-snap className="relative flex min-h-[100svh] flex-col justify-center bg-[var(--ink)] px-6 pb-12 pt-24">
        <AmbientArt
          strength={0.28}
          blobs={[
            { src: art("Dungeon Quest"), x: "15%", y: "30%", size: "min(650px,55vw)" },
            { src: art("Blind Shot"), x: "85%", y: "80%", size: "min(700px,60vw)" },
          ]}
        />
        <div className="relative mx-auto grid max-w-7xl 2xl:max-w-[1500px] gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
              <span className="h-px w-8 bg-[var(--red)]" />
              About
            </div>
            <h2 className="font-display text-4xl leading-[1.05] text-white md:text-6xl">
              Hi, I'm Jameson<span className="text-[var(--red)]">.</span>
            </h2>
            <p className="mt-4 text-lg text-zinc-400">Most people know me as Notorious or Jarmy05.</p>
            <div className="mt-10 space-y-4">
              <RobloxCard profile={stats?.profile} />
              <div className="flex gap-3">
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--ink-2)] py-4 font-semibold text-white transition-colors hover:border-white/20"
                >
                  <DiscordIcon /> Discord
                </a>
                <a
                  href={ROBLOX_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--ink-2)] py-4 font-semibold text-white transition-colors hover:border-white/20"
                >
                  <img src={robloxLogo} alt="" className="h-5 w-5" /> Roblox
                </a>
              </div>
            </div>
          </Reveal>

          <ScrollWords
            className="space-y-6 text-xl leading-relaxed md:text-2xl"
            paragraphs={[
              "I've been scripting since I was 11, almost *6 *years now. I started out writing Lua scripts for executors because I was obsessed with finding vulnerabilities. Around 2 years ago I figured out I could make money from that and started doing *whitehat *work.",
              "Now I work with some of the *biggest *games *on *Roblox, doing a lot more than finding vulnerabilities. I've scripted in games with *hundreds *of *millions *of *visits.",
              "Since turning 16 I've been doing *full *game *dev *work: real systems, gameplay, UI, the whole thing. If you need someone who knows the game from both sides, that's me.",
            ]}
          />
        </div>
      </section>

      {/* CTA */}
      <footer data-snap className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[var(--ink)] px-6 pb-10 pt-24">
        <AmbientArt
          strength={0.26}
          blobs={[
            { src: art("Shoot A Brainrot"), x: "20%", y: "40%", size: "min(600px,55vw)" },
            { src: art("Dungeon Quest Reborn"), x: "80%", y: "35%", size: "min(600px,55vw)" },
          ]}
        />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,46,77,0.18),transparent_65%)]" />
        <div className="relative mx-auto flex w-full max-w-7xl 2xl:max-w-[1500px] flex-1 flex-col justify-center">
          <p className="font-display text-2xl text-white md:text-4xl">Let's build something</p>
          <div className="mt-2 md:mt-4">
            <FillWord word="Unbreakable." />
          </div>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[var(--red)] px-6 py-4 font-semibold text-white transition-transform hover:-translate-y-0.5 sm:px-8"
            >
              <DiscordIcon /> Message me on Discord
            </a>
            <a
              href={ROBLOX_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-8 py-4 font-semibold text-white transition-colors hover:border-white/40"
            >
              Roblox profile ↗
            </a>
          </div>
        </div>
        <div className="relative mx-auto mt-16 flex w-full max-w-7xl 2xl:max-w-[1500px] flex-col justify-between gap-2 border-t border-[var(--line)] pt-6 text-sm text-zinc-500 sm:flex-row">
          <span>© {new Date().getFullYear()} Notorious</span>
          <span>Scripting · Live ops · Anti-cheat · Full game dev</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
