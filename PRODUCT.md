# Product

<!-- impeccable:product-schema 1 -->

Quelle: `BRIEFING.md` (Nave, Recherche 08.12.2026) und Antworten von Nave vom 10.12.2026. Das Briefing bleibt die ausführliche Fassung; hier steht nur, was jede Designarbeit wissen muss.

## Platform

web

## Users

- **Stammgäste** aus Fouhren, Tandel, Vianden, Diekirch — oft älter, am Handy, wollen Öffnungszeiten, Telefonnummer und „heute Pizza holen“ in Sekunden. Maßstab aus dem Briefing: eine 70-jährige Stammkundin bestellt ohne Hilfe.
- **Urlauber und Tagesgäste** im Our-Tal (Campingplätze, viele deutsche und niederländische Gäste) — kennen das Haus nicht, müssen im ersten Bildschirm verstehen: Pizzeria mit Holzofen, Pasta, zum Mitnehmen, online bestellbar, wo und wann offen.

## Product Purpose

Website einer familiären Pizzeria mit handgemauertem Holzofen: Speisekarte, Tischanfrage und Online-Bestellung zum Abholen. Erfolg: Besucher verstehen innerhalb von fünf Sekunden, was das Haus anbietet, und bestellen oder rufen an.

## Positioning

Der **Ofenplan**: wer online bestellt, sieht live, wie viele Bestellungen vor ihm im Ofen sind und wann seine Pizza ungefähr fertig ist. Keine Pizzeria der Region zeigt das. Löst ein echtes Problem aus Bewertungen (vorbestellte Pizzen nicht rechtzeitig fertig).

## Operating Context

- Bestellen am Handy, oft spontan am selben Abend; Abholung an der Theke. Keine Lieferung (unbestätigt).
- Restaurant mit Gaststube, kleiner Terrasse, Hunde willkommen, Karte und bar.
- Öffnungszeiten Mi–Mo 12:00–14:00 und 18:00–23:00, Dienstag Ruhetag (unbestätigt), im Browser berechnet.

## Capabilities and Constraints

- Astro statisch, Cloudflare Worker für `/api/*`; vier Sprachen LB (Standard), DE (inhaltliche Vorlage), FR, EN; NL vorbereitet.
- Bestellung in dieser Runde nur als Demo (Vorschau-Build); Live-Build zeigt „Online bestellen kommt bald“.
- Nave-Standard gilt: WCAG 2.2 AA, Lighthouse-Ziele, kein externes CDN (Schriften selbst gehostet), JS-Budget < 100 KB, jede Tatsache aus einer Datenquelle.

## Brand Commitments

- Name „La Belle Vallée“, Zusatz „Beim Vito“ (unbestätigt). Kein Logo vorhanden: Wortmarke in der Display-Schrift, kein erfundenes Bildzeichen.
- Schriften: Bodoni Moda nur für die Wortmarke, Schibsted Grotesk für Text und Bedienung; dazu seit der vierten Runde Anton (Plakatschrift) und Caveat Brush (Handschrift).
- Feste Vorliebe (Kunde über Nave, 10.12.2026, vierte Runde): lebendig, appetitlich, menschengemacht – „die Seite soll Lust auf Pizza machen“. Vorbilder: ein Pizza-Plakat auf Tomatenrot (riesiges Wort, freigestellte Pizza über der Schrift, weißer Pillenknopf) und eine Bäckerei-Anzeige auf Packpapier (Handschrift, Klebestreifen, Ausschnitte). Abgelöst sind die klassische weiße Website der dritten Runde („langweiliges basic Design aus Orange, Weiß und Schwarz“), Kästen und Standardknöpfe. Bleiben: echte Fotos, die Ofenbogen-Zeichnung, der Bodoni-Schriftzug, alles Lesbare auf hellem Grund mit großem Kontrast.
- Kunde wünscht: clean, schön, freundlich, einfach zu benutzen. Nave am 10.12.2026: deutlich freundlicher und heller als der erste Entwurf, echte Fotos statt Illustrationen, „nichts, was nach KI aussieht“, keine leuchtenden Kreise und keine Kistenflut.
- Ton: freundlich, direkt, kurz; LB „Dir/Iech“, DE „Sie“, FR „vous“; keine Ausrufezeichen, keine Emojis.

## Evidence on Hand

- Google: 4,1 von 5 aus 145 Bewertungen (Stand 08.12.2026). Darf als Siegel mit Link gezeigt werden (Nave, 10.12.2026); Bewertungstexte werden nie zitiert und nicht als Kundenstimmen ausgegeben; kein `AggregateRating` im JSON-LD.
- Fotos des Kunden auf visitluxembourg.com („©La Belle Vallée Sàrl“) dürfen für die Vorschau genutzt werden; Freigabe des Kunden steht aus. Sonst Stockfotos ohne Personen, als ersetzbar markiert. Echtes Fotoshooting folgt später.
- Fehlt und wird nicht erfunden: echte Speisekarte mit Preisen und Allergenen, Familienfoto und -geschichte, Logo, E-Mail, MwSt.

## Product Principles

1. In fünf Sekunden klar: Holzofenpizza, Pasta, zum Mitnehmen, online bestellbar, heute offen bis …
2. Pro Bildschirm eine Hauptaktion: „Online bestellen“ oder „Anrufen“.
3. Zeigen statt behaupten: echte Pizza, echter Ofen, die Wartezeit live.
4. Ehrlich: Zeiten als Spanne, Beispieldaten markiert, nichts Erfundenes.

## Accessibility & Inclusion

WCAG 2.2 AA (Nave-Standard). Große Schrift, große Knöpfe, kurze Sätze; Bedienung am Handy für ältere Stammgäste; `prefers-reduced-motion` vollständig unterstützt.
