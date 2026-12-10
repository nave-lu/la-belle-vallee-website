/**
 * _info: Stammdaten von La Belle Vallée – die eine Quelle für Name, Adresse, Telefon, Öffnungszeiten,
 * Impressum und JSON-LD. Jede Angabe als { value, confirmed, source }.
 * confirmed: false erscheint in der Vorschau als <mark data-open-point> und steht in OFFENE-PUNKTE.md.
 * Der Live-Build bricht ab, solange Impressumsangaben unbestätigt sind (src/lib/guards.ts).
 * Pflege: Nave (Code). Öffnungszeiten ändert der Kunde später im Admin; seine Änderungen liegen in
 * src/data/overrides/hours.json und haben Vorrang vor den Zeiten hier.
 * Recherche von Nave, Stand 08.12.2026 (BRIEFING.md, B1).
 */

export interface Fact<T> {
  value: T;
  confirmed: boolean;
  source: string;
  /** Offener Punkt: wer liefert, was ist zu klären (erscheint in OFFENE-PUNKTE.md) */
  open?: string;
}

const f = <T>(value: T, confirmed: boolean, source: string, open?: string): Fact<T> => ({ value, confirmed, source, open });

export type DayKey = 'mo' | 'tu' | 'we' | 'th' | 'fr' | 'sa' | 'su';
export const DAY_KEYS: DayKey[] = ['mo', 'tu', 'we', 'th', 'fr', 'sa', 'su'];

/** Ein Zeitfenster eines Tages. kitchenCloseMin: Küchenschluss in Minuten vor Ende des Fensters. */
export interface Window {
  from: string;
  to: string;
  kitchenCloseMin: number;
}

export type Week = Record<DayKey, Window[]>;

const lunch: Window = { from: '12:00', to: '14:00', kitchenCloseMin: 30 };
const dinner: Window = { from: '18:00', to: '23:00', kitchenCloseMin: 30 };

export const business = {
  name: f('La Belle Vallée', true, 'visitluxembourg.com, visit-eislek.lu'),
  alternateName: f(
    'Beim Vito',
    false,
    'editus.lu („La Belle Vallée - Beim Vito")',
    'Beim Kunden nachfragen: Wer ist Vito, darf der Name auf die Seite?',
  ),
  legalName: f(
    'La Belle Vallée Sàrl',
    false,
    'visitluxembourg.com (Fotocredit), Google Maps („Restaurant-Pizzeria La Belle Vallée Sàrl")',
    'Genaue Firmierung aus dem RCS-Auszug (lbr.lu)',
  ),
  legalForm: f('Sàrl', false, 'visitluxembourg.com, Google Maps', 'Rechtsform aus dem RCS-Auszug bestätigen'),
  street: f(
    '6, J.B. Zewenstrooss',
    false,
    'Google Maps, visitluxembourg („6, JB Zewenstrooss"), editus („6 J. B. Zewenstrooss"), yellow.lu („6, Rue j-b zewen")',
    'Adresse bestätigt, Schreibweise der Straße festlegen und überall gleich verwenden',
  ),
  postalCode: f('9454', true, 'alle Quellen'),
  locality: f('Fouhren', true, 'alle Quellen'),
  /** Ortsname auf Luxemburgisch (Texte, nicht Adresse) */
  localityLb: f('Furen', true, 'lod.lu'),
  municipality: f('Tandel', true, 'tandel.lu'),
  country: f('LU', true, '—'),
  phone: f(
    { display: '83 44 13', international: '+352 83 44 13', tel: '+352834413' },
    true,
    'visitluxembourg, Google Maps, tandel.lu',
  ),
  whatsapp: f<string | null>(null, false, '—', '[FEHLT — nicht erfinden] WhatsApp-Nummer, falls gewünscht'),
  email: f<string | null>(null, false, 'nirgends gefunden', '[FEHLT — nicht erfinden] E-Mail-Adresse für Impressum und Kontakt'),
  rcs: f('B164103', false, 'yellow.lu', 'RCS-Nummer beim Kunden nachfragen, mit lbr.lu abgleichen'),
  vat: f<string | null>(null, false, '—', '[FEHLT — nicht erfinden] MwSt-Nummer (LU…)'),
  businessPermit: f<string | null>(null, false, '—', '[FEHLT — nicht erfinden] Niederlassungsgenehmigung (Nummer)'),
  nace: f('56.101', false, 'yellow.lu', 'NACE-Code bestätigen'),
  managers: f(
    ['Dino Battista', 'Domenica Massaro'],
    false,
    'yellow.lu („Gérant administratif": Dino Battista; Domenica Massaro ohne Funktion), tandel.lu („Café Pizzeria Battista Vito")',
    'Verantwortliche Personen für das Impressum beim Kunden nachfragen',
  ),
  geo: f({ lat: 49.9114411, lng: 6.1946847, plusCode: 'W56V+HV Tandel' }, true, 'Google Maps'),
  hours: f<Week>(
    {
      mo: [lunch, dinner],
      tu: [],
      we: [lunch, dinner],
      th: [lunch, dinner],
      fr: [lunch, dinner],
      sa: [lunch, dinner],
      su: [lunch, dinner],
    },
    false,
    'visitluxembourg (Stand 12/2026), Google Maps',
    'Öffnungszeiten beim Kunden bestätigen, ebenso Küchenschluss und Betriebsferien',
  ),
  timezone: 'Europe/Luxembourg',
  paymentOnSite: f(['cash', 'card'] as const, true, 'visit-eislek.lu'),
  website: f<string | null>(null, true, 'keine eigene'),
  social: f<string[]>([], true, 'Suche 08.12.2026: keine gefunden'),
  /** URL des Google-Business-Profils; erst nach Bestätigung durch den Kunden in sameAs (Briefing H4) */
  googleProfile: f<string | null>(null, false, 'Google-Business-Profil (Name dort: „Restaurant-Pizzeria La Belle Vallée Sàrl")', 'Profil-URL vom Kunden bestätigen lassen, dann in sameAs'),
  /**
   * Google-Bewertung als kleines Siegel mit Link (Startseite, Fußzeile). Nie Bewertungstexte zitieren,
   * kein AggregateRating im JSON-LD (Standard 8). Die Zahl ändert sich: vor dem Livegang aktualisieren.
   */
  googleRating: f(
    { rating: 4.1, count: 145, asOf: '2026-12-08' },
    false,
    'Google Maps, Stand 08.12.2026 (Recherche Nave)',
    'Bewertung und Anzahl vor dem Livegang auf Google nachsehen und hier eintragen; Link auf das bestätigte Profil umstellen',
  ),
  portals: f(
    [
      'Google-Business-Profil („Restaurant-Pizzeria La Belle Vallée Sàrl", Website-Link auf Fremdseite slue.io)',
      'editus.lu („La Belle Vallée - Beim Vito")',
      'yellow.lu („Pizzeria-Restaurant la Belle Vallee", Adresse „6, Rue j-b zewen")',
      'visitluxembourg.com, visit-eislek.lu („Pizzeria-Restaurant La Belle Vallée")',
      'tandel.lu („Auberge de la Belle Vallée")',
    ],
    true,
    'jeweils',
  ),
  features: f(['restaurant', 'cafe', 'terrace', 'takeaway', 'dogsWelcome'] as const, true, 'visitluxembourg, visit-eislek'),
  delivery: f(false, false, 'wird nirgends erwähnt', 'Lieferung mit dem Kunden klären (Texte sagen: nur Abholung)'),
  priceRange: f<string | null>(null, false, 'Google-Nutzer: 20–30 € pro Person', 'priceRange erst mit echter Karte'),
  servesCuisine: ['Italian', 'Pizza'],
} as const;

export type Business = typeof business;

/** Alle Fakten mit confirmed: false (für OFFENE-PUNKTE.md und die Vorschau-Markierungen) */
export function unconfirmedFacts(): { key: string; fact: Fact<unknown> }[] {
  return Object.entries(business)
    .filter(([, v]) => typeof v === 'object' && v !== null && 'confirmed' in v && !(v as Fact<unknown>).confirmed)
    .map(([key, fact]) => ({ key, fact: fact as Fact<unknown> }));
}

/** Impressumsangaben, die für den Live-Build bestätigt und vorhanden sein müssen (Standard 11) */
export const IMPRINT_KEYS = ['legalName', 'legalForm', 'street', 'postalCode', 'locality', 'phone', 'email', 'rcs', 'vat', 'businessPermit', 'managers'] as const;
