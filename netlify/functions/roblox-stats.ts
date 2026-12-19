import type { Handler } from '@netlify/functions';
import { connectLambda } from '@netlify/blobs';
import { fetchLiveGames, recordPeaks, effectivePeaks } from '../lib/roblox';

// Roblox profile shown on the About section
const ROBLOX_USER_ID = 37294166;

export const handler: Handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Content-Type': 'application/json',
  };

  // Handle preflight
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  try {
    // Live players + visits for every game on the site.
    const games = await fetchLiveGames();

    // Self-updating peak CCU (also recorded every 5 min by record-peaks).
    // connectLambda wires this classic-style function to Netlify Blobs; without it
    // every read/write failed silently and no new peaks were ever saved.
    let peaks: Record<string, number> = {};
    try {
      connectLambda(event as unknown as Parameters<typeof connectLambda>[0]);
      peaks = await recordPeaks(games);
    } catch (peaksError) {
      console.error('Error updating peak CCU store:', peaksError);
    }

    const totalCCU = Object.values(games).reduce((sum, g) => sum + g.playing, 0);
    const totalVisits = Object.values(games).reduce((sum, g) => sum + g.visits, 0);
    const totalPeakCCU = Object.values(effectivePeaks(peaks)).reduce((sum, v) => sum + v, 0);

    // Fetch live Roblox profile (followers / friends / avatar). Best-effort.
    let profile: {
      followers: number;
      friends: number;
      following: number;
      avatarUrl: string | null;
    } | null = null;
    try {
      const [followersRes, friendsRes, followingRes, thumbRes] = await Promise.all([
        fetch(`https://friends.roblox.com/v1/users/${ROBLOX_USER_ID}/followers/count`),
        fetch(`https://friends.roblox.com/v1/users/${ROBLOX_USER_ID}/friends/count`),
        fetch(`https://friends.roblox.com/v1/users/${ROBLOX_USER_ID}/followings/count`),
        fetch(
          `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${ROBLOX_USER_ID}&size=420x420&format=Png&isCircular=false`
        ),
      ]);
      const thumb = await thumbRes.json();
      profile = {
        followers: (await followersRes.json())?.count ?? 0,
        friends: (await friendsRes.json())?.count ?? 0,
        following: (await followingRes.json())?.count ?? 0,
        avatarUrl: thumb?.data?.[0]?.imageUrl ?? null,
      };
    } catch (profileError) {
      console.error('Error fetching Roblox profile:', profileError);
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        games,
        peaks,
        profile,
        currentlyPlaying: totalCCU,
        playSessions: totalVisits,
        peakCCU: totalPeakCCU,
        timestamp: Date.now(),
      }),
    };
  } catch (error) {
    console.error('Error fetching Roblox stats:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Failed to fetch stats' }),
    };
  }
};
