/**
 * Die eine Quelle für Öffnungszeiten: Grundzeiten aus business.ts, darüber die Admin-Overrides
 * (src/data/overrides/hours.json). Tabelle, Fußzeile, Statuszeile, FAQ, Formulare und JSON-LD
 * lesen alle von hier (Standard 2 „Jede Tatsache steht genau einmal im Code“).
 */
import { business } from '@/data/business';
import hoursOverride from '@/data/overrides/hours.json';
import { intlLocale, type Lang } from '@/i18n/config';
import { t } from '@/i18n';
import { DOW_KEYS, groupWeek, WEEK_ORDER, type DayKey, type HoursData, type SpecialDay, type Week, type Window } from './hours-core';

const over = hoursOverride as unknown as { week: Week | null; special: SpecialDay[] };

export const hoursData: HoursData = {
  tz: business.timezone,
  week: over.week ?? (business.hours.value as unknown as Week),
  special: over.special ?? [],
};

export const hoursConfirmed = business.hours.confirmed;

/** Wochentagsname in der Sprache (lang oder kurz) */
export function dayName(lang: Lang, day: DayKey, style: 'long' | 'short' = 'long'): string {
  // 2026-12-06 ist ein Sonntag
  const idx = DOW_KEYS.indexOf(day);
  const d = new Date(Date.UTC(2026, 11, 6 + idx, 12));
  const s = new Intl.DateTimeFormat(intlLocale(lang), { weekday: style, timeZone: 'UTC' }).format(d);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** „12:00–14:00 und 18:00–23:00“ */
export function windowsText(lang: Lang, windows: Window[], sep: '–' | 'span' = '–'): string {
  const parts = windows.map((w) => (sep === 'span' ? t(lang, 'hours.span', { from: w.from, to: w.to }) : `${w.from}–${w.to}`));
  return parts.join(` ${t(lang, 'hours.and')} `);
}

/** Kurzform für Fußzeile und Menü, eine Zeile je Gruppe: [„Mi–Mo 12:00–14:00 und 18:00–23:00“, „Di Ruhetag“] */
export function hoursShortLines(lang: Lang): string[] {
  return groupWeek(hoursData.week).map((g) => {
    // zusammenhängende Spanne in Wochenreihenfolge, zyklisch (Mi–Mo)
    const label = daySpanLabel(lang, g.days);
    return g.windows.length ? `${label} ${windowsText(lang, g.windows)}` : `${label} ${t(lang, 'hours.restDay')}`;
  });
}

/** Kurzform in einer Zeile (Text ohne Markup) */
export function hoursShort(lang: Lang): string {
  return hoursShortLines(lang).join('. ');
}

function daySpanLabel(lang: Lang, days: DayKey[]): string {
  if (days.length === 1) return dayName(lang, days[0], 'short');
  // zyklische Reihenfolge ab dem Tag nach einem fehlenden Tag
  const idx = days.map((d) => WEEK_ORDER.indexOf(d)).sort((a, b) => a - b);
  const set = new Set(idx);
  const start = idx.find((i) => !set.has((i + 6) % 7)) ?? idx[0];
  const ordered = Array.from({ length: 7 }, (_, k) => (start + k) % 7).filter((i) => set.has(i));
  const contiguous = ordered.every((i, k) => k === 0 || i === (ordered[k - 1] + 1) % 7);
  if (contiguous) return `${dayName(lang, WEEK_ORDER[ordered[0]], 'short')}–${dayName(lang, WEEK_ORDER[ordered.at(-1)!], 'short')}`;
  return ordered.map((i) => dayName(lang, WEEK_ORDER[i], 'short')).join(', ');
}

/** Platzhalter für FAQ „von {lunch} und von {dinner}“ aus dem ersten offenen Tag */
export function faqHourVars(lang: Lang): { lunch: string; dinner: string } {
  const day = WEEK_ORDER.map((d) => hoursData.week[d]).find((w) => w.length >= 2) ?? hoursData.week.we;
  const span = (w?: Window) => (w ? t(lang, 'hours.span', { from: w.from, to: w.to }) : '');
  return { lunch: span(day[0]), dinner: span(day[1]) };
}

/** Wochentabelle, Montag–Sonntag */
export function weekRows(lang: Lang): { day: DayKey; name: string; windows: Window[] }[] {
  return WEEK_ORDER.map((day) => ({ day, name: dayName(lang, day), windows: hoursData.week[day] }));
}

/** Kommende Sondertage (für Tabelle und Hinweis), ab einem Datum */
export function upcomingSpecials(fromIso: string): SpecialDay[] {
  return hoursData.special.filter((s) => (s.to || s.from) >= fromIso).sort((a, b) => a.from.localeCompare(b.from));
}

/** Kleinster Küchenschluss (für den Satz unter der Tabelle) */
export const kitchenCloseMin = Math.min(...WEEK_ORDER.flatMap((d) => hoursData.week[d].map((w) => w.kitchenCloseMin)), 30);
