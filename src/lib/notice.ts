/**
 * Grundmodul „Hinweis“ (src/data/overrides/notice.json): Hinweis-Leiste und Advent-Modus.
 * Befristete Inhalte werden beim nächtlichen Neubau aktualisiert und im Browser nachgeprüft.
 */
import notice from '@/data/overrides/notice.json';
import { addDays, dowOf } from './hours-core';

export interface Banner {
  active: boolean;
  from: string | null;
  to: string | null;
  text: Record<string, string>;
}

export const banner = notice.banner as Banner;

export function bannerActive(iso: string): boolean {
  if (!banner.active) return false;
  if (banner.from && iso < banner.from) return false;
  if (banner.to && iso > banner.to) return false;
  return true;
}

/** 1. Advent: vierter Sonntag vor dem 25. Dezember */
export function firstAdvent(year: number): string {
  const xmas = `${year}-12-25`;
  const dow = dowOf(xmas); // 0 = Sonntag
  const lastSundayBefore = addDays(xmas, dow === 0 ? -7 : -dow);
  return addDays(lastSundayBefore, -21);
}

/** Advent-Zeitraum: Standard 1. Advent bis 6. Januar (Briefing C8.4, I2) */
export function adventRange(iso: string): { from: string; to: string } {
  const a = notice.advent;
  if (!a.auto && a.from && a.to) return { from: a.from, to: a.to };
  const year = Number(iso.slice(0, 4));
  // Anfang Januar gehört zur Saison des Vorjahres
  if (iso <= `${year}-01-06`) return { from: firstAdvent(year - 1), to: `${year}-01-06` };
  return { from: firstAdvent(year), to: `${year + 1}-01-06` };
}

export function adventActive(iso: string): boolean {
  if (!notice.advent.enabled) return false;
  const r = adventRange(iso);
  return iso >= r.from && iso <= r.to;
}
