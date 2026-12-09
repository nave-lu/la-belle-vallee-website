# Bildnachweis und Lizenzen

Wofür: Herkunft und Lizenz jeder Bild- und Schriftdatei, die ausgeliefert wird. Pflege: Nave.
Kommt ein Stockbild dazu, steht hier: Datei, Foto-Platz, Quelle (URL), Urheber, Lizenz, Datum der Prüfung.

## Fotos

Zurzeit **keine Stockfotos und keine Fotos Dritter**. Alle Bilder unter `src/assets/photos/` sind Platzhalter-Illustrationen,
von Nave per Skript gezeichnet (`scripts/assets/build-assets.mjs`, SVG → JPG mit sharp). Sie zeigen keine Personen
und werden durch Fotos des Kunden ersetzt (Liste in `OFFENE-PUNKTE.md`, Abschnitt 6).

| Datei | Foto-Platz | Herkunft |
|---|---|---|
| `photos/platzhalter-holzofen-glut-schieber.jpg` | `hero.ofen` | Illustration Nave, ersetzbar |
| `photos/platzhalter-holzofen-glut-ziegel.jpg` | `ofen.feuer` | Illustration Nave, ersetzbar |
| `photos/platzhalter-pizza-holzbrett.jpg` | `karte.pizza` | Illustration Nave, ersetzbar |
| `photos/platzhalter-gaststube-abend.jpg` | `stuff.innen` | Illustration Nave, ersetzbar |
| `photos/platzhalter-gaststube-advent.jpg` | `advent` | Illustration Nave, ersetzbar |
| `photos/platzhalter-terrasse.jpg` | `terrass` | Illustration Nave, ersetzbar |
| `photos/platzhalter-pizzakarton-theke.jpg` | `bestellen.tuete` | Illustration Nave, ersetzbar |
| `public/og/*.jpg` | `og.default` | aus der Hero-Illustration und der Wortmarke erzeugt |
| `public/favicon*`, `apple-touch-icon.png` | – | „B“ aus Bodoni Moda, erzeugt |

Die Fotos im Google-Profil und auf visitluxembourg.com („©La Belle Vallée Sàrl“) werden **nicht** verwendet, bis der Kunde
sie in voller Auflösung schickt. Fotos von Gästen aus dem Google-Profil nur nach Absprache.

## Schriften

Selbst gehostet als WOFF2 unter `public/fonts/`, keine Einbindung über die Google-CDN.

| Schrift | Datei | Lizenz |
|---|---|---|
| Bodoni Moda (variabel, normal und kursiv) | `bodoni-moda.woff2`, `bodoni-moda-italic.woff2` | SIL Open Font License 1.1, `public/fonts/OFL-BodoniModa.txt` |
| Schibsted Grotesk (variabel) | `schibsted-grotesk.woff2` | SIL Open Font License 1.1, `public/fonts/OFL-SchibstedGrotesk.txt` |

Die Untermengen erzeugt `npm run fonts` aus `fonts-src/` (Basis-Latein, Latin-1, Gedankenstriche, Anführungszeichen, €, U+2009 und U+202F).

## Lageskizze

Die Karte im Kontaktbereich ist eine selbst gezeichnete SVG-Skizze (`src/components/MapSketch.astro`) aus den Koordinaten in
`src/data/business.ts`. Es werden keine Kartendaten Dritter eingebunden; der Link öffnet Google Maps erst nach Klick in einem neuen Tab.
