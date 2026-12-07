/**
 * Steal with Spider Arms, from the game's Roblox analytics (UTC days).
 * Daily peak = highest hourly "Peak concurrent players" (Total) in each UTC day.
 * Exported 2026-12-06.
 */
export const spiderArmsCcu = [
  { day: "2026-11-23", v: 1182 },
  { day: "2026-11-24", v: 6129 },
  { day: "2026-11-25", v: 8207 },
  { day: "2026-11-26", v: 11164 },
  { day: "2026-11-27", v: 16945 },
  { day: "2026-11-28", v: 59746 },
  { day: "2026-11-29", v: 29115 },
  { day: "2026-11-30", v: 27481 },
  { day: "2026-12-01", v: 54058 },
  { day: "2026-12-02", v: 57984 },
  { day: "2026-12-03", v: 56214 },
  { day: "2026-12-04", v: 58389 },
  { day: "2026-12-05", v: 174239 },
  { day: "2026-12-06", v: 50486 },
];

export const spiderArmsSummary = {
  joined: "2026-11-26",
  bestBefore: 8207, // best daily peak before Nov 26
  peak: 174239, // Dec 5, 16:00 UTC
  avgD1: 37.2, // % day-1 retention, Nov 23 - Dec 4
  period: "Nov 23 – Dec 6, 2026",
};
