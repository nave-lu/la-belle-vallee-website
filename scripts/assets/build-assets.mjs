#!/usr/bin/env node
/**
 * Erzeugt Favicons und Open-Graph-Bilder aus dem Hero-Foto.
 *
 *   node scripts/assets/build-assets.mjs
 *
 * Gestaltung wie die Website („Gaststube aus Stein und Holz“, Redesign 10.12.2026): Kalkputz als Grund,
 * das Foto im Rundbogen wie in der Wandnische, Wortmarke in Bodoni Moda, Überschrift in Schibsted Grotesk.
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
  putz: '#F5F0E8',
  stein: '#E9E1D3',
  schiefer: '#2A2724',
  russ: '#1B1512',
  teig: '#5E4E42',
  glut: '#E8703A',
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

/* Rundbogen: oben Halbkreis, unten gerade (wie die Fotos auf der Website) */
const archPath = (x, y, w, h) => `M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h} Z`;

async function main() {
  const jobs = [
    { id: 'mark', text: 'La Belle Vallée', font: 'bodoni', wght: 600, opsz: 96, size: 100 },
    { id: 'B', text: 'B', font: 'bodoni', wght: 600, opsz: 96, size: 100 },
    { id: 'place', text: 'Pizzeria in Fouhren, Luxembourg', font: 'schibsted', wght: 500, size: 100 },
  ];
  for (const [lang, lines] of Object.entries(OG_TEXT)) lines.forEach((t, i) => jobs.push({ id: `${lang}-${i}`, text: t, font: 'schibsted', wght: 700, size: 100 }));
  const tp = textPaths(jobs);
  const placed = (id, x, baseline, size, fill) => `<path transform="translate(${x} ${baseline}) scale(${size / 100})" d="${tp[id].d}" fill="${fill}"/>`;

  /* Favicon: Initiale der Wortmarke in Glut auf Schiefer (der Ofen), kein erfundenes Bildzeichen */
  const B = tp.B;
  const favSvg = (size, radius) => {
    const s = (size * 0.74) / 100;
    const gx = (size - B.width * s) / 2;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${C.schiefer}"/><path transform="translate(${gx.toFixed(2)} ${(size * 0.79).toFixed(2)}) scale(${s.toFixed(4)})" d="${B.d}" fill="${C.glut}"/></svg>`;
  };
  writeFileSync(join(PUBLIC, 'favicon.svg'), favSvg(64, 14));
  await sharp(Buffer.from(favSvg(48, 10))).png().toFile(join(PUBLIC, 'favicon-48.png'));
  await sharp(Buffer.from(favSvg(180, 0))).png().toFile(join(PUBLIC, 'apple-touch-icon.png'));
  await sharp(Buffer.from(favSvg(32, 7))).resize(32, 32).toFormat('png').toFile(join(PUBLIC, 'favicon-32.png'));
  console.log('Favicons');

  /* Open Graph 1200×630: Putz, rechts das Foto im Bogen vor einer Steinnische, links Wortmarke und Satz */
  const AW = 440;
  const AH = 560;
  const AX = 1200 - 72 - AW;
  const AY = 630 - AH;
  const photo = await sharp(HERO).resize(AW * 2, AH * 2, { fit: 'cover', position: 'centre' }).jpeg({ quality: 88 }).toBuffer();
  const photoData = `data:image/jpeg;base64,${photo.toString('base64')}`;
  const ogBase = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="wash" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(80 -40) scale(900 620)"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <clipPath id="arch"><path d="${archPath(AX, AY, AW, AH)}"/></clipPath>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1 0"/></filter>
  </defs>
  <rect width="1200" height="630" fill="${C.putz}"/>
  <rect width="1200" height="630" fill="url(#wash)"/>
  <path d="${archPath(AX - 20, AY - 20, AW + 40, AH + 20)}" fill="${C.stein}"/>
  <image x="${AX}" y="${AY}" width="${AW}" height="${AH}" xlink:href="${photoData}" clip-path="url(#arch)" preserveAspectRatio="xMidYMid slice"/>
  ${inner}
  <rect width="1200" height="630" filter="url(#grain)" opacity=".05" style="mix-blend-mode:multiply"/>
  </svg>`;

  // Standardbild: Wortmarke
  {
    const inner = `${placed('mark', 72, 318, 76, C.russ)}${placed('place', 76, 384, 26, C.teig)}`;
    await sharp(Buffer.from(ogBase(inner))).jpeg({ quality: 86, mozjpeg: true }).toFile(join(PUBLIC, 'og/og-default.jpg'));
  }
  for (const [lang, lines] of Object.entries(OG_TEXT)) {
    const widest = Math.max(...lines.map((_, i) => tp[`${lang}-${i}`].width));
    const size = Math.min(76, Math.floor((560 / widest) * 100));
    const lh = size * 1.04;
    const top = 210 + size * 0.75;
    let inner = placed('mark', 72, 120, 36, C.russ);
    lines.forEach((_, i) => (inner += placed(`${lang}-${i}`, 70, top + i * lh, size, C.russ)));
    inner += placed('place', 72, 562, 24, C.teig);
    await sharp(Buffer.from(ogBase(inner))).jpeg({ quality: 86, mozjpeg: true }).toFile(join(PUBLIC, `og/og-${lang}.jpg`));
  }
  console.log('Open-Graph-Bilder');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
