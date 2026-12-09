#!/usr/bin/env node
/**
 * Lighthouse mobil (Standard 14) gegen den lokalen Worker oder BASE=<url>.
 * Lighthouse wird nur für diesen Lauf über npx geholt und ist keine Abhängigkeit des Projekts:
 * sein Paketbaum bringt hohe npm-audit-Befunde mit (puppeteer-core, extract-zip), die die Website nicht braucht.
 *
 *   npm run build:preview && npm run preview &   (Port 8787)
 *   npm run lighthouse
 *
 * Ziele: Performance ≥ 95, Barrierefreiheit 100, Best Practices ≥ 95, SEO 100, LCP < 2,0 s, CLS < 0,1.
 * Die Vorschau sendet absichtlich noindex; das SEO-Audit „is-crawlable“ wird deshalb gesondert ausgewiesen
 * und nicht gegen das Ziel gerechnet. Auf der Live-Domain zählt es mit.
 */
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BASE = (process.env.BASE ?? 'http://127.0.0.1:8787').replace(/\/$/, '');
const OUT = process.env.OUT ?? 'screenshots/lighthouse';
const PAGES = (process.env.PAGES ?? '/lb/,/de/speisekarte/,/de/bestellen/,/de/tisch-anfragen/,/fr/').split(',');
const TARGET = { performance: 95, accessibility: 100, 'best-practices': 95, seo: 100 };

function runLighthouse(p, file) {
  execFileSync(
    'npx',
    [
      '-y',
      'lighthouse@12',
      BASE + p,
      '--quiet',
      '--output=json',
      `--output-path=${file}`,
      '--only-categories=performance,accessibility,best-practices,seo',
      '--chrome-flags=--headless=new --no-sandbox',
    ],
    { stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CHROME_PATH: chromium.executablePath() } },
  );
}

mkdirSync(OUT, { recursive: true });
let failed = 0;
for (const p of PAGES) {
  const file = join(OUT, `${p.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'start'}.json`);
  // Chrome bricht in Sandboxen gelegentlich ab: einmal wiederholen, dann als Fehler melden
  let ok = false;
  for (let attempt = 1; attempt <= 2 && !ok; attempt++) {
    try {
      runLighthouse(p, file);
      ok = true;
    } catch {
      if (attempt === 2) console.log(`✗ ${p.padEnd(24)} Lighthouse ist zweimal abgebrochen`);
    }
  }
  if (!ok) {
    failed++;
    continue;
  }
  const r = JSON.parse(readFileSync(file, 'utf8'));
  const score = (k) => Math.round((r.categories[k]?.score ?? 0) * 100);
  const seoAudits = r.categories.seo.auditRefs.filter((a) => a.weight > 0);
  const failingSeo = seoAudits.filter((a) => r.audits[a.id].score !== 1 && r.audits[a.id].score !== null).map((a) => a.id);
  const seoAdj = failingSeo.length === 1 && failingSeo[0] === 'is-crawlable' ? 100 : score('seo');
  const lcp = r.audits['largest-contentful-paint'].numericValue / 1000;
  const cls = r.audits['cumulative-layout-shift'].numericValue;
  const tbt = r.audits['total-blocking-time'].numericValue;
  const got = { performance: score('performance'), accessibility: score('accessibility'), 'best-practices': score('best-practices'), seo: seoAdj };
  const miss = Object.entries(TARGET).filter(([k, v]) => got[k] < v).map(([k]) => k);
  if (lcp >= 2.0) miss.push('LCP');
  if (cls >= 0.1) miss.push('CLS');
  if (miss.length) failed++;
  console.log(
    `${miss.length ? '✗' : '✓'} ${p.padEnd(24)} Perf ${got.performance}  A11y ${got.accessibility}  BP ${got['best-practices']}  SEO ${got.seo}${
      failingSeo.includes('is-crawlable') ? ' (noindex der Vorschau ausgenommen)' : ''
    }  LCP ${lcp.toFixed(2)} s  CLS ${cls.toFixed(3)}  TBT ${Math.round(tbt)} ms${miss.length ? `  → unter Ziel: ${miss.join(', ')}` : ''}`,
  );
  for (const k of ['accessibility', 'best-practices']) {
    const bad = r.categories[k].auditRefs.filter((a) => a.weight > 0 && r.audits[a.id].score !== null && r.audits[a.id].score < 1);
    for (const a of bad) console.log(`    ${k}: ${a.id} – ${r.audits[a.id].title}`);
  }
}
if (failed) process.exit(1);
