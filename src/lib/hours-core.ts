/**
 * Öffnungszeiten-Logik ohne Datenimport: läuft beim Build (Node) und im Browser
 * (Statuszeile, Wartezeit, Tischformular). Alle Zeiten in Luxemburger Zeit.
 * Daten kommen als Argument (HoursData), damit es genau eine Quelle gibt (src/lib/hours.ts).
 */

export type DayKey = 'mo' | 'tu' | 'we' | 'th' | 'fr' | 'sa' | 'su';
/** Index wie Date#getDay(): 0 = Sonntag */
export const DOW_KEYS: DayKey[] = ['su', 'mo', 'tu', 'we', 'th', 'fr', 'sa'];
/** Anzeige-Reihenfolge Montag–Sonntag */
export const WEEK_ORDER: DayKey[] = ['mo', 'tu', 'we', 'th', 'fr', 'sa', 'su'];

export interface Window {
  from: string;
  to: string;
  kitchenCloseMin: number;
}
export type Week = Record<DayKey, Window[]>;

export interface SpecialDay {
  /** YYYY-MM-DD */
  from: string;
  /** YYYY-MM-DD, einschließlich; fehlt = nur from */
  to?: string | null;
  closed: boolean;
  windows?: Window[];
  /** Text je Sprache (Statuszeile, Hinweis) */
  text?: Record<string, string>;
}

export interface HoursData {
  tz: string;
  week: Week;
  special: SpecialDay[];
}

export const toMin = (hhmm: string): number => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
export const toHHMM = (min: number): string => `${String(Math.floor(min / 60) % 24).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

export interface Zoned {
  iso: string;
  dow: number;
  minutes: number;
}

/** Datum, Wochentag und Minuten seit Mitternacht in der Zeitzone */
export function zoned(date: Date, tz: string): Zoned {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)!.value;
  const iso = `${get('year')}-${get('month')}-${get('day')}`;
  return { iso, dow: dowOf(iso), minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

export function dowOf(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function addDays(iso: string, n: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

export function specialOn(iso: string, data: HoursData): SpecialDay | undefined {
  return data.special.find((s) => iso >= s.from && iso <= (s.to || s.from));
}

/** Zeitfenster eines Tages, Sondertage haben Vorrang */
export function windowsOn(iso: string, data: HoursData): { windows: Window[]; special?: SpecialDay } {
  const special = specialOn(iso, data);
  if (special) return { windows: special.closed ? [] : (special.windows ?? []), special };
  return { windows: data.week[DOW_KEYS[dowOf(iso)]] ?? [] };
}

export interface Next {
  iso: string;
  dow: number;
  at: string;
  daysAhead: number;
}

/** Nächste Öffnung ab einem Zeitpunkt (heute später oder an einem der nächsten Tage) */
export function nextOpening(fromIso: string, fromMinutes: number, data: HoursData, maxDays = 62): Next | null {
  for (let i = 0; i <= maxDays; i++) {
    const iso = addDays(fromIso, i);
    const { windows } = windowsOn(iso, data);
    for (const w of windows) {
      if (i > 0 || toMin(w.from) > fromMinutes) return { iso, dow: dowOf(iso), at: w.from, daysAhead: i };
    }
  }
  return null;
}

export type Status =
  | { kind: 'open'; until: string; window: Window }
  | { kind: 'later'; at: string }
  | { kind: 'restDay'; next: Next | null }
  | { kind: 'special'; special: SpecialDay; next: Next | null }
  | { kind: 'closed'; next: Next | null };

export function statusAt(now: Date, data: HoursData): Status {
  const z = zoned(now, data.tz);
  const { windows, special } = windowsOn(z.iso, data);
  for (const w of windows) {
    if (z.minutes >= toMin(w.from) && z.minutes < toMin(w.to)) return { kind: 'open', until: w.to, window: w };
  }
  const laterToday = windows.find((w) => toMin(w.from) > z.minutes);
  if (laterToday) return { kind: 'later', at: laterToday.from };
  const next = nextOpening(z.iso, z.minutes, data);
  if (special && windows.length === 0) return { kind: 'special', special, next };
  if (windows.length === 0) return { kind: 'restDay', next };
  return { kind: 'closed', next };
}

/**
 * Uhrzeiten im Raster innerhalb der Fenster.
 * lastBeforeEndMin: letzte Zeit so viele Minuten vor Ende (Tisch: 45; Abholung: Annahmeschluss).
 */
export function slots(windows: Window[], stepMin: number, lastBeforeEndMin: number | ((w: Window) => number)): string[] {
  const out: string[] = [];
  for (const w of windows) {
    const last = toMin(w.to) - (typeof lastBeforeEndMin === 'function' ? lastBeforeEndMin(w) : lastBeforeEndMin);
    for (let m = toMin(w.from); m <= last; m += stepMin) out.push(toHHMM(m));
  }
  return out;
}

/** Fenster eines Tages, in dem eine Uhrzeit liegt (für Gruppierung Mittag/Abend) */
export function windowIndexOf(time: string, windows: Window[]): number {
  const m = toMin(time);
  return windows.findIndex((w) => m >= toMin(w.from) && m <= toMin(w.to));
}

/** Gleiche Wochentage zusammenfassen (Fußzeile, JSON-LD) */
export function groupWeek(week: Week): { days: DayKey[]; windows: Window[] }[] {
  const groups: { days: DayKey[]; windows: Window[] }[] = [];
  const sig = (ws: Window[]) => ws.map((w) => `${w.from}-${w.to}`).join(',');
  for (const d of WEEK_ORDER) {
    const g = groups.find((x) => sig(x.windows) === sig(week[d]));
    if (g) g.days.push(d);
    else groups.push({ days: [d], windows: week[d] });
  }
  return groups;
}
