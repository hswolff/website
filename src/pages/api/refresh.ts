import type { APIRoute } from 'astro';
import { CRON_SECRET, DEPLOY_HOOK_URL } from 'astro:env/server';

export const prerender = false;

/**
 * Rebuilds the site so it picks up new Bluesky posts. Vercel calls this daily
 * (see vercel.json) and sends CRON_SECRET as a bearer token.
 */
export const GET: APIRoute = async ({ request }) => {
  if (
    !CRON_SECRET ||
    request.headers.get('authorization') !== `Bearer ${CRON_SECRET}`
  ) {
    return new Response('Unauthorized', { status: 401 });
  }

  if (!DEPLOY_HOOK_URL) {
    console.error('Refresh: DEPLOY_HOOK_URL must be set.');
    return new Response('Not configured', { status: 500 });
  }

  const response = await fetch(DEPLOY_HOOK_URL, {
    method: 'POST',
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);

  if (!response?.ok) {
    // Never log the URL: anyone who has it can trigger builds
    console.error(
      `Refresh: deploy hook ${response ? `returned ${response.status}` : 'could not be reached'}.`
    );
    return new Response('Could not start a build', { status: 502 });
  }

  return new Response('Build started');
};
