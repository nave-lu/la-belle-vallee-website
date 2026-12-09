/**
 * Playwright gegen den lokalen Worker (wrangler dev) mit dem Vorschau-Build aus dist/.
 * npm run check baut vorher; einzeln: npm run build:preview && npm run test:e2e
 *
 * Eigener Port, damit ein laufendes `npm run preview` (8787) nicht stört: wrangler dev liest dist/
 * beim Start ein und muss nach jedem Build neu starten.
 */
import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? 8790);
const BASE = process.env.BASE ?? `http://127.0.0.1:${PORT}`;

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 45_000,
  expect: { timeout: 8_000 },
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  retries: 0,
  reporter: [['line']],
  use: {
    baseURL: BASE,
    trace: 'off',
    locale: 'de-LU',
    timezoneId: 'Europe/Luxembourg',
  },
  projects: [
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } }, grep: /@desktop/ },
  ],
  webServer: process.env.BASE
    ? undefined
    : {
        command: `npx wrangler dev --port ${PORT} --ip 127.0.0.1 --env="" --log-level warn`,
        url: `${BASE}/lb/`,
        reuseExistingServer: false,
        timeout: 60_000,
        env: { WRANGLER_SEND_METRICS: 'false' },
      },
});
