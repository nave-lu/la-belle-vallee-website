// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';
import postbuild from './scripts/build/postbuild.mjs';

// Ein Stand, zwei Builds (Standard 1): SITE_ENV=preview (Vorschau, noindex, Demo) oder live.
const SITE_ENV = process.env.SITE_ENV === 'live' ? 'live' : 'preview';
const config = JSON.parse(readFileSync(new URL('./src/data/config.json', import.meta.url), 'utf8'));

export default defineConfig({
  // Canonical, hreflang, Sitemap und JSON-LD zeigen auch in der Vorschau auf die Live-Domain (Standard 8)
  site: config.liveOrigin,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // CSS inline: keine render-blockierende Anfrage, schnelleres LCP am Handy
    inlineStylesheets: 'always',
  },
  integrations: [postbuild({ siteEnv: SITE_ENV })],
  vite: {
    plugins: [tailwindcss()],
    define: {
      'import.meta.env.SITE_ENV': JSON.stringify(SITE_ENV),
    },
  },
  prefetch: false,
  devToolbar: { enabled: false },
});
