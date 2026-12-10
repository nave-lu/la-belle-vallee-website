/**
 * Texte der Website: Grundtexte aus src/i18n/<sprache>.ts, darüber die Änderungen des Kunden
 * aus src/data/overrides/texts.json (Text) und lists.json (ganze Listen). Overrides haben Vorrang.
 *
 * Jeder Satz ist ein ganzer Schlüssel. Werte wie Telefon oder Uhrzeit stehen als {platzhalter}
 * im Satz und werden beim Rendern eingesetzt; der Admin kann sie nicht ändern (Standard 13.6).
 *
 * Typografie je Sprache (Standard 7): Französisch mit U+202F vor ; : ! ? und innerhalb « »,
 * in allen Sprachen U+00A0 zwischen Zahl und Einheit; weiche Trennstellen für lange Komposita.
 */
import { intlLocale, LANGS, type Lang } from './config.ts';
import de, { type Dict } from './de.ts';
import lb from './lb.ts';
import fr from './fr.ts';
import en from './en.ts';
import textOverrides from '../data/overrides/texts.json';
import listOverrides from '../data/overrides/lists.json';

export type { Dict };

const BASE: Record<Lang, Dict> = { lb, de, fr, en };

/* ------------------------------------------------------------------
   Schlüssel-Typen
------------------------------------------------------------------- */
type Join<P extends string, K extends string> = P extends '' ? K : `${P}.${K}`;
/** Alle Text-Schlüssel (Blätter, die Strings sind, außerhalb von Listen) */
type Leaves<T, P extends string = ''> = T extends string
  ? P
  : T extends readonly unknown[]
    ? never
    : { [K in keyof T & string]: Leaves<T[K], Join<P, K>> }[keyof T & string];
/** Alle Listen-Pfade */
type ListPaths<T, P extends string = ''> = T extends string
  ? never
  : T extends readonly unknown[]
    ? P
    : { [K in keyof T & string]: ListPaths<T[K], Join<P, K>> }[keyof T & string];
type At<T, P extends string> = P extends `${infer H}.${infer R}` ? (H extends keyof T ? At<T[H], R> : never) : P extends keyof T ? T[P] : never;

export type TKey = Leaves<Dict>;
export type ListKey = ListPaths<Dict>;
export type ListOf<K extends ListKey> = At<Dict, K>;

/* ------------------------------------------------------------------
   Nachschlagen mit Overrides
------------------------------------------------------------------- */
type TextOverride = { text: string; auto?: boolean };
const TEXTS = textOverrides as unknown as Record<string, Record<string, TextOverride | string> | string>;
const LISTS = listOverrides as unknown as Record<string, Record<string, unknown[]> | string>;

function getPath(o: unknown, key: string): unknown {
  return key.split('.').reduce<unknown>((acc, k) => (acc !== null && typeof acc === 'object' ? (acc as Record<string, unknown>)[k] : undefined), o);
}

/** Rohtext ohne Typografie (für Prüfskripte und den Admin) */
export function rawText(lang: Lang, key: string): string | undefined {
  const over = (TEXTS[lang] as Record<string, TextOverride | string> | undefined)?.[key];
  const o = typeof over === 'string' ? over : over?.text;
  if (typeof o === 'string' && o.trim()) return o;
  // Listeneinträge: zuerst eine geänderte Liste, sonst der Grundtext
  const listHit = listRawLookup(lang, key);
  if (listHit !== undefined) return listHit;
  const v = getPath(BASE[lang], key);
  return typeof v === 'string' ? v : undefined;
}

function listRawLookup(lang: Lang, key: string): string | undefined {
  const lists = LISTS[lang] as Record<string, unknown[]> | undefined;
  if (!lists) return undefined;
  for (const [p, arr] of Object.entries(lists)) {
    if (key.startsWith(p + '.') && Array.isArray(arr)) {
      const v = getPath(arr, key.slice(p.length + 1));
      return typeof v === 'string' ? v : undefined;
    }
  }
  return undefined;
}

/** Ganze Liste (z. B. home.faq.items), mit Vorrang der Admin-Liste */
export function list<K extends ListKey>(lang: Lang, key: K): ListOf<K> {
  const over = (LISTS[lang] as Record<string, unknown[]> | undefined)?.[key];
  if (Array.isArray(over) && over.length) return over as ListOf<K>;
  return getPath(BASE[lang], key) as ListOf<K>;
}

/* ------------------------------------------------------------------
   Typografie
------------------------------------------------------------------- */
export const NNBSP = ' ';
export const NBSP = ' ';
const SHY = '­';

const UNITS = '(?:kg|km|m|l|cl|g|min|Min\\.|Minutten|Minuten|minutes|minute|€|%|h|Pers\\.)';
const unitRe = new RegExp(`(\\d) (${UNITS})(?![\\p{L}])`, 'gu');

function frenchTypo(s: string): string {
  return s
    .replace(/ ([;:!?])/g, `${NNBSP}$1`)
    .replace(/« /g, `«${NNBSP}`)
    .replace(/ »/g, `${NNBSP}»`)
    .replace(/«(?=\S)/g, `«${NNBSP}`)
    .replace(/(?<=\S)»/g, `${NNBSP}»`)
    .replace(/(\d) (\d{3})(?!\d)/g, `$1${NNBSP}$2`);
}

/** Weiche Trennstellen (hyphens: auto kennt kein Luxemburgisch) */
const SOFT_HYPHENS: Partial<Record<Lang, [RegExp, string][]>> = {
  lb: [
    [/Dateschutzerklärung/g, `Dateschutz${SHY}erklärung`],
    [/Bestellconditiounen/g, `Bestell${SHY}conditiounen`],
    [/Ëffnungszäiten/g, `Ëffnungs${SHY}zäiten`],
    [/Hausspezialitéit/g, `Haus${SHY}spezialitéit`],
    [/Handelsregister/g, `Handels${SHY}register`],
    [/Bestellungsnummer/g, `Bestellungs${SHY}nummer`],
  ],
  de: [
    [/Datenschutzerklärung/g, `Datenschutz${SHY}erklärung`],
    [/Bestellbedingungen/g, `Bestell${SHY}bedingungen`],
    [/Öffnungszeiten/g, `Öffnungs${SHY}zeiten`],
    [/Niederlassungsgenehmigung/g, `Niederlassungs${SHY}genehmigung`],
    [/Mehrwertsteuernummer/g, `Mehrwertsteuer${SHY}nummer`],
    [/Handelsregister/g, `Handels${SHY}register`],
    [/Aufsichtsbehörde/g, `Aufsichts${SHY}behörde`],
  ],
};

export function typo(lang: Lang, s: string, opts: { hyphens?: boolean } = {}): string {
  let out = s.replace(unitRe, `$1${NBSP}$2`);
  if (lang === 'fr') out = frenchTypo(out);
  if (opts.hyphens !== false) for (const [re, rep] of SOFT_HYPHENS[lang] ?? []) out = out.replace(re, rep);
  return out;
}

/* ------------------------------------------------------------------
   Platzhalter, Plural
------------------------------------------------------------------- */
export type Vars = Record<string, string | number>;

export function fill(template: string, vars: Vars = {}): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/** Text für Schlüssel, mit Platzhaltern und Typografie. Fehlt der Text, bricht das Prüfskript ab. */
export function t(lang: Lang, key: TKey, vars?: Vars, opts?: { hyphens?: boolean }): string {
  const raw = rawText(lang, key);
  if (raw === undefined) throw new Error(`i18n: Schlüssel fehlt: ${lang}:${key}`);
  return typo(lang, fill(raw, vars), opts);
}

/** Pluralform über Intl.PluralRules; Schlüssel zeigt auf { zero?, one, other } */
export function plural(lang: Lang, key: string, n: number, vars: Vars = {}): string {
  const base = `${key}.`;
  const zero = n === 0 ? rawText(lang, base + 'zero') : undefined;
  const rule = new Intl.PluralRules(intlLocale(lang)).select(n);
  const tpl = zero ?? rawText(lang, base + (rule === 'one' ? 'one' : 'other')) ?? rawText(lang, base + 'other');
  if (tpl === undefined) throw new Error(`i18n: Plural fehlt: ${lang}:${key}`);
  return typo(lang, fill(tpl, { n, ...vars }));
}

/* ------------------------------------------------------------------
   HTML: maskieren, offene Punkte markieren, *Betonung*, {platzhalter} als HTML
------------------------------------------------------------------- */
export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export const OPEN_POINT_RE = /\[(FEHLT|UNBESTÄTIGT|STOCK|LB-Lektorat)(?:[\s,]*[—–-]?\s*([^\]]*))?\]/g;

export function hasOpenPoint(s: string): boolean {
  OPEN_POINT_RE.lastIndex = 0;
  return OPEN_POINT_RE.test(s);
}

/** reiner Text: offene Punkte und die Hervorhebungs-Sternchen (*Wort*) entfernt – für Titel, Brotkrumen, JSON-LD */
export function stripOpenPoints(s: string): string {
  return s
    .replace(OPEN_POINT_RE, '')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export interface RichOpts {
  /** offene Punkte sichtbar markieren (Vorschau) statt entfernen (Live) */
  showOpenPoints: boolean;
  /** {name} → fertiges HTML (z. B. Links) */
  html?: Record<string, string>;
  vars?: Vars;
}

/** Markierung eines offenen Punkts in der Vorschau (Standard 2) */
export function openMark(note: string): string {
  return `<mark class="open-point" data-open-point title="${escapeHtml(note)}">${escapeHtml(note)}</mark>`;
}

/** Fertiger Text als HTML-String für set:html */
export function richText(lang: Lang, text: string, opts: RichOpts): string {
  const html = opts.html ?? {};
  const htmlSlots = new Map<string, string>();
  // HTML-Platzhalter vor dem Maskieren durch neutrale Marken ersetzen
  let s = text.replace(/\{(\w+)\}/g, (m, k: string) => {
    if (k in html) {
      const mark = `\u0000${htmlSlots.size}\u0000`;
      htmlSlots.set(mark, html[k]);
      return mark;
    }
    return opts.vars && k in opts.vars ? String(opts.vars[k]) : m;
  });
  s = typo(lang, s);
  let out = escapeHtml(s);
  out = opts.showOpenPoints
    ? out.replace(OPEN_POINT_RE, (m) => openMark(m.replace(/&amp;/g, '&')))
    : out.replace(/\s*\[(FEHLT|UNBESTÄTIGT|STOCK|LB-Lektorat)[^\]]*\]/g, '').trim();
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  for (const [mark, rep] of htmlSlots) out = out.split(mark).join(rep);
  return out;
}

export function rich(lang: Lang, key: TKey | string, opts: RichOpts): string {
  const raw = rawText(lang, key);
  if (raw === undefined) throw new Error(`i18n: Schlüssel fehlt: ${lang}:${key}`);
  return richText(lang, raw, opts);
}

/** Alle Sprachen (für Prüfskripte) */
export function dict(lang: Lang): Dict {
  return BASE[lang];
}
export { LANGS };
