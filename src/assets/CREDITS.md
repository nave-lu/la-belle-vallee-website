# Bildnachweis und Lizenzen

Wofür: Herkunft und Lizenz jeder Bild- und Schriftdatei, die ausgeliefert wird. Pflege: Nave.
Kommt ein Stockbild dazu, steht hier: Datei, Foto-Platz, Quelle (URL), Urheber, Lizenz, Datum der Prüfung.

## Fotos

Stand 10.12.2026. Zwei echte Fotos des Restaurants (plus zwei Ausschnitte daraus) (von visitluxembourg.com, Vermerk „©La Belle Vallée Sàrl“) und vier Stockfotos
von Unsplash, dazu drei Freisteller aus diesen Stockfotos. Alle Dateien liegen unter `src/assets/photos/`, sind auf höchstens 2400 px verkleinert und ohne Metadaten gespeichert.
Das gemeinsame Grading (Wärme von unten, leichte Entsättigung) kommt aus CSS (`.foto` in `src/styles/global.css`), nicht aus den Dateien.
Keines der Fotos zeigt eine erkennbare Person.

| Datei | Foto-Platz | Herkunft | Lizenz | Status |
|---|---|---|---|---|
| `holzofen-pizza-margherita-feuer.jpg` | `hero.ofen` | Unsplash, `images.unsplash.com/photo-1579751626657-72bc17010498` | Unsplash License (kommerziell frei, ohne Namensnennung) | Stock, durch echtes Foto ersetzen |
| `pizza-holzbrett-tomaten-rosmarin.jpg` | `karte.pizza` | Unsplash, `images.unsplash.com/photo-1513104890138-7c749659a591` | Unsplash License | Stock, ersetzen |
| `lasagne-teller.jpg` | `angebot.pasta` | Unsplash, `images.unsplash.com/photo-1619895092538-128341789043` | Unsplash License | Stock, ersetzen |
| `pizza-margherita-pizzaschneider.jpg` | `bestellen.tuete` | Unsplash, `images.unsplash.com/photo-1574071318508-1cdbab80d002` | Unsplash License | Stock; zurzeit auf keiner Seite, Vorlage der freigestellten Pizza |
| `gaststube-naturstein-holzofen.jpg` | `stuff.innen` | visitluxembourg.com, Eintrag „Pizzeria-Restaurant La Belle Vallée“, Vermerk „©La Belle Vallée Sàrl“ | Rechte beim Kunden | echtes Foto, **Freigabe und Original in voller Auflösung beim Kunden anfragen** |
| `bar-weinregal-primitivo.jpg` | `bar.wein` | wie oben | Rechte beim Kunden | echtes Foto, Freigabe anfragen; zurzeit auf keiner Seite |
| `gaststube-tische-holzstuehle.jpg` | `angebot.gaststube` | Ausschnitt aus `gaststube-naturstein-holzofen.jpg` (600 × 700 px) | Rechte beim Kunden | echtes Foto, bis zum Fotoshooting |
| `holzofen-schiefer-glut.jpg` | `ofen.feuer` | Ausschnitt aus `gaststube-naturstein-holzofen.jpg` (360 × 450 px, leicht nachgeschärft) | Rechte beim Kunden | echtes Foto, nur bis zum Fotoshooting: der Ausschnitt ist klein und am Desktop leicht weich |
| `pizza-margherita-freigestellt.webp` | `hero.pizza` | freigestellt (Hintergrund entfernt, WebP mit Transparenz) aus `pizza-margherita-pizzaschneider.jpg`, nachgeschärft (Startseite, Bestellseite, 404) | Unsplash License | Stock, ersetzen; ein neues Foto für diesen Platz muss ebenfalls freigestellt sein |
| `lasagne-teller-freigestellt.webp` | `karte.teller` | der Teller, freigestellt (Hintergrund entfernt, WebP mit Transparenz) aus `lasagne-teller.jpg` | Unsplash License | Stock, ersetzen; Kopf der Speisekarte und (gespiegelt) von Tisch anfragen |
| `src/assets/cutouts/kirschtomate-freigestellt.webp` | – (Dekor im Hero, `alt=""`) | eine Kirschtomate, freigestellt aus `pizza-holzbrett-tomaten-rosmarin.jpg` | Unsplash License | Stock, Dekor; kann bleiben oder mit dem Fotoshooting ersetzt werden |
| `public/og/*.jpg` | `og.default` | aus `holzofen-pizza-margherita-feuer.jpg` und der Wortmarke erzeugt (`npm run assets`) | wie das Hero-Foto | mit dem Hero-Foto ersetzen |
| `public/favicon*`, `apple-touch-icon.png` | – | „B“ aus Bodoni Moda, erzeugt | OFL | – |

Offen: Die Namen der Unsplash-Fotografen konnten aus der Bauumgebung nicht abgerufen werden (die Unsplash-Seiten waren gesperrt).
Die Unsplash License verlangt keine Namensnennung; Nave trägt die Namen nach, sobald die Seiten erreichbar sind.

Nicht verwendet, bewusst: Fotos von Gästen aus dem Google-Profil (nur nach Absprache), Stockbilder mit Personen, Marken oder
fremden Lokalen im Bild, und Stock für `familie`, `stuff.innen`, `terrass` und `advent` (Briefing F: nur echte Fotos).

## Schriften

Selbst gehostet als WOFF2 unter `public/fonts/`, keine Einbindung über die Google-CDN.

| Schrift | Datei | Lizenz |
|---|---|---|
| Bodoni Moda (variabel; auf der Website nur die Buchstaben der Wortmarke, vollständig für den Admin) | `bodoni-moda-wortmarke.woff2`, `bodoni-moda.woff2` | SIL Open Font License 1.1, `public/fonts/OFL-BodoniModa.txt` |
| Schibsted Grotesk (variabel) | `schibsted-grotesk.woff2` | SIL Open Font License 1.1, `public/fonts/OFL-SchibstedGrotesk.txt` |
| Anton (Plakatschrift für das große Wort, Überschriften, Knöpfe) | `anton.woff2` | SIL Open Font License 1.1, `public/fonts/OFL-Anton.txt` |
| Caveat Brush (Handschrift für Notizen und den Hero-Satz) | `caveat-brush.woff2` | SIL Open Font License 1.1, `public/fonts/OFL-CaveatBrush.txt` |

Die Untermengen erzeugt `npm run fonts` aus `fonts-src/` (Basis-Latein, Latin-1, Gedankenstriche, Anführungszeichen, €, U+2009 und U+202F; die Handschrift nur mit den Buchstaben von LB, DE, FR und EN, die Wortmarken-Datei nur mit „La Belle Vallée“).

## Lageskizze

Die Karte im Kontaktbereich ist eine selbst gezeichnete SVG-Skizze (`src/components/MapSketch.astro`) aus den Koordinaten in
`src/data/business.ts`. Es werden keine Kartendaten Dritter eingebunden; der Link öffnet Google Maps erst nach Klick in einem neuen Tab.
