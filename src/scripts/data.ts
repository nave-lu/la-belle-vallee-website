/** Daten der Seite für Skripte (aus <script type="application/json" id="lbv-data">, Base.astro) */
import type { HoursData } from '@/lib/hours-core';
import type { OvenSettings } from '@/lib/ofen';

export interface ClientData {
  lang: string;
  intl: string;
  tz: string;
  hours: HoursData;
  days: Record<string, string>;
  phone: string;
  orderingMode: 'demo' | 'off' | 'live';
  demo: boolean;
  ofen: OvenSettings & { onlineOrdering: 'on' | 'paused' | 'off'; acceptanceCutoffMin: number; maxPizzasPerOrder: number };
  s: Record<string, string>;
}

let cached: ClientData | null = null;
export function data(): ClientData {
  if (!cached) {
    cached = JSON.parse(document.getElementById('lbv-data')?.textContent || '{}') as ClientData;
    cached.intl = supported(cached.intl);
  }
  return cached;
}

/** Kennt der Browser die Sprache nicht (Luxemburgisch fehlt in manchen Browsern), gilt die Nachbarsprache
 * Deutsch (Luxemburg) – sonst stünde „€18.00“ statt „18,00 €“ (Standard 7, supportedLocalesOf) */
function supported(intl: string): string {
  try {
    if (Intl.NumberFormat.supportedLocalesOf([intl]).length && Intl.DateTimeFormat.supportedLocalesOf([intl]).length) return intl;
  } catch {
    /* ungültige Kennung: Nachbarsprache */
  }
  return intl.toLowerCase().startsWith('lb') ? 'de-LU' : intl;
}

export function fill(tpl: string, vars: Record<string, string | number>): string {
  return tpl.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/** Pluralform über Intl.PluralRules, „keine Bestellung“ für 0 */
export function pluralPick(intl: string, n: number, forms: { zero?: string; one: string; other: string }): string {
  if (n === 0 && forms.zero) return fill(forms.zero, { n });
  const rule = new Intl.PluralRules(intl).select(n);
  return fill(rule === 'one' ? forms.one : forms.other, { n });
}

export function clock(intl: string, tz: string, ms: number): string {
  return new Intl.DateTimeFormat(intl, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: tz }).format(new Date(ms));
}

export function money(intl: string, v: number): string {
  return new Intl.NumberFormat(intl, { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 }).format(v);
}

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
