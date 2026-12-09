#!/usr/bin/env node
/**
 * Erzeugt die gezeichneten Platzhalter-Bilder, Favicons und Open-Graph-Bilder.
 *
 *   node scripts/assets/build-assets.mjs
 *
 * Warum gezeichnet statt Stock: In dieser Runde waren die Bildquellen (Unsplash, Pexels) aus der
 * Bauumgebung nicht erreichbar. Die Platzhalter sind als solche erkennbar (Illustration, in der Vorschau
 * mit Abzeichen) und werden durch die Fotos des Kunden ersetzt – siehe src/assets/CREDITS.md und
 * OFFENE-PUNKTE.md. Alle Motive folgen der Lichtstimmung aus Briefing F: abends, warm, Licht von unten.
 *
 * Text wird über scripts/assets/text-paths.py als Pfad gesetzt (keine installierten Schriften nötig).
 * Die Ausgabe ist eingecheckt; das Skript läuft nur, wenn sich Motive oder Texte ändern.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const PHOTOS = join(ROOT, 'src/assets/photos');
const PUBLIC = join(ROOT, 'public');
mkdirSync(PHOTOS, { recursive: true });
mkdirSync(join(PUBLIC, 'og'), { recursive: true });

const C = {
  russ: '#1B1512',
  russ2: '#241B16',
  rauch: '#2E221B',
  ziegel: '#5A2E1C',
  glut: '#E8703A',
  glutHell: '#F07E48',
  mehl: '#F1E7DA',
  asche: '#C9B8A6',
};

/* Zufall mit festem Startwert: jedes Bild sieht bei jedem Lauf gleich aus */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const lerp = (a, b, t) => a + (b - a) * t;
function mix(c1, c2, t) {
  const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [a, b] = [p(c1), p(c2)];
  return '#' + a.map((v, i) => Math.round(lerp(v, b[i], t)).toString(16).padStart(2, '0')).join('');
}

const grainDefs = (id = 'grain', freq = 0.8) =>
  `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>`;
const grainRect = (w, h, op = 0.1, id = 'grain') =>
  `<rect width="${w}" height="${h}" filter="url(#${id})" opacity="${op}" style="mix-blend-mode:overlay"/>`;
const blur = (id, sd) => `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${sd}"/></filter>`;

function svg(w, h, defs, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${defs}</defs>${body}</svg>`;
}

/* Ziegelwand: Reihen mit Versatz, Farbe nach Abstand zur Lichtquelle */
function bricks(r, { w, h, bw = 180, bh = 66, gap = 8, light = [w / 2, h], reach = h, dark = '#2a1810', lit = '#7a3e22' }) {
  let out = '';
  for (let row = 0, y = -bh / 2; y < h; row++, y += bh + gap) {
    const off = row % 2 ? -bw / 2 : 0;
    for (let x = off - gap; x < w; x += bw + gap) {
      const cx = x + bw / 2;
      const cy = y + bh / 2;
      const d = Math.hypot(cx - light[0], cy - light[1]) / reach;
      const t = Math.max(0, Math.min(1, 1 - d)) ** 1.6;
      const col = mix(dark, lit, Math.min(1, t + (r() - 0.5) * 0.18));
      out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${bh}" rx="6" fill="${col}"/>`;
    }
  }
  return out;
}

/* Glutstücke: kleine leuchtende Flecken */
function embers(r, n, { x0, x1, y0, y1, rMin = 4, rMax = 14, colors = ['#FFB25E', '#F07E48', '#E8703A', '#FFD08A'] }) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, r());
    const y = lerp(y0, y1, r() ** 0.7);
    const rad = lerp(rMin, rMax, r());
    out += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(rad * 1.4).toFixed(1)}" ry="${rad.toFixed(1)}" fill="${colors[Math.floor(r() * colors.length)]}" opacity="${lerp(0.55, 1, r()).toFixed(2)}"/>`;
  }
  return out;
}

/* Flamme als Tropfenform */
function flame(x, y, w, h, lean = 0) {
  return `M${x - w / 2} ${y} C${x - w / 2} ${y - h * 0.45} ${x - w * 0.1 + lean * 0.4} ${y - h * 0.65} ${x + lean} ${y - h} C${x + w * 0.2 + lean * 0.5} ${y - h * 0.6} ${x + w / 2} ${y - h * 0.4} ${x + w / 2} ${y} Z`;
}

/* Pizza in Aufsicht (rx = ry) oder leicht perspektivisch (ry < rx) */
function pizza(r, cx, cy, rx, ry, { basil = 7, cheese = 11 } = {}) {
  const k = ry / rx;
  let out = `<ellipse cx="${cx}" cy="${cy + rx * 0.03}" rx="${rx * 1.02}" ry="${ry * 1.02}" fill="#000" opacity=".35" filter="url(#soft)"/>`;
  out += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#D69C5C"/>`;
  out += `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.96}" ry="${ry * 0.96}" fill="#E2AD6B"/>`;
  // Leopardenmuster am Rand (Holzofen)
  for (let i = 0; i < 46; i++) {
    const a = r() * Math.PI * 2;
    const rr = lerp(0.88, 0.99, r());
    const s = lerp(0.012, 0.034, r()) * rx;
    out += `<ellipse cx="${(cx + Math.cos(a) * rx * rr).toFixed(1)}" cy="${(cy + Math.sin(a) * ry * rr).toFixed(1)}" rx="${s.toFixed(1)}" ry="${(s * k * 0.9).toFixed(1)}" fill="${r() > 0.4 ? '#4a2414' : '#7a3a1c'}" opacity="${lerp(0.55, 0.95, r()).toFixed(2)}"/>`;
  }
  out += `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.82}" ry="${ry * 0.82}" fill="#A92E19"/>`;
  out += `<ellipse cx="${cx}" cy="${cy - ry * 0.05}" rx="${rx * 0.78}" ry="${ry * 0.76}" fill="#BF3A20" opacity=".8"/>`;
  for (let i = 0; i < cheese; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * 0.62;
    const s = lerp(0.09, 0.16, r()) * rx;
    const x = cx + Math.cos(a) * rx * d;
    const y = cy + Math.sin(a) * ry * d;
    out += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${s.toFixed(1)}" ry="${(s * k * lerp(0.8, 1, r())).toFixed(1)}" fill="#F3E7D2"/>`;
    out += `<ellipse cx="${(x - s * 0.2).toFixed(1)}" cy="${(y - s * k * 0.25).toFixed(1)}" rx="${(s * 0.45).toFixed(1)}" ry="${(s * k * 0.3).toFixed(1)}" fill="#FFF8EC" opacity=".8"/>`;
  }
  for (let i = 0; i < basil; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * 0.6;
    const x = cx + Math.cos(a) * rx * d;
    const y = cy + Math.sin(a) * ry * d;
    const s = lerp(0.05, 0.075, r()) * rx;
    const rot = r() * 180;
    out += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1 ${k.toFixed(3)}) rotate(${rot.toFixed(0)})"><ellipse rx="${(s * 1.6).toFixed(1)}" ry="${s.toFixed(1)}" fill="#3E6B2A"/><path d="M${(-s * 1.4).toFixed(1)} 0 H${(s * 1.4).toFixed(1)}" stroke="#2C4F1D" stroke-width="${(s * 0.12).toFixed(1)}"/></g>`;
  }
  return out;
}

/* ------------------------------------------------------------------
   Motive
------------------------------------------------------------------- */
function heroOven() {
  const W = 1600;
  const H = 2000;
  const r = rng(11);
  const cx = 800;
  const base = 1430;
  const R = 520;
  const top = base - 420;
  const defs = `${grainDefs()}${blur('soft', 14)}${blur('b40', 40)}${blur('b90', 90)}${blur('b8', 8)}
  <radialGradient id="fire" cx="50%" cy="95%" r="80%"><stop offset="0" stop-color="#FFE0A0"/><stop offset=".22" stop-color="#FFB25E"/><stop offset=".45" stop-color="#E8703A"/><stop offset=".75" stop-color="#5A2E1C"/><stop offset="1" stop-color="#140d0a"/></radialGradient>
  <radialGradient id="vig" cx="50%" cy="70%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".78"/></radialGradient>
  <linearGradient id="ledge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a4a28"/><stop offset=".1" stop-color="#4a2a1a"/><stop offset="1" stop-color="#1b1512"/></linearGradient>
  <linearGradient id="peel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C08850"/><stop offset="1" stop-color="#7A4E2A"/></linearGradient>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a12"/><stop offset="1" stop-color="#120c09"/></linearGradient>`;
  const opening = `M${cx - R} ${base} V${top} A${R} ${R * 0.92} 0 0 1 ${cx + R} ${top} V${base} Z`;
  // Gewölbesteine um die Öffnung
  let vouss = '';
  const n = 17;
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI - (i / n) * Math.PI;
    const a1 = Math.PI - ((i + 1) / n) * Math.PI;
    const p = (a, rr) => `${(cx + Math.cos(a) * rr).toFixed(1)} ${(top - Math.sin(a) * rr * 0.92).toFixed(1)}`;
    const g = 0.012;
    const col = mix('#3a1e12', '#8a4526', 0.35 + r() * 0.3 + (1 - Math.abs(i - n / 2) / (n / 2)) * 0.05);
    vouss += `<path d="M${p(a0 - g, R + 6)} L${p(a0 - g, R + 120)} L${p(a1 + g, R + 120)} L${p(a1 + g, R + 6)} Z" fill="${col}"/>`;
  }
  let side = '';
  for (let y = top; y < base; y += 74) {
    for (const [x0, x1] of [
      [cx - R - 120, cx - R - 6],
      [cx + R + 6, cx + R + 120],
    ]) {
      const col = mix('#3a1e12', '#8a4526', 0.3 + r() * 0.35 + ((y - top) / (base - top)) * 0.25);
      side += `<rect x="${x0}" y="${y + 4}" width="${x1 - x0}" height="66" rx="5" fill="${col}"/>`;
    }
  }
  let flames = '';
  for (let i = 0; i < 9; i++) {
    const x = lerp(cx - 330, cx + 330, r());
    const h = lerp(180, 420, r());
    flames += `<path d="${flame(x, base - 30, lerp(70, 150, r()), h, lerp(-40, 40, r()))}" fill="${['#FFB25E', '#F07E48', '#FFD08A'][i % 3]}" opacity="${lerp(0.35, 0.7, r()).toFixed(2)}"/>`;
  }
  // Holzscheite hinten im Ofen
  let logs = '';
  for (let i = 0; i < 4; i++) {
    const x = cx - 360 + i * 90 + r() * 30;
    logs += `<rect x="${x}" y="${base - 70 - i * 6}" width="260" height="46" rx="23" fill="#2a1810" transform="rotate(${lerp(-12, 8, r()).toFixed(1)} ${x + 130} ${base - 50})"/>`;
    logs += `<path d="M${x + 30} ${base - 52 - i * 6} h${lerp(80, 180, r()).toFixed(0)}" stroke="#FF9A4A" stroke-width="3" opacity=".8" transform="rotate(${lerp(-12, 8, r()).toFixed(1)} ${x + 130} ${base - 50})"/>`;
  }
  const peelY = 1600;
  const body = `
  <rect width="${W}" height="${H}" fill="#1b1210"/>
  ${bricks(r, { w: W, h: 1620, light: [cx, base], reach: 1250, dark: '#20130d', lit: '#6e3a20' })}
  <ellipse cx="${cx}" cy="${base}" rx="900" ry="700" fill="#E8703A" opacity=".22" filter="url(#b90)"/>
  ${vouss}${side}
  <path d="${opening}" fill="#120c09"/>
  <path d="${opening}" fill="url(#fire)"/>
  <g filter="url(#b40)">${flames}</g>
  ${logs}
  <g filter="url(#b8)">${embers(r, 120, { x0: cx - R + 40, x1: cx + R - 40, y0: base - 50, y1: base - 4 })}</g>
  ${embers(r, 70, { x0: cx - R + 60, x1: cx + R - 60, y0: base - 36, y1: base - 6, rMin: 2, rMax: 6, colors: ['#FFE0A0', '#FFB25E'] })}
  <rect x="0" y="${base}" width="${W}" height="${H - base}" fill="url(#floor)"/>
  <rect x="${cx - R - 160}" y="${base}" width="${(R + 160) * 2}" height="120" fill="url(#ledge)"/>
  <path d="M${cx - R - 160} ${base + 1} H${cx + R + 160}" stroke="#F07E48" stroke-width="4" opacity=".7"/>
  <ellipse cx="${cx}" cy="${base + 20}" rx="${R + 200}" ry="90" fill="#E8703A" opacity=".28" filter="url(#b40)"/>
  <g transform="rotate(-6 ${cx} ${peelY})">
    <rect x="${cx + 120}" y="${peelY + 40}" width="980" height="64" rx="30" fill="url(#peel)" transform="rotate(28 ${cx + 120} ${peelY + 70})"/>
    <ellipse cx="${cx}" cy="${peelY}" rx="420" ry="150" fill="url(#peel)"/>
    <ellipse cx="${cx}" cy="${peelY - 8}" rx="410" ry="140" fill="none" stroke="#E8B27A" stroke-opacity=".35" stroke-width="3"/>
    ${pizza(r, cx - 10, peelY - 18, 330, 112)}
  </g>
  <rect width="${W}" height="${H}" fill="url(#vig)"/>
  ${grainRect(W, H, 0.12)}`;
  return { w: W, h: H, svg: svg(W, H, defs, body) };
}

function emberClose() {
  const W = 2400;
  const H = 1400;
  const r = rng(23);
  const defs = `${grainDefs()}${blur('b60', 60)}${blur('b16', 16)}${blur('b5', 5)}${blur('b120', 120)}
  <linearGradient id="dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset=".55" stop-color="#000" stop-opacity=".15"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
  <radialGradient id="bed" cx="50%" cy="100%" r="70%"><stop offset="0" stop-color="#FFC27A"/><stop offset=".35" stop-color="#E8703A"/><stop offset=".7" stop-color="#5A2E1C"/><stop offset="1" stop-color="#1b1210" stop-opacity="0"/></radialGradient>`;
  let logs = '';
  for (let i = 0; i < 7; i++) {
    const x = lerp(100, 1900, i / 6) + lerp(-80, 80, r());
    const y = lerp(1040, 1180, r());
    const w = lerp(420, 640, r());
    const rot = lerp(-14, 14, r());
    logs += `<g transform="rotate(${rot.toFixed(1)} ${x + w / 2} ${y + 40})"><rect x="${x}" y="${y}" width="${w}" height="88" rx="44" fill="#22140d"/>`;
    for (let k = 0; k < 5; k++) {
      const cx = x + lerp(40, w - 40, r());
      logs += `<path d="M${cx} ${y + lerp(12, 30, r())} l${lerp(-30, 30, r()).toFixed(0)} ${lerp(20, 50, r()).toFixed(0)}" stroke="#FF9A4A" stroke-width="${lerp(3, 6, r()).toFixed(1)}" stroke-linecap="round" opacity=".9"/>`;
    }
    logs += '</g>';
  }
  let flames = '';
  for (let i = 0; i < 14; i++) {
    const x = lerp(80, W - 80, r());
    flames += `<path d="${flame(x, 1120, lerp(120, 260, r()), lerp(260, 620, r()), lerp(-80, 80, r()))}" fill="${['#FFB25E', '#F07E48', '#FFD08A', '#E8703A'][i % 4]}" opacity="${lerp(0.3, 0.65, r()).toFixed(2)}"/>`;
  }
  const body = `
  <rect width="${W}" height="${H}" fill="#1a110d"/>
  ${bricks(r, { w: W, h: 1000, bw: 260, bh: 92, gap: 10, light: [W / 2, 1250], reach: 1300, dark: '#1f120c', lit: '#9a4c26' })}
  <rect width="${W}" height="${H}" fill="url(#dark)"/>
  <ellipse cx="${W / 2}" cy="${H}" rx="1500" ry="620" fill="url(#bed)" opacity=".95"/>
  <g filter="url(#b60)">${flames}</g>
  ${logs}
  <g filter="url(#b16)">${embers(r, 220, { x0: 0, x1: W, y0: 1160, y1: H, rMin: 10, rMax: 30 })}</g>
  <g filter="url(#b5)">${embers(r, 260, { x0: 0, x1: W, y0: 1190, y1: H, rMin: 4, rMax: 12, colors: ['#FFE0A0', '#FFB25E', '#F07E48'] })}</g>
  <ellipse cx="${W / 2}" cy="${H + 100}" rx="1300" ry="300" fill="#FFB25E" opacity=".25" filter="url(#b120)"/>
  ${grainRect(W, H, 0.12)}`;
  return { w: W, h: H, svg: svg(W, H, defs, body) };
}

function pizzaBoard() {
  const W = 1600;
  const H = 1200;
  const r = rng(37);
  const defs = `${grainDefs()}${blur('soft', 16)}${blur('b80', 80)}
  <radialGradient id="light" cx="50%" cy="110%" r="85%"><stop offset="0" stop-color="#E8703A" stop-opacity=".35"/><stop offset=".6" stop-color="#E8703A" stop-opacity="0"/></radialGradient>
  <radialGradient id="vig" cx="50%" cy="55%" r="70%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
  <radialGradient id="board" cx="45%" cy="60%" r="60%"><stop offset="0" stop-color="#B07A45"/><stop offset="1" stop-color="#7a4e2a"/></radialGradient>`;
  let planks = '';
  for (let x = 0, i = 0; x < W; x += 230, i++) {
    planks += `<rect x="${x}" y="0" width="226" height="${H}" fill="${mix('#24170f', '#3a2618', r() * 0.8)}"/>`;
    for (let k = 0; k < 6; k++) planks += `<path d="M${x + lerp(10, 216, r())} 0 V${H}" stroke="#000" stroke-opacity=".18" stroke-width="${lerp(1, 3, r()).toFixed(1)}"/>`;
  }
  let rings = '';
  for (let k = 1; k < 9; k++) rings += `<ellipse cx="760" cy="640" rx="${k * 66}" ry="${k * 62}" fill="none" stroke="#5a3418" stroke-opacity=".25" stroke-width="2"/>`;
  const body = `
  ${planks}
  <ellipse cx="800" cy="640" rx="640" ry="610" fill="#000" opacity=".45" filter="url(#soft)"/>
  <ellipse cx="790" cy="620" rx="620" ry="590" fill="url(#board)"/>
  <g clip-path="url(#none)">${rings}</g>
  ${pizza(r, 800, 600, 500, 500, { basil: 9, cheese: 14 })}
  <rect width="${W}" height="${H}" fill="url(#light)"/>
  <rect width="${W}" height="${H}" fill="url(#vig)"/>
  ${grainRect(W, H, 0.1)}`;
  return { w: W, h: H, svg: svg(W, H, defs, body) };
}

function lamp(x, cordTop, y, s = 1) {
  return `<path d="M${x} ${cordTop} V${y}" stroke="#0e0907" stroke-width="3"/>
  <ellipse cx="${x}" cy="${y + 70 * s}" rx="${260 * s}" ry="${200 * s}" fill="#FFB25E" opacity=".28" filter="url(#b60)"/>
  <path d="M${x - 26 * s} ${y} H${x + 26 * s} L${x + 70 * s} ${y + 56 * s} H${x - 70 * s} Z" fill="#2a1a12"/>
  <ellipse cx="${x}" cy="${y + 58 * s}" rx="${44 * s}" ry="${10 * s}" fill="#FFE0A0"/>`;
}

function diningRoom({ advent = false, seed = 51 } = {}) {
  const W = 1600;
  const H = 1200;
  const r = rng(seed);
  const defs = `${grainDefs()}${blur('b60', 60)}${blur('b24', 24)}${blur('b10', 10)}${blur('soft', 10)}
  <linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a24"/><stop offset="1" stop-color="#2a2430"/></linearGradient>
  <radialGradient id="vig" cx="50%" cy="60%" r="75%"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".72"/></radialGradient>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2416"/><stop offset="1" stop-color="#140d09"/></linearGradient>`;
  let planks = '';
  for (let x = 0; x < W; x += 120) planks += `<rect x="${x}" y="0" width="118" height="720" fill="${mix('#2e1d13', '#4a2e1c', r())}"/>`;
  const wainscot = `<rect x="0" y="560" width="${W}" height="200" fill="#21150e"/><path d="M0 560 H${W}" stroke="#6a3c22" stroke-width="6"/>`;
  const window = `<rect x="120" y="150" width="300" height="340" rx="6" fill="#1a110c"/><rect x="138" y="168" width="264" height="304" fill="url(#win)"/><path d="M270 168 V472 M138 320 H402" stroke="#1a110c" stroke-width="12"/>`;
  const table = (x, y, w) => `
    <ellipse cx="${x}" cy="${y + 260}" rx="${w * 0.7}" ry="34" fill="#000" opacity=".45" filter="url(#soft)"/>
    <rect x="${x - w / 2}" y="${y}" width="${w}" height="22" rx="4" fill="#5a3420"/>
    <rect x="${x - w / 2 + 14}" y="${y + 22}" width="16" height="230" fill="#2a180f"/><rect x="${x + w / 2 - 30}" y="${y + 22}" width="16" height="230" fill="#2a180f"/>
    <path d="M${x - w / 2 - 70} ${y - 120} V${y + 250} M${x - w / 2 - 70} ${y + 40} H${x - w / 2 - 10} V${y + 250}" stroke="#1f120b" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M${x + w / 2 + 70} ${y - 120} V${y + 250} M${x + w / 2 + 70} ${y + 40} H${x + w / 2 + 10} V${y + 250}" stroke="#1f120b" stroke-width="16" fill="none" stroke-linecap="round"/>
    <ellipse cx="${x}" cy="${y - 10}" rx="120" ry="70" fill="#FFB25E" opacity=".35" filter="url(#b24)"/>
    <rect x="${x - 9}" y="${y - 46}" width="18" height="46" rx="3" fill="#F1E7DA"/><ellipse cx="${x}" cy="${y - 56}" rx="6" ry="11" fill="#FFD08A"/>`;
  let garland = '';
  if (advent) {
    const pts = [];
    for (let x = -40; x <= W + 40; x += 20) pts.push([x, 120 + Math.sin((x / W) * Math.PI * 3) * 50 + 40]);
    garland += `<path d="M${pts.map((p) => p.join(' ')).join(' L')}" stroke="#1f3a1a" stroke-width="56" fill="none" stroke-linecap="round"/>`;
    garland += `<path d="M${pts.map((p) => p.join(' ')).join(' L')}" stroke="#2f5426" stroke-width="30" fill="none" stroke-dasharray="6 10" stroke-linecap="round"/>`;
    let lights = '';
    let balls = '';
    pts.forEach(([x, y], i) => {
      if (i % 3 === 0) lights += `<circle cx="${x}" cy="${y + lerp(-12, 12, r())}" r="7" fill="#FFD08A"/><circle cx="${x}" cy="${y}" r="26" fill="#FFB25E" opacity=".35" filter="url(#b10)"/>`;
      if (i % 7 === 3) balls += `<path d="M${x} ${y + 20} V${y + 60}" stroke="#7a5a2a" stroke-width="2"/><circle cx="${x}" cy="${y + 78}" r="20" fill="${i % 2 ? '#8a1f1a' : '#b8862e'}"/><circle cx="${x - 6}" cy="${y + 71}" r="5" fill="#fff" opacity=".45"/>`;
    });
    garland += lights + balls;
    // Stern-Laterne über dem Fenster
    const sx = 270;
    const sy = 110;
    let star = '';
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const rr = i % 2 ? 26 : 62;
      star += `${i ? 'L' : 'M'}${(sx + Math.cos(a) * rr).toFixed(1)} ${(sy + 120 + Math.sin(a) * rr).toFixed(1)} `;
    }
    garland += `<ellipse cx="${sx}" cy="${sy + 120}" rx="140" ry="120" fill="#FFB25E" opacity=".35" filter="url(#b24)"/><path d="${star}Z" fill="#F07E48" stroke="#FFD08A" stroke-width="3"/>`;
  }
  const body = `
  <rect width="${W}" height="${H}" fill="#1b120d"/>
  ${planks}${wainscot}${window}
  <rect x="0" y="760" width="${W}" height="${H - 760}" fill="url(#floor)"/>
  ${lamp(560, 0, 200)}${lamp(1180, 0, 160, 1.1)}
  ${table(560, 760, 380)}${table(1180, 740, 420)}
  ${garland}
  <ellipse cx="${W / 2}" cy="${H + 60}" rx="900" ry="260" fill="#E8703A" opacity=".22" filter="url(#b60)"/>
  <rect width="${W}" height="${H}" fill="url(#vig)"/>
  ${grainRect(W, H, 0.12)}`;
  return { w: W, h: H, svg: svg(W, H, defs, body) };
}

function terrace() {
  const W = 1600;
  const H = 1200;
  const defs = `${grainDefs()}${blur('b40', 40)}${blur('b10', 10)}${blur('soft', 10)}
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151a26"/><stop offset=".45" stop-color="#3a2a30"/><stop offset=".72" stop-color="#8a4a2e"/><stop offset=".85" stop-color="#C8683A"/></linearGradient>
  <linearGradient id="deck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2e1c"/><stop offset="1" stop-color="#150d09"/></linearGradient>
  <radialGradient id="vig" cx="50%" cy="55%" r="75%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient>`;
  const hills = (y, amp, col, seed) => {
    const rr = rng(seed);
    let d = `M0 ${H} L0 ${y}`;
    for (let x = 0; x <= W; x += 80) d += ` L${x} ${(y - Math.sin((x / W) * Math.PI * 1.4 + seed) * amp - rr() * 20).toFixed(1)}`;
    return `<path d="${d} L${W} ${H} Z" fill="${col}"/>`;
  };
  const pts = [];
  for (let x = -20; x <= W + 20; x += 40) pts.push([x, 120 + 140 * (1 - ((x - W / 2) / (W / 2)) ** 2)]);
  let bulbs = `<path d="M${pts.map((p) => p.join(' ')).join(' L')}" stroke="#0e0907" stroke-width="3" fill="none"/>`;
  pts.forEach(([x, y], i) => {
    if (i % 2) return;
    bulbs += `<circle cx="${x}" cy="${y + 26}" r="34" fill="#FFB25E" opacity=".35" filter="url(#b10)"/><path d="M${x} ${y} V${y + 14}" stroke="#0e0907" stroke-width="3"/><circle cx="${x}" cy="${y + 24}" r="10" fill="#FFE0A0"/>`;
  });
  let deck = '';
  for (let k = 0; k < 9; k++) {
    const y = 880 + k * k * 5 + k * 18;
    deck += `<path d="M0 ${y} H${W}" stroke="#000" stroke-opacity=".35" stroke-width="3"/>`;
  }
  let rail = `<path d="M0 760 H${W}" stroke="#1a100b" stroke-width="18"/>`;
  for (let x = 30; x < W; x += 70) rail += `<rect x="${x}" y="760" width="14" height="120" fill="#1a100b"/>`;
  const chair = (x, y, flip = 1) =>
    `<path d="M${x} ${y - 170} V${y + 150} M${x} ${y} H${x + flip * 90} V${y + 150}" stroke="#0f0906" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  const body = `
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  <ellipse cx="1150" cy="760" rx="520" ry="140" fill="#F07E48" opacity=".35" filter="url(#b40)"/>
  ${hills(720, 90, '#3a2622', 1)}${hills(780, 60, '#2a1c19', 2)}${hills(840, 40, '#1f1513', 3)}
  ${rail}
  <rect x="0" y="880" width="${W}" height="${H - 880}" fill="url(#deck)"/>${deck}
  <ellipse cx="800" cy="1140" rx="320" ry="36" fill="#000" opacity=".5" filter="url(#soft)"/>
  ${chair(560, 960)}${chair(1040, 960, -1)}
  <rect x="620" y="880" width="360" height="22" rx="4" fill="#3a2416"/><rect x="790" y="902" width="20" height="240" fill="#1a100b"/><rect x="700" y="1130" width="200" height="14" rx="6" fill="#1a100b"/>
  <ellipse cx="800" cy="870" rx="110" ry="50" fill="#FFB25E" opacity=".4" filter="url(#b10)"/><rect x="790" y="836" width="20" height="40" rx="4" fill="#C9B8A6" opacity=".9"/><ellipse cx="800" cy="828" rx="6" ry="10" fill="#FFD08A"/>
  <path d="M1360 1160 L1390 980 H1520 L1550 1160 Z" fill="#3a2016"/><circle cx="1455" cy="930" r="90" fill="#1f2a18"/><circle cx="1400" cy="900" r="60" fill="#26331d"/>
  ${bulbs}
  <rect width="${W}" height="${H}" fill="url(#vig)"/>
  ${grainRect(W, H, 0.12)}`;
  return { w: W, h: H, svg: svg(W, H, defs, body) };
}

function pizzaBox() {
  const W = 1600;
  const H = 1280;
  const r = rng(79);
  const defs = `${grainDefs()}${blur('b80', 80)}${blur('soft', 14)}${blur('b30', 30)}
  <linearGradient id="counter" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a3e22"/><stop offset="1" stop-color="#1b1210"/></linearGradient>
  <linearGradient id="top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D8B888"/><stop offset="1" stop-color="#B8925E"/></linearGradient>
  <radialGradient id="vig" cx="50%" cy="60%" r="75%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>`;
  let grain = '';
  for (let k = 0; k < 40; k++) {
    const y = lerp(760, H, r());
    grain += `<path d="M0 ${y.toFixed(0)} C${W * 0.3} ${(y + lerp(-12, 12, r())).toFixed(0)} ${W * 0.6} ${(y + lerp(-12, 12, r())).toFixed(0)} ${W} ${y.toFixed(0)}" stroke="#000" stroke-opacity=".14" stroke-width="${lerp(1, 3, r()).toFixed(1)}" fill="none"/>`;
  }
  // Karton isometrisch: Deckel, Front, Seite
  const box = (x, y, w, d, h, shade = 0) => {
    const dx = d * 0.62;
    const dy = d * 0.36;
    const top = `M${x} ${y} L${x + w} ${y} L${x + w + dx} ${y - dy} L${x + dx} ${y - dy} Z`;
    const front = `M${x} ${y} L${x + w} ${y} L${x + w} ${y + h} L${x} ${y + h} Z`;
    const side = `M${x + w} ${y} L${x + w + dx} ${y - dy} L${x + w + dx} ${y - dy + h} L${x + w} ${y + h} Z`;
    return `<path d="${top}" fill="url(#top)"/><path d="${front}" fill="${mix('#A8865C', '#6a4e30', shade)}"/><path d="${side}" fill="${mix('#8f6f4b', '#4a3420', shade)}"/>
    <path d="M${x + 16} ${y + h * 0.5} H${x + w - 16}" stroke="#7a5a38" stroke-width="3" stroke-dasharray="10 8" opacity=".6"/>
    <ellipse cx="${x + w / 2 + dx / 2}" cy="${y - dy / 2}" rx="${w * 0.22}" ry="${dy * 0.3}" fill="none" stroke="#8a6a44" stroke-width="5" opacity=".55"/>`;
  };
  const body = `
  <rect width="${W}" height="${H}" fill="#1a110d"/>
  ${bricks(r, { w: W, h: 760, bw: 200, bh: 70, gap: 9, light: [260, 760], reach: 1100, dark: '#1c110c', lit: '#6a3620' })}
  <ellipse cx="240" cy="700" rx="520" ry="380" fill="#E8703A" opacity=".45" filter="url(#b80)"/>
  <rect x="0" y="760" width="${W}" height="${H - 760}" fill="url(#counter)"/>${grain}
  <path d="M0 761 H${W}" stroke="#F07E48" stroke-width="3" opacity=".55"/>
  <ellipse cx="830" cy="1090" rx="560" ry="70" fill="#000" opacity=".55" filter="url(#soft)"/>
  ${box(420, 960, 660, 520, 92, 0.1)}
  ${box(470, 868, 620, 500, 92, 0)}
  <ellipse cx="1300" cy="1000" rx="380" ry="200" fill="#E8703A" opacity=".18" filter="url(#b30)"/>
  <rect width="${W}" height="${H}" fill="url(#vig)"/>
  ${grainRect(W, H, 0.12)}`;
  return { w: W, h: H, svg: svg(W, H, defs, body) };
}

/* ------------------------------------------------------------------
   Text als Pfad
------------------------------------------------------------------- */
function textPaths(jobs) {
  const out = execFileSync('python3', [join(ROOT, 'scripts/assets/text-paths.py')], { cwd: ROOT, input: JSON.stringify(jobs) });
  return JSON.parse(out.toString());
}

const OG_TEXT = {
  lb: ['Pizza aus dem', 'Holzuewen, zu Furen.'],
  de: ['Pizza aus dem', 'Holzofen, in Fouhren.'],
  fr: ['Pizza au feu de bois,', 'à Fouhren.'],
  en: ['Pizza from the', 'wood-fired oven,', 'in Fouhren.'],
};

async function main() {
  const motifs = {
    'platzhalter-holzofen-glut-schieber.jpg': heroOven(),
    'platzhalter-holzofen-glut-ziegel.jpg': emberClose(),
    'platzhalter-pizza-holzbrett.jpg': pizzaBoard(),
    'platzhalter-gaststube-abend.jpg': diningRoom(),
    'platzhalter-gaststube-advent.jpg': diningRoom({ advent: true, seed: 53 }),
    'platzhalter-terrasse.jpg': terrace(),
    'platzhalter-pizzakarton-theke.jpg': pizzaBox(),
  };
  for (const [file, m] of Object.entries(motifs)) {
    await sharp(Buffer.from(m.svg)).jpeg({ quality: 84, mozjpeg: true }).toFile(join(PHOTOS, file));
    console.log('Foto-Platzhalter', file, `${m.w}×${m.h}`);
  }

  /* Wortmarke und Überschriften als Pfade */
  const jobs = [
    { id: 'mark', text: 'La Belle Vallée', font: 'bodoni', wght: 600, opsz: 96, size: 100 },
    { id: 'B', text: 'B', font: 'bodoni', wght: 600, opsz: 96, size: 100 },
    { id: 'place', text: 'Fouhren, Luxembourg', font: 'schibsted', wght: 500, size: 100 },
  ];
  for (const [lang, lines] of Object.entries(OG_TEXT)) lines.forEach((t, i) => jobs.push({ id: `${lang}-${i}`, text: t, font: 'bodoni', wght: 600, opsz: 96, size: 100 }));
  const tp = textPaths(jobs);
  const placed = (id, x, baseline, size, fill) => {
    const s = size / 100;
    return `<path transform="translate(${x} ${baseline}) scale(${s})" d="${tp[id].d}" fill="${fill}"/>`;
  };

  /* Favicon: Initiale der Wortmarke in Glut auf Ruß (kein erfundenes Bildzeichen) */
  const B = tp.B;
  const favSvg = (size, radius) => {
    const glyph = size * 0.74;
    const s = glyph / 100;
    const gx = (size - B.width * s) / 2;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${C.russ}"/><path transform="translate(${gx.toFixed(2)} ${(size * 0.79).toFixed(2)}) scale(${s.toFixed(4)})" d="${B.d}" fill="${C.glut}"/></svg>`;
  };
  writeFileSync(join(PUBLIC, 'favicon.svg'), favSvg(64, 14));
  await sharp(Buffer.from(favSvg(48, 10))).png().toFile(join(PUBLIC, 'favicon-48.png'));
  await sharp(Buffer.from(favSvg(180, 0))).png().toFile(join(PUBLIC, 'apple-touch-icon.png'));
  await sharp(Buffer.from(favSvg(32, 7))).resize(32, 32).toFormat('png').toFile(join(PUBLIC, 'favicon-32.png'));
  console.log('Favicons');

  /* Open Graph 1200×630: Ofenöffnung rechts, Wortmarke (und Überschrift) links */
  const heroJpg = await sharp(Buffer.from(motifs['platzhalter-holzofen-glut-schieber.jpg'].svg)).resize(620, 775).jpeg({ quality: 90 }).toBuffer();
  const heroData = `data:image/jpeg;base64,${heroJpg.toString('base64')}`;
  const ogBase = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>${grainDefs('g', 0.9)}${blur('b80', 80)}
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B1512"/><stop offset=".55" stop-color="#241B16"/><stop offset="1" stop-color="#2E221B"/></linearGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".35" stop-color="#fff" stop-opacity="1"/></linearGradient>
    <mask id="m"><rect x="580" y="0" width="620" height="630" fill="url(#fade)"/></mask>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <ellipse cx="600" cy="700" rx="700" ry="260" fill="#E8703A" opacity=".28" filter="url(#b80)"/>
  <image x="580" y="-90" width="620" height="775" xlink:href="${heroData}" mask="url(#m)" preserveAspectRatio="xMidYMid slice"/>
  ${inner}
  <rect width="1200" height="630" filter="url(#g)" opacity=".06" style="mix-blend-mode:overlay"/>
  </svg>`;
  const chalk = (x, y) => `<path d="M${x} ${y + 6} C${x + 30} ${y + 3} ${x + 60} ${y + 2} ${x + 90} ${y - 3} S${x + 115} ${y - 6} ${x + 120} ${y - 8}" stroke="${C.glut}" stroke-width="3" fill="none" stroke-linecap="round"/>`;

  // Standardbild: nur Wortmarke
  {
    const size = 72;
    const inner = `${placed('mark', 72, 330, size, C.mehl)}${chalk(76, 362)}${placed('place', 74, 420, 26, C.asche)}`;
    await sharp(Buffer.from(ogBase(inner))).jpeg({ quality: 86, mozjpeg: true }).toFile(join(PUBLIC, 'og/og-default.jpg'));
  }
  for (const [lang, lines] of Object.entries(OG_TEXT)) {
    const widest = Math.max(...lines.map((_, i) => tp[`${lang}-${i}`].width));
    const size = Math.min(70, Math.floor((560 / widest) * 100));
    const lh = size * 1.02;
    const blockH = lh * lines.length;
    const top = 330 - blockH / 2 + size * 0.5;
    let inner = placed('mark', 72, 120, 34, C.asche);
    lines.forEach((_, i) => (inner += placed(`${lang}-${i}`, 70, top + i * lh, size, C.mehl)));
    inner += chalk(74, top + (lines.length - 1) * lh + 40);
    inner += placed('place', 72, 560, 24, C.asche);
    await sharp(Buffer.from(ogBase(inner))).jpeg({ quality: 86, mozjpeg: true }).toFile(join(PUBLIC, `og/og-${lang}.jpg`));
  }
  console.log('Open-Graph-Bilder');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
