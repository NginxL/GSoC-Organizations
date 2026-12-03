import {
  DIRECTORY_AVAILABLE,
  isDirectoryPath,
} from '../src/lib/site-status.js';

const CANONICAL_HOST = 'gsocorganizations.xyz';
const REDIRECT_HOSTS = new Set([
  `www.${CANONICAL_HOST}`,
  'gsoc-organizations-ael.pages.dev',
]);

export async function onRequest(context) {
  const url = new URL(context.request.url);

  if (REDIRECT_HOSTS.has(url.hostname)) {
    url.hostname = CANONICAL_HOST;
    url.protocol = 'https:';

    return Response.redirect(url.toString(), 301);
  }

  const response = await context.next();
  if (!DIRECTORY_AVAILABLE && isDirectoryPath(url.pathname)) {
    const headers = new Headers(response.headers);
    headers.set('Retry-After', '3600');
    headers.set('Cache-Control', 'no-store');
    headers.set('Content-Type', 'text/html; charset=utf-8');
    headers.delete('ETag');
    headers.delete('Last-Modified');
    headers.delete('Content-Length');
    headers.delete('Content-Encoding');
    const fallback =
      '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>GSoC Organizations</title></head><body><main><h1>Directory temporarily unavailable</h1><p>The previous archive dataset has been withdrawn.</p><a href="/about/">Read the data withdrawal notice</a></main></body></html>';
    return new Response(response.status === 200 ? response.body : fallback, {
      status: 503,
      headers,
    });
  }

  return response;
}
