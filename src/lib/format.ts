/**
 * Zahlen, Beträge, Datum über Intl mit Zeitzone Europe/Luxembourg (Standard 7).
 * FR „15,00 €“ mit schmalem geschütztem Leerzeichen, DE/LB „15,00 €“, EN „€15.00“.
 */
import { intlLocale, type Lang } from '@/i18n/config';
import { business } from '@/data/business';

const cache = new Map<string, Intl.NumberFormat>();

export function price(lang: Lang, value: number): string {
  const key = `p:${lang}`;
  let f = cache.get(key);
  if (!f) {
    f = new Intl.NumberFormat(intlLocale(lang), { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 });
    cache.set(key, f);
  }
  return f.format(value);
}

export function longDate(lang: Lang, iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(intlLocale(lang), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, d, 12)),
  );
}

/** Telefonnummer ohne Umbruch in der Mitte */
export const phoneDisplay = business.phone.value.display.replace(/ /g, ' ');
export const phoneIntl = business.phone.value.international.replace(/ /g, ' ');
export const telHref = `tel:${business.phone.value.tel}`;
