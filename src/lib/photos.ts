/**
 * Foto-Plätze (Briefing F, Standard 6, 13.2). Jedes Foto hat einen Platz, den der Admin kennt.
 * Änderungen des Kunden (src/data/overrides/photos.json) haben Vorrang; hochgeladene Fotos liegen in
 * src/assets/upload/<sha>.<ext> und werden wie alle Bilder von Astro optimiert.
 *
 * Quellen bis zum Fotoshooting (Redesign 10.12.2026, Nachweise in src/assets/CREDITS.md):
 * - `client`: Fotos des Restaurants von visitluxembourg.com („© La Belle Vallée Sàrl"), Freigabe und volle
 *   Auflösung beim Kunden offen (OFFENE-PUNKTE.md)
 * - `stock`: freie Stockfotos ohne Personen (Unsplash-Lizenz), nur auf Plätzen, für die Briefing F Stock erlaubt;
 *   werden durch eigene Fotos ersetzt
 * Plätze ohne Datei bleiben leer: kein Ersatzbild, kein gezeichneter Platzhalter.
 */
import type { ImageMetadata } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import overrides from '@/data/overrides/photos.json';
import { rawText, stripOpenPoints } from '@/i18n';
import type { Lang } from '@/i18n/config';

const BUILT_IN = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });
const UPLOADS = import.meta.glob<{ default: ImageMetadata }>('/src/assets/upload/*.{jpg,jpeg,png,webp}', { eager: true });

/**
 * client: Foto des Restaurants (visitluxembourg, Freigabe offen); stock: Stockfoto; own: von Nave im Restaurant
 * aufgenommen; review: Foto eines Gastes aus den Google-Rezensionen, nur als Vorschau bis zum eigenen Foto
 */
export type PhotoSource = 'client' | 'stock' | 'own' | 'review';

export interface SlotDef {
  /** Datei in src/assets/photos/ oder null (Foto fehlt) */
  file: string | null;
  /** Alt-Text-Schlüssel in src/i18n */
  altKey: string;
  /** Herkunft der eingebauten Datei */
  source: PhotoSource | null;
  /** Briefing F erlaubt hier Stock bis zum echten Foto */
  stockAllowed: boolean;
  /** Wo der Platz vorkommt (Admin, OFFENE-PUNKTE.md) */
  where: string;
}

export const PHOTO_SLOTS = {
  'hero.pizza': {
    // freigestellte Pizza (Hintergrund und Tellerrand entfernt, WebP mit Transparenz) aus einem Foto, das Nave am
    // 10.12.2026 im Restaurant aufgenommen hat (Salami, Schinken, Champignons). Ein neues Foto für diesen Platz muss
    // ebenfalls freigestellt sein (Nave), sonst steht ein Rechteck auf dem Rot.
    file: 'pizza-salami-schinken-champignons-freigestellt.webp',
    altKey: 'home.hero.photoAlt',
    source: 'own',
    stockAllowed: true,
    where: 'Startseite, Hero; Bestellseite, Kopf; Seite 404 (überall freigestellt)',
  },
  'hero.ofen': {
    file: 'holzofen-pizza-margherita-feuer.jpg',
    altKey: 'home.hero.photoAlt',
    source: 'stock',
    stockAllowed: true,
    where: 'zurzeit auf keiner Seite; Vorlage für das Open-Graph-Bild',
  },
  'ofen.feuer': {
    // Ausschnitt aus dem Gaststuben-Foto des Kunden (visitluxembourg), bis zum Fotoshooting
    file: 'holzofen-schiefer-glut.jpg',
    altKey: 'home.oven.photoAlt',
    source: 'client',
    stockAllowed: true,
    where: 'zurzeit auf keiner Seite (der Ofen steht im großen Foto der Gaststube)',
  },
  'karte.pizza': {
    file: 'pizza-holzbrett-tomaten-rosmarin.jpg',
    altKey: 'menu.photoAlt',
    source: 'stock',
    stockAllowed: true,
    where: 'Startseite, Angebot Pizza',
  },
  'karte.teller': {
    // freigestellter Teller (Hintergrund entfernt, WebP mit Transparenz) aus dem Stockfoto `lasagne-teller.jpg`.
    // Ein neues Foto für diesen Platz muss ebenfalls freigestellt sein (Nave), sonst steht ein Rechteck auf dem Rot.
    file: 'lasagne-teller-freigestellt.webp',
    altKey: 'menu.plateAlt',
    source: 'stock',
    stockAllowed: true,
    where: 'Speisekarte und Tisch anfragen, Kopf (freigestellt)',
  },
  'angebot.pasta': {
    file: 'lasagne-teller.jpg',
    altKey: 'home.offer.pastaAlt',
    source: 'stock',
    stockAllowed: true,
    where: 'Startseite, Angebot Pasta',
  },
  'angebot.gaststube': {
    // Ausschnitt (Tische und Theke) aus dem Gaststuben-Foto des Kunden, bis zum Fotoshooting
    file: 'gaststube-tische-holzstuehle.jpg',
    altKey: 'home.offer.roomAlt',
    source: 'client',
    stockAllowed: false,
    where: 'Startseite, Angebot „In der Gaststube essen“',
  },
  'bar.wein': {
    file: 'bar-weinregal-primitivo.jpg',
    altKey: 'home.room.barAlt',
    source: 'client',
    stockAllowed: false,
    where: 'Startseite, Gaststube und Terrasse',
  },
  familie: {
    // NUR VORSCHAU: Foto eines Gastes aus den Google-Rezensionen (Pizzabäcker am Holzofen), Ausschnitt aus einem
    // Bildschirmfoto. Wird durch ein eigenes Foto ersetzt, bevor die Seite live geht (OFFENE-PUNKTE.md).
    file: 'pizzabaecker-holzofen-teig.jpg',
    altKey: 'home.family.photoAlt',
    source: 'review',
    stockAllowed: false,
    where: 'Startseite, Beim Vito',
  },
  'stuff.innen': {
    file: 'gaststube-naturstein-holzofen.jpg',
    altKey: 'home.room.insideAlt',
    source: 'client',
    stockAllowed: false,
    where: 'Startseite, großes Foto beim Holzofen',
  },
  terrass: { file: null, altKey: 'home.room.terraceAlt', source: null, stockAllowed: false, where: 'Startseite, Gaststube' },
  advent: { file: null, altKey: 'home.room.adventAlt', source: null, stockAllowed: false, where: 'Startseite, Gaststube (Advent)' },
  'bestellen.tuete': {
    file: 'pizza-margherita-pizzaschneider.jpg',
    altKey: 'order.photoAlt',
    source: 'stock',
    stockAllowed: true,
    where: 'zurzeit auf keiner Seite; Vorlage der freigestellten Pizza (hero.pizza)',
  },
} satisfies Record<string, SlotDef>;

export type PhotoSlot = keyof typeof PHOTO_SLOTS;

interface PhotoOverride {
  src?: string;
  alt?: Record<string, string>;
  hidden?: boolean;
}
const OVER = (overrides as { photos: Record<string, PhotoOverride> }).photos;

export interface ResolvedPhoto {
  slot: PhotoSlot;
  img: ImageMetadata;
  /** Pfad im Projekt (für die Unschärfe-Vorschau) */
  path: string;
  alt: string;
  /** Herkunft, solange kein Foto aus dem Admin da ist (Abzeichen in der Vorschau) */
  source: PhotoSource | null;
}

function byFile(glob: Record<string, { default: ImageMetadata }>, dir: string, file: string) {
  const key = `/src/assets/${dir}/${file}`;
  const mod = glob[key];
  return mod ? { img: mod.default, path: key } : null;
}

export function photo(slot: PhotoSlot, lang: Lang): ResolvedPhoto | null {
  const def: SlotDef = PHOTO_SLOTS[slot];
  const over = OVER[slot] ?? {};
  if (over.hidden) return null;
  const alt = stripOpenPoints(over.alt?.[lang] || rawText(lang, def.altKey) || '');
  if (over.src) {
    const hit = byFile(UPLOADS, 'upload', over.src.split('/').pop()!);
    if (hit) return { slot, ...hit, alt, source: null };
  }
  if (!def.file) return null;
  if (def.source === 'stock' && !def.stockAllowed) return null;
  const hit = byFile(BUILT_IN, 'photos', def.file);
  return hit ? { slot, ...hit, alt, source: def.source } : null;
}

/** Breiten für srcset (Standard 6): nie größer als das Original */
export const photoWidths = (img: ImageMetadata) => [
  ...[480, 768, 1080, 1440, 1920, 2400].filter((w) => w < img.width),
  img.width,
];

/** Farbiger Unschärfe-Platzhalter (Standard 6), beim Build berechnet */
const lqipCache = new Map<string, string>();
export async function lqip(path: string): Promise<string> {
  const hit = lqipCache.get(path);
  if (hit) return hit;
  const buf = await sharp(readFileSync(join(process.cwd(), path)))
    .resize(20)
    .webp({ quality: 40 })
    .toBuffer();
  const uri = `data:image/webp;base64,${buf.toString('base64')}`;
  lqipCache.set(path, uri);
  return uri;
}
