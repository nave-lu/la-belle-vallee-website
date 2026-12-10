# Bildnachweis und Lizenzen

Wofür: Herkunft und Lizenz jeder Bild- und Schriftdatei, die ausgeliefert wird. Pflege: Nave.
Kommt ein Stockbild dazu, steht hier: Datei, Foto-Platz, Quelle (URL), Urheber, Lizenz, Datum der Prüfung.

## Fotos

Stand 10.12.2026. Zwei echte Fotos des Restaurants (plus zwei Ausschnitte daraus) (von visitluxembourg.com, Vermerk „©La Belle Vallée Sàrl“) und vier Stockfotos
von Unsplash, dazu drei Freisteller aus diesen Stockfotos. Alle Dateien liegen unter `src/assets/photos/`, sind auf höchstens 2400 px verkleinert und ohne Metadaten gespeichert.
Das gemeinsame Grading (Wärme von unten, leichte Entsättigung) kommt aus CSS (`.foto` in `src/styles/global.css`), nicht aus den Dateien.
Bis auf `pizzabaecker-holzofen-teig.jpg` (nur Vorschau) zeigt keines der Fotos eine erkennbare Person.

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
| `pizza-margherita-freigestellt.webp` | – (zurzeit auf keiner Seite; war `hero.pizza` bis 10.12.2026) | freigestellt (Hintergrund entfernt, WebP mit Transparenz) aus `pizza-margherita-pizzaschneider.jpg`, nachgeschärft  | Unsplash License | Stock, ersetzen; ein neues Foto für diesen Platz muss ebenfalls freigestellt sein |
| `pizza-salami-schinken-champignons-freigestellt.webp` | `hero.pizza` | von Nave am 10.12.2026 im Restaurant fotografiert (Abendlicht); freigestellt mit Apple Vision, Tellerrand entfernt, leicht aufgehellt und nachgeschärft; Startseite, Bestellseite, 404 | eigenes Foto (Nave) | echtes Foto; die Quelle hat nur ~1040 px, am Desktop leicht weich: beim Fotoshooting neu aufnehmen |
| `pizzabaecker-holzofen-teig.jpg` | `familie` | **Foto eines Gastes aus den Google-Rezensionen** (Google-Profil „Restaurant-Pizzeria La Belle Vallée Sàrl“, Rezensent Bas van Egmond), Ausschnitt aus einem Bildschirmfoto (858 × 542 px) | **keine Lizenz** – Rechte beim Urheber | **nur Vorschau** auf Wunsch von Nave (10.12.2026); vor dem Livegang durch ein eigenes Foto ersetzen oder schriftliche Erlaubnis des Urhebers einholen. Zeigt eine erkennbare Person (Pizzabäcker) |
| `lasagne-teller-freigestellt.webp` | `karte.teller` | der Teller, freigestellt (Hintergrund entfernt, WebP mit Transparenz) aus `lasagne-teller.jpg` | Unsplash License | Stock, ersetzen; Kopf der Speisekarte und (gespiegelt) von Tisch anfragen |
| `src/assets/cutouts/kirschtomate-freigestellt.webp` | – (Dekor im Hero, `alt=""`) | eine Kirschtomate, freigestellt aus `pizza-holzbrett-tomaten-rosmarin.jpg` | Unsplash License | Stock, Dekor; kann bleiben oder mit dem Fotoshooting ersetzt werden |
| `public/og/*.jpg` | `og.default` | aus `holzofen-pizza-margherita-feuer.jpg` und der Wortmarke erzeugt (`npm run assets`) | wie das Hero-Foto | mit dem Hero-Foto ersetzen |
| `public/favicon*`, `apple-touch-icon.png` | – | „B“ aus Bodoni Moda, erzeugt | OFL | – |

Offen: Die Namen der Unsplash-Fotografen konnten aus der Bauumgebung nicht abgerufen werden (die Unsplash-Seiten waren gesperrt).
Die Unsplash License verlangt keine Namensnennung; Nave trägt die Namen nach, sobald die Seiten erreichbar sind.

Nicht verwendet, bewusst: Fotos von Gästen aus dem Google-Profil (nur nach Absprache; Ausnahme seit 10.12.2026: `pizzabaecker-holzofen-teig.jpg` als Vorschau, siehe oben), Stockbilder mit Personen, Marken oder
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

## Lageskizze und Google Maps

Die Karte im Kontaktbereich (`src/components/MapEmbed.astro`) zeigt zuerst die selbst gezeichnete SVG-Skizze
(`src/components/MapSketch.astro`) aus den Koordinaten in `src/data/business.ts`. Erst wenn jemand auf „Google Maps hier
anzeigen“ tippt, wird das iframe von `www.google.com/maps` eingesetzt (Einwilligung für diesen Seitenaufruf, beschrieben in
der Datenschutzerklärung, Abschnitt „Beim Besuch der Website“). Vorher gehen keine Daten an Google; der Link der Skizze öffnet
Google Maps in einem neuen Tab.
