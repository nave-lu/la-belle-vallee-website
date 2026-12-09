/** Worker-Routen und Header (Standard 8, 12, 13.2) */
import { expect, test } from '@playwright/test';

test('/ leitet per 301 in einem Schritt auf /lb/', async ({ request }) => {
  const res = await request.get('/', { maxRedirects: 0 });
  expect(res.status()).toBe(301);
  expect(new URL(res.headers()['location'], 'http://x').pathname).toBe('/lb/');
});

test('Seiten ohne Schrägstrich am Ende leiten auf die kanonische Form', async ({ request }) => {
  const res = await request.get('/de/speisekarte', { maxRedirects: 0 });
  expect([301, 307, 308]).toContain(res.status());
  expect(res.headers()['location']).toMatch(/\/de\/speisekarte\/$/);
});

test('Sicherheits-Header und noindex auf der Vorschau', async ({ request }) => {
  const res = await request.get('/de/');
  const h = res.headers();
  expect(h['content-security-policy']).toContain("default-src 'self'");
  expect(h['strict-transport-security']).toBeTruthy();
  expect(h['x-content-type-options']).toBe('nosniff');
  expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(h['permissions-policy']).toBeTruthy();
  expect(await res.text()).toContain('noindex');
});

test('/admin/data.json meldet den abgeschalteten Admin, /admin/ ist noindex', async ({ request }) => {
  const res = await request.get('/admin/data.json');
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual({ disabled: true });
  expect(res.headers()['x-robots-tag']).toContain('noindex');
});

test('/api/contact: nur POST, nur gleiche Herkunft, Prüfung auf dem Server', async ({ request, baseURL }) => {
  expect((await request.get('/api/contact')).status()).toBe(405);
  const foreign = await request.post('/api/contact', { headers: { origin: 'https://evil.example', accept: 'application/json' }, data: { type: 'reservation' } });
  expect(foreign.status()).toBe(403);
  const bad = await request.post('/api/contact', { headers: { origin: baseURL!, accept: 'application/json' }, data: { type: 'reservation', lang: 'de', ts: '0' } });
  expect(bad.status()).toBe(422);
  const body = await bad.json();
  expect(body.ok).toBe(false);
  expect(body.errors).toEqual(expect.arrayContaining(['date', 'time', 'name', 'phone', 'consent']));
});

test('/api/contact: Honeypot wird still angenommen, aber nicht verarbeitet', async ({ request, baseURL }) => {
  const res = await request.post('/api/contact', { headers: { origin: baseURL!, accept: 'application/json' }, data: { type: 'reservation', website: 'http://spam.example' } });
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual({ ok: true });
});

test('unbekannte /api/-Route antwortet mit 404 und noindex', async ({ request }) => {
  const res = await request.get('/api/gibt-es-nicht');
  expect(res.status()).toBe(404);
  expect(res.headers()['x-robots-tag']).toContain('noindex');
});

test('robots.txt sperrt nichts und nennt die Sitemap', async ({ request }) => {
  const txt = await (await request.get('/robots.txt')).text();
  expect(txt).not.toMatch(/^Disallow:\s*\S/m);
  expect(txt).toMatch(/Sitemap: https?:\/\/.+\/sitemap\.xml/);
});
