/**
 * Foto-Plätze (Briefing F, Standard 6, 13.2). Jedes Foto hat einen Platz, den der Admin kennt.
 * Änderungen des Kunden (src/data/overrides/photos.json) haben Vorrang; hochgeladene Fotos liegen in
 * src/assets/upload/<sha>.<ext> und werden wie alle Bilder von Astro optimiert.
 *
 * Solange keine echten Fotos da sind, zeigen die Plätze gezeichnete Platzhalter aus scripts/assets/
 * (kein Stock: Die Bildquellen waren in dieser Runde nicht erreichbar). In der Vorschau tragen sie ein Abzeichen.
 * Live erscheinen Platzhalter nur auf Plätzen, für die das Briefing Stock erlaubt; die übrigen bleiben leer.
 */
import type { ImageMetadata } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import overrides from '@/data/overrides/photos.json';
import { isLive } from './env';
import { rawText, stripOpenPoints } from '@/i18n';
import type { Lang } from '@/i18n/config';

const BUILT_IN = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });
const UPLOADS = import.meta.glob<{ default: ImageMetadata }>('/src/assets/upload/*.{jpg,jpeg,png,webp}', { eager: true });

export interface SlotDef {
  /** Datei in src/assets/photos/ (Platzhalter) oder null */
  file: string | null;
  /** Alt-Text-Schlüssel in src/i18n */
  altKey: string;
  /** Datei ist ein gezeichneter Platzhalter */
  placeholder: boolean;
  /** Briefing F erlaubt hier Stock bis zum echten Foto */
  stockAllowed: boolean;
  /** Wo der Platz vorkommt (Admin, OFFENE-PUNKTE.md) */
  where: string;
}

export const PHOTO_SLOTS = {
  'hero.ofen': {
    file: 'platzhalter-holzofen-glut-schieber.jpg',
    altKey: 'home.hero.photoAlt',
    placeholder: true,
    stockAllowed: true,
    where: 'Startseite, Hero',
  },
  'ofen.feuer': {
    file: 'platzhalter-holzofen-glut-ziegel.jpg',
    altKey: 'home.oven.photoAlt',
    placeholder: true,
    stockAllowed: true,
    where: 'Startseite, Holzofen',
  },
  'karte.pizza': {
    file: 'platzhalter-pizza-holzbrett.jpg',
    altKey: 'menu.photoAlt',
    placeholder: true,
    stockAllowed: true,
    where: 'Speisekarte, Kopf',
  },
  familie: { file: null, altKey: 'home.family.photoAlt', placeholder: false, stockAllowed: false, where: 'Startseite, Beim Vito' },
  'stuff.innen': {
    file: 'platzhalter-gaststube-abend.jpg',
    altKey: 'home.room.insideAlt',
    placeholder: true,
    stockAllowed: false,
    where: 'Startseite, Gaststube',
  },
  terrass: {
    file: 'platzhalter-terrasse.jpg',
    altKey: 'home.room.terraceAlt',
    placeholder: true,
    stockAllowed: false,
    where: 'Startseite, Gaststube',
  },
  advent: {
    file: 'platzhalter-gaststube-advent.jpg',
    altKey: 'home.room.adventAlt',
    placeholder: true,
    stockAllowed: false,
    where: 'Startseite, Gaststube (Advent)',
  },
  'bestellen.tuete': {
    file: 'platzhalter-pizzakarton-theke.jpg',
    altKey: 'order.photoAlt',
    placeholder: true,
    stockAllowed: true,
    where: 'Bestellseite, Kopf',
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
  placeholder: boolean;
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
    if (hit) return { slot, ...hit, alt, placeholder: false };
  }
  if (!def.file) return null;
  if (def.placeholder && isLive && !def.stockAllowed) return null;
  const hit = byFile(BUILT_IN, 'photos', def.file);
  return hit ? { slot, ...hit, alt, placeholder: def.placeholder } : null;
}

/** Breiten für srcset (Standard 6): nie größer als das Original */
export const photoWidths = (img: ImageMetadata) => [480, 768, 1080, 1440, 1920, 2400].filter((w) => w <= img.width);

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
