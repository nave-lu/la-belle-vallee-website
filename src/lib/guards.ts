/**
 * Live-Build-Sperre (Standard 2, 11, 15): Der Build für die Live-Domain bricht ab, solange
 * Impressumsangaben unbestätigt sind oder fehlen und solange die Live-Domain nicht feststeht.
 * Die Vorschau baut trotzdem und zeigt die Lücken als <mark data-open-point>.
 */
import config from '@/data/config.json';
import { business, IMPRINT_KEYS, type Fact } from '@/data/business';

export function liveBlockers(): string[] {
  const out: string[] = [];
  if (!config.liveOriginConfirmed || config.liveOrigin.endsWith('.invalid')) out.push('Live-Domain fehlt (src/data/config.json → liveOrigin)');
  for (const key of IMPRINT_KEYS) {
    const fact = business[key] as Fact<unknown>;
    if (fact.value == null || (Array.isArray(fact.value) && fact.value.length === 0)) out.push(`Impressum: ${key} fehlt`);
    else if (!fact.confirmed) out.push(`Impressum: ${key} unbestätigt`);
  }
  return out;
}

let checked = false;
export function assertLiveReady(): void {
  if (checked) return;
  checked = true;
  const b = liveBlockers();
  if (b.length) {
    throw new Error(
      `\n\nLive-Build abgebrochen – ${b.length} offene Pflichtangaben (OFFENE-PUNKTE.md):\n  - ${b.join('\n  - ')}\n\nDie bisherige Live-Fassung bleibt online. Vorschau bauen: npm run build:preview\n`,
    );
  }
}
