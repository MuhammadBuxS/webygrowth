import type { APIRoute } from 'astro';

// Build time, read by .github/workflows/indexnow.yml to tell when a deploy is live.
export const GET: APIRoute = () =>
  new Response(`${new Date().toISOString()}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
