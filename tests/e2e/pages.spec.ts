/**
 * Standard 15: jede Seite in jeder Sprache lädt ohne Konsolenfehler, axe-core ohne Verstöße.
 * Dazu 404 und /admin/. Besucher laden keinen Admin-Code (Standard 13.2).
 */
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { builtPages, collectErrors } from './util';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function axe(page: import('@playwright/test').Page) {
  // einmal durchscrollen: Einblendungen und verzögerte Bilder sind dann im Endzustand.
  // Sofort springen statt weich scrollen, sonst kommt die Schleife auf langen Seiten nicht bis unten.
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    scrollTo(0, 0);
  });
  await page.waitForTimeout(1800);
  const res = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  return res.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).slice(0, 5).join(' | ')}`);
}

for (const path of builtPages()) {
  const tag = path === '/lb/' || path === '/de/bestellen/' ? ' @desktop' : '';
  test(`${path} lädt ohne Fehler, axe ohne Verstöße${tag}`, async ({ page }) => {
    const errors = collectErrors(page);
    const res = await page.goto(path, { waitUntil: 'networkidle' });
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await axe(page)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('404-Seite: Status 404, gestaltet, mit echten Links, axe ohne Verstöße', async ({ page }) => {
  const errors = collectErrors(page, [/status of 404/]);
  const res = await page.goto('/de/gibt-es-nicht/', { waitUntil: 'networkidle' });
  expect(res?.status()).toBe(404);
  await expect(page.locator('main a[href="/lb/kaart/"], main a[href$="/kaart/"], main a[href*="speisekarte"]').first()).toBeVisible();
  expect(await axe(page)).toEqual([]);
  expect(errors).toEqual([]);
});

test('/admin/ zeigt „Im Aufbau“, axe ohne Verstöße', async ({ page }) => {
  const res = await page.goto('/admin/', { waitUntil: 'networkidle' });
  expect(res?.status()).toBe(200);
  expect(res?.headers()['x-robots-tag']).toContain('noindex');
  await expect(page.locator('h1')).toBeVisible();
  expect(await axe(page)).toEqual([]);
});

test('Besucher laden keinen Admin-Code @desktop', async ({ page }) => {
  const urls: string[] = [];
  page.on('request', (r) => urls.push(r.url()));
  for (const p of ['/lb/', '/de/bestellen/', '/fr/reserver-une-table/']) await page.goto(p, { waitUntil: 'networkidle' });
  const admin = urls.filter((u) => /\/admin\/|admin|editor/i.test(new URL(u).pathname));
  expect(admin).toEqual([]);
});

test('Sprachumschalter bleibt auf derselben Seite und besteht aus echten Links', async ({ page }) => {
  await page.goto('/de/speisekarte/');
  const hrefs = await page.locator('a[hreflang]').evaluateAll((as) => as.map((a) => [a.getAttribute('hreflang'), a.getAttribute('href')]));
  const map = Object.fromEntries(hrefs);
  expect(map).toMatchObject({ lb: '/lb/kaart/', fr: '/fr/carte/', en: '/en/menu/' });
});

test('Reduzierte Bewegung: Ofenbogen fertig gezeichnet, alles sichtbar', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto('/de/');
  const steps = page.locator('.howto li, [data-howto] li');
  const n = await steps.count();
  for (let i = 0; i < n; i++) {
    await steps.nth(i).scrollIntoViewIfNeeded();
    expect(Number(await steps.nth(i).evaluate((el) => getComputedStyle(el).opacity))).toBe(1);
  }
  await ctx.close();
});
