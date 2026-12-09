/**
 * Build-Umgebung (Standard 1 „Deployment“): ein Stand, zwei Builds.
 *   SITE_ENV=preview → Vorschau (*.workers.dev): noindex, offene Punkte sichtbar, Demo-Modus
 *   SITE_ENV=live    → Live-Domain: strenge Prüfungen, kein Demo-Code, keine Beispieldaten
 * Ohne Angabe: preview (lokale Entwicklung).
 */
import config from '@/data/config.json';

export type SiteEnv = 'preview' | 'live';

const raw = (typeof process !== 'undefined' ? process.env.SITE_ENV : undefined) ?? import.meta.env?.SITE_ENV ?? 'preview';
export const SITE_ENV: SiteEnv = raw === 'live' ? 'live' : 'preview';
export const isPreview = SITE_ENV === 'preview';
export const isLive = SITE_ENV === 'live';

export type OrderingMode = 'demo' | 'off' | 'live';
export const orderingMode: OrderingMode = config.ordering.mode[SITE_ENV] as OrderingMode;
/** Demo-Code (Demo-Schlange, Demo-Zahlung, Vorführleiste) gibt es nur in Vorschau-Builds */
export const demoEnabled = isPreview && orderingMode === 'demo';

/** Live-Domain, eine Schreibweise, ohne Schrägstrich am Ende */
export const SITE_ORIGIN = config.liveOrigin.replace(/\/$/, '');
export const adminDashboard = config.admin.dashboard;
export const credit = config.credit;

/** Absolute URL auf der Live-Domain (Canonical, hreflang, Sitemap, JSON-LD, Open Graph) */
export function abs(p: string): string {
  return new URL(p, SITE_ORIGIN + '/').toString();
}
