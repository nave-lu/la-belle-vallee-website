/**
 * Projektmodul „Speisekarte“ (src/data/menu.json, Briefing I3) – die eine Quelle für Speisekarte,
 * Startseite (Hausspezialitäten), Bestellseite und JSON-LD.
 * Beispieldaten (example: true) erscheinen nur in der Vorschau, nie im Live-Build und nie im JSON-LD des Live-Builds.
 */
import data from '@/data/menu.json';
import { isLive } from './env';
import type { Lang } from '@/i18n/config';

export interface Category {
  id: string;
  oven: boolean;
  ovenConfirmed: boolean;
  name: Record<string, string>;
}

export interface Dish {
  id: string;
  category: string;
  name: Record<string, string>;
  description: Record<string, string> | null;
  price: number | null;
  demoPrice?: number;
  variants: { name: Record<string, string>; price: number }[];
  /** Ziffern 1–14 der EU-Allergene; [] = keines der 14; null = fehlt noch */
  allergens: number[] | null;
  features: ('vegetarian' | 'vegan' | 'spicy' | 'houseSpecial')[];
  /** null = Standard der Kategorie */
  oven: boolean | null;
  orderable: boolean;
  /** YYYY-MM-DD: nur an diesem Tag ausverkauft */
  soldOutDate: string | null;
  photo: string | null;
  hidden: boolean;
  example?: boolean;
  exampleNote?: string;
}

const CATS = data.categories as Category[];
const ALL = data.dishes as unknown as Dish[];

/** Gerichte, die auf dieser Website erscheinen (Live: ohne Beispieldaten, ohne ausgeblendete) */
export const dishes: Dish[] = ALL.filter((d) => !d.hidden && !(isLive && d.example));

export const categories: (Category & { dishes: Dish[] })[] = CATS.map((c) => ({
  ...c,
  dishes: dishes.filter((d) => d.category === c.id),
})).filter((c) => c.dishes.length > 0);

export const hasExampleData = dishes.some((d) => d.example);

export function categoryOf(d: Dish): Category {
  return CATS.find((c) => c.id === d.category)!;
}

/** Preis für die Anzeige: echter Preis, in der Vorschau sonst der Demo-Preis */
export function priceOf(d: Dish): { value: number | null; example: boolean } {
  if (d.price != null) return { value: d.price, example: false };
  if (!isLive && d.demoPrice != null) return { value: d.demoPrice, example: true };
  return { value: null, example: false };
}

/** Kommt in den Ofen? Bestimmt die Ofenlast im Ofenplan */
export function isOvenLoad(d: Dish): boolean {
  return d.oven ?? categoryOf(d).oven;
}

export function soldOutOn(d: Dish, iso: string): boolean {
  return d.soldOutDate === iso;
}

export function name(d: Dish, lang: Lang): string {
  return d.name[lang] || d.name.de;
}

export function description(d: Dish, lang: Lang): string | null {
  return d.description ? d.description[lang] || d.description.de || null : null;
}

/** Startseite Sektion 4: höchstens 6 Hausspezialitäten */
export const houseSpecials: Dish[] = dishes.filter((d) => d.features.includes('houseSpecial')).slice(0, 6);

export const ALLERGEN_KEYS = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9', 'a10', 'a11', 'a12', 'a13', 'a14'] as const;
