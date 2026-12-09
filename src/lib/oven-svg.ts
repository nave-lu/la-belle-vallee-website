/**
 * Ofenbogen der Statusseite (Briefing C9.3): Ziegelbogen, Glut als radialer Verlauf, Scheiben (Pizzen).
 * Bestellungen vor Ihnen: Asche. Ihre Bestellung: Glut mit Anfangsbuchstabe. Im Ofen: im Bogen, leuchtend.
 * Keine Namen anderer Gäste. Reine Funktionen: Astro (statische Fassung), Browser und Worker nutzen sie.
 */
export type DiscStage = 'waiting' | 'baking' | 'ready';
export interface DiscIn {
  id: string;
  mine: boolean;
  stage: DiscStage;
}
export interface DiscPos {
  id: string;
  x: number;
  y: number;
  r: number;
  kind: 'ahead' | 'mine' | 'oven' | 'more';
  label?: string;
  hidden?: boolean;
}

export const OVEN_VIEWBOX = '0 0 360 290';
const CX = 150;
const CY = 150;
const R_IN = 80;
const R_OUT = 116;
const GROUND = 232;

/** Positionen aller Scheiben für einen Stand der Schlange */
export function layoutDiscs(discs: DiscIn[], initial = ''): DiscPos[] {
  const out: DiscPos[] = [];
  const baking = discs.filter((d) => d.stage === 'baking');
  const waiting = discs.filter((d) => d.stage === 'waiting');
  const mine = discs.find((d) => d.mine);
  baking.slice(0, 3).forEach((d, k, arr) => {
    const x = CX + (k - (arr.length - 1) / 2) * 38;
    out.push({ id: d.id, x, y: GROUND - 18, r: 16, kind: d.mine ? 'mine' : 'oven', label: d.mine ? initial : undefined });
  });
  // die Reihe davor: erste Bestellung links am Bogen, dahinter nach rechts
  const SLOTS = 8;
  const pos = (j: number) => ({ x: 40 + j * 40, y: 266 });
  const mineIdx = mine && mine.stage === 'waiting' ? waiting.indexOf(mine) : -1;
  if (waiting.length <= SLOTS) {
    waiting.forEach((d, j) => out.push({ id: d.id, ...pos(j), r: 15, kind: d.mine ? 'mine' : 'ahead', label: d.mine ? initial : undefined }));
  } else {
    const visible = waiting.slice(0, SLOTS - 2);
    visible.forEach((d, j) => out.push({ id: d.id, ...pos(j), r: 15, kind: d.mine ? 'mine' : 'ahead', label: d.mine ? initial : undefined }));
    const rest = waiting.length - visible.length - (mineIdx >= SLOTS - 2 ? 1 : 0);
    out.push({ id: 'more', ...pos(SLOTS - 2), r: 15, kind: 'more', label: `+${rest}` });
    if (mineIdx >= SLOTS - 2) out.push({ id: mine!.id, ...pos(SLOTS - 1), r: 15, kind: 'mine', label: initial });
    for (const d of waiting.slice(SLOTS - 2)) if (!d.mine) out.push({ id: d.id, ...pos(SLOTS - 1), r: 15, kind: 'ahead', hidden: true });
  }
  if (mine && mine.stage === 'ready') out.push({ id: mine.id, x: 326, y: 214, r: 17, kind: 'mine', label: '✓' });
  return out;
}

/** Bogen und Glut (ohne Scheiben) */
export function ovenArchSvg(): string {
  const joints = [16, 36, 56, 76, 104, 124, 144, 164]
    .map((deg) => {
      const a = (deg * Math.PI) / 180;
      const p = (r: number) => `${(CX - r * Math.cos(a)).toFixed(1)} ${(CY - r * Math.sin(a)).toFixed(1)}`;
      return `<path d="M${p(R_IN)} L${p(R_OUT)}"/>`;
    })
    .join('');
  const bricks = [176, 204]
    .flatMap((y, i) => [
      `<path d="M${CX - R_OUT} ${y} H${CX - R_IN}"/>`,
      `<path d="M${CX + R_IN} ${y} H${CX + R_OUT}"/>`,
      `<path d="M${CX - R_OUT + 16 + i * 10} ${y} V${y + 28}"/>`,
      `<path d="M${CX + R_IN + 20 - i * 8} ${y} V${y + 28}"/>`,
    ])
    .join('');
  return `<defs>
<radialGradient id="ov-fire" cx="50%" cy="100%" r="85%"><stop offset="0" stop-color="#F07E48" stop-opacity=".95"/><stop offset=".5" stop-color="#E8703A" stop-opacity=".42"/><stop offset="1" stop-color="#5A2E1C" stop-opacity="0"/></radialGradient>
<radialGradient id="ov-floor" cx="50%" cy="0%" r="70%"><stop offset="0" stop-color="#E8703A" stop-opacity=".35"/><stop offset="1" stop-color="#E8703A" stop-opacity="0"/></radialGradient>
<filter id="ov-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<path d="M${CX - R_OUT} ${GROUND} V${CY} A${R_OUT} ${R_OUT} 0 0 1 ${CX + R_OUT} ${CY} V${GROUND} Z" fill="#5A2E1C" fill-opacity=".55"/>
<path d="M${CX - R_IN} ${GROUND} V${CY} A${R_IN} ${R_IN} 0 0 1 ${CX + R_IN} ${CY} V${GROUND} Z" fill="#1B1512"/>
<path d="M${CX - R_IN} ${GROUND} V${CY} A${R_IN} ${R_IN} 0 0 1 ${CX + R_IN} ${CY} V${GROUND} Z" fill="url(#ov-fire)" class="ov-fire"/>
<ellipse cx="${CX}" cy="${GROUND + 8}" rx="150" ry="26" fill="url(#ov-floor)"/>
<g fill="none" stroke="#E8703A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M${CX - R_OUT} ${GROUND} V${CY} A${R_OUT} ${R_OUT} 0 0 1 ${CX + R_OUT} ${CY} V${GROUND}"/>
<path d="M${CX - R_IN} ${GROUND} V${CY} A${R_IN} ${R_IN} 0 0 1 ${CX + R_IN} ${CY} V${GROUND}"/>
${joints}${bricks}
<path d="M12 ${GROUND} H348"/>
</g>`;
}

/** Eine Scheibe als SVG-Gruppe (Position über transform, damit sie rollen kann) */
export function discSvg(p: DiscPos): string {
  const fill = p.kind === 'mine' ? '#E8703A' : p.kind === 'oven' ? '#F07E48' : p.kind === 'more' ? 'none' : '#C9B8A6';
  const stroke = p.kind === 'more' ? ' stroke="#C9B8A6" stroke-width="1.5" stroke-dasharray="3 3"' : '';
  const filter = p.kind === 'oven' || (p.kind === 'mine' && p.y < 250) ? ' filter="url(#ov-glow)"' : '';
  const label = p.label === '✓'
    ? '<path d="M-7 0.5l4.5 4.5L7.5-5" fill="none" stroke="#1B1512" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'
    : p.label
    ? `<text y="${p.kind === 'more' ? 4.5 : 6.5}" text-anchor="middle" font-family="${p.kind === 'more' ? 'Schibsted Grotesk, sans-serif' : 'Bodoni Moda, serif'}" font-weight="600" font-size="${p.kind === 'more' ? 12 : 18}" fill="${p.kind === 'more' ? '#C9B8A6' : '#1B1512'}">${p.label}</text>`
    : '';
  return `<g class="pdisc pdisc--${p.kind}" data-id="${p.id}" style="transform:translate(${p.x}px,${p.y}px)${p.hidden ? ';opacity:0' : ''}"><circle r="${p.r}" fill="${fill}"${stroke}${filter}/>${label}</g>`;
}

export function ovenSvg(discs: DiscIn[], initial: string, title: string, desc: string): string {
  return `<svg class="oven-plan__svg" viewBox="${OVEN_VIEWBOX}" role="img" aria-labelledby="ov-t ov-d" data-oven-svg><title id="ov-t">${title}</title><desc id="ov-d">${desc}</desc>${ovenArchSvg()}<g data-discs>${layoutDiscs(discs, initial).map(discSvg).join('')}</g></svg>`;
}
