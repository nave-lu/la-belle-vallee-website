/**
 * Sprachen und übersetzte URLs (Briefing A „Sprachen“, H2).
 *
 * Luxemburgisch ist Standardsprache (/ → /lb/, x-default → lb). Deutsch ist die inhaltliche Vorlage.
 *
 * Niederländisch (nl) ist vorbereitet, aber nicht aktiv [UNBESTÄTIGT — Nave klärt mit dem Kunden].
 * So kommt es dazu, ohne Umbau:
 *   1. 'nl' in LANGS eintragen (Reihenfolge = Sprachumschalter),
 *   2. src/i18n/nl.ts nach dem Muster von en.ts anlegen (TypeScript meldet fehlende Schlüssel),
 *   3. in PAGE_SLUGS je Seite den nl-Slug ergänzen (TypeScript meldet fehlende Slugs),
 *   4. Namen der Kategorien in src/data/menu.json ergänzen.
 * Prüfskript, Sitemap, hreflang und Sprachumschalter lesen LANGS und laufen dann von selbst mit.
 */

/** Alle Sprachen, die die Website kennt (auch vorbereitete) */
export const KNOWN_LANGS = ['lb', 'de', 'fr', 'en', 'nl'] as const;
export type KnownLang = (typeof KNOWN_LANGS)[number];

/** Aktive Sprachen, in dieser Reihenfolge im Sprachumschalter */
export const LANGS = ['lb', 'de', 'fr', 'en'] as const satisfies readonly KnownLang[];
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = 'lb';

export function isLang(x: string | undefined): x is Lang {
  return !!x && (LANGS as readonly string[]).includes(x);
}

interface LangMeta {
  /** <html lang> und hreflang */
  html: string;
  /** Name in der eigenen Sprache (Sprachumschalter) */
  name: string;
  /** Kurzform im Umschalter */
  short: string;
  /** Locale für Intl (Zahlen, Datum, Uhrzeit, Plural) */
  intl: string;
  /** Ausweich-Locale, falls die Laufzeit intl nicht kennt (supportedLocalesOf) */
  intlFallback: string;
  /** og:locale */
  og: string;
}

export const LANG_META: Record<KnownLang, LangMeta> = {
  lb: { html: 'lb', name: 'Lëtzebuergesch', short: 'LB', intl: 'lb', intlFallback: 'de-LU', og: 'lb_LU' },
  de: { html: 'de', name: 'Deutsch', short: 'DE', intl: 'de-LU', intlFallback: 'de', og: 'de_LU' },
  fr: { html: 'fr', name: 'Français', short: 'FR', intl: 'fr-LU', intlFallback: 'fr', og: 'fr_LU' },
  en: { html: 'en', name: 'English', short: 'EN', intl: 'en-GB', intlFallback: 'en', og: 'en_GB' },
  nl: { html: 'nl', name: 'Nederlands', short: 'NL', intl: 'nl-NL', intlFallback: 'nl', og: 'nl_NL' },
};

/** Intl-Locale mit Prüfung per supportedLocalesOf (Luxemburgisch kennt nicht jede Laufzeit) */
export function intlLocale(lang: KnownLang): string {
  const m = LANG_META[lang];
  try {
    if (Intl.DateTimeFormat.supportedLocalesOf([m.intl]).length && Intl.PluralRules.supportedLocalesOf([m.intl]).length) return m.intl;
  } catch {
    /* fällt auf die Ausweich-Locale zurück */
  }
  return m.intlFallback;
}

/* ------------------------------------------------------------------
   Seiten und Slugs (Briefing D1, H2). LB-Slugs gehören zum Lektorat.
------------------------------------------------------------------- */
type SlugTable = Record<Lang, string>;

export const PAGE_SLUGS = {
  home: { lb: '', de: '', fr: '', en: '' },
  menu: { lb: 'kaart', de: 'speisekarte', fr: 'carte', en: 'menu' },
  order: { lb: 'bestellen', de: 'bestellen', fr: 'commander', en: 'order' },
  orderStatus: { lb: 'bestellen/status', de: 'bestellen/status', fr: 'commander/suivi', en: 'order/status' },
  demoPayment: { lb: 'bestellen/demo-bezuelen', de: 'bestellen/demo-zahlung', fr: 'commander/paiement-demo', en: 'order/demo-payment' },
  table: { lb: 'desch-ufroen', de: 'tisch-anfragen', fr: 'reserver-une-table', en: 'book-a-table' },
  tableThanks: { lb: 'desch-ufroen/merci', de: 'tisch-anfragen/danke', fr: 'reserver-une-table/merci', en: 'book-a-table/thank-you' },
  orderTerms: { lb: 'bestellconditiounen', de: 'bestellbedingungen', fr: 'conditions-de-commande', en: 'order-terms' },
  imprint: { lb: 'impressum', de: 'impressum', fr: 'mentions-legales', en: 'legal-notice' },
  privacy: { lb: 'dateschutz', de: 'datenschutz', fr: 'protection-des-donnees', en: 'privacy' },
} satisfies Record<string, SlugTable>;

export type PageKey = keyof typeof PAGE_SLUGS;

export interface PageRule {
  /** in der Sitemap und ohne noindex */
  indexable: boolean;
  /** nur im Vorschau-Build (SITE_ENV=preview) */
  previewOnly?: boolean;
  /** erst mit ordering.mode = "live" (Phase 2): wird nicht gebaut, Datei liegt nur im Repo */
  phase2?: boolean;
}

export const PAGE_RULES: Record<PageKey, PageRule> = {
  home: { indexable: true },
  menu: { indexable: true },
  order: { indexable: true },
  orderStatus: { indexable: false },
  demoPayment: { indexable: false, previewOnly: true },
  table: { indexable: true },
  tableThanks: { indexable: false },
  orderTerms: { indexable: true, phase2: true },
  imprint: { indexable: true },
  privacy: { indexable: true },
};

/**
 * Unterpfad, unter dem die Website ausgeliefert wird. Normal „/“; für die GitHub-Pages-Vorschau
 * baut SITE_BASE=/la-belle-vallee-website/ alles darunter. Canonical, hreflang, Sitemap und JSON-LD
 * zeigen trotzdem auf die Live-Domain ohne Unterpfad (abs() in src/lib/env.ts nimmt ihn wieder ab).
 */
export const BASE: string = ((b: string) => (b.endsWith('/') ? b : `${b}/`))(import.meta.env?.BASE_URL || '/');

/** Pfad ab Wurzel mit Unterpfad davor: withBase('/fonts/x.woff2') */
export function withBase(p: string): string {
  return BASE === '/' ? p : BASE + p.replace(/^\//, '');
}

/** Gegenstück zu withBase: Pfad ohne Unterpfad */
export function stripBase(p: string): string {
  return BASE !== '/' && p.startsWith(BASE) ? `/${p.slice(BASE.length)}` : p;
}

/** Pfad einer Seite ab Wurzel (mit Unterpfad, falls einer gesetzt ist), immer mit Schrägstrich am Ende */
export function path(lang: Lang, page: PageKey): string {
  const slug = PAGE_SLUGS[page][lang];
  return withBase(slug ? `/${lang}/${slug}/` : `/${lang}/`);
}

export function alternates(page: PageKey): { lang: Lang; href: string }[] {
  return LANGS.map((lang) => ({ lang, href: path(lang, page) }));
}

/** Löst einen Pfad (z. B. /de/speisekarte/) in Sprache und Seite auf */
export function parsePath(p: string): { lang: Lang; page: PageKey } | null {
  const parts = stripBase(p).split('/').filter(Boolean);
  const lang = parts[0];
  if (!isLang(lang)) return null;
  const rest = parts.slice(1).join('/');
  for (const page of Object.keys(PAGE_SLUGS) as PageKey[]) {
    if (PAGE_SLUGS[page][lang] === rest) return { lang, page };
  }
  return null;
}
