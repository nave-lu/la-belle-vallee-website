/**
 * Annahme der Online-Bestellung jetzt (Briefing C9.1): geöffnet, voll, außerhalb der Öffnungszeiten, pausiert.
 * Geteilt von Wartezeit-Anzeige und Bestellseite.
 */
import { DOW_KEYS, addDays, nextOpening, slots, toHHMM, toMin, windowsOn, zoned } from '@/lib/hours-core';
import type { Estimate } from '@/lib/ofen';
import type { ClientData } from './data';
import { fill, pluralPick } from './data';

export type OrderingState =
  | { kind: 'paused' }
  | { kind: 'open'; estimate: Estimate }
  | { kind: 'full'; estimate: Estimate; earliest: string | null }
  | { kind: 'closed'; nextDay: string; nextTime: string; laterToday: boolean };

/** Abholzeiten heute im 15-Minuten-Raster, bis Annahmeschluss, frühestens ab minMinutes */
export function pickupSlots(d: ClientData, iso: string, minMinutes: number): string[] {
  const { windows } = windowsOn(iso, d.hours);
  return slots(windows, 15, d.ofen.acceptanceCutoffMin).filter((t) => toMin(t) >= minMinutes);
}

export function orderingState(d: ClientData, now: Date, estimate: Estimate, simulateOpen = false): OrderingState {
  if (d.ofen.onlineOrdering !== 'on') return { kind: 'paused' };
  const z = zoned(now, d.tz);
  const { windows } = windowsOn(z.iso, d.hours);
  const accepting = simulateOpen || windows.some((w) => z.minutes >= toMin(w.from) && z.minutes < toMin(w.to) - d.ofen.acceptanceCutoffMin);
  if (accepting) {
    if (estimate.full) {
      const earliest = pickupSlots(d, z.iso, z.minutes + estimate.waitMinutes)[0] ?? null;
      return { kind: 'full', estimate, earliest };
    }
    return { kind: 'open', estimate };
  }
  const next = nextOpening(z.iso, z.minutes, d.hours);
  const laterToday = pickupSlots(d, z.iso, z.minutes + 15).length > 0;
  if (!next) return { kind: 'closed', nextDay: '', nextTime: '', laterToday: false };
  const nextDay = next.daysAhead === 0 ? d.s.today : next.daysAhead === 1 ? d.s.tomorrow : d.days[DOW_KEYS[next.dow]];
  return { kind: 'closed', nextDay, nextTime: next.at, laterToday };
}

export function stateLines(d: ClientData, st: OrderingState): { line: string; sub: string | null } {
  switch (st.kind) {
    case 'paused':
      return { line: fill(d.s.paused, { phone: d.phone }), sub: null };
    case 'open':
      return {
        line: fill(d.s.waitLine, { min: st.estimate.range[0], max: st.estimate.range[1] }),
        sub: pluralPick(d.intl, st.estimate.ordersAhead, { zero: d.s.aheadZero, one: d.s.aheadOne, other: d.s.aheadOther }),
      };
    case 'full':
      return {
        line: fill(d.s.full, { time: st.earliest ?? '—' }),
        sub: pluralPick(d.intl, st.estimate.ordersAhead, { zero: d.s.aheadZero, one: d.s.aheadOne, other: d.s.aheadOther }),
      };
    case 'closed':
      return { line: fill(d.s.closed, { day: st.nextDay, time: st.nextTime }).replace(/\s+\./, '.'), sub: st.laterToday ? d.s.preorder : null };
  }
}

export { addDays, toHHMM };
