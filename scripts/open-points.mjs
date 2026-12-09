#!/usr/bin/env node
/**
 * Offene Punkte (Standard 2, 15): sammelt jede unbestätigte oder fehlende Angabe aus dem Code –
 * confirmed: false, [FEHLT …], [UNBESTÄTIGT …], [STOCK …], [LB-Lektorat] – und schreibt die Liste
 * in den automatischen Abschnitt von OFFENE-PUNKTE.md. Der Rest der Datei ist von Hand gepflegt.
 *
 *   node scripts/open-points.mjs          → nur zählen
 *   node scripts/open-points.mjs --write  → OFFENE-PUNKTE.md aktualisieren
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const FILES = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|astro|json|mjs)$/.test(f) && !f.endsWith('.test.ts')) FILES.push(p);
  }
})(join(ROOT, 'src'));

const MARK = /\[(FEHLT|UNBESTÄTIGT|STOCK|LB-Lektorat)(?:[\s,]*[—–-]?\s*([^\]]*))?\]/g;
const rows = [];
for (const f of FILES) {
  const lines = readFileSync(f, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const m of line.matchAll(MARK)) rows.push({ kind: m[1], note: (m[2] ?? '').trim(), where: `${relative(ROOT, f)}:${i + 1}` });
    if (/confirmed:\s*false|"confirmed":\s*false|, false, '/.test(line) && !/\[(FEHLT|UNBESTÄTIGT)/.test(line)) {
      const ctx = line.trim().replace(/\s+/g, ' ').slice(0, 110);
      rows.push({ kind: 'confirmed: false', note: ctx, where: `${relative(ROOT, f)}:${i + 1}` });
    }
  });
}
// Doppelte (gleicher Vermerk an gleicher Datei) zusammenfassen
const groups = new Map();
for (const r of rows) {
  const key = `${r.kind}|${r.note}|${r.where.split(':')[0]}`;
  const g = groups.get(key) ?? { ...r, count: 0 };
  g.count++;
  groups.set(key, g);
}
const list = [...groups.values()].sort((a, b) => a.kind.localeCompare(b.kind) || a.where.localeCompare(b.where));
const byKind = list.reduce((acc, r) => ((acc[r.kind] = (acc[r.kind] ?? 0) + r.count), acc), {});
const summary = Object.entries(byKind).map(([k, n]) => `${k}: ${n}`).join(', ');
console.log(`${rows.length} Vermerke im Code (${summary})`);

if (process.argv.includes('--write')) {
  const file = join(ROOT, 'OFFENE-PUNKTE.md');
  const md = readFileSync(file, 'utf8');
  const table = [
    '<!-- AUTO:BEGIN – von scripts/open-points.mjs erzeugt, nicht von Hand ändern -->',
    `Stand: automatisch bei jedem \`npm run check\`. ${rows.length} Vermerke (${summary}).`,
    '',
    '| Art | Vermerk | Stelle | × |',
    '|---|---|---|---|',
    ...list.map((r) => `| ${r.kind} | ${r.note.replace(/\|/g, '\\|') || '–'} | \`${r.where}\` | ${r.count} |`),
    '<!-- AUTO:END -->',
  ].join('\n');
  const out = md.includes('<!-- AUTO:BEGIN') ? md.replace(/<!-- AUTO:BEGIN[^]*?<!-- AUTO:END -->/, table) : `${md.trimEnd()}\n\n## Automatisch gefunden im Code\n\n${table}\n`;
  writeFileSync(file, out);
  console.log('OFFENE-PUNKTE.md aktualisiert');
}
