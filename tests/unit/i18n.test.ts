/**
 * Sprachen (Standard 7, 15): jeder Schlüssel in jeder Sprache, keine leeren Werte,
 * Platzhalter in allen Sprachen gleich, Französisch mit schmalem geschütztem Leerzeichen.
 */
import { describe, expect, it } from 'vitest';
import { dict, LANGS } from '../../src/i18n';

type Tree = Record<string, unknown>;
function leaves(o: unknown, prefix = ''): Map<string, string> {
  const out = new Map<string, string>();
  if (typeof o === 'string') out.set(prefix, o);
  else if (Array.isArray(o)) o.forEach((v, i) => leaves(v, `${prefix}.${i}`).forEach((s, k) => out.set(k, s)));
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o as Tree)) leaves(v, prefix ? `${prefix}.${k}` : k).forEach((s, kk) => out.set(kk, s));
  return out;
}
const vars = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');

const base = leaves(dict('de'));

describe('Übersetzungsdateien', () => {
  for (const lang of LANGS) {
    const l = leaves(dict(lang));
    it(`${lang}: alle Schlüssel vorhanden`, () => {
      const missing = [...base.keys()].filter((k) => !l.has(k));
      const extra = [...l.keys()].filter((k) => !base.has(k));
      expect(missing, `fehlt in ${lang}`).toEqual([]);
      expect(extra, `nur in ${lang}`).toEqual([]);
    });
    it(`${lang}: keine leeren Werte`, () => {
      const empty = [...l.entries()].filter(([k, v]) => !v.trim() && !k.endsWith('.allergensNone')).map(([k]) => k);
      expect(empty).toEqual([]);
    });
    it(`${lang}: gleiche Platzhalter wie Deutsch`, () => {
      const diff = [...base.entries()].filter(([k, v]) => l.has(k) && vars(v) !== vars(l.get(k)!)).map(([k]) => k);
      expect(diff).toEqual([]);
    });
    it(`${lang}: keine Ausrufezeichen und keine Emojis (Briefing E, Ton)`, () => {
      const bad = [...l.entries()].filter(([, v]) => /!(?!\])|(?![\u00a9\u00ae])\p{Extended_Pictographic}/u.test(v)).map(([k]) => k);
      expect(bad).toEqual([]);
    });
  }
  it('fr: vor ; : ! ? steht kein normales Leerzeichen (wird zu U+202F)', async () => {
    const { typo } = await import('../../src/i18n');
    for (const [k, v] of leaves(dict('fr'))) {
      expect(/ [;:!?]/.test(typo('fr', v)), k).toBe(false);
    }
  });
});
