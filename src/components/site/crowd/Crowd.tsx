import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { projects } from "@/data/projects";
import type { GameLiveStats } from "@/hooks/useRobloxStats";
import type { Crowd as Engine, CrowdGame, View } from "./engine";

const VIEWS = ["Everyone", "By game", "By what I did"] as const;
const clean = (t: string) => t.replace(/\p{Extended_Pictographic}|\uFE0F/gu, "").replace(" | RP", "").trim();
const roleLine = { ran: "I help run this one.", fixed: "I patched exploits in this one.", built: "I led this or wrote it.", updated: "I added to this one." };

/**
 * Everyone playing right now, one dot per person. It starts as one big full stop, then breaks
 * into a picture of each game. Dots are all the same size, so a bigger picture means more people.
 */
const Crowd = ({ live: latest }: { live: Record<string, GameLiveStats> }) => {
  // If a refresh fails the hook hands back an empty list. Keep showing the last real reading.
  const lastGood = useRef(latest);
  if (Object.values(latest).some((g) => g.playing > 0)) lastGood.current = latest;
  const live = lastGood.current;
  const section = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), labels = useRef<HTMLDivElement>(null);
  const engine = useRef<Engine | null>(null), touched = useRef(false), games = useRef<CrowdGame[]>([]), buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [view, setView] = useState<View>(0);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [picked, setPicked] = useState<{ game: CrowdGame; locked: boolean } | null>(null);

  const counts = projects.map((p) => live[p.universeId]?.playing ?? 0).join();
  const total = useMemo(() => counts.split(",").reduce((s, n) => s + Number(n), 0), [counts]);

  const go = useCallback((v: View, byHand = true) => { if (byHand) touched.current = true; setView(v); setPicked(null); engine.current?.show(v); }, []);

  // Load the drawing code only when the section is close to the screen.
  useEffect(() => {
    if (!section.current || !total) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "1200px 0px" });
    io.observe(section.current);
    return () => io.disconnect();
  }, [total]);

  useEffect(() => {
    if (!near) return;
    let gone = false;
    import("./engine").then(async ({ createCrowd, jobOf }) => {
      games.current = projects.map((p) => ({ id: p.universeId, title: clean(p.title), playing: live[p.universeId]?.playing ?? 0, job: jobOf(p.role), link: p.gameLink, image: p.image }));
      if (gone || !canvas.current || !labels.current) return;
      const made = await createCrowd(canvas.current, labels.current, games.current, { pick: (game, locked) => setPicked(game ? { game, locked } : null), tapDisc: () => go(1) });
      if (gone) return made?.destroy();
      engine.current = made; setReady(!!made);
    });
    return () => { gone = true; engine.current?.destroy(); engine.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [near]);

  // New counts every minute: redraw with exactly that many dots.
  useEffect(() => {
    if (!engine.current || !total) return;
    games.current = games.current.map((g) => ({ ...g, playing: live[g.id]?.playing ?? 0 }));
    engine.current.setGames(games.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [counts]);

  // Break the full stop up once by itself, so nobody misses it. Any press before that cancels it.
  useEffect(() => {
    if (!ready || !canvas.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => { clearTimeout(timer); if (e.isIntersecting && !touched.current) timer = window.setTimeout(() => { io.disconnect(); if (!touched.current) go(1, false); }, 1600); }, { threshold: 0.6 });
    io.observe(canvas.current);
    return () => { clearTimeout(timer); io.disconnect(); };
  }, [ready, go]);

  if (!total) return null; // no live numbers, no crowd: never draw a made-up one

  const people = total.toLocaleString("en-US");
  const say = [`${people} people in one full stop. Look closer.`, "Same size dot for everyone, so a bigger picture means more people.", "Same people, grouped by the work I did on the game they're in."][view];

  return (
    <section ref={section} id="players" className="relative bg-[var(--ink)] px-6 pb-16 pt-24">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1500px]">
        <h2 className="font-display whitespace-nowrap text-[clamp(1.6rem,8.2vw,3.75rem)] leading-[1.05] text-white">{people} people.</h2>
        <p className="mt-3 text-base text-zinc-400 md:text-lg"><strong className="font-semibold text-white">One dot is one person</strong> in a game I've worked on, right now. Nobody is rounded off.</p>
        <div className="mb-7 mt-5 flex flex-wrap items-center gap-x-7 gap-y-3">
          <div role="radiogroup" aria-label="Arrange the crowd" className="flex w-full rounded-full border border-white/20 p-[3px] sm:w-auto">
            {VIEWS.map((name, i) => (
              <button
                key={name}
                ref={(el) => (buttons.current[i] = el)}
                role="radio"
                aria-checked={view === i}
                tabIndex={view === i ? 0 : -1}
                onClick={() => go(i as View)}
                onKeyDown={(e) => {
                  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
                  if (!d) return;
                  e.preventDefault(); const n = ((i + d + 3) % 3) as View; go(n); buttons.current[n]?.focus();
                }}
                className={`min-h-11 flex-1 whitespace-nowrap rounded-full px-2 text-sm font-semibold transition-colors sm:px-5 sm:text-[15px] ${view === i ? "bg-[var(--bone)] text-black" : "text-zinc-400 hover:text-white"}`}
              >
                {name}
              </button>
            ))}
          </div>
          <p role="status" className="min-h-[1.5em] flex-1 basis-72 text-[15px] text-zinc-400 md:text-base">
            {picked ? (
              <>
                <strong className="font-semibold text-white">{picked.game.title}.</strong> {picked.game.playing.toLocaleString("en-US")} playing. {roleLine[picked.game.job]}{" "}
                {picked.locked && <a href={picked.game.link} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline underline-offset-4 hover:text-[var(--red)]">Play it ↗</a>}
              </>
            ) : say}
          </p>
        </div>
        <div className="relative h-[max(440px,calc(100svh-350px))] md:h-[max(480px,calc(100svh-330px))]">
          <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full touch-pan-y" />
          <div ref={labels} aria-hidden className="pointer-events-none absolute inset-0 transition-opacity duration-200" />
        </div>
      </div>
    </section>
  );
};

export default Crowd;
