import { useCallback, useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------
 * "Try to cheat" — a tiny client/server anti-cheat demo.
 * The client moves wherever it wants (and can cheat). Every server tick
 * the server checks the move: speed, single-tick jump distance, and
 * whether the path crossed a wall. Bad moves are reverted.
 * ------------------------------------------------------------------ */

const W = 640;
const H = 380;
const STUD = 8.75; // px per stud
const WALK = 16; // studs/s, Roblox default WalkSpeed
const MAX = 20; // server limit (studs/s) incl. latency slack
const TICK = 0.1; // server tick (s)

const R = 11; // avatar half-size (px)

type Rect = { x: number; y: number; w: number; h: number };
type Vec = { x: number; y: number };
type Kind = "speed" | "teleport" | "noclip";
type Log = { id: number; kind: Kind; text: string };

const WALLS: Rect[] = [
  { x: 150, y: 0, w: 22, h: 250 },
  { x: 320, y: 130, w: 22, h: 250 },
  { x: 470, y: 0, w: 22, h: 220 },
];
const START: Vec = { x: 60, y: 320 };
const COINS0: Vec[] = [
  { x: 250, y: 60 },
  { x: 410, y: 330 },
  { x: 580, y: 70 },
];

const hitWall = (p: Vec) => WALLS.some((w) => p.x + R > w.x && p.x - R < w.x + w.w && p.y + R > w.y && p.y - R < w.y + w.h);
const inArena = (p: Vec) => ({ x: Math.max(R, Math.min(W - R, p.x)), y: Math.max(R, Math.min(H - R, p.y)) });
const crossesWall = (a: Vec, b: Vec) => {
  const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 4);
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    if (hitWall({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })) return true;
  }
  return false;
};

const EXPLAIN: Record<Kind, string> = {
  speed: "Speed check: the server compares distance moved against time passed.",
  teleport: "Distance check: nobody covers that much ground in one server tick.",
  noclip: "Path check: the server traces every move and your path went through a wall.",
};

const AntiCheatSandbox = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [speedHack, setSpeedHack] = useState(false);
  const [noclip, setNoclip] = useState(false);
  const [tpArmed, setTpArmed] = useState(false);
  const [logs, setLogs] = useState<Log[]>([]);
  const [caught, setCaught] = useState(0);
  const [coins, setCoins] = useState(0);
  const [cheatedRun, setCheatedRun] = useState(false);
  const [lastFlag, setLastFlag] = useState<Kind | null>(null);

  // Mutable game state lives in a ref so the loop doesn't re-render.
  const g = useRef({
    client: { ...START },
    server: { ...START },
    target: null as Vec | null,
    keys: new Set<string>(),
    acc: 0,
    flash: 0,
    trail: [] as Vec[],
    coins: COINS0.map((c) => ({ ...c, taken: false })),
    speedHack: false,
    noclip: false,
    tpArmed: false,
    logId: 0,
    visible: true,
    freeze: 0,
    ghost: null as Vec | null,
  });

  useEffect(() => {
    g.current.speedHack = speedHack;
    g.current.noclip = noclip;
    g.current.tpArmed = tpArmed;
  }, [speedHack, noclip, tpArmed]);

  const reset = useCallback(() => {
    const s = g.current;
    s.client = { ...START };
    s.server = { ...START };
    s.target = null;
    s.trail = [];
    s.coins = COINS0.map((c) => ({ ...c, taken: false }));
    s.flash = 0;
    setCoins(0);
    setCaught(0);
    setLogs([]);
    setCheatedRun(false);
    setLastFlag(null);
    setSpeedHack(false);
    setNoclip(false);
    setTpArmed(false);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const s = g.current;
    let raf = 0;
    let last = performance.now();

    const fit = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cssW = canvas.clientWidth;
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssW * (H / W) * dpr);
      ctx.setTransform((cssW * dpr) / W, 0, 0, (cssW * dpr) / W, 0, 0);
    };
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);
    fit();

    const io = new IntersectionObserver(([e]) => (s.visible = e.isIntersecting));
    io.observe(canvas);

    const flag = (kind: Kind, detail: string) => {
      s.ghost = { ...s.client }; // where the cheat tried to put you
      s.client = { ...s.server };
      s.freeze = 0.7; // rubber-band: a short lockout so each catch reads as one moment
      s.target = null;
      s.trail = [];
      s.flash = 1;
      setCaught((c) => c + 1);
      setCheatedRun(true);
      setLastFlag(kind);
      setLogs((l) => [{ id: ++s.logId, kind, text: detail }, ...l].slice(0, 5));
      if (navigator.vibrate) navigator.vibrate(60);
    };

    const serverTick = (dt: number) => {
      const a = s.server;
      const b = s.client;
      const d = Math.hypot(b.x - a.x, b.y - a.y) / STUD; // studs
      const v = d / dt;
      if (d > 8) return flag("teleport", `TELEPORT · ${d.toFixed(0)} studs in one tick · reverted`);
      if (v > MAX) return flag("speed", `SPEED · ${v.toFixed(0)} studs/s > ${MAX} max · reverted`);
      if (crossesWall(a, b)) return flag("noclip", "NOCLIP · path crossed a wall · reverted");
      s.server = { ...b };
      // Coins only count where the server agrees you are.
      s.coins.forEach((c) => {
        if (!c.taken && Math.hypot(c.x - b.x, c.y - b.y) < R + 10) {
          c.taken = true;
          setCoins((n) => n + 1);
        }
      });
    };

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!s.visible) {
        raf = requestAnimationFrame(step);
        return;
      }

      // ---- client movement (the client can lie) ----
      const speed = WALK * STUD * (s.speedHack ? 4 : 1);
      let dx = 0;
      let dy = 0;
      if (s.keys.has("left")) dx -= 1;
      if (s.keys.has("right")) dx += 1;
      if (s.keys.has("up")) dy -= 1;
      if (s.keys.has("down")) dy += 1;
      if (s.freeze > 0) {
        s.freeze -= dt;
        dx = dy = 0;
        s.target = null;
      }
      if (dx || dy) s.target = null;
      else if (s.target) {
        const tx = s.target.x - s.client.x;
        const ty = s.target.y - s.client.y;
        const dist = Math.hypot(tx, ty);
        if (dist < 3) s.target = null;
        else {
          dx = tx / dist;
          dy = ty / dist;
        }
      }
      const len = Math.hypot(dx, dy) || 1;
      const mx = (dx / len) * speed * dt;
      const my = (dy / len) * speed * dt;
      if (mx || my) {
        // axis-separated collision unless noclip
        const nx = inArena({ x: s.client.x + mx, y: s.client.y });
        if (s.noclip || !hitWall(nx)) s.client.x = nx.x;
        const ny = inArena({ x: s.client.x, y: s.client.y + my });
        if (s.noclip || !hitWall(ny)) s.client.y = ny.y;
        s.trail.push({ ...s.client });
        if (s.trail.length > 24) s.trail.shift();
      }

      // ---- fixed-rate server validation ----
      // the check uses the real time since the last tick, so frame jitter never false-flags
      s.acc += dt;
      if (s.acc >= TICK) {
        serverTick(s.acc);
        s.acc = 0;
      }
      s.flash = Math.max(0, s.flash - dt * 2.2);

      draw();
      raf = requestAnimationFrame(step);
    };

    const avatar = (p: Vec, ghost: boolean) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      if (ghost) {
        ctx.globalAlpha = 0.9;
        ctx.strokeStyle = "#ff2e4d";
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 2;
        ctx.strokeRect(-R, -R, R * 2, R * 2);
      } else {
        ctx.fillStyle = "#f3efe9";
        ctx.beginPath();
        ctx.roundRect(-R, -R, R * 2, R * 2, 4);
        ctx.fill();
        ctx.fillStyle = "#07070a";
        ctx.fillRect(-5, -3, 3, 4);
        ctx.fillRect(2, -3, 3, 4);
        ctx.fillRect(-4, 4, 8, 2);
      }
      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#0b0b10";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= W; x += 35) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, H);
        ctx.stroke();
      }
      for (let y = 0; y <= H; y += 35) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(W, y + 0.5);
        ctx.stroke();
      }
      WALLS.forEach((w) => {
        ctx.fillStyle = "#1c1c25";
        ctx.fillRect(w.x, w.y, w.w, w.h);
        ctx.fillStyle = "rgba(255,46,77,0.55)";
        ctx.fillRect(w.x, w.y, 2, w.h);
        ctx.fillRect(w.x + w.w - 2, w.y, 2, w.h);
      });
      s.coins.forEach((c) => {
        if (c.taken) return;
        ctx.fillStyle = "#ffd166";
        ctx.beginPath();
        ctx.arc(c.x, c.y, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(0,0,0,0.25)";
        ctx.fillRect(c.x - 1.5, c.y - 5, 3, 10);
      });
      if (s.target) {
        ctx.strokeStyle = "rgba(243,239,233,0.35)";
        ctx.beginPath();
        ctx.arc(s.target.x, s.target.y, 8, 0, Math.PI * 2);
        ctx.stroke();
      }
      const split = Math.hypot(s.client.x - s.server.x, s.client.y - s.server.y) > 2;
      if (split) {
        ctx.strokeStyle = "rgba(255,46,77,0.5)";
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.moveTo(s.server.x, s.server.y);
        ctx.lineTo(s.client.x, s.client.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      if (s.ghost && s.flash > 0) {
        ctx.save();
        ctx.globalAlpha = s.flash;
        avatar(s.ghost, true);
        ctx.strokeStyle = `rgba(255,46,77,${s.flash * 0.6})`;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.moveTo(s.ghost.x, s.ghost.y);
        ctx.lineTo(s.server.x, s.server.y);
        ctx.stroke();
        ctx.restore();
      }
      avatar(s.server, false);
      if (split) avatar(s.client, true);
      if (s.flash > 0) {
        ctx.fillStyle = `rgba(255,46,77,${0.16 * s.flash})`;
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = `rgba(255,46,77,${s.flash})`;
        ctx.lineWidth = 6;
        ctx.strokeRect(3, 3, W - 6, H - 6);
      }
    };

    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  // keyboard only while the arena is focused, so page scrolling still works
  const keyName = (k: string) =>
    ({ ArrowLeft: "left", a: "left", A: "left", ArrowRight: "right", d: "right", D: "right", ArrowUp: "up", w: "up", W: "up", ArrowDown: "down", s: "down", S: "down" })[k];

  const onKey = (e: React.KeyboardEvent, down: boolean) => {
    const k = keyName(e.key);
    if (!k) return;
    e.preventDefault();
    if (down) g.current.keys.add(k);
    else g.current.keys.delete(k);
  };

  const onPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const p = inArena({ x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H });
    e.currentTarget.focus({ preventScroll: true });
    if (g.current.tpArmed) {
      g.current.client = p; // client claims it's there instantly
      setTpArmed(false);
    } else g.current.target = p;
  };

  const done = coins === COINS0.length;
  const Toggle = ({ on, label, sub, onClick }: { on: boolean; label: string; sub: string; onClick: () => void }) => (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={`flex min-h-[44px] flex-col items-start rounded-xl border px-4 py-2.5 text-left transition-colors ${
        on ? "border-[var(--red)] bg-[var(--red)]/15 text-white" : "border-[var(--line)] bg-black/30 text-zinc-300 hover:border-white/25"
      }`}
    >
      <span className="text-sm font-semibold">{label}</span>
      <span className="text-[11px] text-zinc-500">{sub}</span>
    </button>
  );

  return (
    <div ref={wrapRef} className="grid gap-5 lg:grid-cols-[1fr_340px]">
      <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--ink-2)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3 text-sm md:px-5">
          <span className="font-semibold text-white">
            Coins <span className="tabular-nums">{coins}/{COINS0.length}</span>
          </span>
          <span className="text-zinc-400">
            Exploits caught: <span className="font-bold tabular-nums text-[var(--red)]">{caught}</span>
          </span>
        </div>
        <div className="relative">
          <canvas
            ref={canvasRef}
            tabIndex={0}
            onKeyDown={(e) => onKey(e, true)}
            onKeyUp={(e) => onKey(e, false)}
            onBlur={() => g.current.keys.clear()}
            onPointerDown={onPoint}
            aria-label="Anti-cheat demo arena. Click or tap to move, or use WASD and arrow keys after clicking."
            className="block w-full cursor-crosshair touch-none outline-none"
            style={{ aspectRatio: `${W} / ${H}` }}
          />
          {done && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70 p-6 text-center backdrop-blur-sm">
              <div className="font-display text-3xl text-white md:text-4xl">{cheatedRun ? "Got there. Eventually." : "Clean run. GG."}</div>
              <p className="max-w-sm text-sm text-zinc-300">
                {cheatedRun
                  ? `The server caught ${caught} cheat${caught === 1 ? "" : "s"} on the way. Every coin you kept was collected legit.`
                  : "No cheats, no flags. Now turn a hack on and try again."}
              </p>
              <button onClick={reset} className="mt-1 rounded-full bg-[var(--red)] px-6 py-2.5 font-semibold text-white">
                Play again
              </button>
            </div>
          )}
        </div>
        <p className="px-4 py-3 text-xs text-zinc-500 md:px-5">
          Click or tap to walk · WASD / arrows after clicking · <span className="text-zinc-300">white</span> = where the server says you are,{" "}
          <span className="text-[var(--red)]">red outline</span> = where your client claims to be
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--ink-2)] p-4">
          <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">Your cheats</div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
            <Toggle on={speedHack} label="Speed hack" sub="Client walks 4× faster" onClick={() => setSpeedHack((v) => !v)} />
            <Toggle on={tpArmed} label="Teleport" sub={tpArmed ? "Now click anywhere" : "Next click = instant jump"} onClick={() => setTpArmed((v) => !v)} />
            <Toggle on={noclip} label="Noclip" sub="Client ignores walls" onClick={() => setNoclip((v) => !v)} />
          </div>
        </div>

        <div className="flex-1 rounded-2xl border border-[var(--line)] bg-black/60 p-4" aria-live="polite">
          <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-zinc-500">
            <span>Server log</span>
            <button onClick={reset} className="normal-case tracking-normal text-zinc-500 hover:text-white">
              Reset
            </button>
          </div>
          {logs.length === 0 ? (
            <p className="font-mono text-xs leading-relaxed text-zinc-600">
              &gt; validating every 100 ms…
              <br />
              &gt; no flags yet
            </p>
          ) : (
            <ul className="space-y-1.5 font-mono text-xs leading-relaxed">
              {logs.map((l, i) => (
                <li key={l.id} className={i === 0 ? "text-[var(--red)]" : "text-zinc-500"}>
                  &gt; {l.text}
                </li>
              ))}
            </ul>
          )}
          {lastFlag && <p className="mt-3 border-t border-[var(--line)] pt-3 text-sm text-zinc-300">{EXPLAIN[lastFlag]}</p>}
        </div>
      </div>
    </div>
  );
};

export default AntiCheatSandbox;
