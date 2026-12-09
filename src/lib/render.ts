/**
 * Texte für Astro-Komponenten, an eine Sprache gebunden.
 *   r.t(key)  – reiner Text (Attribute, Alt-Texte); offene Punkte werden entfernt
 *   r.h(key)  – HTML für set:html; offene Punkte in der Vorschau als <mark data-open-point>, live entfernt
 *   r.p(key, n) – Pluralform
 * Admin-Markierung: Elemente mit Text tragen data-k="<schlüssel>" (Standard 2, 13.2).
 */
import { escapeHtml, plural, rich, richText, stripOpenPoints, t, type TKey, type Vars } from '@/i18n';
import type { Lang } from '@/i18n/config';
import { isPreview } from './env';

export function renderer(lang: Lang) {
  return {
    lang,
    t: (key: TKey, vars?: Vars) => stripOpenPoints(t(lang, key, vars)),
    h: (key: TKey | string, vars?: Vars, html?: Record<string, string>) => rich(lang, key, { showOpenPoints: isPreview, vars, html }),
    /** beliebigen Text (z. B. aus Listen oder Daten) wie r.h behandeln */
    raw: (text: string, vars?: Vars, html?: Record<string, string>) => richText(lang, text, { showOpenPoints: isPreview, vars, html }),
    p: (key: string, n: number, vars?: Vars) => plural(lang, key, n, vars),
    esc: escapeHtml,
  };
}
export type Renderer = ReturnType<typeof renderer>;
