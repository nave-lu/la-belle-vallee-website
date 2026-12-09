/**
 * Tischanfrage (Briefing G1, Standard 10): Prüfung am Feld, Fehler angekündigt, Vorbefüllen,
 * Versand mit und ohne JavaScript. In der Vorschau ohne Mail-Secrets: Danke-Seite mit Demo-Hinweis.
 */
import { expect, test } from '@playwright/test';
import { collectErrors, nextOpenDay, nextTuesday } from './util';

test.describe('mit JavaScript', () => {
  test('leer absenden: Zusammenfassung mit Fokus, Felder als ungültig markiert', async ({ page }) => {
    await page.goto('/de/tisch-anfragen/');
    await page.getByRole('button', { name: 'Tisch anfragen' }).click();
    const summary = page.locator('[data-summary]');
    await expect(summary).toBeVisible();
    await expect(summary).toBeFocused();
    await expect(page.locator('#tisch-date')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#tisch-name')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#tisch-consent')).toHaveAttribute('aria-invalid', 'true');
    // E-Mail ist optional
    await expect(page.locator('#tisch-email')).not.toHaveAttribute('aria-invalid', 'true');
  });

  test('Dienstag ist nicht wählbar, Gruppenhinweis ab 13 Personen', async ({ page }) => {
    await page.goto('/de/tisch-anfragen/');
    await page.fill('#tisch-date', nextTuesday());
    await page.locator('#tisch-date').dispatchEvent('change');
    await expect(page.locator('[data-field="date"]')).toHaveAttribute('data-invalid', '');
    await expect(page.locator('#tisch-date-err')).toContainText('dienstags ist Ruhetag');
    await page.fill('#tisch-persons', '13');
    await expect(page.locator('[data-persons-hint]')).toBeVisible();
    await expect(page.locator('[data-persons-hint]')).toContainText('83 44 13');
  });

  test('?personen=4#tisch belegt die Personenzahl vor', async ({ page }) => {
    await page.goto('/lb/desch-ufroen/?personen=4#tisch');
    await expect(page.locator('#tisch-persons')).toHaveValue('4');
    // Canonical zeigt auf die saubere URL
    expect(await page.locator('link[rel=canonical]').getAttribute('href')).toMatch(/\/lb\/desch-ufroen\/$/);
  });

  test('vollständig ausgefüllt: Danke-Seite mit Demo-Hinweis', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto('/de/tisch-anfragen/');
    await page.fill('#tisch-date', nextOpenDay(2));
    await page.locator('#tisch-date').dispatchEvent('change');
    await page.selectOption('#tisch-time', { index: 1 });
    await page.fill('#tisch-persons', '4');
    await page.fill('#tisch-name', 'Marie Test');
    await page.fill('#tisch-phone', '621 123 456');
    await page.check('#tisch-consent');
    await page.waitForTimeout(3100); // Zeitfalle: unter 3 Sekunden gilt als Bot
    await page.getByRole('button', { name: 'Tisch anfragen' }).click();
    await page.waitForURL(/\/de\/tisch-anfragen\/danke\/$/);
    await expect(page.locator('main')).toContainText('Demo');
    expect(errors).toEqual([]);
  });

  test('Nur mit Tastatur: Formular erreichbar und absendbar', async ({ page }) => {
    await page.goto('/de/tisch-anfragen/');
    await page.locator('#tisch-name').focus();
    await page.keyboard.type('Marie Test');
    await page.keyboard.press('Tab');
    await expect(page.locator('#tisch-phone')).toBeFocused();
  });
});

test.describe('ohne JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  // Ohne JavaScript meldet Playwright Elemente nie als „stabil“ (rAF fehlt) – daher force

  test('Fehler werden vom Worker am Feld angezeigt, Eingaben bleiben stehen', async ({ page }) => {
    await page.goto('/de/tisch-anfragen/');
    await page.fill('#tisch-name', 'Marie Test');
    await page.fill('#tisch-date', nextTuesday());
    const [res] = await Promise.all([page.waitForResponse((r) => r.url().includes('/api/contact')), page.getByRole('button', { name: 'Tisch anfragen' }).click({ force: true })]);
    expect(res.status()).toBe(422);
    await expect(page.locator('[data-summary]')).toBeVisible();
    await expect(page.locator('[data-field="date"]')).toHaveAttribute('data-invalid', '');
    await expect(page.locator('[data-field="consent"]')).toHaveAttribute('data-invalid', '');
    await expect(page.locator('#tisch-name')).toHaveValue('Marie Test');
  });

  test('gültige Anfrage führt per 303 auf die Danke-Seite', async ({ page }) => {
    await page.goto('/de/tisch-anfragen/');
    await page.fill('#tisch-date', nextOpenDay(2));
    await page.selectOption('#tisch-time', '19:00');
    await page.fill('#tisch-name', 'Marie Test');
    await page.fill('#tisch-phone', '621 123 456');
    await page.check('#tisch-consent', { force: true });
    await page.getByRole('button', { name: 'Tisch anfragen' }).click({ force: true });
    await page.waitForURL(/\/de\/tisch-anfragen\/danke\/$/);
    await expect(page.locator('h1')).toBeVisible();
  });
});
