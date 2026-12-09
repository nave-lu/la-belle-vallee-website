#!/usr/bin/env python3
"""
Setzt Text als SVG-Pfad (für Favicon und Open-Graph-Bilder), damit die Bilder ohne installierte
Schriften entstehen. Liest JSON von stdin: [{"id","text","font","wght","opsz","size"}],
schreibt JSON: {id: {"d": "...", "width": px, "ascent": px}}.
Schriften: die selbst gehosteten WOFF2 in public/fonts/ (OFL).
"""
import json, sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

FONTS = {
    'bodoni': 'public/fonts/bodoni-moda.woff2',
    'bodoni-italic': 'public/fonts/bodoni-moda-italic.woff2',
    'schibsted': 'public/fonts/schibsted-grotesk.woff2',
}
cache = {}

def font(name, wght, opsz):
    key = (name, wght, opsz)
    if key not in cache:
        f = TTFont(FONTS[name])
        axes = {a.axisTag: a for a in f['fvar'].axes}
        loc = {}
        if 'wght' in axes and wght:
            loc['wght'] = max(axes['wght'].minValue, min(axes['wght'].maxValue, wght))
        if 'opsz' in axes and opsz:
            loc['opsz'] = max(axes['opsz'].minValue, min(axes['opsz'].maxValue, opsz))
        cache[key] = instantiateVariableFont(f, loc) if loc else f
    return cache[key]

# Bodoni Moda zeichnet Binde- und Gedankenstriche als Haarlinie; wie auf der Website (unicode-range in
# global.css) kommen sie aus Schibsted Grotesk.
DASHES = {0x2D, 0x2010, 0x2011, 0x2012, 0x2013, 0x2014, 0x2015, 0x2212}

out = {}
for job in json.load(sys.stdin):
    main = font(job['font'], job.get('wght'), job.get('opsz'))
    alt = font('schibsted', job.get('wght') or 600, None) if job['font'].startswith('bodoni') else main
    x = 0.0  # in px
    parts = []
    for ch in job['text']:
        f = alt if ord(ch) in DASHES else main
        upm = f['head'].unitsPerEm
        scale = job['size'] / upm
        cmap = f.getBestCmap()
        gs = f.getGlyphSet()
        g = cmap.get(ord(ch)) or cmap.get(0x20)
        pen = SVGPathPen(gs)
        gs[g].draw(TransformPen(pen, (scale, 0, 0, -scale, x, 0)))
        d = pen.getCommands()
        if d:
            parts.append(d)
        x += f['hmtx'][g][0] * scale + job.get('tracking', 0) * job['size']
    asc = main['hhea'].ascent * job['size'] / main['head'].unitsPerEm
    out[job['id']] = {'d': ' '.join(parts), 'width': round(x, 2), 'ascent': round(asc, 2)}
json.dump(out, sys.stdout)
