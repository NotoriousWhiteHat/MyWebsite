import { getStore } from '@netlify/blobs';
import { projects } from '../../src/data/projects';

/** Every game on the site, straight from the site's own game list. */
export const UNIVERSE_IDS = projects.map((p) => p.universeId);

/** Peak CCU shown on each game's card, keyed by universe id. */
export const BASE_PEAKS: Record<string, number> = Object.fromEntries(
  projects.map((p) => [p.universeId, p.peakCcu])
);

export type LiveGames = Record<string, { playing: number; visits: number }>;

/** Live players and visits for every game (Roblox allows up to 100 ids per call). */
export async function fetchLiveGames(): Promise<LiveGames> {
  const games: LiveGames = {};
  for (let i = 0; i < UNIVERSE_IDS.length; i += 50) {
    const ids = UNIVERSE_IDS.slice(i, i + 50).join(',');
    const res = await fetch(`https://games.roblox.com/v1/games?universeIds=${ids}`);
    if (!res.ok) throw new Error(`Roblox games API ${res.status}`);
    const data = await res.json();
    for (const g of data.data || []) {
      games[String(g.id)] = { playing: g.playing || 0, visits: g.visits || 0 };
    }
  }
  return games;
}

/**
 * Self-updating peak CCU. Raises a game's stored record whenever its live players
 * beat it, and returns the merged records (never lower than the card's base value).
 */
export async function recordPeaks(games: LiveGames): Promise<Record<string, number>> {
  const store = getStore('roblox-peaks');
  const stored: Record<string, number> = ((await store.get('peaks', { type: 'json' })) as Record<string, number>) || {};
  const peaks: Record<string, number> = { ...stored };
  let changed = false;
  for (const [id, g] of Object.entries(games)) {
    const best = Math.max(peaks[id] || 0, BASE_PEAKS[id] || 0);
    if (g.playing > best) {
      peaks[id] = g.playing;
      changed = true;
    }
  }
  if (changed) await store.setJSON('peaks', peaks);
  return peaks;
}

/** Each game's best-known peak: the larger of its card value and the recorded live peak. */
export const effectivePeaks = (peaks: Record<string, number>) =>
  Object.fromEntries(UNIVERSE_IDS.map((id) => [id, Math.max(BASE_PEAKS[id] || 0, peaks[id] || 0)]));
