import type { Handler } from '@netlify/functions';
import { UNIVERSE_IDS } from '../lib/roblox';

/**
 * A game's current Roblox thumbnail, as an image address that never expires.
 * Roblox's own image links do expire, so look the link up and forward to it.
 * Use it through robloxArt() in src/data/projects.ts. Cached for 6 hours.
 */
export const handler: Handler = async (event) => {
  const id = event.queryStringParameters?.id ?? '';
  if (!UNIVERSE_IDS.includes(id)) return { statusCode: 404, body: 'Unknown game' };

  try {
    const res = await fetch(
      `https://thumbnails.roblox.com/v1/games/multiget/thumbnails?universeIds=${id}&countPerUniverse=1&defaults=true&size=768x432&format=Png&isCircular=false`
    );
    if (!res.ok) throw new Error(`Roblox thumbnails API ${res.status}`);
    const url = (await res.json())?.data?.[0]?.thumbnails?.find((t: { state: string }) => t.state === 'Completed')?.imageUrl;
    if (!url) throw new Error('No finished thumbnail');
    return {
      statusCode: 302,
      headers: {
        Location: url,
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=3600',
        'Netlify-CDN-Cache-Control': 'public, s-maxage=21600, stale-while-revalidate=604800',
      },
      body: '',
    };
  } catch (error) {
    console.error(`Error fetching thumbnail for ${id}:`, error);
    return { statusCode: 502, headers: { 'Cache-Control': 'no-store' }, body: 'Thumbnail unavailable' };
  }
};
