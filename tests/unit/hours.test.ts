import { describe, expect, it } from 'vitest';
import { nextOpening, slots, statusAt, windowsOn, zoned, type HoursData } from '../../src/lib/hours-core';

const w = (from: string, to: string) => ({ from, to, kitchenCloseMin: 30 });
const data: HoursData = {
  tz: 'Europe/Luxembourg',
  week: {
    mo: [w('12:00', '14:00'), w('18:00', '23:00')],
    tu: [],
    we: [w('12:00', '14:00'), w('18:00', '23:00')],
    th: [w('12:00', '14:00'), w('18:00', '23:00')],
    fr: [w('12:00', '14:00'), w('18:00', '23:00')],
    sa: [w('12:00', '14:00'), w('18:00', '23:00')],
    su: [w('12:00', '14:00'), w('18:00', '23:00')],
  },
  special: [{ from: '2026-12-24', to: '2026-12-26', closed: true, text: { de: 'Weihnachten geschlossen.' } }],
};
// 2026-12-09 ist ein Mittwoch; Luxemburg im Winter = UTC+1
const at = (isoLocal: string) => new Date(`${isoLocal}:00+01:00`);

describe('Öffnungszeiten', () => {
  it('rechnet in Luxemburger Zeit', () => {
    expect(zoned(at('2026-12-09T12:30'), data.tz)).toMatchObject({ iso: '2026-12-09', dow: 3, minutes: 750 });
  });
  it('geöffnet mittags', () => {
    expect(statusAt(at('2026-12-09T12:30'), data)).toMatchObject({ kind: 'open', until: '14:00' });
  });
  it('zwischen Mittag und Abend: „heute ab 18:00“', () => {
    expect(statusAt(at('2026-12-09T15:00'), data)).toMatchObject({ kind: 'later', at: '18:00' });
  });
  it('Dienstag ist Ruhetag, nächste Öffnung Mittwoch 12:00', () => {
    const s = statusAt(at('2026-12-08T13:00'), data);
    expect(s.kind).toBe('restDay');
    if (s.kind === 'restDay') expect(s.next).toMatchObject({ iso: '2026-12-09', at: '12:00', daysAhead: 1 });
  });
  it('nach Schluss am Montag: wieder Mittwoch', () => {
    const s = statusAt(at('2026-12-07T23:30'), data);
    expect(s.kind).toBe('closed');
    if (s.kind === 'closed') expect(s.next?.iso).toBe('2026-12-09');
  });
  it('Sondertage haben Vorrang', () => {
    expect(windowsOn('2026-12-25', data).windows).toEqual([]);
    expect(statusAt(at('2026-12-25T13:00'), data).kind).toBe('special');
    expect(nextOpening('2026-12-24', 0, data)?.iso).toBe('2026-12-27');
  });
  it('Tischzeiten: 15-Minuten-Raster, letzte Zeit 45 Minuten vor Schluss', () => {
    const t = slots(data.week.we, 15, 45);
    expect(t[0]).toBe('12:00');
    expect(t).toContain('13:15');
    expect(t).not.toContain('13:30');
    expect(t.at(-1)).toBe('22:15');
  });
});
