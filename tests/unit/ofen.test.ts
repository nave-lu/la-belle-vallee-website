import { describe, expect, it } from 'vitest';
import { estimateQueue, isLate, minutesUntilOven, round5, type OvenSettings, type QueueOrder } from '../../src/lib/ofen';

const s: OvenSettings = { pizzasPerBatch: 6, minutesPerBatch: 5, prepMinutes: 5, bufferMinutes: 5, maxWaitMinutes: 60 };
const order = (pizzas: number, i = 0): QueueOrder => ({ id: `o${i}`, pizzas, createdAt: i, status: 'waiting' });

describe('estimateQueue (Briefing C9)', () => {
  it('leere Schlange: nur Vorbereitung und Puffer', () => {
    const e = estimateQueue([], s);
    expect(e.batchesAhead).toBe(0);
    expect(e.waitMinutes).toBe(10);
    expect(e.range).toEqual([10, 15]);
    expect(e.full).toBe(false);
  });

  it('eine Bestellung mit 2 Pizzen: ein Ofengang', () => {
    const e = estimateQueue([order(2)], s);
    expect(e.ordersAhead).toBe(1);
    expect(e.pizzasAhead).toBe(2);
    expect(e.batchesAhead).toBe(1);
    expect(e.range).toEqual([15, 20]);
  });

  it('genau volle Ofengänge werden nicht aufgerundet', () => {
    const e = estimateQueue([order(6, 1), order(6, 2)], s);
    expect(e.batchesAhead).toBe(2);
    expect(e.waitMinutes).toBe(20);
  });

  it('eine Pizza mehr als volle Ofengänge braucht einen Ofengang mehr', () => {
    expect(estimateQueue([order(13)], s).batchesAhead).toBe(3);
  });

  it('Beispiel aus dem Admin: 10 Pizzen vor dir, 6 pro Ofengang, 5 Minuten', () => {
    const noExtra = { ...s, prepMinutes: 0, bufferMinutes: 5 };
    expect(estimateQueue([order(10)], noExtra).range).toEqual([15, 20]);
  });

  it('Grenze zur maximalen Wartezeit: genau gleich ist nicht voll, darüber voll', () => {
    // 10 Ofengänge × 5 + 10 = 60
    expect(estimateQueue([order(60)], s).full).toBe(false);
    // 11 Ofengänge × 5 + 10 = 65
    expect(estimateQueue([order(61)], s).full).toBe(true);
  });

  it('Position in der Schlange: nur Bestellungen davor zählen', () => {
    const q = [order(4, 1), order(4, 2), order(4, 3)];
    expect(estimateQueue(q, s, 1).pizzasAhead).toBe(4);
    expect(minutesUntilOven(q, s, 2)).toBe(10);
  });

  it('Bestellung über ihrer Schätzung wird erkannt', () => {
    const readyAt = 1_000_000;
    expect(isLate(readyAt, readyAt - 1)).toBe(false);
    expect(isLate(readyAt, readyAt + 60_000)).toBe(true);
  });

  it('Spannen sind immer auf 5 Minuten gerundet und nie minutengenau', () => {
    for (let p = 0; p < 40; p++) {
      const { range } = estimateQueue([order(p)], { ...s, prepMinutes: 3, bufferMinutes: 4, minutesPerBatch: 7 });
      expect(range[0] % 5).toBe(0);
      expect(range[1] % 5).toBe(0);
      expect(range[1]).toBeGreaterThan(range[0]);
    }
    expect(round5(2)).toBe(5);
  });
});
