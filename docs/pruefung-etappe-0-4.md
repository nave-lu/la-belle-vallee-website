# Prüfung Etappen 0–4 – 09.12.2026

Ausgabe von `npm run check` (Vorschau-Build) und `npm run lighthouse` (mobil, simulierte Drosselung, lokaler Worker).

## npm run check

```
▸ astro check (TypeScript strict)
  0 Fehler, 0 Warnungen
  ✓ 5.4 s
▸ Worker: TypeScript strict mit Workers-Typen
  worker/index.ts ohne Fehler
  ✓ 0.6 s
▸ Unit-Tests (vitest)
  33 passed (33)
  ✓ 0.5 s
▸ Live-Build (SITE_ENV=live) bricht bei Lücken im Impressum ab
  erwartet blockiert – offen für den Livegang:
    Live-Build abgebrochen – 9 offene Pflichtangaben (OFFENE-PUNKTE.md):
    - Live-Domain fehlt (src/data/config.json → liveOrigin)
    - Impressum: legalName unbestätigt
    - Impressum: legalForm unbestätigt
    - Impressum: street unbestätigt
    - Impressum: email fehlt
    - Impressum: rcs unbestätigt
    - Impressum: vat fehlt
    - Impressum: businessPermit fehlt
    - Impressum: managers unbestätigt
    Die bisherige Live-Fassung bleibt online. Vorschau bauen: npm run build:preview
  ✓ 1.1 s
▸ Vorschau-Build (SITE_ENV=preview) ohne Warnungen
  43 page(s) built
  ✓ 1.4 s
▸ Seiten: Titel, Description, h1, Überschriften, lang, Canonical, hreflang, noindex
  36 Seiten geprüft
  ✓ 0.3 s
▸ Titel und Description der indexierbaren Seiten (Länge 50–60 / 150–160, einzigartig)
  24 indexierbare URLs
  ✓ 0.0 s
▸ Links, Anker, Linktexte, Alt-Texte
  43 HTML-Dateien
  ✓ 0.0 s
▸ JSON-LD, Sitemap, robots.txt, Weiterleitungen
  24 URLs in der Sitemap, 0 Weiterleitungen aus der alten Website
  ✓ 0.0 s
▸ Offene Punkte (OFFENE-PUNKTE.md)
  77 Vermerke im Code (confirmed: false: 10, FEHLT: 54, UNBESTÄTIGT: 13)
  OFFENE-PUNKTE.md aktualisiert
  ✓ 0.0 s
▸ Geheimnisse in Bundle und Repo
  202 Dateien durchsucht, nichts gefunden
  ✓ 0.0 s
▸ JavaScript für Besucher < 100 KB (komprimiert), kein Admin-Code
  12 Dateien, zusammen 15.7 KB gzip (obere Grenze: alle Skripte aller Seiten)
  ✓ 0.0 s
▸ Playwright: Seiten, axe, Formular, Ofenplan, Worker-Routen
  66 passed (49.2s)
  ✓ 49.8 s
────────────────────────────────────────
✓ astro check (TypeScript strict)
✓ Worker: TypeScript strict mit Workers-Typen
✓ Unit-Tests (vitest)
✓ Live-Build (SITE_ENV=live) bricht bei Lücken im Impressum ab
✓ Vorschau-Build (SITE_ENV=preview) ohne Warnungen
✓ Seiten: Titel, Description, h1, Überschriften, lang, Canonical, hreflang, noindex
✓ Titel und Description der indexierbaren Seiten (Länge 50–60 / 150–160, einzigartig)
✓ Links, Anker, Linktexte, Alt-Texte
✓ JSON-LD, Sitemap, robots.txt, Weiterleitungen
✓ Offene Punkte (OFFENE-PUNKTE.md)
✓ Geheimnisse in Bundle und Repo
✓ JavaScript für Besucher < 100 KB (komprimiert), kein Admin-Code
✓ Playwright: Seiten, axe, Formular, Ofenplan, Worker-Routen
– Lighthouse: npm run lighthouse (separat, braucht gedrosseltes Chrome)
Alles grün.
```

## npm run lighthouse

```
✗ /lb/                     Perf 99  A11y 100  BP 100  SEO 100 (noindex der Vorschau ausgenommen)  LCP 2.13 s  CLS 0.002  TBT 24 ms  → unter Ziel: LCP
✓ /de/speisekarte/         Perf 100  A11y 100  BP 100  SEO 100 (noindex der Vorschau ausgenommen)  LCP 1.74 s  CLS 0.000  TBT 30 ms
✓ /de/bestellen/           Perf 99  A11y 100  BP 100  SEO 100 (noindex der Vorschau ausgenommen)  LCP 1.89 s  CLS 0.002  TBT 17 ms
✓ /de/tisch-anfragen/      Perf 100  A11y 100  BP 100  SEO 100 (noindex der Vorschau ausgenommen)  LCP 1.66 s  CLS 0.000  TBT 0 ms
✗ /fr/                     Perf 99  A11y 100  BP 100  SEO 100 (noindex der Vorschau ausgenommen)  LCP 2.11 s  CLS 0.003  TBT 14 ms  → unter Ziel: LCP
```

LCP der Startseiten liegt mit rund 2,1 s knapp über dem Ziel von 2,0 s (simuliert; tatsächlich gemessen 0,2 s). Ursache: die Seite ist lang und das CSS steht komplett im HTML; Bild und Schriften sind bereits vorgeladen. Neu messen, sobald das echte Hero-Foto da ist und die Vorschau auf Cloudflare läuft.
