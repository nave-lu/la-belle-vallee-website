/**
 * Ofenplan: Schätzung der Wartezeit (Briefing C9 „Berechnung“).
 *
 *   Pizzen vor dir ÷ Pizzen pro Ofengang, aufgerundet = Ofengänge vor dir
 *   Wartezeit = Ofengänge × Minuten pro Ofengang + Vorbereitungszeit + Puffer
 *   Ausgabe als Spanne [Wartezeit, Wartezeit + Minuten pro Ofengang], auf 5 Minuten gerundet
 *
 * Getränke und Desserts zählen nicht als Ofenlast; das entscheidet der Schalter „Kommt in den Ofen“
 * je Gericht bzw. Kategorie (src/lib/menu.ts). Die Schlange enthält deshalb nur Ofen-Pizzen.
 * Rein und ohne Datenimport, damit dieselbe Funktion beim Build, im Browser und im Worker läuft.
 */

export interface OvenSettings {
  pizzasPerBatch: number;
  minutesPerBatch: number;
  prepMinutes: number;
  bufferMinutes: number;
  maxWaitMinutes: number;
}

export interface QueueOrder {
  id: string;
  /** Ofenlast: Anzahl der Gerichte, die in den Ofen kommen */
  pizzas: number;
  /** Zeitstempel der Bestellung (ms) */
  createdAt: number;
  status: 'waiting' | 'baking';
}

export interface Estimate {
  ordersAhead: number;
  pizzasAhead: number;
  batchesAhead: number;
  /** ungerundete Wartezeit in Minuten */
  waitMinutes: number;
  /** Spanne in Minuten, auf 5 gerundet */
  range: [number, number];
  /** Schätzung über der maximalen Wartezeit: „So schnell wie möglich“ gesperrt */
  full: boolean;
}

/** auf 5 Minuten runden, nie unter 5 (Ehrlichkeit: nie minutengenau, Briefing C9) */
export function round5(min: number): number {
  return Math.max(5, Math.round(min / 5) * 5);
}

/**
 * Schätzung für eine Position in der Schlange.
 * position = Anzahl der Bestellungen vor dir (Standard: alle, also eine neue Bestellung am Ende).
 */
export function estimateQueue(queue: readonly QueueOrder[], s: OvenSettings, position = queue.length): Estimate {
  const ahead = queue.slice(0, Math.max(0, Math.min(position, queue.length)));
  const pizzasAhead = ahead.reduce((sum, o) => sum + Math.max(0, o.pizzas), 0);
  const perBatch = Math.max(1, s.pizzasPerBatch);
  const batchesAhead = Math.ceil(pizzasAhead / perBatch);
  const waitMinutes = batchesAhead * s.minutesPerBatch + s.prepMinutes + s.bufferMinutes;
  const lo = round5(waitMinutes);
  const hi = Math.max(lo + 5, round5(waitMinutes + s.minutesPerBatch));
  return {
    ordersAhead: ahead.length,
    pizzasAhead,
    batchesAhead,
    waitMinutes,
    range: [lo, hi],
    full: waitMinutes > s.maxWaitMinutes,
  };
}

/** Minuten, bis die eigene Bestellung in den Ofen kommt (Statusseite „in ca. {m} Minuten“) */
export function minutesUntilOven(queue: readonly QueueOrder[], s: OvenSettings, position: number): number {
  const ahead = queue.slice(0, position);
  const pizzasAhead = ahead.reduce((sum, o) => sum + o.pizzas, 0);
  return Math.ceil(pizzasAhead / Math.max(1, s.pizzasPerBatch)) * s.minutesPerBatch;
}

/** Ist eine Bestellung über ihrer Schätzung? Dann „Es dauert etwas länger. Wir sind dran.“ */
export function isLate(estimatedReadyAt: number, now: number): boolean {
  return now > estimatedReadyAt;
}

/** Lesbares Rechenbeispiel für das Ofen-Modul im Admin (Briefing I4) */
export function exampleSentence(s: OvenSettings, pizzasAhead = 10): { pizzasAhead: number; range: [number, number] } {
  const fake: QueueOrder[] = [{ id: 'x', pizzas: pizzasAhead, createdAt: 0, status: 'waiting' }];
  return { pizzasAhead, range: estimateQueue(fake, s).range };
}
