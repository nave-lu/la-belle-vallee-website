/**
 * sitemap.xml (Standard 8): nur indexierbare, kanonische URLs, alle Sprachfassungen mit hreflang.
 * lastmod aus Git (letzte Änderung an Texten, Daten oder Seiten); ohne Git-Verlauf weggelassen.
 */
import type { APIRoute } from 'astro';
import { execSync } from 'node:child_process';
import { DEFAULT_LANG, LANGS, LANG_META, PAGE_RULES, PAGE_SLUGS, path, type PageKey } from '@/i18n/config';
import { abs } from '@/lib/env';

function lastmod(): string | null {
  try {
    return execSync('git log -1 --format=%cI -- src/i18n src/data src/views src/components', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || null;
  } catch {
    return null;
  }
}

export const GET: APIRoute = () => {
  const mod = lastmod();
  const pages = (Object.keys(PAGE_SLUGS) as PageKey[]).filter((p) => PAGE_RULES[p].indexable && !PAGE_RULES[p].phase2 && !PAGE_RULES[p].previewOnly);
  const urls = pages.flatMap((page) =>
    LANGS.map((lang) => {
      const alts = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${LANG_META[l].html}" href="${abs(path(l, page))}"/>`).join('\n');
      const xdef = `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(path(DEFAULT_LANG, page))}"/>`;
      return `  <url>\n    <loc>${abs(path(lang, page))}</loc>\n${mod ? `    <lastmod>${mod}</lastmod>\n` : ''}${alts}\n${xdef}\n  </url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
};
