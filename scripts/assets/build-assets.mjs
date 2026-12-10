#!/usr/bin/env node
/**
 * Erzeugt Favicons und Open-Graph-Bilder aus dem Hero-Foto.
 *
 *   node scripts/assets/build-assets.mjs
 *
 * Gestaltung wie die Website („Klassisch“, dritte Runde 10.12.2026): das Foto über die ganze Fläche, links ein
 * dunkler Verlauf, darauf Wortmarke in Bodoni Moda und Überschrift in Schibsted Grotesk, weiß.
 * Quelle des Fotos: src/assets/photos/holzofen-pizza-margherita-feuer.jpg (Stockfoto, siehe src/assets/CREDITS.md).
 * Kommt das echte Foto des Kunden, Datei tauschen und das Skript erneut laufen lassen.
 *
 * Text wird über scripts/assets/text-paths.py als Pfad gesetzt (keine installierten Schriften nötig).
 * Die Ausgabe ist eingecheckt; das Skript läuft nur, wenn sich Foto oder Texte ändern.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const PUBLIC = join(ROOT, 'public');
const HERO = join(ROOT, 'src/assets/photos/holzofen-pizza-margherita-feuer.jpg');
mkdirSync(join(PUBLIC, 'og'), { recursive: true });

const C = {
  nacht: '#191817',
  rot: '#A82418',
  weiss: '#FFFFFF',
  hell: '#E9E6E2',
};

/* Text als Pfad */
function textPaths(jobs) {
  const out = execFileSync('python3', [join(ROOT, 'scripts/assets/text-paths.py')], { cwd: ROOT, input: JSON.stringify(jobs) });
  return JSON.parse(out.toString());
}

const OG_TEXT = {
  lb: ['Pizza aus dem', 'Holzuewen,', 'zu Furen.'],
  de: ['Pizza aus dem', 'Holzofen,', 'in Fouhren.'],
  fr: ['Pizza au', 'feu de bois,', 'à Fouhren.'],
  en: ['Pizza from the', 'wood-fired oven,', 'in Fouhren.'],
};


async function main() {
  const jobs = [
    { id: 'mark', text: 'La Belle Vallée', font: 'bodoni', wght: 600, opsz: 96, size: 100 },
    { id: 'B', text: 'B', font: 'bodoni', wght: 600, opsz: 96, size: 100 },
    { id: 'place', text: 'Pizzeria in Fouhren, Luxembourg', font: 'schibsted', wght: 500, size: 100 },
  ];
  for (const [lang, lines] of Object.entries(OG_TEXT)) lines.forEach((t, i) => jobs.push({ id: `${lang}-${i}`, text: t, font: 'schibsted', wght: 700, size: 100 }));
  const tp = textPaths(jobs);
  const placed = (id, x, baseline, size, fill) => `<path transform="translate(${x} ${baseline}) scale(${size / 100})" d="${tp[id].d}" fill="${fill}"/>`;

  /* Favicon: Initiale der Wortmarke weiß auf Tomatenrot, kein erfundenes Bildzeichen */
  const B = tp.B;
  const favSvg = (size, radius) => {
    const s = (size * 0.74) / 100;
    const gx = (size - B.width * s) / 2;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${C.rot}"/><path transform="translate(${gx.toFixed(2)} ${(size * 0.79).toFixed(2)}) scale(${s.toFixed(4)})" d="${B.d}" fill="${C.weiss}"/></svg>`;
  };
  writeFileSync(join(PUBLIC, 'favicon.svg'), favSvg(64, 14));
  await sharp(Buffer.from(favSvg(48, 10))).png().toFile(join(PUBLIC, 'favicon-48.png'));
  await sharp(Buffer.from(favSvg(180, 0))).png().toFile(join(PUBLIC, 'apple-touch-icon.png'));
  await sharp(Buffer.from(favSvg(32, 7))).resize(32, 32).toFormat('png').toFile(join(PUBLIC, 'favicon-32.png'));
  console.log('Favicons');

  /* Open Graph 1200×630: das Foto über die ganze Fläche, links dunkel verlaufend, darauf Wortmarke und Satz */
  const photo = await sharp(HERO).resize(2400, 1260, { fit: 'cover', position: 'centre' }).jpeg({ quality: 88 }).toBuffer();
  const photoData = `data:image/jpeg;base64,${photo.toString('base64')}`;
  const ogBase = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.nacht}" stop-opacity=".86"/>
      <stop offset=".38" stop-color="${C.nacht}" stop-opacity=".66"/>
      <stop offset=".66" stop-color="${C.nacht}" stop-opacity=".1"/>
      <stop offset=".8" stop-color="${C.nacht}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <image x="0" y="0" width="1200" height="630" xlink:href="${photoData}" preserveAspectRatio="xMidYMid slice"/>
  <rect width="1200" height="630" fill="url(#shade)"/>
  ${inner}
  </svg>`;

  // Standardbild: Wortmarke
  {
    const inner = `${placed('mark', 72, 318, 76, C.weiss)}${placed('place', 76, 384, 26, C.hell)}`;
    await sharp(Buffer.from(ogBase(inner))).jpeg({ quality: 86, mozjpeg: true }).toFile(join(PUBLIC, 'og/og-default.jpg'));
  }
  for (const [lang, lines] of Object.entries(OG_TEXT)) {
    const widest = Math.max(...lines.map((_, i) => tp[`${lang}-${i}`].width));
    const size = Math.min(72, Math.floor((540 / widest) * 100));
    const lh = size * 1.06;
    const top = 210 + size * 0.75;
    let inner = placed('mark', 72, 120, 36, C.weiss);
    lines.forEach((_, i) => (inner += placed(`${lang}-${i}`, 70, top + i * lh, size, C.weiss)));
    inner += placed('place', 72, 562, 24, C.hell);
    await sharp(Buffer.from(ogBase(inner))).jpeg({ quality: 86, mozjpeg: true }).toFile(join(PUBLIC, `og/og-${lang}.jpg`));
  }
  console.log('Open-Graph-Bilder');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
