// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';
import postbuild from './scripts/build/postbuild.mjs';

// Ein Stand, zwei Builds (Standard 1): SITE_ENV=preview (Vorschau, noindex, Demo) oder live.
const SITE_ENV = process.env.SITE_ENV === 'live' ? 'live' : 'preview';
const config = JSON.parse(readFileSync(new URL('./src/data/config.json', import.meta.url), 'utf8'));
// Reiner Dateihoster ohne Worker (GitHub-Pages-Vorschau): SITE_HOST=static und SITE_BASE=/<repo>/
const SITE_HOST = process.env.SITE_HOST === 'static' ? 'static' : 'worker';
const SITE_BASE = process.env.SITE_BASE ? `/${process.env.SITE_BASE.replace(/^\/+|\/+$/g, '')}/` : '/';
if (SITE_ENV === 'live' && (SITE_HOST !== 'worker' || SITE_BASE !== '/')) {
  throw new Error('Der Live-Build läuft nur im Worker auf der Live-Domain (SITE_HOST/SITE_BASE nicht setzen).');
}

export default defineConfig({
  // Canonical, hreflang, Sitemap und JSON-LD zeigen auch in der Vorschau auf die Live-Domain (Standard 8)
  site: config.liveOrigin,
  base: SITE_BASE,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // CSS inline: keine render-blockierende Anfrage, schnelleres LCP am Handy
    inlineStylesheets: 'always',
  },
  integrations: [postbuild({ siteEnv: SITE_ENV, siteHost: SITE_HOST, base: SITE_BASE })],
  vite: {
    plugins: [tailwindcss()],
    define: {
      'import.meta.env.SITE_ENV': JSON.stringify(SITE_ENV),
      'import.meta.env.SITE_HOST': JSON.stringify(SITE_HOST),
    },
  },
  prefetch: false,
  devToolbar: { enabled: false },
});
