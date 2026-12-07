import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Point = { day: string; dau: number };

const fmtDay = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

const TooltipBox = ({ active, payload }: { active?: boolean; payload?: { payload: Point }[] }) => {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="rounded-xl border border-white/10 bg-black/90 px-3.5 py-2.5 shadow-xl backdrop-blur">
      <div className="text-xs text-zinc-400">{fmtDay(p.day)}</div>
      <div className="mt-0.5 text-base font-bold tabular-nums text-white">{p.dau.toLocaleString("en-US")}</div>
      <div className="text-[11px] text-zinc-500">daily players</div>
    </div>
  );
};

/** Single-series area chart of daily active users. */
const GrowthChart = ({ data }: { data: Point[] }) => (
  <div className="h-[280px] w-full md:h-[360px]" role="img" aria-label="Daily players rising from 12 thousand to 1.41 million over 12 days">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="dauFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff2e4d" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#ff2e4d" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
        <XAxis
          dataKey="day"
          tickFormatter={fmtDay}
          tick={{ fill: "#71717a", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          interval="preserveStartEnd"
          minTickGap={24}
        />
        <YAxis
          tickFormatter={(v: number) => (v >= 1e6 ? `${+(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${Math.round(v / 1e3)}K` : `${v}`)}
          tick={{ fill: "#71717a", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          width={48}
        />
        <Tooltip content={<TooltipBox />} cursor={{ stroke: "rgba(255,255,255,0.25)", strokeWidth: 1 }} />
        <Area
          type="monotone"
          dataKey="dau"
          stroke="#ff2e4d"
          strokeWidth={2}
          fill="url(#dauFill)"
          activeDot={{ r: 5, fill: "#ff2e4d", stroke: "#07070a", strokeWidth: 2 }}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

export default GrowthChart;
