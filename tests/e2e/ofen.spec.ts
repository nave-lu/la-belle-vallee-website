/**
 * Signature-Feature „Ofenplan“ (Briefing C9): Bestellablauf der Demo von der Karte bis zur
 * Statusseite, Höchstmenge, Vorführleiste; dazu derselbe Ablauf ohne JavaScript über den Worker.
 */
import { expect, test, type Page } from '@playwright/test';
import { collectErrors } from './util';

async function chooseDishes(page: Page) {
  const first = page.locator('[data-dish]').first();
  await first.locator('[data-inc]').click();
  await first.locator('[data-inc]').click();
  await page.locator('[data-dish]').nth(2).locator('[data-inc]').click();
  await first.locator('[data-wish] summary').click();
  await first.locator('[data-wish] input').fill('Extra scharf, bitte');
}

test('Demo-Bestellung: Auswahl → Abholzeit → Angaben → Zahlung → Platz am Ofen @desktop', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('/de/bestellen/', { waitUntil: 'networkidle' });
  await expect(page.locator('[data-dish]').first()).toBeVisible();
  await page.locator('[data-demo-open]').check();
  await chooseDishes(page);
  await expect(page.locator('[data-bar-sum]')).toContainText('3');

  // Schritt 2: Warenkorb und Abholzeit
  const next = page.locator('[data-next]');
  await expect(next).toHaveText(/Weiter zur Abholzeit/);
  await next.click();
  await expect(page.locator('[data-step="cart"]')).toBeVisible();
  await expect(page.locator('[data-cart-list] li')).toHaveCount(2);
  await expect(page.locator('[data-cart-list]')).toContainText('Extra scharf, bitte');
  if (await page.locator('[data-time-field]').isVisible()) await page.selectOption('#pickup-time', { index: 1 });

  // Schritt 3: Angaben – erst leer, dann vollständig
  await expect(next).toHaveText(/Weiter zu Ihren Angaben/);
  await next.click();
  await expect(next).toHaveText(/Jetzt bezahlen/);
  await next.click();
  await expect(page.locator('#o-first')).toHaveAttribute('aria-invalid', 'true');
  await page.fill('#o-first', 'Marie');
  await page.fill('#o-phone', '621 123 456');
  await page.fill('#o-email', 'marie@example.lu');
  await page.check('#o-consent');
  await next.click();

  // Schritt 4: Demo-Zahlung
  await page.waitForURL(/\/de\/bestellen\/demo-zahlung\//);
  await expect(page.locator('main')).toContainText('Demo');
  await expect(page.locator('[data-pay-items] li')).toHaveCount(2);
  await page.locator('[data-pay-success]').click();

  // Statusseite
  await page.waitForURL(/\/de\/bestellen\/status\//);
  const big = page.locator('[data-plan-big]');
  await expect(big).toContainText(/Vor Ihnen|im Ofen/);
  await expect(page.locator('[data-plan-nr]')).not.toBeEmpty();
  await expect(page.locator('[data-plan-items]')).toContainText('Extra scharf, bitte');
  await expect(page.locator('[data-plan-live]')).toHaveAttribute('aria-live', 'polite');
  // meine Scheibe trägt den Anfangsbuchstaben, keine Namen anderer Gäste
  await expect(page.locator('[data-oven]')).toContainText('M');
  await expect(page.locator('[data-oven]')).not.toContainText('Marie');

  // Vorführleiste: vorspulen bis „Fertig.“
  for (let i = 0; i < 20 && !/Fertig/.test((await big.textContent()) ?? ''); i++) {
    await page.locator('[data-demo="forward"]').click();
    await page.waitForTimeout(150);
  }
  await expect(big).toHaveText('Fertig.');
  await expect(page.locator('[data-plan-text]')).toContainText('wartet an der Theke');
  await expect(page.locator('li[data-stage][aria-current="step"]')).toContainText('Abholbereit');
  expect(errors).toEqual([]);
});

test('Höchstmenge: bei 12 Pizzen sperren die Plus-Knöpfe, der Hinweis nennt das Telefon', async ({ page }) => {
  await page.goto('/de/bestellen/', { waitUntil: 'networkidle' });
  const inc = page.locator('[data-dish]').first().locator('[data-inc]');
  for (let i = 0; i < 11; i++) await inc.click();
  await expect(page.locator('[data-max-hint]')).toBeHidden();
  await page.locator('[data-dish]').nth(1).locator('[data-inc]').click();
  await expect(inc).toBeDisabled();
  await expect(page.locator('[data-dish]').nth(2).locator('[data-inc]')).toBeDisabled();
  await expect(page.locator('[data-max-hint]')).toBeVisible();
  await expect(page.locator('[data-max-hint]')).toContainText('83 44 13');
});

test('Mengenwahl hat sprechende Namen für Screenreader', async ({ page }) => {
  await page.goto('/de/bestellen/');
  const label = await page.locator('[data-dish]').first().locator('[data-inc]').getAttribute('aria-label');
  expect(label).toMatch(/Margherita/);
});

test('Wartezeit-Anzeige auf der Startseite zeigt eine Spanne oder den Öffnungshinweis', async ({ page }) => {
  await page.goto('/de/', { waitUntil: 'networkidle' });
  await expect(page.locator('.wait__line').first()).toHaveText(/Minuten|wieder ab|voll|pausiert/);
});

test.describe('ohne JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  // Ohne JavaScript meldet Playwright Elemente nie als „stabil“ (rAF fehlt) – daher force.
  // Vorher in die Mitte scrollen: sonst liegt das Feld manchmal unter der festen Leiste unten.
  const center = (page: Page, sel: string) => page.locator(sel).evaluate((el) => el.scrollIntoView({ block: 'center' }));

  test('Formular → Demo-Zahlung → Statusseite vom Worker, mit Meta-Refresh', async ({ page }) => {
    await page.goto('/de/bestellen/');
    const qty = page.locator('[data-dish] input[type=number]').first();
    await qty.fill('2');
    await center(page, 'input[name=pickup][value=later]');
    await page.check('input[name=pickup][value=later]', { force: true });
    await page.selectOption('#pickup-time', { index: 1 });
    await page.fill('#o-first', 'Marie');
    await page.fill('#o-phone', '621 123 456');
    await page.fill('#o-email', 'marie@example.lu');
    await center(page, '#o-consent');
    await page.check('#o-consent', { force: true });
    await page.locator('[data-next]').click({ force: true });
    await expect(page.locator('[data-pay-items] li')).toHaveCount(1);
    await page.locator('[data-pay-success]').click({ force: true });
    await page.waitForURL(/\/api\/order-status\?o=/);
    await expect(page.locator('[data-plan-big]')).not.toBeEmpty();
    await expect(page.locator('meta[http-equiv="refresh"]')).toHaveAttribute('content', '30');
    await expect(page.locator('[data-demo-bar]')).toHaveCount(0);
  });

  test('ohne Pizzen und Angaben: Worker zeigt die Fehler', async ({ page }) => {
    await page.goto('/de/bestellen/');
    const [res] = await Promise.all([page.waitForResponse((r) => r.url().includes('/api/order')), page.locator('[data-next]').click({ force: true })]);
    expect(res.status()).toBe(422);
    await expect(page.locator('[data-order-errors]')).toBeVisible();
  });
});
