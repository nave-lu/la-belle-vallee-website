/** Hilfen für die End-to-End-Tests: Seitenliste aus dem Build, Konsolenfehler sammeln. */
import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import type { Page } from '@playwright/test';

const DIST = join(process.cwd(), 'dist');

function walk(dir: string, acc: string[] = []): string[] {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, acc);
    else if (f === 'index.html') acc.push(p);
  }
  return acc;
}

/** Alle gebauten Inhaltsseiten aller Sprachen, als URL-Pfad mit Schrägstrich am Ende. */
export function builtPages(): string[] {
  return walk(DIST)
    .map((f) => '/' + relative(DIST, f).replace(/\\/g, '/').replace(/index\.html$/, ''))
    .filter((p) => /^\/(lb|de|fr|en)\//.test(p))
    .sort();
}

/** Sammelt Konsolenfehler und Skriptfehler einer Seite. */
export function collectErrors(page: Page, ignore: RegExp[] = []): string[] {
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error' && !ignore.some((re) => re.test(m.text()))) errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(String(e)));
  return errors;
}

/** Nächster Tag ab morgen, der kein Dienstag ist (Ruhetag), als YYYY-MM-DD in Luxemburger Zeit. */
export function nextOpenDay(offset = 1): string {
  const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Luxembourg', year: 'numeric', month: '2-digit', day: '2-digit' });
  for (let i = offset; i < offset + 8; i++) {
    const d = new Date(Date.now() + i * 86_400_000);
    const wd = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Luxembourg', weekday: 'short' }).format(d);
    if (wd !== 'Tue') return fmt.format(d);
  }
  throw new Error('kein offener Tag gefunden');
}

/** Nächster Dienstag ab morgen. */
export function nextTuesday(): string {
  const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Luxembourg', year: 'numeric', month: '2-digit', day: '2-digit' });
  for (let i = 1; i < 9; i++) {
    const d = new Date(Date.now() + i * 86_400_000);
    if (new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Luxembourg', weekday: 'short' }).format(d) === 'Tue') return fmt.format(d);
  }
  throw new Error('kein Dienstag gefunden');
}
