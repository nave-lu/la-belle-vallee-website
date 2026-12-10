/**
 * Build-Umgebung (Standard 1 „Deployment“): ein Stand, zwei Builds.
 *   SITE_ENV=preview → Vorschau (*.workers.dev): noindex, offene Punkte sichtbar, Demo-Modus
 *   SITE_ENV=live    → Live-Domain: strenge Prüfungen, kein Demo-Code, keine Beispieldaten
 * Ohne Angabe: preview (lokale Entwicklung).
 */
import config from '@/data/config.json';
import { stripBase } from '@/i18n/config';

export type SiteEnv = 'preview' | 'live';

const raw = (typeof process !== 'undefined' ? process.env.SITE_ENV : undefined) ?? import.meta.env?.SITE_ENV ?? 'preview';
export const SITE_ENV: SiteEnv = raw === 'live' ? 'live' : 'preview';
export const isPreview = SITE_ENV === 'preview';
export const isLive = SITE_ENV === 'live';
/**
 * Offene Punkte ([FEHLT], [UNBESTÄTIGT], Foto-Schilder, Hinweis auf Beispieldaten) erscheinen nicht auf der Website,
 * auch nicht in der Vorschau (Wunsch Nave, 10.12.2026). Sie stehen nur in OFFENE-PUNKTE.md (`npm run open-points`).
 * Auf `isPreview` setzen, um sie in der Vorschau wieder zu markieren.
 */
export const showOpenPoints = false;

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
  return new URL(stripBase(p), SITE_ORIGIN + '/').toString();
}

/**
 * Wo die Website läuft: „worker“ (Cloudflare Workers mit API-Routen) oder „static“ (reiner Dateihoster,
 * z. B. die GitHub-Pages-Vorschau). Ohne Worker gibt es keine /api/-Routen: Die Tischanfrage geht in der
 * Demo direkt zur Danke-Seite, die Abläufe ohne JavaScript brauchen den Worker.
 */
export const SITE_HOST: 'worker' | 'static' = import.meta.env?.SITE_HOST === 'static' ? 'static' : 'worker';
export const staticHost = SITE_HOST === 'static';
