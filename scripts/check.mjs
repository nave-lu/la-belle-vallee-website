#!/usr/bin/env node
/**
 * npm run check (Standard 15) – muss grün sein, bevor eine Etappe als fertig gilt.
 *
 *   1. astro check (TypeScript strict, 0 Fehler, 0 Warnungen) und tsc für den Worker (Workers-Typen)
 *   2. Unit-Tests (vitest): Ofenplan-Formel, Öffnungszeiten, Sprachdateien
 *   3. Live-Build: muss abbrechen, solange Impressum oder Domain unbestätigt sind (erwartet, nur Bericht)
 *   4. Vorschau-Build ohne Warnungen; GitHub-Pages-Variante (Unterpfad) ohne Pfade an ihm vorbei
 *   5. Gebaute Seiten: Titel/Description (Länge, Doppelung), eine h1, Überschriftenfolge, lang,
 *      Canonical, hreflang (gegenseitig, x-default), noindex, Links und Anker, Linktexte, Alt-Texte,
 *      JSON-LD, Sitemap, robots.txt, Weiterleitungen, kein meta keywords
 *   6. Offene Punkte zählen (OFFENE-PUNKTE.md wird aktualisiert)
 *   7. Geheimnisse in Bundle und Repo; JavaScript-Budget für Besucher
 *   8. Playwright (Seiten ohne Konsolenfehler, axe, Formular, Ofenplan) – nicht mit --quick
 *
 * Lighthouse läuft separat (npm run lighthouse), weil es Chrome mit Drosselung braucht.
 */
import { execSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';
import * as cheerio from 'cheerio';

const QUICK = process.argv.includes('--quick');
const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');
const results = [];
let failed = 0;

function step(name, fn) {
  const t0 = Date.now();
  process.stdout.write(`\n▸ ${name}\n`);
  try {
    const out = fn();
    const notes = Array.isArray(out) ? out : out ? [out] : [];
    for (const n of notes) console.log(`  ${n}`);
    console.log(`  ✓ ${((Date.now() - t0) / 1000).toFixed(1)} s`);
    results.push({ name, ok: true });
  } catch (e) {
    failed++;
    console.log(`  ✗ ${e.message}`);
    results.push({ name, ok: false, msg: e.message });
  }
}
function run(cmd, env = {}) {
  const r = spawnSync(cmd, { shell: true, encoding: 'utf8', env: { ...process.env, ...env }, maxBuffer: 64 * 1024 * 1024 });
  return { code: r.status ?? 1, out: (r.stdout ?? '') + (r.stderr ?? '') };
}
function walk(dir, pred = () => true, acc = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, pred, acc);
    else if (pred(p)) acc.push(p);
  }
  return acc;
}

/* ------------------------------------------------------------------ */
step('astro check (TypeScript strict)', () => {
  const r = run('npx astro check');
  const m = r.out.match(/(\d+) errors?\s*\n- (\d+) warnings?/);
  if (r.code !== 0 || !m || m[1] !== '0' || m[2] !== '0') throw new Error(`astro check: ${m ? `${m[1]} Fehler, ${m[2]} Warnungen` : 'abgebrochen'}\n${r.out.slice(-3000)}`);
  return `${m[1]} Fehler, ${m[2]} Warnungen`;
});

step('Worker: TypeScript strict mit Workers-Typen', () => {
  const r = run('npx tsc -p worker');
  if (r.code !== 0) throw new Error(r.out.slice(-3000));
  return 'worker/index.ts ohne Fehler';
});

step('Unit-Tests (vitest)', () => {
  const r = run('npx vitest run');
  if (r.code !== 0) throw new Error(r.out.slice(-4000));
  return r.out.match(/Tests\s+(.*)/)?.[1]?.trim();
});

step('Live-Build (SITE_ENV=live) bricht bei Lücken im Impressum ab', () => {
  const r = run('npx astro build', { SITE_ENV: 'live' });
  if (r.code === 0) return 'Live-Build läuft durch: alle Pflichtangaben bestätigt.';
  const msg = r.out.match(/Live-Build abgebrochen[^]*?(?=\n\s*Stack trace|\n\s*at |$)/)?.[0];
  if (!msg) throw new Error(`Live-Build scheitert aus anderem Grund:\n${r.out.slice(-3000)}`);
  return ['erwartet blockiert – offen für den Livegang:', ...msg.split('\n').slice(0, 14).map((l) => `  ${l.trim()}`)];
});

step('GitHub-Pages-Vorschau (Unterpfad): kein Pfad geht am Unterpfad vorbei', () => {
  const base = '/la-belle-vallee-website/';
  const out = mkdtempSync(join(tmpdir(), 'bellevallee-pages-'));
  try {
    const r = run(`npx astro build --outDir ${out}`, { SITE_ENV: 'preview', SITE_HOST: 'static', SITE_BASE: base });
    if (r.code !== 0) throw new Error(r.out.slice(-4000));
    const bad = [];
    const files = walk(out, (p) => /\.(html|css|js)$/.test(p));
    for (const f of files) {
      const txt = readFileSync(f, 'utf8');
      const urls = [
        ...[...txt.matchAll(/\s(?:href|src|action|poster)="(\/[^"]*)"/g)].map((m) => m[1]),
        ...[...txt.matchAll(/\s(?:srcset|imagesrcset)="([^"]*)"/g)].flatMap((m) => m[1].split(',').map((x) => x.trim().split(/\s+/)[0])),
        ...[...txt.matchAll(/url\(['"]?(\/[^'")]+)/g)].map((m) => m[1]),
        ...[...txt.matchAll(/&quot;(\/(?:lb|de|fr|en|api|admin|_astro|fonts)\/[^&]*)&quot;/g)].map((m) => m[1]),
      ];
      for (const u of urls) if (u.startsWith('/') && !u.startsWith('//') && !u.startsWith(base)) bad.push(`${relative(out, f)}: ${u}`);
    }
    if (!existsSync(join(out, 'index.html')) || !readFileSync(join(out, 'index.html'), 'utf8').includes(`url=${base}lb/`)) bad.push('index.html leitet nicht auf den Unterpfad /lb/ weiter');
    if (bad.length) throw new Error(`Pfade ohne Unterpfad:\n${[...new Set(bad)].slice(0, 30).join('\n')}`);
    return `${files.length} Dateien unter ${base} geprüft`;
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});

step('Vorschau-Build (SITE_ENV=preview) ohne Warnungen', () => {
  const r = run('npx astro build', { SITE_ENV: 'preview' });
  if (r.code !== 0) throw new Error(r.out.slice(-4000));
  const warns = r.out.split('\n').filter((l) => /\[WARN\]|\bwarn(ing)?\b/i.test(l) && !/0 warnings/.test(l));
  if (warns.length) throw new Error(`Build-Warnungen:\n${warns.join('\n')}`);
  return r.out.match(/(\d+) page\(s\) built/)?.[0];
});

/* ------------------------------------------------------------------
   Gebaute Seiten
------------------------------------------------------------------- */
const LANGS = ['lb', 'de', 'fr', 'en'];
const config = JSON.parse(readFileSync(join(ROOT, 'src/data/config.json'), 'utf8'));
const ORIGIN = config.liveOrigin.replace(/\/$/, '');
const BLACKLIST = [
  'mehr', 'weiter', 'hier', 'hier klicken', 'mehr erfahren', 'weiterlesen', 'klicken sie hier',
  'méi', 'hei', 'méi gewuer ginn', 'hei klicken', 'weiderliesen',
  'plus', 'en savoir plus', 'cliquez ici', 'ici', 'lire la suite',
  'more', 'read more', 'click here', 'here', 'learn more',
  'saiba mais', 'clique aqui', 'meer', 'lees meer', 'klik hier', '→', '›', '»',
];

function pages() {
  return walk(DIST, (p) => p.endsWith('.html')).map((file) => {
    let urlPath = '/' + relative(DIST, file).replace(/\\/g, '/');
    urlPath = urlPath.endsWith('/index.html') ? urlPath.slice(0, -'index.html'.length) : urlPath;
    const html = readFileSync(file, 'utf8');
    return { file, urlPath, html, $: cheerio.load(html) };
  });
}
function exists(urlPath) {
  const clean = decodeURI(urlPath.split('#')[0].split('?')[0]);
  if (clean.endsWith('/')) return existsSync(join(DIST, clean, 'index.html'));
  return existsSync(join(DIST, clean));
}

let all = [];
step('Seiten: Titel, Description, h1, Überschriften, lang, Canonical, hreflang, noindex', () => {
  all = pages();
  const errs = [];
  const content = all.filter((p) => /^\/(lb|de|fr|en)\//.test(p.urlPath) && !p.urlPath.endsWith('404.html'));
  for (const p of content) {
    const { $ } = p;
    const lang = p.urlPath.split('/')[1];
    const robots = $('meta[name="robots"]').attr('content') ?? '';
    if (!$('head > title').first().text() || !$('meta[name="description"]').attr('content')) errs.push(`${p.urlPath}: Title oder Description fehlt`);
    if ($('html').attr('lang') !== lang) errs.push(`${p.urlPath}: <html lang="${$('html').attr('lang')}">`);
    if ($('h1').length !== 1) errs.push(`${p.urlPath}: ${$('h1').length} × h1`);
    let prev = 1;
    $('main h1, main h2, main h3, main h4, main h5, main h6').each((_, el) => {
      const lvl = Number(el.tagName[1]);
      if (lvl > prev + 1) errs.push(`${p.urlPath}: Überschrift springt von h${prev} auf h${lvl} („${$(el).text().trim().slice(0, 40)}“)`);
      prev = lvl;
    });
    if ($('meta[name="keywords"]').length) errs.push(`${p.urlPath}: meta keywords`);
    const canonical = $('link[rel="canonical"]').attr('href');
    if (canonical !== ORIGIN + p.urlPath) errs.push(`${p.urlPath}: Canonical ${canonical}`);
    if (!/noindex/.test(robots)) errs.push(`${p.urlPath}: Vorschau ohne noindex`);
    // hreflang: alle Sprachen + x-default, gegenseitig
    const alts = {};
    $('link[rel="alternate"][hreflang]').each((_, el) => (alts[$(el).attr('hreflang')] = $(el).attr('href')));
    for (const l of [...LANGS, 'x-default']) if (!alts[l]) errs.push(`${p.urlPath}: hreflang ${l} fehlt`);
    if (alts[lang] !== ORIGIN + p.urlPath) errs.push(`${p.urlPath}: hreflang ${lang} zeigt nicht auf sich selbst`);
    for (const l of LANGS) {
      const target = alts[l]?.replace(ORIGIN, '');
      if (!target) continue;
      const other = all.find((q) => q.urlPath === target);
      if (!other) errs.push(`${p.urlPath}: hreflang ${l} → ${target} existiert nicht`);
      else if (other.$(`link[rel="alternate"][hreflang="${lang}"]`).attr('href') !== ORIGIN + p.urlPath) errs.push(`${p.urlPath}: hreflang ${l} nicht gegenseitig`);
    }
  }
  if (errs.length) throw new Error(errs.join('\n'));
  return `${content.length} Seiten geprüft`;
});
// Vorschau: alles noindex. Indexierbar (für Titel/Description-Regeln) sind die Seiten der Sitemap.
let sitemapUrls = [];
function isPreviewIndexable(p) {
  return sitemapUrls.includes(ORIGIN + p.urlPath);
}
try {
  sitemapUrls = [...readFileSync(join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
} catch {
  /* Sitemap fehlt: der Schritt unten meldet es */
}

step('Titel und Description der indexierbaren Seiten (Länge 50–60 / 150–160, einzigartig)', () => {
  const errs = [];
  const seen = {};
  for (const p of all.filter(isPreviewIndexable)) {
    const lang = p.urlPath.split('/')[1];
    const title = p.$('head > title').first().text();
    const desc = p.$('meta[name="description"]').attr('content') ?? '';
    if (title.length < 50 || title.length > 60) errs.push(`${p.urlPath}: Title ${title.length} Zeichen („${title}“)`);
    if (desc.length < 150 || desc.length > 160) errs.push(`${p.urlPath}: Description ${desc.length} Zeichen („${desc}“)`);
    for (const [k, v] of [['Title', title], ['Description', desc]]) {
      const key = `${lang}:${k}:${v}`;
      if (seen[key]) errs.push(`${p.urlPath}: ${k} doppelt mit ${seen[key]}`);
      seen[key] = p.urlPath;
    }
  }
  if (errs.length) throw new Error(errs.join('\n'));
  return `${sitemapUrls.length} indexierbare URLs`;
});

step('Links, Anker, Linktexte, Alt-Texte', () => {
  const errs = [];
  const inbound = new Map();
  for (const p of all) {
    const { $ } = p;
    $('a[href]').each((_, el) => {
      const href = $(el).attr('href');
      const text = $(el).text().replace(/\s+/g, ' ').trim().toLowerCase();
      const label = ($(el).attr('aria-label') ?? '').trim();
      if (!text && !label && !$(el).find('img[alt]').length) errs.push(`${p.urlPath}: Link ohne Text → ${href}`);
      if (BLACKLIST.includes(text) && !label) errs.push(`${p.urlPath}: nichtssagender Linktext „${text}“ → ${href}`);
      if (/^(https?:|mailto:|tel:|data:)/.test(href)) return;
      if (href.startsWith('#')) {
        const id = decodeURIComponent(href.slice(1));
        if (id && !$(`[id="${id}"]`).length) errs.push(`${p.urlPath}: Anker ${href} fehlt`);
        return;
      }
      const [pathPart, hash] = href.split('#');
      const abs = new URL(pathPart || p.urlPath, 'https://x' + p.urlPath).pathname;
      if (abs.startsWith('/api/')) return;
      if (!abs.endsWith('/') && !/\.[a-z0-9]+$/i.test(abs)) errs.push(`${p.urlPath}: Link ohne Schrägstrich am Ende (Weiterleitung) → ${href}`);
      if (!exists(abs)) errs.push(`${p.urlPath}: toter Link → ${href}`);
      else if (hash) {
        const target = all.find((q) => q.urlPath === abs);
        if (target && !target.$(`[id="${decodeURIComponent(hash)}"]`).length) errs.push(`${p.urlPath}: Anker fehlt → ${href}`);
      }
      if (abs !== p.urlPath) inbound.set(abs, (inbound.get(abs) ?? 0) + 1);
    });
    $('img').each((_, el) => {
      if ($(el).attr('alt') === undefined) errs.push(`${p.urlPath}: Bild ohne alt (${$(el).attr('src')})`);
    });
    $('a[target="_blank"]').each((_, el) => {
      if (!/noopener/.test($(el).attr('rel') ?? '')) errs.push(`${p.urlPath}: target=_blank ohne rel=noopener`);
    });
  }
  for (const u of sitemapUrls) {
    const pth = u.replace(ORIGIN, '');
    if (!inbound.get(pth)) errs.push(`Sitemap-URL ohne internen Link: ${pth}`);
  }
  if (errs.length) throw new Error([...new Set(errs)].join('\n'));
  return `${all.length} HTML-Dateien`;
});

step('JSON-LD, Sitemap, robots.txt, Weiterleitungen', () => {
  const errs = [];
  for (const p of all) {
    p.$('script[type="application/ld+json"]').each((_, el) => {
      try {
        const data = JSON.parse(p.$(el).text());
        const nodes = data['@graph'] ?? [data];
        for (const n of nodes) {
          if (!n['@type']) errs.push(`${p.urlPath}: JSON-LD-Knoten ohne @type`);
          if (['AggregateRating', 'Review'].includes(n['@type']) || n.aggregateRating || n.review) errs.push(`${p.urlPath}: Bewertungen im JSON-LD`);
        }
        if (/^\/(lb|de|fr|en)\//.test(p.urlPath) && !p.urlPath.endsWith('404.html') && !nodes.some((n) => n['@type'] === 'Restaurant')) errs.push(`${p.urlPath}: Restaurant-Knoten fehlt`);
      } catch (e) {
        errs.push(`${p.urlPath}: JSON-LD ungültig (${e.message})`);
      }
    });
  }
  // Sitemap: genau die indexierbaren Seiten aller Sprachen
  if (!sitemapUrls.length) errs.push('sitemap.xml fehlt oder ist leer');
  for (const u of sitemapUrls) {
    if (!u.startsWith(ORIGIN + '/') || !u.endsWith('/')) errs.push(`Sitemap: ${u} nicht in kanonischer Form`);
    if (!exists(u.replace(ORIGIN, ''))) errs.push(`Sitemap: ${u} existiert nicht`);
    if (/status|suivi|demo|merci|danke|thank-you|404/.test(u)) errs.push(`Sitemap: ${u} sollte nicht indexiert werden`);
  }
  const indexPages = ['', 'kaart/', 'bestellen/', 'desch-ufroen/', 'impressum/', 'dateschutz/'];
  for (const s of indexPages) if (!sitemapUrls.includes(`${ORIGIN}/lb/${s}`)) errs.push(`Sitemap: /lb/${s} fehlt`);
  if (sitemapUrls.length !== indexPages.length * LANGS.length) errs.push(`Sitemap: ${sitemapUrls.length} URLs, erwartet ${indexPages.length * LANGS.length}`);
  // robots.txt: sperrt nichts
  const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  if (/^Disallow:\s*\S/m.test(robots)) errs.push('robots.txt sperrt Pfade');
  if (!/Sitemap:/.test(robots)) errs.push('robots.txt ohne Sitemap');
  // Weiterleitungen: / → /lb/ und alle aus redirects.json als 301
  const red = readFileSync(join(DIST, '_redirects'), 'utf8');
  if (!/^\/ \/lb\/ 301$/m.test(red)) errs.push('_redirects: / → /lb/ 301 fehlt');
  const list = JSON.parse(readFileSync(join(ROOT, 'src/data/redirects.json'), 'utf8')).redirects ?? [];
  for (const r of list) if (!red.includes(`${r.from} ${r.to} 301`)) errs.push(`_redirects: ${r.from} fehlt`);
  for (const r of list) if (list.some((x) => x.from === r.to)) errs.push(`Weiterleitungskette: ${r.from} → ${r.to} → …`);
  // Sicherheits-Header
  const headers = readFileSync(join(DIST, '_headers'), 'utf8');
  for (const h of ['Content-Security-Policy', 'Strict-Transport-Security', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy']) if (!new RegExp(h, 'i').test(headers)) errs.push(`_headers: ${h} fehlt`);
  if (errs.length) throw new Error(errs.join('\n'));
  return `${sitemapUrls.length} URLs in der Sitemap, ${list.length} Weiterleitungen aus der alten Website`;
});

step('Offene Punkte (OFFENE-PUNKTE.md)', () => {
  const r = run('node scripts/open-points.mjs --write');
  if (r.code !== 0) throw new Error(r.out);
  return r.out.trim().split('\n');
});

step('Geheimnisse in Bundle und Repo', () => {
  const PATTERNS = [
    [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'privater Schlüssel'],
    [/\b(sk|rk)_live_[A-Za-z0-9]{10,}/, 'Live-API-Schlüssel'],
    [/\bAKIA[0-9A-Z]{16}\b/, 'AWS-Schlüssel'],
    [/\bgh[pousr]_[A-Za-z0-9]{30,}/, 'GitHub-Token'],
    [/\bxox[abpr]-[A-Za-z0-9-]{10,}/, 'Slack-Token'],
    [/\bre_[A-Za-z0-9]{20,}/, 'API-Schlüssel (re_)'],
    [/\$2[aby]\$\d{2}\$[./A-Za-z0-9]{50,}/, 'bcrypt-Hash'],
    [/pbkdf2[_-]sha256\$\d+\$/i, 'PBKDF2-Hash'],
    [/\b(password|passwort|passwd)\s*[:=]\s*['"][^'"\s]{4,}['"]/i, 'Passwort im Klartext'],
    [/\b(api[_-]?key|secret|token)\s*[:=]\s*['"][A-Za-z0-9_\-]{20,}['"]/i, 'Schlüssel im Klartext'],
    [/demo[_-]?(login|password|user)\s*[:=]/i, 'Demo-Login'],
  ];
  const tracked = execSync('git ls-files -co --exclude-standard', { encoding: 'utf8' }).split('\n').filter(Boolean);
  const files = [...tracked.map((f) => join(ROOT, f)), ...walk(DIST, (p) => /\.(js|html|json|txt|css)$/.test(p))];
  const hits = [];
  for (const f of files) {
    if (!existsSync(f) || statSync(f).size > 2_000_000 || /\.(png|jpe?g|webp|avif|woff2|pdf)$/i.test(f) || f.endsWith('package-lock.json') || f.endsWith('scripts/check.mjs')) continue;
    const text = readFileSync(f, 'utf8');
    for (const [re, what] of PATTERNS) if (re.test(text)) hits.push(`${relative(ROOT, f)}: ${what}`);
  }
  if (hits.length) throw new Error(hits.join('\n'));
  return `${files.length} Dateien durchsucht, nichts gefunden`;
});

step('JavaScript für Besucher < 100 KB (komprimiert), kein Admin-Code', () => {
  const js = walk(join(DIST, '_astro'), (p) => p.endsWith('.js'));
  const total = js.reduce((s, f) => s + gzipSync(readFileSync(f)).length, 0);
  const kb = (total / 1024).toFixed(1);
  if (total > 100 * 1024) throw new Error(`${kb} KB`);
  const admin = js.filter((f) => /admin|editor/i.test(f));
  if (admin.length) throw new Error(`Admin-Code im Besucher-Bundle: ${admin.join(', ')}`);
  return `${js.length} Dateien, zusammen ${kb} KB gzip (obere Grenze: alle Skripte aller Seiten)`;
});

/* ------------------------------------------------------------------
   Playwright gegen den lokalen Worker (wrangler dev)
------------------------------------------------------------------- */
if (!QUICK) {
  step('Playwright: Seiten, axe, Formular, Ofenplan, Worker-Routen', () => {
    const r = run('npx playwright test --trace off --reporter=line');
    if (r.code !== 0) throw new Error(r.out.slice(-6000));
    return r.out.match(/(\d+) passed[^\n]*/)?.[0];
  });
}

console.log('\n────────────────────────────────────────');
for (const r of results) console.log(`${r.ok ? '✓' : '✗'} ${r.name}`);
if (QUICK) console.log('– Playwright übersprungen (--quick)');
console.log('– Lighthouse: npm run lighthouse (separat, braucht gedrosseltes Chrome)');
if (failed) {
  console.log(`\n${failed} Prüfung(en) fehlgeschlagen.`);
  process.exit(1);
}
console.log('\nAlles grün.');
