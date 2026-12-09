/**
 * robots.txt (Standard 8): sperrt weder CSS, JavaScript noch Bilder und auch nicht /admin/ oder /api/ –
 * die senden selbst noindex. Vorschau-Domains sind über X-Robots-Tag und meta robots noindex.
 */
import type { APIRoute } from 'astro';
import { abs } from '@/lib/env';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
