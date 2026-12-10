// Nach dem Build (Standard 1, 8, 12):
//  - 404-Seiten je Sprache an die Stelle, die Workers Assets erwartet (not_found_handling "404-page"
//    liefert die nächstgelegene 404.html: /de/irgendwas → /de/404.html)
//  - Content-Security-Policy mit den Hashes aller Inline-Skripte (eine statische Seite hat keine Nonce)
//  - public/_headers-Ersatz dist/_headers, dazu dist/_app/headers.json für Antworten des Workers
//  - dist/_redirects: / → /lb/ (301) und die Liste aus src/data/redirects.json
//  - SITE_HOST=static (GitHub-Pages-Vorschau): nur 404 und .nojekyll, keine Worker-Dateien
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const LANGS = ['lb', 'de', 'fr', 'en'];
const DEFAULT_LANG = 'lb';

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

export function inlineScriptHashes(html) {
  const hashes = new Set();
  const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    const attrs = m[1] ?? '';
    if (/\ssrc=/i.test(attrs)) continue;
    const type = /\stype=["']?([^"'\s>]+)/i.exec(attrs)?.[1]?.toLowerCase();
    // Datenblöcke führt der Browser nicht aus
    if (type && type !== 'module' && type !== 'text/javascript') continue;
    if (!m[2].trim()) continue;
    hashes.add(`'sha256-${createHash('sha256').update(m[2], 'utf8').digest('base64')}'`);
  }
  return hashes;
}

export function securityHeaders(scriptHashes, siteEnv) {
  const csp = [
    "default-src 'self'",
    `script-src 'self' ${[...scriptHashes].sort().join(' ')}`.trim(),
    // style-Attribute (CSS-Variablen, Bildformate) brauchen 'unsafe-inline'; Skripte bleiben streng
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    // Google Maps im Kontaktbereich, erst nach Klick eingesetzt (src/components/MapEmbed.astro)
    "frame-src https://www.google.com",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "object-src 'none'",
    "manifest-src 'self'",
    'upgrade-insecure-requests',
  ].join('; ');
  const headers = {
    'Content-Security-Policy': csp,
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy':
      'accelerometer=(), autoplay=(), camera=(), display-capture=(), encrypted-media=(), fullscreen=(self), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), picture-in-picture=(), publickey-credentials-get=(), screen-wake-lock=(), usb=(), xr-spatial-tracking=(), interest-cohort=()',
    'Cross-Origin-Opener-Policy': 'same-origin',
  };
  // Vorschau-Domains sind nie indexierbar (Standard 8 „Vorschau, Admin, Umzug“)
  if (siteEnv === 'preview') headers['X-Robots-Tag'] = 'noindex, nofollow';
  return headers;
}

export default function postbuild({ siteEnv, siteHost = 'worker', base = '/' }) {
  return {
    name: 'bellevallee-postbuild',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const dist = fileURLToPath(dir);

        // 1. 404 je Sprache: /de/404/index.html → /de/404.html
        for (const lang of LANGS) {
          const from = join(dist, lang, '404', 'index.html');
          if (existsSync(from)) {
            renameSync(from, join(dist, lang, '404.html'));
            rmSync(join(dist, lang, '404'), { recursive: true, force: true });
          }
        }
        if (!existsSync(join(dist, '404.html')) && existsSync(join(dist, DEFAULT_LANG, '404.html'))) {
          writeFileSync(join(dist, '404.html'), readFileSync(join(dist, DEFAULT_LANG, '404.html')));
        }

        const htmlFiles = walk(dist).filter((f) => f.endsWith('.html'));

        // Reiner Dateihoster (GitHub-Pages-Vorschau): keine Header- und Weiterleitungsdateien, die dort
        // niemand liest; .nojekyll, damit /_astro/ ausgeliefert wird. / → /lb/ macht dist/index.html.
        if (siteHost === 'static') {
          writeFileSync(join(dist, '.nojekyll'), '');
          logger.info(`${htmlFiles.length} HTML-Dateien, SITE_ENV=${siteEnv}, statischer Host unter ${base}`);
          return;
        }

        // 2. CSP-Hashes aus allen HTML-Dateien
        const hashes = new Set();
        for (const f of htmlFiles) for (const h of inlineScriptHashes(readFileSync(f, 'utf8'))) hashes.add(h);
        const headers = securityHeaders(hashes, siteEnv);

        // 3. _headers
        const lines = ['# Erzeugt von scripts/build/postbuild.mjs – nicht von Hand ändern.', '/*'];
        for (const [k, v] of Object.entries(headers)) lines.push(`  ${k}: ${v}`);
        lines.push(
          '',
          '# Dateien mit Prüfsumme im Namen ändern sich nie',
          '/_astro/*',
          '  Cache-Control: public, max-age=31536000, immutable',
          '',
          '/fonts/*',
          '  Cache-Control: public, max-age=2592000',
          '',
          '# Admin und API: noindex, aber nicht in robots.txt gesperrt (Standard 8)',
          '/admin/*',
          '  X-Robots-Tag: noindex, nofollow',
          '/api/*',
          '  X-Robots-Tag: noindex, nofollow',
          '',
        );
        writeFileSync(join(dist, '_headers'), lines.join('\n'));
        mkdirSync(join(dist, '_app'), { recursive: true });
        writeFileSync(join(dist, '_app', 'headers.json'), JSON.stringify({ siteEnv, headers }, null, 2));

        // 4. _redirects: / → Standardsprache, alte URLs aus der Liste (in einem Schritt, 301)
        const red = JSON.parse(readFileSync(new URL('../../src/data/redirects.json', import.meta.url), 'utf8'));
        const rlines = ['# Erzeugt von scripts/build/postbuild.mjs aus src/data/redirects.json', `/ /${DEFAULT_LANG}/ 301`];
        for (const r of red.redirects ?? []) rlines.push(`${r.from} ${r.to} 301`);
        writeFileSync(join(dist, '_redirects'), rlines.join('\n') + '\n');

        logger.info(`${htmlFiles.length} HTML-Dateien, ${hashes.size} Inline-Skript-Hashes, SITE_ENV=${siteEnv}`);
      },
    },
  };
}
