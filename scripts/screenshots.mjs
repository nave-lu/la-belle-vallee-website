#!/usr/bin/env node
/**
 * Screenshots (Standard 15): jede Seite bei 375, 768 und 1280 px in der Standardsprache,
 * Startseite und Tischanfrage (längstes Formular) in allen Sprachen, dazu der Bestellablauf
 * der Demo (Schritte, Zahlung, Statusseite) und die Admin-Seite bei 375 und 1280 px.
 *
 *   npm run build:preview && npx wrangler dev --port 8787 &   (oder BASE=<url>)
 *   npm run screenshots
 *
 * Ausgabe: screenshots/<breite>/<name>.png (nicht im Repo). Vor dem Foto scrollt das Skript einmal
 * durch die Seite, damit verzögert geladene Bilder und Einblendungen so aussehen wie beim Besucher.
 */
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BASE = (process.env.BASE ?? 'http://127.0.0.1:8787').replace(/\/$/, '');
const OUT = process.env.OUT ?? 'screenshots';
const ONLY = process.env.ONLY ? new RegExp(process.env.ONLY) : null;
const SCALE = Number(process.env.SCALE ?? 1);

const LANGS = ['lb', 'de', 'fr', 'en'];
const PAGES = {
  home: { lb: '', de: '', fr: '', en: '' },
  menu: { lb: 'kaart', de: 'speisekarte', fr: 'carte', en: 'menu' },
  order: { lb: 'bestellen', de: 'bestellen', fr: 'commander', en: 'order' },
  orderStatus: { lb: 'bestellen/status', de: 'bestellen/status', fr: 'commander/suivi', en: 'order/status' },
  demoPayment: { lb: 'bestellen/demo-bezuelen', de: 'bestellen/demo-zahlung', fr: 'commander/paiement-demo', en: 'order/demo-payment' },
  table: { lb: 'desch-ufroen', de: 'tisch-anfragen', fr: 'reserver-une-table', en: 'book-a-table' },
  tableThanks: { lb: 'desch-ufroen/merci', de: 'tisch-anfragen/danke', fr: 'reserver-une-table/merci', en: 'book-a-table/thank-you' },
  imprint: { lb: 'impressum', de: 'impressum', fr: 'mentions-legales', en: 'legal-notice' },
  privacy: { lb: 'dateschutz', de: 'datenschutz', fr: 'protection-des-donnees', en: 'privacy' },
};
const url = (lang, page) => `${BASE}/${lang}/${PAGES[page][lang] ? PAGES[page][lang] + '/' : ''}`;

async function settle(p) {
  await p.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += Math.round(innerHeight * 0.6)) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, 0);
  });
  await p.waitForLoadState('networkidle');
  await p.waitForTimeout(1900); // Ofenbogen zeichnet sich (1,6 s)
}

const shots = [];
for (const w of [375, 768, 1280]) for (const page of Object.keys(PAGES)) shots.push({ w, lang: 'lb', page, name: `${page}-lb` });
for (const lang of LANGS.slice(1)) for (const page of ['home', 'table']) shots.push({ w: 375, lang, page, name: `${page}-${lang}` });
shots.push({ w: 375, lang: 'lb', page: '404', name: '404-lb', href: `${BASE}/lb/gett-et-net/` });
shots.push({ w: 375, lang: 'lb', page: 'admin', name: 'admin', href: `${BASE}/admin/` });
shots.push({ w: 1280, lang: 'lb', page: 'admin', name: 'admin', href: `${BASE}/admin/` });

const browser = await chromium.launch();
let problems = 0;
for (const s of shots) {
  if (ONLY && !ONLY.test(`${s.w}/${s.name}`)) continue;
  const ctx = await browser.newContext({ viewport: { width: s.w, height: s.w < 768 ? 812 : 900 }, deviceScaleFactor: SCALE });
  const p = await ctx.newPage();
  const errors = [];
  // Die 404-Seite meldet ihren eigenen Status als Konsolenfehler – das ist gewollt
  p.on('console', (m) => m.type() === 'error' && !(s.page === '404' && /status of 404/.test(m.text())) && errors.push(m.text()));
  p.on('pageerror', (e) => errors.push(String(e)));
  const res = await p.goto(s.href ?? url(s.lang, s.page), { waitUntil: 'networkidle' });
  await settle(p);
  mkdirSync(join(OUT, String(s.w)), { recursive: true });
  // feste Leisten erscheinen im Ganzseiten-Foto sonst mitten im Inhalt
  await p.addStyleTag({ content: '.preview-pill,.mbar{visibility:hidden!important}' });
  await p.screenshot({ path: join(OUT, String(s.w), `${s.name}.png`), fullPage: true });
  const status = res?.status() ?? 0;
  const ok = (s.page === '404' ? status === 404 : status === 200) && !errors.length;
  if (!ok) problems++;
  console.log(`${ok ? '✓' : '✗'} ${s.w}/${s.name} ${status}${errors.length ? ' ' + errors.join(' | ') : ''}`);
  await ctx.close();
}

/* Bestellablauf der Demo bei 375 px: Schritte, Zahlung, Statusseite mit Vorführleiste */
if (!ONLY || ONLY.test('flow')) {
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: SCALE });
  const p = await ctx.newPage();
  const dir = join(OUT, 'flow');
  mkdirSync(dir, { recursive: true });
  const snap = async (n) => {
    await p.waitForTimeout(500);
    await p.screenshot({ path: join(dir, `${n}.png`), fullPage: false });
    console.log(`✓ flow/${n}`);
  };
  await p.goto(url('de', 'order'), { waitUntil: 'networkidle' });
  await p.locator('[data-demo-open]').check().catch(() => {});
  await snap('1-start');
  await p.locator('[data-dish]').first().locator('[data-inc]').click();
  await p.locator('[data-dish]').first().locator('[data-inc]').click();
  await p.locator('[data-dish]').nth(2).locator('[data-inc]').click();
  await p.locator('[data-dish]').first().locator('[data-wish] summary').click();
  await p.locator('[data-dish]').first().locator('[data-wish] input').fill('Extra scharf, bitte');
  await p.locator('[data-dish]').first().scrollIntoViewIfNeeded();
  await snap('2-auswahl');
  await p.locator('[data-next]').click();
  await snap('3-warenkorb');
  if (await p.locator('[data-time-field]').isVisible()) await p.selectOption('#pickup-time', { index: 1 });
  await p.locator('[data-next]').click();
  await p.fill('#o-first', 'Marie');
  await p.fill('#o-phone', '621 123 456');
  await p.fill('#o-email', 'marie@example.lu');
  await p.check('#o-consent');
  await snap('4-angaben');
  await p.locator('[data-next]').click();
  await p.waitForURL(/demo-zahlung/);
  await snap('5-zahlung');
  await p.locator('[data-pay-success]').click();
  await p.waitForURL(/status/);
  await p.waitForTimeout(1200);
  await p.screenshot({ path: join(dir, '6-status.png'), fullPage: true });
  console.log('✓ flow/6-status');
  await p.locator('[data-demo="forward"]').click();
  await p.locator('[data-demo="forward"]').click();
  await p.locator('[data-demo="next"]').click();
  await p.waitForTimeout(1200);
  await snap('7-status-vorgespult');
  for (let i = 0; i < 6; i++) await p.locator('[data-demo="forward"]').click();
  await p.waitForTimeout(1200);
  await p.screenshot({ path: join(dir, '8-status-fertig.png'), fullPage: true });
  console.log('✓ flow/8-status-fertig');
  await ctx.close();
}
await browser.close();
if (problems) {
  console.error(`${problems} Seite(n) mit Problemen`);
  process.exit(1);
}
