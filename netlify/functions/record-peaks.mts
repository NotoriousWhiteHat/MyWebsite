import type { Config } from '@netlify/functions';
import { fetchLiveGames, recordPeaks } from '../lib/roblox';

/**
 * Runs every 5 minutes on Netlify's servers, even when nobody is visiting the site,
 * so a new record CCU is caught whenever it happens.
 */
export default async () => {
  const games = await fetchLiveGames();
  const peaks = await recordPeaks(games);
  console.log('Recorded peaks for', Object.keys(peaks).length, 'games');
};

export const config: Config = {
  schedule: '*/5 * * * *',
};
