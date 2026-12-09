#!/usr/bin/env python3
"""
Baut die selbst gehosteten Schriften in public/fonts/ aus den Quelldateien in fonts-src/
(Fontsource-Pakete @fontsource-variable/bodoni-moda und @fontsource-variable/schibsted-grotesk,
SIL OFL 1.1, ohne Reserved Font Name; Lizenztexte liegen daneben und in public/fonts/).

  pip install fonttools brotli
  npm run fonts

Was passiert:
- Subset: Basis-Latein, Latin-1 (ë é è ä ö ü ß ç ã õ « »), Œ œ, Gedankenstriche, deutsche und
  französische Anführungszeichen, €, U+2009 und U+202F.
- Achsen auf die genutzten Bereiche eingeschränkt (spart Bytes):
    Bodoni Moda      wght 500–600, opsz 16–96 (font-optical-sizing: auto)
    Bodoni Moda kurs wght 500,     opsz 16–96 (genau eine Stelle, Briefing C7)
    Schibsted        wght 400–700
- U+202F (schmales geschütztes Leerzeichen) fehlt in beiden Schriften. Französische Typografie
  und Intl.NumberFormat brauchen es.
    Bodoni Moda: U+202F zeigt auf das vorhandene Glyph von U+2009 (1/6 Geviert).
    Schibsted Grotesk: hat kein U+2009; es bekommt ein neues, leeres Glyph mit 1/6 Geviert Breite.
"""
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / 'fonts-src'
OUT = ROOT / 'public' / 'fonts'

UNICODES = (
    'U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,'
    'U+2009,U+2013-2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+2039-203A,U+20AC,U+2122,U+2212'
)
FEATURES = ['kern', 'liga', 'calt', 'ccmp', 'locl', 'mark', 'mkmk', 'tnum', 'lnum', 'pnum', 'case', 'frac', 'rvrn']
NNBSP = 0x202F
THIN = 0x2009


def do_subset(font: TTFont) -> None:
    opts = subset.Options()
    opts.layout_features = FEATURES
    opts.hinting = False
    opts.desubroutinize = True
    opts.name_IDs = ['*']
    opts.name_languages = ['*']
    opts.notdef_outline = True
    s = subset.Subsetter(opts)
    s.populate(unicodes=subset.parse_unicodes(UNICODES))
    s.subset(font)


def map_cmap(font: TTFont, cp: int, glyph: str) -> None:
    for t in font['cmap'].tables:
        if t.isUnicode():
            t.cmap[cp] = glyph


def add_empty_glyph(font: TTFont, name: str, advance: int, like: str = 'space') -> None:
    """Neues, leeres Glyph in einer variablen TrueType-Schrift (glyf/gvar/HVAR)."""
    order = font.getGlyphOrder()
    if name in order:
        return
    glyph = Glyph()
    glyph.numberOfContours = 0
    font['glyf'].glyphs[name] = glyph
    font['glyf'].glyphOrder = order + [name]
    font.setGlyphOrder(order + [name])
    font['hmtx'].metrics[name] = (advance, 0)
    if 'gvar' in font:
        font['gvar'].variations[name] = []
    if 'HVAR' in font:
        hv = font['HVAR'].table
        for attr in ('AdvWidthMap', 'LsbMap', 'RsbMap'):
            m = getattr(hv, attr, None)
            if m is not None and like in m.mapping:
                m.mapping[name] = m.mapping[like]


def build(src: str, out: str, axes: dict, nnbsp: str) -> None:
    font = TTFont(SRC / src)
    do_subset(font)
    font = instancer.instantiateVariableFont(font, axes)
    cmap = font.getBestCmap()
    upm = font['head'].unitsPerEm
    if nnbsp == 'thin' and THIN in cmap:
        map_cmap(font, NNBSP, cmap[THIN])
    else:
        add_empty_glyph(font, 'uni202F', round(upm / 6))
        map_cmap(font, NNBSP, 'uni202F')
    font.flavor = 'woff2'
    font.save(OUT / out)
    check = TTFont(OUT / out)
    have = check.getBestCmap()
    need = 'ëéèäöüßçãõ«»€  –„“'
    missing = [hex(ord(c)) for c in need if ord(c) not in have]
    feats = {fr.FeatureTag for fr in check['GSUB'].table.FeatureList.FeatureRecord} if 'GSUB' in check else set()
    size = (OUT / out).stat().st_size
    print(f'{out}: {size} Bytes, tnum: {"tnum" in feats}, fehlend: {missing or "nichts"}')
    if missing:
        raise SystemExit(f'{out}: Zeichen fehlen: {missing}')


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    build('bodoni-moda-latin-standard-normal.woff2', 'bodoni-moda.woff2', {'wght': (500, 600), 'opsz': (16, 96)}, 'thin')
    build('bodoni-moda-latin-standard-italic.woff2', 'bodoni-moda-italic.woff2', {'wght': 500, 'opsz': (16, 96)}, 'thin')
    build('schibsted-grotesk-latin-wght-normal.woff2', 'schibsted-grotesk.woff2', {'wght': (400, 700)}, 'new')
    for lic in ('OFL-BodoniModa.txt', 'OFL-SchibstedGrotesk.txt'):
        (OUT / lic).write_text((SRC / lic).read_text(encoding='utf-8'), encoding='utf-8')
