/**
 * Strukturierte Daten (Briefing H4, Standard 8). Alle Angaben aus der einen Datenquelle,
 * übereinstimmend mit dem, was auf der Seite steht. Kein AggregateRating, kein Review.
 */
import { business } from '@/data/business';
import { LANG_META, path, type Lang, type PageKey } from '@/i18n/config';
import { stripOpenPoints, t } from '@/i18n';
import { abs, isLive } from './env';
import { hoursData } from './hours';
import { groupWeek, type DayKey } from './hours-core';
import { categories, description, name, priceOf } from './menu';

const DAY_URI: Record<DayKey, string> = {
  mo: 'https://schema.org/Monday',
  tu: 'https://schema.org/Tuesday',
  we: 'https://schema.org/Wednesday',
  th: 'https://schema.org/Thursday',
  fr: 'https://schema.org/Friday',
  sa: 'https://schema.org/Saturday',
  su: 'https://schema.org/Sunday',
};

export const RESTAURANT_ID = abs('/#restaurant');

export function openingHoursSpecification(fromIso: string) {
  const spec: Record<string, unknown>[] = [];
  for (const g of groupWeek(hoursData.week)) {
    for (const w of g.windows) {
      spec.push({ '@type': 'OpeningHoursSpecification', dayOfWeek: g.days.map((d) => DAY_URI[d]), opens: w.from, closes: w.to });
    }
  }
  // Sondertage mit validFrom/validThrough; geschlossen = opens/closes 00:00 (Standard 8)
  for (const s of hoursData.special.filter((x) => (x.to || x.from) >= fromIso)) {
    const base = { '@type': 'OpeningHoursSpecification', validFrom: s.from, validThrough: s.to || s.from };
    if (s.closed || !s.windows?.length) spec.push({ ...base, opens: '00:00', closes: '00:00' });
    else for (const w of s.windows) spec.push({ ...base, opens: w.from, closes: w.to });
  }
  return spec;
}

export function restaurant(lang: Lang, fromIso: string) {
  const b = business;
  const node: Record<string, unknown> = {
    '@type': 'Restaurant',
    '@id': RESTAURANT_ID,
    name: b.name.value,
    url: abs(path(lang, 'home')),
    image: abs('/og/og-default.jpg'),
    telephone: b.phone.value.international,
    address: {
      '@type': 'PostalAddress',
      streetAddress: b.street.value,
      postalCode: b.postalCode.value,
      addressLocality: b.locality.value,
      addressCountry: b.country.value,
    },
    geo: { '@type': 'GeoCoordinates', latitude: b.geo.value.lat, longitude: b.geo.value.lng },
    servesCuisine: [...b.servesCuisine],
    acceptsReservations: true,
    paymentAccepted: 'Cash, Credit Card',
    hasMenu: abs(path(lang, 'menu')),
    openingHoursSpecification: openingHoursSpecification(fromIso),
  };
  if (!isLive || b.alternateName.confirmed) node.alternateName = b.alternateName.value;
  if (b.priceRange.value && b.priceRange.confirmed) node.priceRange = b.priceRange.value;
  if (b.email.value) node.email = b.email.value;
  if (b.googleProfile.value && b.googleProfile.confirmed) node.sameAs = [b.googleProfile.value];
  return node;
}

export function menu(lang: Lang) {
  return {
    '@type': 'Menu',
    '@id': abs(path(lang, 'menu')) + '#menu',
    name: stripOpenPoints(t(lang, 'menu.h1')),
    inLanguage: lang,
    hasMenuSection: categories.map((c) => ({
      '@type': 'MenuSection',
      name: c.name[lang],
      hasMenuItem: c.dishes.map((d) => {
        const p = priceOf(d);
        const item: Record<string, unknown> = { '@type': 'MenuItem', name: name(d, lang) };
        const desc = description(d, lang);
        if (desc) item.description = desc;
        if (p.value != null) item.offers = { '@type': 'Offer', price: p.value.toFixed(2), priceCurrency: 'EUR' };
        const diets = [];
        if (d.features.includes('vegetarian')) diets.push('https://schema.org/VegetarianDiet');
        if (d.features.includes('vegan')) diets.push('https://schema.org/VeganDiet');
        if (diets.length) item.suitableForDiet = diets;
        return item;
      }),
    })),
  };
}

export function faqPage(lang: Lang, items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    inLanguage: LANG_META[lang].html,
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}

export function breadcrumbs(trail: { name: string; href: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href) })),
  };
}

export function graph(nodes: Record<string, unknown>[]) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}

export type { PageKey };
