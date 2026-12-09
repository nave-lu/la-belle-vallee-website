# Auftrag für Claude Code: Website „La Belle Vallée – Beim Vito", Fouhren

Du baust die Website samt Admin für eine Pizzeria in Fouhren (Luxemburg). Dieser Prompt enthält alles, was du brauchst: Teil A bis I ist das projektspezifische Briefing, Teil J ist der Nave-Standard. Lies alles, bevor du anfängst, und befolge Abschnitt 0 des Standards als Erstes.

---

## A. Auftrag

**Wer:** Pizzeria-Restaurant La Belle Vallée, im Dorf und auf editus.lu „Beim Vito" genannt. Familienbetrieb mit italienischer Küche und einem handgemauerten Holzofen in Fouhren, Gemeinde Tandel, Kanton Vianden. Restaurant mit Gaststube, kleiner Terrasse und Pizza zum Mitnehmen.

**Was gebaut wird:** eine mehrsprachige Website mit Speisekarte, Tischanfrage und einer **Online-Bestellung zum Abholen**. Herzstück ist der **Ofenplan**: Wer online bestellt, sieht live, wie viele Bestellungen noch vor ihm im Ofen sind und wann seine Pizza ungefähr fertig ist. Dazu kommt der Nave-Admin.

**Für wen:** Stammgäste aus Fouhren, Tandel, Vianden und Diekirch. Außerdem Tagesgäste und Urlauber in der Region Vianden und im Our-Tal: Campingplätze, viele deutsche und niederländische Gäste.

**Priorität dieser Runde: das Design.** Nave stellt die Website am **Freitag, 11.12.2026** dem Kunden vor. Bis dahin muss auf der Vorschau Folgendes stehen: Etappen 0 bis 4 des Standards, also alle Seiten gestaltet, mit Atmosphäre und Scroll-Leitidee, und das Signature-Feature „Ofenplan" als **klickbare Demo**. Die Demo zeigt den Bestellablauf von der Speisekarte bis zur Statusseite.

Was in dieser Runde **noch nicht** gebaut wird:

- Echte Zahlung, echte Bestelldatenbank, Küchenansicht, Mailversand für Bestellungen. Das kommt erst, wenn der Kunde das Design angenommen hat und Nave die Abwicklung festgelegt hat (Zahlungsanbieter, Abholung oder Lieferung, Kartons, Abläufe in der Küche).
- Baue diese Teile hinter einer sauberen Schnittstelle, sodass sie später angeschlossen werden können, ohne Seiten oder Komponenten umzubauen (siehe Abschnitt C, Signature-Feature, „Technik").

Nach Etappe 4 hältst du an und meldest dich. Die Etappen 5 bis 7 (Tischanfrage mit echtem Versand, Admin, Prüfung und Übergabe) folgen, wenn Nave das freigibt.

Das Briefing weicht an genau einer Stelle von der Etappenreihenfolge des Standards ab: Die Demo der Bestellung gehört zu Etappe 4, obwohl die echte Abwicklung erst später kommt.

**Sprachen:** Luxemburgisch (Standard), Deutsch, Französisch, Englisch.

- Luxemburgisch ist Standardsprache, weil die Stammkundschaft aus Fouhren und der Umgebung kommt und die Firma im Dorf als „Beim Vito" bekannt ist.
- Deutsch ist für die Urlauber fast genauso wichtig. Die deutschen Texte sind deshalb die inhaltliche Vorlage, die luxemburgischen müssen ins Lektorat.
- Niederländisch als fünfte Sprache ist `[UNBESTÄTIGT — Nave klärt mit dem Kunden]`. Rund um Vianden machen viele Niederländer Urlaub. Leg die Sprachstruktur so an, dass `nl` später ohne Umbau dazukommen kann (Konfiguration, Prüfskript, Sprachumschalter). Leg aber noch keine NL-Seiten an.
- Portugiesisch ist nicht vorgesehen.

**Domain:** `[FEHLT — Nave nennt die Live-Domain]`. Eine alte Website gibt es nicht. Google verlinkt zurzeit auf eine automatisch erzeugte Fremdseite (`pizzeria-sarl.slue.io`), die nicht dem Kunden gehört. Deshalb gibt es keine Weiterleitungen.

**Projekt-Kürzel (`<slug>`):** `bellevallee`. Daraus werden: Repo `bellevallee-website`, Worker `bellevallee-preview` und `bellevallee-live`, Meta-Namen `bellevallee-build` und `bellevallee-commit`, Header `x-bellevallee-editor`.

**Externe Dienste:**

- Mailversand: `[FEHLT — Nave nennt den Dienst]`. Secrets: `MAIL_API_KEY`, `MAIL_FROM`, `MAIL_TO_RESERVATION`.
- Übersetzung im Admin: `[FEHLT — Nave nennt den Dienst]`, muss Luxemburgisch können. Secret: `TRANSLATE_API_KEY`.
- Zahlung (später): Vorschlag Mollie (EU, Niederlande) `[UNBESTÄTIGT — Phase 2]`. Secrets dann `PAYMENT_API_KEY`, `PAYMENT_WEBHOOK_SECRET`.
- Bestelldaten (später): Supabase, Region EU `[UNBESTÄTIGT — Phase 2]`. Secrets dann `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`.

---

## B. Was wir über die Firma wissen

Recherche von Nave, geprüft am 08.12.2026. Quellen in Klammern.

### B1. Stammdaten (Grundlage für `src/data/business.ts`)

| Feld | Wert | Quelle | Status |
|---|---|---|---|
| Name (Anzeige) | La Belle Vallée | visitluxembourg.com, visit-eislek.lu | bestätigt |
| Zusatzname | Beim Vito | editus.lu („La Belle Vallée - Beim Vito") | `[UNBESTÄTIGT — beim Kunden nachfragen: wer ist Vito, darf der Name auf die Seite?]` |
| Firmierung | La Belle Vallée Sàrl (Fotocredit auf visitluxembourg); Google: „Restaurant-Pizzeria La Belle Vallée Sàrl" | visitluxembourg.com, Google Maps | `[UNBESTÄTIGT — genaue Firmierung aus dem RCS-Auszug]` |
| Rechtsform | Sàrl | wie oben | `[UNBESTÄTIGT]` |
| Straße | 6, J.B. Zewenstrooss | Google Maps, visitluxembourg („6, JB Zewenstrooss"), editus („6 J. B. Zewenstrooss"), yellow.lu („6, Rue j-b zewen") | Adresse bestätigt, **Schreibweise** `[UNBESTÄTIGT — eine Schreibweise festlegen und überall gleich verwenden]` |
| PLZ, Ort | L-9454 Fouhren | alle Quellen | bestätigt |
| Gemeinde | Tandel | tandel.lu | bestätigt |
| Telefon | +352 83 44 13 | visitluxembourg, Google Maps, tandel.lu | bestätigt |
| WhatsApp | — | — | `[FEHLT — nicht erfinden]` |
| E-Mail | — | nirgends gefunden | `[FEHLT — nicht erfinden]` |
| RCS | B164103 | yellow.lu | `[UNBESTÄTIGT — beim Kunden nachfragen, mit lbr.lu abgleichen]` |
| MwSt-Nummer | — | — | `[FEHLT — nicht erfinden]` |
| Niederlassungsgenehmigung | — | — | `[FEHLT — nicht erfinden]` |
| NACE | 56.101 | yellow.lu | `[UNBESTÄTIGT]` |
| Verantwortliche | Dino Battista (laut yellow.lu „Gérant administratif"), Domenica Massaro (ohne Funktion); Verzeichnis der Gemeinde Tandel: „Café Pizzeria Battista Vito" | yellow.lu, tandel.lu | `[UNBESTÄTIGT — beim Kunden nachfragen]` |
| Geo | 49.9114411, 6.1946847 (Plus Code W56V+HV Tandel) | Google Maps | bestätigt |
| Öffnungszeiten | Mi, Do, Fr, Sa, So, Mo: 12:00–14:00 und 18:00–23:00; Dienstag Ruhetag | visitluxembourg (Stand 12/2026), Google Maps | `[UNBESTÄTIGT — beim Kunden bestätigen, ebenso Küchenschluss und Betriebsferien]` |
| Zahlungsarten vor Ort | Karte, bar | visit-eislek.lu | bestätigt |
| Website | keine eigene | — | — |
| Social Media | keine gefunden | Suche 08.12.2026 | — |
| Portale | Google-Business-Profil (Name dort: „Restaurant-Pizzeria La Belle Vallée Sàrl", Website-Link auf Fremdseite slue.io), editus.lu („La Belle Vallée - Beim Vito"), yellow.lu („Pizzeria-Restaurant la Belle Vallee", Adresse „6, Rue j-b zewen"), visitluxembourg.com und visit-eislek.lu („Pizzeria-Restaurant La Belle Vallée"), tandel.lu („Auberge de la Belle Vallée") | jeweils | Schreibweisen weichen ab und werden beim Livegang angeglichen. Liste in `OFFENE-PUNKTE.md` |

### B2. Angebot und Merkmale

- Italienische Küche, Pizza aus dem Holzofen, außerdem Pasta (Lasagne wird in Bewertungen erwähnt). Quellen: visitluxembourg, Google-Bewertungen.
- In Google-Bewertungen und auf der Speisekarten-Ansicht von Google erwähnte Pizzen: Pizza Maison, Pizza Scampi, Pizza Capricciosa, Vegetarienne, Margherita, Schinken. **Die vollständige Speisekarte mit Preisen und Allergenen fehlt** `[FEHLT — Kunde liefert die aktuelle Karte]`.
- Merkmale laut visitluxembourg und visit-eislek: Restaurant, Café, Terrasse, zum Mitnehmen, Hunde willkommen. Eine Lieferung wird nirgends erwähnt.
- Preis laut Google-Nutzern: 20–30 € pro Person.

### B3. Google-Profil und Bewertungen (Stand 08.12.2026)

4,1 Sterne aus 145 Bewertungen (77× 5, 36× 4, 10× 3, 8× 2, 14× 1). Häufige Stichwörter: Alufolie, Hund, italienisch, Pizza Margherita, Holzofen, Steinofen, Lasagne.

Was Gäste loben, also das, worauf die Seite aufbauen soll:

- der **handgemauerte Holzofen**
- der Chef erfüllt **Sonderwünsche**
- familiär, rustikal, kleine Terrasse, netter Service
- **in der Adventszeit „absolut toll dekoriert"**
- ein Gast hat gestoppt: Seine Pizza war **4 Minuten und 4 Sekunden** im Ofen

Was Gäste kritisieren, also was die Seite nicht versprechen darf und was der Ofenplan lösen soll:

- 11 vorbestellte Pizzen waren zur vereinbarten Zeit noch nicht im Ofen
- Pizzen zum Mitnehmen in Alufolie statt im Karton
- einzelne Klagen über Preise und laute Nachrichten im Fernsehen

**Regel:** Bewertungstexte werden nicht wörtlich auf die Seite übernommen und nicht als Kundenstimmen ausgegeben. Sie zeigen, worüber die Seite sprechen soll.

### B4. Umfeld

Pizzerien in der Region: Restaurant Pizzeria Petry (Vianden, Holzofen), Brasserie Pizzeria Beim Franco, De Mondo Pizza, Bella Pizza, D'Amici. Deren Websites hat Nave nicht geprüft.

Keiner zeigt, soweit bekannt, eine Wartezeit oder Warteschlange. Genau dort setzt die Seite an.

### B5. Bilder, die es gibt

- Auf visitluxembourg.com gibt es Fotos mit dem Vermerk „©La Belle Vallée Sàrl". Der Kunde hat also eigene Fotos `[FEHLT — Kunde schickt sie in voller Auflösung]`.
- Google-Profil: Fotos von Pizza, Speisekarte und Gaststube, teils von Gästen. Die nur nach Absprache verwenden.
- Logo: keins gefunden `[FEHLT]`. Bis eins da ist, eine reine Wortmarke „La Belle Vallée" in der Display-Schrift. Kein erfundenes Bildzeichen.

---

## C. Designkonzept

**Ziel in einem Satz:** Die Seite fühlt sich an wie ein Abend in der Gaststube, beleuchtet vom Holzofen. Sie ist warm und ruhig, und man versteht sofort, wie man bestellt.

Der Kunde wünscht ausdrücklich: **clean, schön, freundlich, einfach zu benutzen.** Daraus folgen drei Regeln, die über allem stehen:

1. **Die Atmosphäre gehört in den Hintergrund und in die großen Bilder.** Alles, was man lesen oder bedienen muss (Speisekarte, Warenkorb, Formulare, Ofenplan), steht auf hellen, ruhigen Flächen mit großem Kontrast.
2. **Pro Bildschirm gibt es genau eine Hauptaktion.** Im Zweifel ist das „Online bestellen" oder „Anrufen".
3. **Große Schrift, große Knöpfe, kurze Sätze.** Auch eine 70-jährige Stammkundin am Handy bestellt ohne Hilfe.

### C1. Palette

| Name | Hex | Rolle |
|---|---|---|
| Ruß | `#1B1512` | tiefster Seitengrund; Text auf hellen Flächen |
| Rauch | `#2E221B` | zweite Grundebene, Fußbereich |
| Ziegel | `#5A2E1C` | Ofenmauer, Bildunterlagen, Advent-Akzentflächen |
| Glut | `#E8703A` | Akzent auf dunkel, Primärknöpfe (mit Ruß-Schrift), Lichtquelle |
| Mehl | `#F1E7DA` | helle Flächen für Lesen und Bedienen; Text auf dunkel |
| Asche | `#C9B8A6` | Nebentext auf dunkel |

Zusätzlich für Text auf Mehl:

- Nebentext: Teig dunkel `#5E4E42`
- Links: Glut dunkel `#B04315`

**Admin-Akzent:** Glut tief `#D9541E` (auf Weiß 4,0:1, also nur für Flächen und großen Text). **Textvariante:** `#B04315` (5,7:1 auf Weiß). **Überschriftenschrift im Admin:** Bodoni Moda.

**Gemessene Kontraste** (bei Verläufen an der ungünstigsten Stelle nachmessen):

| Kombination | Kontrast |
|---|---|
| Mehl auf Ruß | 14,8:1 |
| Mehl auf Rauch | 11,2:1 |
| Asche auf Ruß | 9,4:1 |
| Asche auf Rauch | 8,0:1 |
| Glut auf Ruß | 5,9:1 |
| Glut auf Rauch | 5,0:1 |
| Ruß auf Glut (Primärknopf) | 5,9:1 |
| Ruß auf Mehl | 14,8:1 |
| `#5E4E42` auf Mehl | 6,5:1 |
| `#B04315` auf Mehl | 4,7:1 |
| Mehl auf Ziegel | 9,3:1 |
| Glut auf Ziegel | 3,7:1 — **nur für großen Text und Bedienelemente, nie für Fließtext** |

### C2. Atmosphäre

Die **Lichtquelle ist die Ofenöffnung am unteren Bildrand.** Alles Licht kommt von unten Mitte, warm, und alle Glanzkanten zeigen nach unten.

**Ebene 1, Seitengrund** (auf `body`, fest):

- `linear-gradient(180deg, #1B1512 0%, #241B16 55%, #2E221B 100%)`

**Ebene 2, Glutlicht** (festes Pseudo-Element über dem Grund, unter dem Inhalt):

- `radial-gradient(ellipse 70% 45% at 50% 110%, rgba(232,112,58,0.22) 0%, rgba(232,112,58,0.08) 45%, transparent 75%)`
- als eigenes Element mit `filter: blur(140px)`
- Auf Mobilgeräten (unter 768 px) Blur 80 px und Ellipse 90 % × 40 %. Auf einem echten Handy auf Ruckeln prüfen.

**Korn:** SVG-Rauschen (`feTurbulence`, baseFrequency 0.9, numOctaves 2) als Overlay mit 4 % Deckkraft über Ebene 1 und 2, `mix-blend-mode: overlay`. Es zählt nicht als dritte Hintergrundebene, weil es eine Struktur über den Verläufen ist. Ist es im Test nicht nötig, fällt es weg.

**Helle Flächen („Mehlbretter"):**

- Grund Mehl `#F1E7DA`, darauf feines Korn mit 3 % Deckkraft
- Radius 28 px. Am Handy reichen die Flächen bis 12 px an den Rand.
- Schatten von oben, weil das Licht von unten kommt: `0 -1px 0 rgba(255,255,255,0.5) inset, 0 -2px 0 rgba(232,112,58,0.28) inset, 0 30px 60px -30px rgba(0,0,0,0.6)`. Unten trägt das Brett eine dünne warme Glanzkante.
- Die Flächen **überlappen** die dunklen Sektionen um 48–64 px. Sie liegen wie Bretter auf dem Tisch, nicht in einem Raster.

**Übergänge:** Dunkle Sektionen gehen über 120 px weiche Verläufe ineinander über, nie mit einer harten Kante über die volle Breite.

**Bewegung im Hintergrund:** Das Glutlicht atmet. Die Deckkraft wandert über 28 Sekunden zwischen 0,20 und 0,25 hin und zurück (`ease-in-out`, nur `opacity`). Bei `prefers-reduced-motion: reduce` steht es still auf 0,22.

**Dunkle Variante:** Die Seite ist von Grund auf dunkel gedacht. Es gibt keinen hellen Modus der ganzen Seite. Die Mehlbretter sind die helle Ebene.

### C3. Typografie

**Display: Bodoni Moda** (Google Fonts, OFL, selbst gehostet als WOFF2). Bodoni stammt aus Parma: ein italienischer Schnitt, der nach Speisekarte und Ladenschild aussieht. Nur für Überschriften ab 32 px und nur auf **dunklem Grund**, dazu Preise auf der Statusseite.

- Schnitte: 500 und 600, plus 500 kursiv für genau eine Stelle (siehe C7)
- `font-optical-sizing: auto`

**Text und Bedienung: Schibsted Grotesk** (OFL, selbst gehostet). Ruhig, gut lesbar, mit Charakter.

- Schnitte: 400, 500, 700
- Für Preise und Zeiten `font-variant-numeric: tabular-nums`

**Auf den hellen Mehlbrettern sind Überschriften in Schibsted Grotesk 700, nicht in Bodoni.** So entsteht nicht das Muster „Creme-Grund plus Serifen-Display plus Terracotta" (siehe C11, Muster 2).

**Type-Scale (mobil → Desktop):**

| Rolle | Schrift | Größe | Zeilenabstand | Laufweite |
|---|---|---|---|---|
| Display (Hero) | Bodoni Moda 600 | `clamp(2.75rem, 9vw, 5.75rem)` | 0.95 | −0.02em |
| H2 auf dunkel | Bodoni Moda 500 | `clamp(2rem, 5.5vw, 3.5rem)` | 1.02 | −0.015em |
| H2 auf Mehl | Schibsted 700 | `clamp(1.625rem, 4vw, 2.25rem)` | 1.15 | −0.01em |
| H3 | Schibsted 700 | 1.25rem / 1.375rem | 1.25 | 0 |
| Fließtext | Schibsted 400 | 1.0625rem / 1.125rem | 1.6 | 0 |
| Speisekarte, Gericht | Schibsted 700 | 1.125rem | 1.3 | 0 |
| Speisekarte, Belag | Schibsted 400 | 1rem | 1.5 | 0 |
| Preis | Schibsted 700, tabular | 1.125rem | 1.3 | 0 |
| Klein (Allergene, Hinweise) | Schibsted 500 | 0.875rem | 1.45 | 0.01em |
| Knopf | Schibsted 700 | 1.0625rem | 1 | 0.005em |

Maximale Zeilenlänge im Fließtext: 62 Zeichen. Prüfe, dass beide Schriften alle Zeichen haben: ë é è ä ö ü ß ç ã õ « » € sowie das schmale geschützte Leerzeichen U+202F. Fehlt eines, wähle einen erweiterten Zeichensatz und melde es.

### C4. Layout und Sektionsrhythmus

**Konzept in einem Satz:** Ein dunkler Raum mit Ofenlicht, auf dem helle Bretter liegen. Auf den Brettern liest man und bestellt.

**Ausrichtung:** linksbündig und asymmetrisch. Überschriften beginnen in Spalte 1 von 12 und gehen nie über Spalte 9. Bilder brechen nach rechts aus dem Raster bis an den Rand. Zentriert ist nur die Statusseite des Ofenplans, weil dort der Ofen in der Mitte steht.

**Startseite, ASCII-Skizze (Handy links, Desktop rechts):**

```
HANDY                          DESKTOP
┌──────────────────┐           ┌──────────────────────────────────────────┐
│ Wortmarke  LB ▾ ☰│           │ La Belle Vallée   Karte Bestellen Tisch LB│
│                  │           │                                          │
│ Pizza aus dem    │           │ Pizza aus dem              ┌────────────┐│
│ Holzuewen,       │           │ Holzuewen,                 │ FOTO Ofen- ││
│ zu Furen.        │           │ zu Furen.                  │ öffnung,   ││
│ ┌──────────────┐ │           │ Satz ...                   │ Glut       ││
│ │ FOTO Ofen    │ │           │ ● Haut vun 18:00 un ...    │            ││
│ └──────────────┘ │           │                            └────────────┘│
│ ● Haut vun 18:00 │           │      (Glutlicht von unten)               │
├─┬──────────────┬─┤           │   ┌──────────────────────────────────┐   │
│ │ MEHLBRETT    │ │           │   │ MEHLBRETT: Status · Wartezeit ·  │   │
│ │ Wartezeit    │ │           │   │ [Online bestellen] [Uruffen]     │   │
│ │ [Online best.]│ │          │   └──────────────────────────────────┘   │
│ │ [Uruffen]    │ │           │                                          │
│ └──────────────┘ │           │ ████████ HOLZOFEN, randlos ███████████████│
│ ████ HOLZOFEN ███│           │ Véier Minutten am Holzuewen.   (Bild)    │
│ Véier Minutten…  │           │                                          │
│ ┌──────────────┐ │           │   ┌─────────── MEHLBRETT ──────────────┐ │
│ │ KAART-Auszug │ │           │   │ Kaart-Auszug   Margherita ... 0,00 │ │
│ │ 6 Pizzen     │ │           │   │ als Liste      Maison ...     0,00 │ │
│ └──────────────┘ │           │   └────────────────────────────────────┘ │
│ So bestellt Dir  │           │ So bestellt Dir online  1 · 2 · 3        │
│ 1 2 3 + Ofen-SVG │           │ (Ofenbogen-Animation)                    │
│ Beim Vito        │           │ Beim Vito: Foto Familie | Text           │
│ Stuff & Terrass  │           │ Stuff & Terrass: zwei Fotos versetzt     │
│ FAQ (Mehlbrett)  │           │ FAQ (Mehlbrett, schmal, links)           │
│ Kontakt + Zäiten │           │ Kontakt | Zäiten | Dësch-Ufro            │
│ Fußzeile         │           │ Fußzeile                                 │
└──────────────────┘           └──────────────────────────────────────────┘
```

**Rhythmus der Startseite:**

| # | Sektion | Typ | Grund |
|---|---|---|---|
| 1 | Hero | breit und ruhig, 88svh | dunkel |
| 2 | Heute & Bestellen | eng und dicht | Mehlbrett, überlappt den Hero um 64 px |
| 3 | Holzofen | ausbrechend: Bild randlos, Text darübergelegt | dunkel |
| 4 | Aus der Speisekarte | eng und dicht | Mehlbrett |
| 5 | So bestellen Sie online | breit und ruhig | dunkel, Ofenbogen-Zeichnung |
| 6 | Beim Vito (Familie) | asymmetrisch, Foto rechts randlos | dunkel |
| 7 | Gaststube, Terrasse, Advent | ausbrechend: zwei Fotos versetzt, eins überlappt die Sektionsgrenze | dunkel |
| 8 | Häufige Fragen | eng und dicht, schmal (max. 720 px), links | Mehlbrett |
| 9 | Kontakt, Öffnungszeiten, Tischanfrage | breit und ruhig, drei Spalten ab 1024 px | dunkel; Formular auf Mehlbrett |
| 10 | Fußzeile |  | Rauch |

Abstände: Sektionen nicht gleichmäßig.

- Hero → Brett: Überlappung
- Brett → Holzofen: 96 px
- Holzofen → Karte: Überlappung 48 px
- Karte → So bestellen: 144 px
- So bestellen → Beim Vito: 96 px
- Beim Vito → Gaststube: 64 px
- Gaststube → FAQ: 128 px
- FAQ → Kontakt: 112 px

Am Handy jeweils etwa 60 %.

### C5. Hero

- **Bild:** echtes Foto der Ofenöffnung mit Glut und einer Pizza auf dem Schieber `[FEHLT — Kunde liefert; bis dahin STOCK, siehe F]`. Am Desktop rechts, randlos bis an den rechten Rand, Seitenverhältnis 4:5. Am Handy unter der Überschrift, 4:3. Unterkante weich in den Grund verlaufend (Maske `linear-gradient(to bottom, #000 70%, transparent)`).
- **Überschrift (H1):** LB „Pizza aus dem Holzuewen, zu Furen." / DE „Pizza aus dem Holzofen, in Fouhren." Display-Schrift, Mehl.
- **Ein Satz darunter** (siehe E1), Asche.
- **Statuszeile** (menschliches Detail 1): ein kleiner Glutpunkt (8 px, Glut, atmet mit) plus Text aus den Öffnungszeiten. Wird im Browser berechnet, Fallback im HTML ist die Wochentabelle als Link „Öffnungszeiten".
- Keine Knöpfe im Hero: Die Hauptaktion steht direkt darunter auf dem Mehlbrett (Sektion 2), damit es pro Bildschirm eine Aktion bleibt.

### C6. Scroll-Leitidee

**„Je weiter man scrollt, desto näher kommt man an den Ofen."** Das Glutlicht vom unteren Rand wird über die ganze Seite stärker und breiter. Bei „So bestellen Sie online" und am Ende der Bestellseite steht man direkt vor der Ofenöffnung.

Umsetzung:

- **Glutlicht:** CSS Scroll-Driven Animation auf Ebene 2 mit `animation-timeline: scroll(root)`. Deckkraft von 0,22 auf 0,34, Skalierung von 1 auf 1,25 (`transform: scale`), Ursprung unten Mitte. Fallback ohne Unterstützung: ein Intersection Observer setzt an drei Punkten (Holzofen, So bestellen, Kontakt) die Stufen 0,22 / 0,28 / 0,34 per Klasse mit 600 ms Übergang.
- **Holzofen:** Das randlose Bild verschiebt sich beim Durchscrollen um höchstens 6 % nach oben (`transform: translateY`, Scroll-Driven). Der Text darauf bleibt still.
- **So bestellen Sie online:** Die Ofenbogen-Zeichnung (SVG, Ziegel-Linien 2 px in Glut) zeichnet sich beim Hineinscrollen einmal nach. Danach rollen drei kleine Scheiben (Bestellungen) in den Bogen. Die Schritte 1–3 erscheinen gestaffelt mit 0, 140 und 320 ms, aus links, unten und rechts, je 16 px Weg. Nur hier wird eingeblendet.
- **Gaststube:** Die beiden Fotos laufen beim Scrollen unterschiedlich schnell (Faktor 1 und 0,92). Mehr Parallaxe gibt es nicht.
- **Alles andere steht einfach da.** Es gibt keine weiteren Einblendungen.
- Jede Einblendung passiert einmal, nicht erneut beim Zurückscrollen. Bei `prefers-reduced-motion: reduce` ist alles sofort sichtbar, das Glutlicht steht fest auf 0,26, und der Ofenbogen ist fertig gezeichnet.

### C7. Maus-Interaktion (genau eine)

**Glutschein im Hero:** Unter `@media (hover: hover) and (pointer: fine)` folgt ein weicher Lichtfleck dem Zeiger, nur innerhalb des Hero: `radial-gradient(280px circle at var(--x) var(--y), rgba(232,112,58,0.10), transparent 70%)`.

- Position per `pointermove`, gedrosselt mit `requestAnimationFrame`, nur über CSS-Variablen
- Beim Verlassen des Hero blendet er in 400 ms aus
- Touch-Geräte bekommen nichts

### C8. Menschliche Details

1. **Statuszeile mit Stimme** (aus der einen Datenquelle, im Browser berechnet):
   - geöffnet: LB „Elo op, bis {Zäit}." / DE „Jetzt geöffnet, bis {Zeit}."
   - zwischen Mittag und Abend: LB „Haut vun 18:00 un op – den Uewen heizt schonn." / DE „Heute ab 18:00 geöffnet – der Ofen heizt schon vor."
   - Dienstag: LB „Dënschdes ass Ruhdag – fir den Uewen och." / DE „Dienstag ist Ruhetag – für den Ofen auch."
   - Sondertag: Text aus dem Admin
2. **Sonderwünsche als Einladung:** Jede Pizza im Warenkorb hat ein Feld „Sonderwunsch" mit dem Hinweis LB „Ouni Ënnen, extra schaarf, hallef-hallef? Schreift et derbäi. Wat geet, mécht de Chef." / DE „Ohne Zwiebeln, extra scharf, halb-halb? Schreiben Sie es dazu. Was geht, macht der Chef." Das kommt direkt aus den Bewertungen.
3. **404-Seite:** auf dunklem Grund ein Pizzaschieber als Strichzeichnung (SVG, Glut, 2 px), leer. Text LB „Dës Säit ass eis vum Schieber gerutscht." `[LB-Lektorat]` / DE „Diese Seite ist uns vom Schieber gerutscht." Darunter echte Links: „Zur Speisekarte", „Online bestellen", „Zur Startseite".
4. **Advent-Modus:** Schalter im Admin, automatisch vom 1. Advent bis zum 6. Januar.
   - Das Glutlicht bekommt einen zweiten, kleineren Lichtpunkt oben rechts (`radial-gradient(ellipse 30% 20% at 85% 10%, rgba(232,112,58,0.10), transparent 70%)`).
   - In der Sektion „Gaststube" erscheint das Adventsfoto mit dem Satz LB „D'Stuff ass geschmaacht – kommt laanscht." / DE „Die Gaststube ist geschmückt – kommen Sie vorbei."
   - Keine Schneeflocken, keine Animation.
5. **Hunde:** In Kontakt und FAQ steht LB „Hunn däerfe mat eran." / DE „Hunde dürfen mit rein."
6. **Handgemachte Spur:** Unter der H1 im Hero sitzt eine leicht unregelmäßige, von Hand gezogene Linie (SVG-Pfad, Glut, 2,5 px, 120 px breit, leicht ansteigend), wie ein Kreidestrich. Es gibt sie nur dort.

### C9. Signature-Feature: der Ofenplan

**Was es ist:** Wer online bestellt, sieht live, **wie viele Bestellungen noch vor ihm sind** und **wann seine Pizza ungefähr fertig ist**. Dargestellt wird das als Ofenbogen, in den die Bestellungen nacheinander hineinrollen. Das löst genau das Problem aus den Bewertungen: Niemand steht mehr zu früh an der Theke, und der Ofen nimmt online nicht mehr an, als er schafft.

**Es gibt den Ofenplan an drei Stellen:**

**1. Wartezeit-Anzeige vor dem Bestellen** (Startseite Sektion 2, Kopf der Bestellseite, Warenkorb):

- Zeile LB „Elo ongeféier {min}–{max} Minutte bis zum Ofhuelen." / DE „Gerade ca. {min}–{max} Minuten bis zur Abholung."
- Darunter klein LB „{n} Bestellungen virun Iech" / DE „{n} Bestellungen vor Ihnen" (Plural über `Intl.PluralRules`: „1 Bestellung", „keine Bestellung")
- Ist der Ofen voll (die Schätzung liegt über „Maximale Wartezeit"), dann:
  - LB „Den Uewen ass elo voll. Bestellt fir {Zäit} oder méi spéit – oder rufft eis un." / DE „Der Ofen ist gerade voll. Bestellen Sie für {Zeit} oder später – oder rufen Sie an."
  - Die Abholzeit „So schnell wie möglich" ist dann gesperrt.
- Außerhalb der Öffnungszeiten:
  - LB „Online-Bestellunge ginn erëm vun {Dag} {Zäit} un." / DE „Online-Bestellungen wieder ab {Tag} {Zeit}."
  - Vorbestellen für später am Tag ist erlaubt, ab Öffnung.

**2. Bestellablauf** (Seite „Online bestellen"):

1. **Pizzen aussuchen:** Speisekarte mit Mengenwahl (− 1 +, Knöpfe 48 × 48 px) und „Sonderwunsch" je Position.
2. **Warenkorb und Abholzeit:** Summe, die Wartezeit-Anzeige, die Abholzeit als Segment-Umschalter „So schnell wie möglich (ca. 25 Min.)" oder „Später", dazu eine Liste von Uhrzeiten im 15-Minuten-Raster, nur innerhalb der Öffnungszeiten und vor dem Annahmeschluss.
3. **Ihre Angaben:** Vorname, Telefon, E-Mail, Einwilligung (siehe G2).
4. **Bezahlen:** In der Demo die Seite „Demo-Zahlung" mit den Knöpfen „Zahlung erfolgreich simulieren", „Zahlung fehlschlagen lassen" und „Abbrechen". Gut sichtbar beschriftet: „Demo – es wird nichts bezahlt."
5. **Statusseite** (siehe 3).

Die Bestellseite zeigt oben eine Schrittleiste mit vier Schritten (`<ol>`, echte Reihenfolge) und der Wartezeit-Anzeige. Am Handy klebt unten eine Leiste mit „{n} Pizzen · {Summe}" und dem Knopf „Weiter zur Abholzeit", „Weiter zu Ihren Angaben" oder „Jetzt bezahlen". Der Knopf heißt in jedem Schritt so, wie der nächste Schritt heißt.

**3. Statusseite: „Ären Tour am Uewen" / „Ihr Platz am Ofen"**

- **Mitte oben:** der **Ofenbogen** als SVG, rund 320 px breit am Handy. Ziegelbogen in Ziegel-Linien, im Inneren Glut als radialer Verlauf. Davor eine Reihe runder Scheiben (Pizzen):
  - Bestellungen vor Ihnen: Scheiben in Asche
  - Ihre Bestellung: Scheibe in Glut mit Ihrem Anfangsbuchstaben (Bodoni Moda, Ruß)
  - was gerade im Ofen ist: Scheiben im Bogen, leicht leuchtend
  - **Keine Namen anderer Gäste**, nur Scheiben.
  - Rückt die Schlange vor, rollen die Scheiben in 600 ms nach links in den Bogen (nur `transform`).
- **Darunter groß** (Bodoni Moda auf dunkel, Zahlen tabular):
  - wartend: LB „Virun Iech: {n} Bestellungen" / DE „Vor Ihnen: {n} Bestellungen"
  - im Ofen: LB „Är Pizza ass am Uewen." / DE „Ihre Pizza ist im Ofen."
  - fertig: LB „Prett." / DE „Fertig."
- **Darunter:**
  - wartend: LB „Är Pizza kënnt an ongeféier {m} Minutten an den Uewen. Ofhuelen géint {Zäit}." / DE „Ihre Pizza kommt in ca. {m} Minuten in den Ofen. Abholen gegen {Zeit}."
  - fertig: LB „Är Bestellung {Nr} waart op der Theek op Iech." / DE „Ihre Bestellung {Nr} wartet an der Theke auf Sie."
- **Stufenleiste** (`<ol>`, vier Stufen, die aktuelle hervorgehoben, nicht nur über Farbe, sondern mit Häkchen und Text):
  - LB: Bezuelt → Waart → Am Uewen → Prett zum Ofhuelen
  - DE: Bezahlt → Wartet → Im Ofen → Abholbereit
- **Mehlbrett darunter:** Bestellnummer, Positionen mit Sonderwünschen, Summe, Adresse mit Link „Weg zu uns" (öffnet die Karten-App), Telefon „Etwas stimmt nicht? Rufen Sie an: 83 44 13."
- **Aktualisierung:** alle 20 Sekunden. Änderungen werden über eine `aria-live="polite"`-Zeile angesagt. Ohne JavaScript lädt die Seite per `<meta http-equiv="refresh" content="30">` neu.
- **Ehrlichkeit:** Zeiten immer als Spanne auf 5 Minuten gerundet („ca. 15–20 Minuten"), nie minutengenau. Ist eine Bestellung über ihrer Schätzung, steht dort LB „Et dauert e bësse méi laang. Mir sinn drun." / DE „Es dauert etwas länger. Wir sind dran." und keine rückwärts zählende Uhr.

**Berechnung** (eine Funktion `estimateQueue()` in `src/lib/ofen.ts`, getestet):

- Eingaben: wartende und laufende Bestellungen in Reihenfolge mit Pizzaanzahl und Zeitstempel; aus dem Admin (Modul „Ofen & Bestellung"): Pizzen pro Ofengang, Minuten pro Ofengang, Vorbereitungszeit, Puffer.
- Pizzen vor dir ÷ Pizzen pro Ofengang, aufgerundet = Ofengänge vor dir. Wartezeit = Ofengänge × Minuten pro Ofengang + Vorbereitungszeit + Puffer. Ausgabe als Spanne [Wartezeit, Wartezeit + Minuten pro Ofengang], auf 5 Minuten gerundet.
- Getränke und Desserts zählen nicht als Ofenlast. Pasta zählt `[UNBESTÄTIGT — kommt Pasta auch in den Ofen? Beim Kunden fragen; bis dahin zählt jedes Gericht der Kategorie „Ofen" laut Datensatz]`.
- Unit-Tests: leere Schlange, eine Bestellung, genau volle Ofengänge, Grenze zur maximalen Wartezeit, Bestellung über ihrer Schätzung.

**Technik und Demo:**

- Schnittstellen in `src/lib/orders/`: `OrderSource` (liefert die Schlange und den Status einer Bestellung) und `PaymentProvider` (legt eine Zahlung an, prüft sie). In dieser Runde gibt es nur `DemoOrderSource` und `DemoPaymentProvider`.
- **Demo-Schlange:** startet mit 3 zufälligen Bestellungen (2, 1 und 4 Pizzen). Sie rückt in Demo-Zeit vor: 1 Demo-Minute = 3 echte Sekunden, umschaltbar. Gespeichert wird in `sessionStorage`.
- Auf der Statusseite gibt es in der Demo eine kleine, klar abgesetzte **Vorführleiste** (Asche auf Rauch, unten, mit „Demo"-Abzeichen): „Nächste Bestellung fertig", „Zeit vorspulen (+5 Min.)", „Neue Bestellung vor mir", „Zurücksetzen". Damit führt Nave am Freitag den Ablauf vor, ohne zu warten.
- Den Demo-Code gibt es nur in Vorschau-Builds (`SITE_ENV=preview`). Im Live-Build steht `ordering.mode = "off"`: Die Bestellseite zeigt dann LB „Online bestellen gëtt et geschwënn. Bis dohin: rufft eis un, 83 44 13." / DE „Online-Bestellung kommt bald. Bis dahin: rufen Sie an, 83 44 13." Sie bleibt indexierbar, weil die Speisekarte darauf steht.
- Später (Phase 2, **nicht jetzt bauen**): `SupabaseOrderSource` (Region EU) und `MollieProvider`. Die Zahlung wird immer beim Anbieter nachgelesen, nie aus dem Webhook-Inhalt übernommen. Dazu kommt eine Küchenansicht. Diese weicht vom Admin-Standard ab und braucht eine eigene Freigabe von Nave.
- **Ohne JavaScript:**
  - Die Speisekarte steht vollständig im HTML.
  - Der Bestellablauf ist ein normales Formular (Mengenfelder als `<input type="number">`, Abholzeit als `<select>`), das per POST an eine Worker-Route geht. In der Demo antwortet sie mit der Demo-Zahlungsseite.
  - Die Statusseite rendert der Worker serverseitig (`/api/order-status`, in der Demo mit fester Beispielschlange) und lädt per Meta-Refresh neu.
- Im Ofen-Modul im Admin steht die Wartezeit-Formel in einem Satz erklärt, mit einem Rechenbeispiel aus den aktuellen Werten.

### C10. Wiedererkennbare Komponenten (für alle Seiten)

- **Primärknopf:**
  - Glut-Fläche, Ruß-Schrift, Schibsted 700, mindestens 52 px hoch, Radius 999, Innenabstand 0 28 px
  - Hover: Fläche `#F07E48`, Schatten `0 10px 30px -12px rgba(232,112,58,0.6)` (wirkt wie Licht von unten)
  - Fokus: 3 px Mehl-Ring mit 3 px Abstand
  - **Kein „→"** hinter Knopftexten
- **Sekundärknopf:** Umriss 1,5 px Mehl auf dunkel beziehungsweise Ruß auf Mehl, gleiche Größe.
- **Anrufknopf:** sekundär, mit Telefon-Symbol, `href="tel:+352834413"`.
- **Speisekarte:** keine Karten. Eine typografische Liste wie auf einer Tafel:
  - Name links, Preis rechts, dazwischen eine gepunktete Führungslinie (`border-bottom: 2px dotted` in `#C9B8A6` auf Mehl). Darunter Belag in `#5E4E42` und die Allergene als kurze Ziffernfolge mit Erklärung am Kategorienende.
  - Merkmale als kleine Worte („vegetaresch", „schaarf"), nicht als bunte Abzeichen.
  - Foto pro Gericht nur, wenn eins da ist, dann rund 88 px, rechts neben dem Namen.
- **Mengenwahl:** − und + als runde Knöpfe 48 × 48, Zahl dazwischen, Tastatur und Screenreader-tauglich (`aria-label` „Margherita: eine Pizza mehr").

### C11. Die zehn verbotenen Standardmuster

Prüf deine Arbeit beim Bauen gegen diese Liste. Sie sind nicht verboten, müssen aber eine bewusste Entscheidung für diese Firma sein:

1. Flacher Vollton als Seitenhintergrund ohne jede Tiefe
2. Cremefarbener Hintergrund (~#F4F1EA) mit Serifen-Display und Terracotta-Akzent (~#D97757)
3. Fast schwarzer Hintergrund mit einem grellen Grün- oder Rot-Akzent
4. Zeitungslayout: Haarlinien, Radius 0, enge Spalten
5. Der SaaS-Karten-Baukasten: alles in gleich große abgerundete Karten geschnitten, überall derselbe Radius, überall derselbe weiche graue Schatten, Farbverläufe als Deko
6. Template-Beiwerk: gesperrte VERSALIEN-Labels über jeder Überschrift, Meta-Angaben mit Mittelpunkten verbunden (`A · B · C`), „WORT — Fragment" mit Gedankenstrich, #111 statt echtem Schwarz, Monospace für kleine Labels, ein „→" hinter jedem Button-Text
7. Ein einzelnes Wort in der Überschrift farbig oder kursiv hervorgehoben
8. Nummerierung 01 / 02 / 03, obwohl der Inhalt gar keine Reihenfolge ist
9. Jede Sektion gleich hoch, gleich gepolstert, gleich aufgebaut
10. Jede Sektion fadet beim Scrollen von unten ein

**Bewusste Entscheidungen in diesem Projekt:**

- **Zu 2:** Mehl-Flächen sind nie Seitengrund, sondern Bretter auf dunklem Grund. Auf ihnen gibt es keine Serifen-Überschriften. Glut ist ein Licht und kein Terracotta-Flächenton.
- **Zu 3:** Der dunkle Grund ist warmes Braunschwarz, Glut ist gedämpftes Orange. Beides kommt aus dem Ofen und ist nicht grell.
- **Zu 7:** Es gibt genau eine Ausnahme: In der H2 der Holzofen-Sektion steht die Zahl („Véier" / „Vier") in Bodoni Moda kursiv, weil die vier Minuten die Aussage sind. Sonst nirgends.
- **Zu 8:** Nummeriert sind nur der Bestellablauf, die Stufen des Ofenplans und die Anleitung „So bestellen Sie online". Das sind echte Reihenfolgen.
- **Zu 5:** Die Speisekarte ist eine Liste, keine Karten. Die Mehlbretter sind wenige, große, unterschiedlich breite Flächen.

---

## D. Seitenaufbau

### D1. Seiten

| Seite | Inhalt | indexierbar |
|---|---|---|
| Startseite | Sektionen 1–10 wie in C4 | ja |
| Speisekarte | alle Kategorien, Allergen-Legende, Hinweis „Online bestellen" | ja |
| Online bestellen | Bestellablauf mit Ofenplan (C9); im Live-Build vorerst die Speisekarte mit Hinweis „kommt bald" | ja |
| Bestellstatus | Statusseite des Ofenplans, mit Parametern | nein (`noindex`, nicht in der Sitemap) |
| Demo-Zahlung | nur im Vorschau-Build | nein |
| Tisch anfragen | Formular G1 | ja |
| Tisch angefragt (Danke) | Bestätigung | nein |
| Bestellbedingungen | erst mit `ordering.mode = "live"` (Phase 2); in dieser Runde nur als Platzhalter-Datei im Repo, nicht verlinkt | später |
| Impressum | nach Standard Abschnitt 11 | ja |
| Datenschutz | nach Standard Abschnitt 11; Abschnitte zu Bestellung und Zahlung als `[FEHLT — Phase 2]` vorbereitet | ja |
| 404 | C8 Punkt 3 | — |
| `/admin/` | Nave-Admin (Etappe 6) | nein |

Keine Seiten pro Ortschaft. Keine Leistungsdetailseiten. Es gibt kein Team-Raster: Die Familie steht in einer Sektion.

### D2. Startseite im Detail

1. **Hero** (breit und ruhig): H1, ein Satz, Statuszeile, Foto. *Im Admin änderbar:* H1, Satz, Foto `hero.ofen`.
2. **Heute & Bestellen** (eng und dicht, Mehlbrett): Statuszeile lang, Wartezeit-Anzeige des Ofenplans, Primärknopf „Online bestellen", Anrufknopf „Uruffen: 83 44 13". Klein darunter: „Kaart a bar · Zum Mataholen". *Änderbar:* Texte. Öffnungszeiten über das Modul.
3. **Holzofen** (ausbrechend, randlos): Foto `ofen.feuer`, darauf H2 „*Véier* Minutten am Holzuewen." und zwei Sätze. *Änderbar:* Texte, Foto.
4. **Aus der Speisekarte** (eng und dicht, Mehlbrett): sechs Gerichte mit Merkmal „Hausspezialitéit" aus dem Speisekarten-Modul, als Liste. Link „Ganz Kaart ukucken" / „Ganze Speisekarte ansehen". *Änderbar:* über das Modul, Datenblöcke anklickbar.
5. **So bestellen Sie online** (breit und ruhig): drei Schritte als `<ol>` mit Ofenbogen-Zeichnung. Knopf „Online bestellen". *Änderbar:* Texte.
6. **Beim Vito** (asymmetrisch): Foto `familie` `[FEHLT]`, H2 „Beim Vito", zwei bis drei Sätze `[FEHLT — wer ist wer, seit wann, nicht erfinden]`, Namen mit Rolle. Fehlen die Angaben, rendert die Vorschau die Sektion mit sichtbarer Markierung `data-open-point`. Der Live-Build blendet die Sektion aus, bis Inhalte bestätigt sind. *Änderbar:* Texte, Foto, Namen als Liste.
7. **Gaststube & Terrasse** (ausbrechend): zwei versetzte Fotos `stuff.innen`, `terrass`, je ein Satz. Im Advent-Modus ersetzt `advent` das erste Foto. *Änderbar:* Texte, Fotos.
8. **Häufige Fragen** (eng und dicht, Mehlbrett schmal): `<details>`/`<summary>`, Fragen aus E4. *Änderbar:* als Liste (Frage, Antwort).
9. **Kontakt** (breit und ruhig): Adresse mit Link „Weg zu uns" und einer statischen Kartenansicht (selbst erzeugtes Bild, keine eingebettete Google-Karte; Klick öffnet Google Maps in neuem Tab), Telefon, Öffnungszeiten-Tabelle mit Sondertagen, Hinweis Hunde. Auf einem Mehlbrett das Formular „Dësch ufroen" / „Tisch anfragen" (G1). *Änderbar:* Texte. Zeiten über das Modul.
10. **Fußzeile:**
    - Wortmarke, Adresse, Telefon, Kurzform der Öffnungszeiten aus derselben Quelle
    - Sprachumschalter
    - Links „Impressum", „Dateschutz" / „Datenschutz"
    - dezenter Link „Login" (`rel="nofollow"`)
    - Zeile „Website: Nave" `[UNBESTÄTIGT — Nave entscheidet]`

### D3. Navigation

- **Desktop:** Wortmarke links. Rechts „Kaart", „Bestellen", „Dësch ufroen" und der Sprachumschalter, dazu der Anrufknopf als Sekundärknopf.
- **Handy:** Wortmarke und ein Menüknopf. Das Menü ist ein Vollbild-Panel auf Ruß mit großen Links (28 px), Anrufknopf und Öffnungszeiten.
- Auf der Startseite erscheint am Handy nach dem Hero unten eine schmale feste Leiste mit „Online bestellen" und einem Telefon-Symbol. Die Leiste verschwindet über der Fußzeile und im Bestellablauf.

---

## E. Inhalte

Standardsprache ist Luxemburgisch, inhaltliche Vorlage ist Deutsch. Unten stehen LB und DE. FR und EN übersetzt du aus der deutschen Vorlage, im selben Ton. **Alle luxemburgischen Texte sind Entwürfe** und kommen in `OFFENE-PUNKTE.md` unter „LB-Lektorat". Schreibweise nach LOD (lod.lu).

Ton: freundlich, direkt, kurz. „Dir/Iech" im Luxemburgischen, „Sie" im Deutschen, „vous" im Französischen. Keine Ausrufezeichen, keine Emojis.

### E1. Hero

- LB H1: „Pizza aus dem Holzuewen, zu Furen."
- LB Satz: „All Pizza kënnt bei eis an den handgemauerten Holzuewen. Iesst an der Stuff oder op der Terrass – oder bestellt online a kuckt, wéini Är Pizza prett ass."
- DE H1: „Pizza aus dem Holzofen, in Fouhren."
- DE Satz: „Jede Pizza kommt bei uns in den handgemauerten Holzofen. Essen Sie in der Gaststube oder auf der Terrasse – oder bestellen Sie online und sehen Sie, wann Ihre Pizza fertig ist."

### E2. Holzofen

- LB H2: „Véier Minutten am Holzuewen."
- LB Text: „Sou laang brauch eng Pizza an eisem Uewen, je no Beleeg e puer Sekonnen méi oder manner. Den Uewen ass vun Hand gemauert a gëtt mat Holz gehëtzt – dofir kritt de Rand seng Blosen an de Buedem bleift knusprech."
- DE H2: „Vier Minuten im Holzofen."
- DE Text: „So lange braucht eine Pizza in unserem Ofen, je nach Belag ein paar Sekunden mehr oder weniger. Der Ofen ist von Hand gemauert und wird mit Holz geheizt – deshalb bekommt der Rand seine Blasen und der Boden bleibt knusprig."
- `[UNBESTÄTIGT — Backzeit, Holzbefeuerung und „von Hand gemauert" beim Kunden bestätigen; stammt aus Bewertungen]`

### E3. So bestellen Sie online

- LB H2: „Sou bestellt Dir online."
- 1. LB „Pizzaen eraussichen" – „Sicht op der Kaart aus, wat Dir wëllt. Sonderwënsch schreift Dir direkt derbäi."
- 2. LB „Bezuelen" – „Dir bezuelt direkt beim Bestellen. Da kënnt Är Bestellung an d'Rei."
- 3. LB „Nokucken an ofhuelen" – „Op Ärem Handy gesitt Dir, wéi vill Bestellunge nach virun Iech sinn a wéini Är Pizza prett ass."
- DE H2: „So bestellen Sie online."
- 1. DE „Pizzen aussuchen" – „Wählen Sie auf der Speisekarte, was Sie möchten. Sonderwünsche schreiben Sie direkt dazu."
- 2. DE „Bezahlen" – „Sie bezahlen direkt beim Bestellen. Dann reiht sich Ihre Bestellung ein."
- 3. DE „Zusehen und abholen" – „Auf Ihrem Handy sehen Sie, wie viele Bestellungen noch vor Ihnen sind und wann Ihre Pizza fertig ist."
- Fußnote, DE: „Online gibt es nur Abholung. Liefern tun wir nicht." `[UNBESTÄTIGT — Lieferung wird mit dem Kunden geklärt]`

### E4. Häufige Fragen

Die Antwort steht im ersten Satz. Deutsche Vorlage, LB-Entwürfe darunter. Platzhalter in geschweiften Klammern kommen aus der Datenquelle.

1. **Wann haben Sie geöffnet?** „Mittwoch bis Montag von {Mittag} und von {Abend}, dienstags ist Ruhetag. Betriebsferien und Feiertage stehen immer aktuell oben auf dieser Seite." LB: **Wéini hutt Dir op?** „Mëttwochs bis méindes vun {Mëtteg} a vun {Owend}, dënschdes ass Ruhdag. Congéen a Feierdeeg stinn ëmmer aktuell uewen op dëser Säit."
2. **Kann ich Pizza zum Mitnehmen bestellen?** „Ja, online mit Bezahlung oder telefonisch unter 83 44 13. Online sehen Sie direkt, wann Ihre Pizza fertig ist." LB: **Kann ech Pizza zum Matuhuelen bestellen?** „Jo, online mat Bezuelen oder um Telefon um 83 44 13. Online gesitt Dir direkt, wéini Är Pizza prett ass."
3. **Wie lange dauert eine Pizza zum Mitnehmen?** „Im Ofen etwa vier Minuten – wie lange Sie insgesamt warten, hängt davon ab, wie viele Bestellungen vor Ihnen sind. Die Online-Bestellung zeigt Ihnen das vorher an." LB: **Wéi laang dauert eng Pizza zum Matuhuelen?** „Am Uewen ongeféier véier Minutten – wéi laang Dir am Ganzen waart, hänkt dovun of, wéi vill Bestellunge virun Iech sinn. D'Online-Bestellung weist Iech dat virdrun."
4. **Warum muss ich online direkt bezahlen?** „Damit Ihre Pizza wirklich für Sie gebacken wird und niemand vergeblich wartet. Bezahlen können Sie mit Karte und den Zahlarten, die beim Bezahlen angezeigt werden." LB: **Firwat muss ech online direkt bezuelen?** „Dass Är Pizza wierklech fir Iech gebak gëtt an keen ëmsoss waart. Bezuele kënnt Dir mat Kaart an de Bezuelméiglechkeeten, déi beim Bezuelen ugewise ginn."
5. **Kann ich Sonderwünsche angeben?** „Ja, schreiben Sie sie bei der Bestellung zur Pizza dazu oder sagen Sie es beim Bestellen am Tisch. Was geht, macht der Chef." LB: **Kann ech Sonderwënsch uginn?** „Jo, schreift se bei der Bestellung bei d'Pizza oder sot et beim Bestellen um Dësch. Wat geet, mécht de Chef."
6. **Kann ich mit Karte bezahlen?** „Ja, im Restaurant zahlen Sie mit Karte oder bar." LB: **Kann ech mat Kaart bezuelen?** „Jo, am Restaurant bezuelt Dir mat Kaart oder bar."
7. **Darf mein Hund mit?** „Ja, Hunde dürfen mit rein." LB: **Däerf mäin Hond mat?** „Jo, Hunn däerfe mat eran."
8. **Gibt es vegetarische Pizza?** „Ja, zum Beispiel die Vegetarienne. Auf der Speisekarte sind alle vegetarischen Gerichte gekennzeichnet." LB: **Gëtt et vegetaresch Pizza?** „Jo, zum Beispill d'Vegetarienne. Op der Kaart sinn all vegetaresch Platen gekennzeechent."
9. **Liefern Sie auch?** „Nein, im Moment gibt es nur Abholung." `[UNBESTÄTIGT]` LB: **Liwwert Dir och?** „Nee, de Moment gëtt et just Ofhuelen."
10. **Kann ich für eine Gruppe reservieren?** „Ja, über das Formular „Tisch anfragen" oder telefonisch. Ab 12 Personen rufen Sie uns bitte an." LB: **Kann ech fir e Grupp reservéieren?** „Jo, iwwer de Formulaire „Dësch ufroen" oder um Telefon. Vun 12 Leit un rufft eis w.e.g. un."

`[UNBESTÄTIGT — FAQ 4, 9 und 10 beim Kunden bestätigen; Parkmöglichkeiten erfragen und gegebenenfalls als Frage ergänzen]`

### E5. Weitere Texte

- **Gaststube**
  - DE: „Rustikal, gemütlich, mit Holz und warmem Licht. Im Sommer sitzen Sie draußen auf unserer kleinen Terrasse."
  - LB: „Rustikal a gemittlech, mat Holz a waarmem Liicht. Am Summer sëtzt Dir dobaussen op eiser klenger Terrass."
- **Tischanfrage, Einleitung**
  - DE: „Sagen Sie uns, wann Sie kommen möchten und mit wie vielen Personen. Wir rufen Sie zur Bestätigung an."
  - LB: „Sot eis, wéini Dir komme wëllt a mat wéi ville Leit. Mir ruffen Iech un, fir et ze confirméieren."
- **Speisekarte, Kopf**
  - DE: „Unsere Karte. Pizza aus dem Holzofen, Pasta und mehr. Allergene stehen bei jedem Gericht."
  - LB: „Eis Kaart. Pizza aus dem Holzuewen, Pasta a méi. D'Allergener stinn bei all Plat."
- **Danke Tischanfrage**
  - DE: „Ihre Anfrage ist angekommen. Wir rufen Sie unter {Telefon} an und bestätigen den Tisch – meist am selben Tag. Eilt es? Rufen Sie uns an: 83 44 13."
  - LB: „Är Ufro ass ukomm. Mir ruffen Iech op der {Telefon} un a confirméieren den Dësch – meeschtens nach deeselwechten Dag. Ass et dréngend? Rufft eis un: 83 44 13."

### E6. Speisekarte (Beispieldaten)

Lege `src/data/menu.json` mit diesen Gerichten als **Beispieldaten** an. Jedes trägt `example: true` und den Preis `null`. Die Vorschau zeigt sie mit „Beispillpräis" / „Beispielpreis" und einem Demo-Preis aus `demoPrice`. Im Live-Build erscheinen Gerichte mit `example: true` nie.

- **Kategorie Pizza** (Ofenlast ja): Margherita, Pizza Maison, Pizza Scampi, Pizza Capricciosa, Vegetarienne, Prosciutto (Schinken)
- **Kategorie Pasta** (Ofenlast `[UNBESTÄTIGT]`): Lasagne
- **Kategorie Dessert** (Ofenlast nein): Tiramisu `[UNBESTÄTIGT, nur als Beispiel]`
- **Kategorie Getränke** (Ofenlast nein): Mineralwasser 0,5 l `[Beispiel]`

Beläge erfindest du nicht. Wo sie fehlen, steht „[FEHLT — Belag laut Karte]".

---

## F. Bilder

**Grading** für alle Fotos, als CSS-Klasse `.foto` und nicht in die Datei gebrannt:

- `filter: saturate(0.92) contrast(1.06) brightness(0.96)`
- darüber ein Pseudo-Element mit `linear-gradient(0deg, rgba(232,112,58,0.16) 0%, rgba(27,21,18,0) 55%)` in `mix-blend-mode: soft-light`, als Glut von unten
- Auf den Mehlbrettern ist der Verlauf schwächer (0,08).

Lichtstimmung: abends, warm, Licht von unten oder von der Seite. Keine Tageslicht-Fotos im Hero.

| Foto-Platz | Sektion | Motiv | Quelle |
|---|---|---|---|
| `hero.ofen` | Hero | Ofenöffnung mit Glut, Pizza auf dem Schieber | Kunde `[FEHLT]`; bis dahin `[STOCK — durch echtes Foto ersetzen, sobald vorhanden]`, Unsplash, Suche „wood fired oven pizza peel flames", ohne erkennbare Personen |
| `ofen.feuer` | Holzofen | Nahaufnahme Glut und Ziegel, randlos | Kunde `[FEHLT]`; Stock: Unsplash „wood fire oven bricks embers" `[STOCK]` |
| `karte.pizza` | Speisekarte (Kopf) | eine Pizza von oben auf Holz, eng beschnitten | Kunde `[FEHLT]`; Stock: Pexels „pizza top view wooden board" `[STOCK]` |
| `familie` | Beim Vito | Familie oder Chef am Ofen | **nur echtes Foto** `[FEHLT]`, nie Stock. Ohne Foto: Sektion ohne Bild, nur Text |
| `stuff.innen` | Gaststube | rustikale Gaststube am Abend | Kunde oder Google-Profil nach Absprache `[FEHLT]`; kein Stock |
| `terrass` | Gaststube | kleine Terrasse | Kunde `[FEHLT]`; kein Stock |
| `advent` | Gaststube (Advent) | Weihnachtsdeko in der Gaststube | Kunde `[FEHLT]` — **jetzt im Dezember fotografieren lassen** |
| `bestellen.tuete` | Bestellseite, Kopf | Pizzakarton oder Hände übergeben eine Pizza | Kunde `[FEHLT]`; Stock nur ohne Gesicht `[STOCK]`. **Keine Alufolie im Bild.** |
| `og.default` | Open Graph | Ofenöffnung mit Wortmarke, 1200 × 630 | aus `hero.ofen` erzeugt |

Stockbilder: Lizenz prüfen und Quelle in `src/assets/CREDITS.md` notieren. Jedes Stockbild hat seinen Foto-Platz im Admin. Dateien heißen nach dem Motiv (`holzofen-glut-schieber.jpg`).

---

## G. Formulare

### G1. Tisch anfragen (`/api/contact`, Typ `reservation`)

Felder, so wenige wie möglich:

1. **Datum**
   - Pflicht, `type="date"`, `min` heute, `max` heute + 60 Tage
   - Dienstage und Sondertage „geschlossen" sind nicht wählbar
   - Fehler DE: „Wählen Sie einen Tag, an dem wir geöffnet haben – dienstags ist Ruhetag."
2. **Uhrzeit**
   - Pflicht, `<select>` im 15-Minuten-Raster innerhalb der Öffnungszeiten des gewählten Tags, letzte Zeit 45 Minuten vor Schluss
   - ohne JavaScript alle Zeiten beider Fenster
3. **Personen**
   - Pflicht, `type="number"`, 1–30, vorbelegt 2
   - ab 13: Hinweis DE „Für Gruppen ab 12 Personen rufen Sie uns bitte an: 83 44 13." Absenden bleibt möglich.
4. **Name** — Pflicht, `autocomplete="name"`
5. **Telefon**
   - Pflicht, `type="tel"`, `autocomplete="tel"`
   - Hinweis DE: „Wir rufen Sie zur Bestätigung an."
6. **E-Mail** — optional, `type="email"`, `autocomplete="email"`
7. **Bemerkung**
   - optional, `textarea`
   - Hinweis DE: „Zum Beispiel: Kinderstuhl, Hund, Geburtstag."
8. **Einwilligung** — Pflicht, nicht vorangekreuzt, Link zur Datenschutzerklärung

Knopf: LB „Dësch ufroen" / DE „Tisch anfragen".

Mail:

- Empfänger `MAIL_TO_RESERVATION` `[FEHLT — Kunde nennt die Adresse]`
- Absender `MAIL_FROM` `[FEHLT, z. B. noreply@<Live-Domain>]`
- `Reply-To` ist der Gast, wenn er eine E-Mail angegeben hat
- Betreff: „Tischanfrage {Datum, Wochentag} {Uhrzeit} – {Personen} Pers. – {Name}"
- Die Mail beginnt mit Datum, Uhrzeit, Personen und Telefon in großen Zeilen. Der Kunde liest sie am Handy und ruft direkt zurück.

Vorbefüllen: `?personen=4#tisch` belegt die Personenzahl vor. Der Anker `#tisch` ist in allen Sprachen gleich.

Etappe 5 (echter Versand) kommt erst nach der Präsentation. Bis dahin zeigt das Formular in der Vorschau die Danke-Seite mit dem Hinweis „Demo – es wurde nichts verschickt."

### G2. Bestellung (Teil des Ofenplans, C9)

1. **Vorname** — Pflicht, `autocomplete="given-name"`. Hinweis DE: „So rufen wir Sie an der Theke auf."
2. **Telefon** — Pflicht, `autocomplete="tel"`. Hinweis DE: „Falls etwas mit Ihrer Bestellung ist."
3. **E-Mail** — Pflicht, `autocomplete="email"`. Hinweis DE: „Dorthin schicken wir den Link zu Ihrem Platz am Ofen."
4. **Abholzeit** — Pflicht, siehe C9.
5. **Sonderwunsch je Position** — optional, max. 120 Zeichen.
6. **Einwilligung** — Pflicht, nicht vorangekreuzt. Dazu `[FEHLT — Phase 2]`: Zustimmung zu den Bestellbedingungen.

Knöpfe je Schritt: „Weiter zur Abholzeit", „Weiter zu Ihren Angaben", „Jetzt bezahlen".

Maximal 12 Pizzen pro Online-Bestellung (Wert aus dem Admin). Darüber sperrt der Knopf, und der Hinweis lautet DE „Für mehr als {max} Pizzen rufen Sie uns bitte an: 83 44 13."

---

## H. SEO

### H1. Suchbegriffe

| Sprache | Kenner | Laie |
|---|---|---|
| DE | Holzofenpizza Vianden, Pizzeria Fouhren, italienisches Restaurant Vianden, Pizza zum Mitnehmen Tandel | Pizza in der Nähe Vianden, Pizza abholen Vianden, wo gibt es gute Pizza bei Vianden, Restaurant Dienstag Vianden |
| LB | Pizzeria Furen, Holzuewe-Pizza Veianen | Pizza bei Veianen, Pizza ofhuelen Furen |
| FR | pizza au feu de bois Vianden, pizzeria Fouhren, restaurant italien Vianden | pizza à emporter Vianden, où manger une pizza près de Vianden |
| EN | wood-fired pizza Vianden, pizzeria Fouhren Luxembourg | pizza near Vianden, takeaway pizza Vianden |

Ortsbezug natürlich im Text: „zu Furen, bei Veianen" / „in Fouhren bei Vianden". Keine Ortslisten.

### H2. URLs

| Seite | LB (Standard) | DE | FR | EN |
|---|---|---|---|---|
| Start | `/lb/` | `/de/` | `/fr/` | `/en/` |
| Speisekarte | `/lb/kaart/` | `/de/speisekarte/` | `/fr/carte/` | `/en/menu/` |
| Online bestellen | `/lb/bestellen/` | `/de/bestellen/` | `/fr/commander/` | `/en/order/` |
| Bestellstatus (noindex) | `/lb/bestellen/status/` | `/de/bestellen/status/` | `/fr/commander/suivi/` | `/en/order/status/` |
| Demo-Zahlung (nur Vorschau) | `/lb/bestellen/demo-bezuelen/` | `/de/bestellen/demo-zahlung/` | `/fr/commander/paiement-demo/` | `/en/order/demo-payment/` |
| Tisch anfragen | `/lb/desch-ufroen/` | `/de/tisch-anfragen/` | `/fr/reserver-une-table/` | `/en/book-a-table/` |
| Danke (noindex) | `/lb/desch-ufroen/merci/` | `/de/tisch-anfragen/danke/` | `/fr/reserver-une-table/merci/` | `/en/book-a-table/thank-you/` |
| Bestellbedingungen (Phase 2) | `/lb/bestellconditiounen/` | `/de/bestellbedingungen/` | `/fr/conditions-de-commande/` | `/en/order-terms/` |
| Impressum | `/lb/impressum/` | `/de/impressum/` | `/fr/mentions-legales/` | `/en/legal-notice/` |
| Datenschutz | `/lb/dateschutz/` | `/de/datenschutz/` | `/fr/protection-des-donnees/` | `/en/privacy/` |

LB-Slugs gehören zum Lektorat. `/` leitet per 301 auf `/lb/` weiter.

### H3. Title und Description

Die Längen prüft `npm run check`. Wo ein Wert außerhalb 50–60 beziehungsweise 150–160 Zeichen liegt, passe minimal an, ohne die Aussage zu ändern.

**DE**

- Start — T: „La Belle Vallée – Holzofenpizza in Fouhren bei Vianden" · D: „Pizza aus dem handgemauerten Holzofen in Fouhren bei Vianden. Essen Sie in der Gaststube oder bestellen Sie online und sehen Sie, wann Ihre Pizza fertig ist."
- Speisekarte — T: „Speisekarte mit Pizza und Pasta – Fouhren | La Belle Vallée" · D: „Alle Pizzen aus dem Holzofen, Pasta, Desserts und Getränke mit Preisen und Allergenen. Pizzeria La Belle Vallée in Fouhren bei Vianden, dienstags Ruhetag."
- Bestellen — T: „Pizza online bestellen, abholen – Fouhren | La Belle Vallée" · D: „Bestellen und bezahlen Sie Ihre Pizza online und sehen Sie live, wie viele Bestellungen vor Ihnen sind. Abholung in Fouhren bei Vianden, Telefon 83 44 13."
- Tisch — T: „Tisch anfragen – Pizzeria in Fouhren | La Belle Vallée" · D: „Fragen Sie einen Tisch in unserer Gaststube oder auf der Terrasse in Fouhren an. Wir rufen Sie zur Bestätigung an. Mittwoch bis Montag mittags und abends."
- Impressum — T: „Impressum – Fouhren | La Belle Vallée Pizzeria-Restaurant" · D: „Impressum des Pizzeria-Restaurants La Belle Vallée in Fouhren: Firmenname, Adresse, Telefon, Handelsregister und Mehrwertsteuernummer auf einen Blick."
- Datenschutz — T: „Datenschutzerklärung – Fouhren | La Belle Vallée Pizzeria" · D: „Wie La Belle Vallée in Fouhren Ihre Daten bei Tischanfragen und Online-Bestellungen verarbeitet, wer mitverarbeitet und welche Rechte Sie nach der DSGVO haben."

**LB** `[LB-Lektorat]`

- Start — T: „La Belle Vallée – Holzuewe-Pizza zu Furen bei Veianen" · D: „Pizza aus dem handgemauerten Holzuewen zu Furen bei Veianen. Iesst an der Stuff oder bestellt online a kuckt, wéini Är Pizza prett ass. Dënschdes zou."
- Kaart — T: „Kaart mat Pizza a Pasta – Furen | La Belle Vallée Pizzeria" · D: „All Pizzaen aus dem Holzuewen, Pasta, Desserten a Gedrénks mat Präisser an Allergener. Pizzeria La Belle Vallée zu Furen bei Veianen, dënschdes Ruhdag."
- Bestellen — T: „Pizza online bestellen an ofhuelen – Furen | La Belle Vallée" · D: „Bestellt a bezuelt Är Pizza online a kuckt live, wéi vill Bestellunge virun Iech sinn. Ofhuelen zu Furen bei Veianen, Telefon 83 44 13."
- Dësch — T: „Dësch ufroen – Pizzeria zu Furen | La Belle Vallée" · D: „Frot en Dësch an eiser Stuff oder op der Terrass zu Furen un. Mir ruffen Iech un, fir et ze confirméieren. Mëttwochs bis méindes, mëttes an owes."
- Impressum — T: „Impressum – Furen | La Belle Vallée Pizzeria-Restaurant" · D: „Impressum vum Pizzeria-Restaurant La Belle Vallée zu Furen: Firmennumm, Adress, Telefon, Handelsregister a TVA-Nummer op ee Bléck."
- Dateschutz — T: „Dateschutzerklärung – Furen | La Belle Vallée Pizzeria" · D: „Wéi La Belle Vallée zu Furen Är Donnéeë bei Dëschufroen an Online-Bestellunge veraarbecht, wien do mat schafft a wéi eng Rechter Dir no der DSGVO hutt."

**FR**

- Start — T: „La Belle Vallée – pizza au feu de bois à Fouhren, Vianden" · D: „Pizza cuite au four à bois maçonné à la main, à Fouhren près de Vianden. Mangez en salle ou commandez en ligne et voyez quand votre pizza sera prête."
- Carte — T: „Carte : pizzas et pâtes – Fouhren | La Belle Vallée" · D: „Toutes nos pizzas au feu de bois, pâtes, desserts et boissons avec prix et allergènes. Pizzeria La Belle Vallée à Fouhren près de Vianden, fermé le mardi."
- Commander — T: „Commander une pizza à emporter – Fouhren | La Belle Vallée" · D: „Commandez et payez votre pizza en ligne et voyez en direct combien de commandes passent avant vous. À emporter à Fouhren près de Vianden, tél. 83 44 13."
- Table — T: „Réserver une table – pizzeria à Fouhren | La Belle Vallée" · D: „Demandez une table en salle ou en terrasse à Fouhren. Nous vous rappelons pour confirmer. Ouvert du mercredi au lundi, midi et soir, près de Vianden."
- Mentions — T: „Mentions légales – Fouhren | La Belle Vallée Pizzeria" · D: „Mentions légales de la pizzeria-restaurant La Belle Vallée à Fouhren : raison sociale, adresse, téléphone, numéro RCS et numéro de TVA en un coup d'œil."
- Données — T: „Protection des données – Fouhren | La Belle Vallée Pizzeria" · D: „Comment La Belle Vallée à Fouhren traite vos données lors des réservations et des commandes en ligne, qui intervient et quels sont vos droits selon le RGPD."

**EN**

- Start — T: „La Belle Vallée – wood-fired pizza in Fouhren near Vianden" · D: „Pizza from a hand-built wood-fired oven in Fouhren near Vianden. Eat in our dining room or order online and see exactly when your pizza will be ready."
- Menu — T: „Menu with pizza and pasta – Fouhren | La Belle Vallée" · D: „All our wood-fired pizzas, pasta, desserts and drinks with prices and allergens. Pizzeria La Belle Vallée in Fouhren near Vianden, closed on Tuesdays."
- Order — T: „Order pizza online for pickup – Fouhren | La Belle Vallée" · D: „Order and pay for your pizza online and watch live how many orders are ahead of you. Pickup in Fouhren near Vianden, phone 83 44 13, closed on Tuesdays."
- Table — T: „Book a table – pizzeria in Fouhren | La Belle Vallée" · D: „Request a table in our dining room or on the terrace in Fouhren. We call you back to confirm. Open Wednesday to Monday, lunch and dinner, near Vianden."
- Legal — T: „Legal notice – Fouhren | La Belle Vallée Pizzeria" · D: „Legal notice of La Belle Vallée pizzeria-restaurant in Fouhren: company name, address, phone, trade register number and VAT number at a glance."
- Privacy — T: „Privacy policy – Fouhren | La Belle Vallée Pizzeria" · D: „How La Belle Vallée in Fouhren handles your data for table requests and online orders, who processes it with us, and what your rights are under the GDPR."

**H1 je Seite** (sagt dasselbe wie der Title, nicht wortgleich):

- Start: E1
- Speisekarte: DE „Unsere Karte"
- Bestellen: DE „Pizza online bestellen und abholen"
- Tisch: DE „Einen Tisch anfragen"
- Impressum, Datenschutz: wie der Seitenname

### H4. Strukturierte Daten

- Auf jeder Seite ein Knoten `Restaurant` (`@id` `https://<Live-Domain>/#restaurant`):
  - `name` „La Belle Vallée"
  - `alternateName` „Beim Vito" `[UNBESTÄTIGT]`
  - `address`: `PostalAddress`, `streetAddress` „6, J.B. Zewenstrooss" `[Schreibweise UNBESTÄTIGT]`, `postalCode` „9454", `addressLocality` „Fouhren", `addressCountry` „LU"
  - `geo` 49.9114411 / 6.1946847
  - `telephone` „+352 83 44 13"
  - `servesCuisine` „Italian", „Pizza"
  - `acceptsReservations` true
  - `paymentAccepted` „Cash, Credit Card"
  - `hasMenu`: URL der Speisekarte
  - `openingHoursSpecification` aus der einen Datenquelle, inklusive Sondertage mit `validFrom`/`validThrough`
  - `image`
  - `url`
  - `priceRange` `[UNBESTÄTIGT — erst mit echter Karte]`
- Speisekarte: `Menu` mit `MenuSection` und `MenuItem` (`offers.price`, `priceCurrency` EUR, `suitableForDiet` wo zutreffend). **Beispieldaten erscheinen nie im JSON-LD des Live-Builds.**
- Startseite: `FAQPage` aus E4.
- Unterseiten: `BreadcrumbList`.
- Kein `AggregateRating`, kein `Review`.
- Google-Business-Profil: Nach dem Livegang trägt Nave dort die neue Website ein. In `sameAs` kommt es erst, wenn der Kunde die Profil-URL bestätigt.

### H5. Interne Verweise

- Startseite Sektion 2 → Bestellen („Online bestellen")
- Startseite Sektion 4 → Speisekarte („Ganze Speisekarte ansehen")
- Startseite Sektion 9 → Tisch anfragen („Tisch anfragen")
- Speisekarte → Bestellen („Diese Pizzen online bestellen"); jede Kategorie hat einen Anker
- Bestellen → Speisekarte (Allergen-Legende: „Allergene erklärt")
- Tisch anfragen → Speisekarte („Vorab die Karte ansehen")
- FAQ 2 und 3 → Bestellen; FAQ 10 → Tisch anfragen
- Danke-Seiten → Startseite und Speisekarte
- 404 → Speisekarte, Bestellen, Start

### H6. Externe Links mit Gegenleistung

Keine bekannt. Die Zeile „Website: Nave" in der Fußzeile trägt `rel="nofollow"`, solange Nave nichts anderes festlegt.

### H7. Weiterleitungen

Keine. Es gibt keine alte Website des Kunden. Die Datei mit der Weiterleitungsliste wird trotzdem angelegt (leer, mit `_info`), damit Test und Struktur stehen.

---

## I. Admin für diesen Fall

Der Admin folgt dem Nave-Standard (Abschnitt 13) **ohne Abweichung**. Er wird in Etappe 6 gebaut, also **nach** der Präsentation am Freitag. Die Inhaltsstruktur dafür (Schlüssel, Overrides, Markierungen, Moduldaten) entsteht aber ab Etappe 0 und 1.

### I1. Konten

| Person | E-Mail | Admin-Sprache |
|---|---|---|
| `[FEHLT — wer pflegt die Seite?]` | `[FEHLT]` | `[FEHLT — Vorschlag Deutsch oder Französisch; Italienisch gibt es im Admin nicht]` |
| Nave | `[FEHLT — Nave-Adresse]` | Deutsch |

Konten legt Nave mit `npm run account:add` an.

### I2. Grundmodule, Besonderheiten

- **Öffnungszeiten:** zwei Zeitfenster je Tag (Mittag, Abend), Dienstag geschlossen. Es gibt ein zusätzliches Feld „Küchenschluss" je Fenster (Minuten vor Schluss, Standard 30), aus dem der Annahmeschluss der Online-Bestellung abgeleitet wird. Sondertage: Betriebsferien als Zeitraum, Feiertage einzeln.
- **Hinweis-Banner:** typische Nutzung „Haut den Owend komplett ausgebucht" / „Heute Abend komplett ausgebucht", befristet bis Mitternacht.
- **Advent-Modus:** Schalter mit Zeitraum (Standard 1. Advent bis 6. Januar), im Grundmodul „Hinweis" unter einer eigenen Zwischenüberschrift „Saison".
- **Fotos:** alle Foto-Plätze aus F. `familie`, `stuff.innen`, `terrass` und `advent` sind mit „Noch kein Foto" markiert und erscheinen unter „Was noch fehlt".

### I3. Projektmodul „Speisekarte" (`src/data/menu.json`)

Datensatz „Gericht":

| Feld | Typ, Einheit | Pflicht | Regeln |
|---|---|---|---|
| Kategorie | Auswahl aus Kategorienliste | ja |  |
| Name | Text je Sprache, max. 40 Zeichen | ja (Standardsprache) | hart, leer: „Geben Sie dem Gericht einen Namen." |
| Belag / Beschreibung | Text je Sprache, max. 140 Zeichen | optional | weich, über 140: „Lange Beschreibungen werden am Handy abgeschnitten – bitte kürzen." |
| Preis | Zahl, € mit 2 Nachkommastellen | ja | hart, ≤ 0 oder leer: „Der Preis muss größer als 0 € sein."; weich, > 40 €: „Ungewöhnlich hoher Preis – bitte prüfen." |
| Varianten | bis zu 3 × (Name, Preis €), z. B. klein/groß | optional | hart: „Jede Variante braucht einen Namen und einen Preis." `[UNBESTÄTIGT — gibt es Größen?]` |
| Allergene | Mehrfachauswahl (Chips) der 14 EU-Allergene **oder** „Keines der 14 Allergene" | ja | hart: „Wählen Sie die Allergene aus oder „Keines der 14 Allergene". Online müssen Allergene vor dem Kauf sichtbar sein." |
| Merkmale | Chips: vegetarisch, vegan, scharf, Hausspezialität | optional | weich, mehr als 6 Hausspezialitäten: „Auf der Startseite erscheinen nur 6 Hausspezialitäten." |
| Kommt in den Ofen | Schalter, Standard je Kategorie | ja | bestimmt die Ofenlast im Ofenplan |
| Online bestellbar | Schalter, Standard an | ja |  |
| Heute ausverkauft | Schalter, speichert das Datum; gilt nur an diesem Tag | optional | weich, beim Einschalten: „Bis zur Veröffentlichung vergehen 1–3 Minuten. In dieser Zeit kann das Gericht noch bestellt werden." |
| Foto | Bild 1:1 | optional |  |

**Kategorien** sind eine eigene kleine Liste (Name je Sprache, Reihenfolge, „Kommt in den Ofen"-Standard). Standard: Pizza, Pasta, Vorspeisen, Salate, Desserts, Getränke `[UNBESTÄTIGT]`. Der letzte Eintrag kann nicht gelöscht werden.

**Ausblenden** = Gericht bleibt gespeichert, erscheint nirgends auf der Website. **Löschen** = wird nach dem Veröffentlichen entfernt. Rückfrage: „„{Name}" wird nach dem Speichern von der Speisekarte und aus der Online-Bestellung entfernt."

**Erscheint auf:**

- Speisekarte
- Startseite Sektion 4 (nur Hausspezialitäten)
- Bestellseite

Jeder Eintrag ist im Live-Editor ein Datenblock mit Abzeichen „Gericht bearbeiten".

**Nachts:** Ein ausverkauftes Gericht wird beim nächtlichen Neubau wieder verfügbar, weil sein Datum dann abgelaufen ist.

### I4. Projektmodul „Ofen & Bestellung" (`src/data/ofen.json`)

Ein einziger Datensatz:

| Feld | Typ, Einheit | Pflicht | Regeln |
|---|---|---|---|
| Online-Bestellung | Segment: An / Pausiert / Aus | ja | „Pausiert" zeigt den Text „Online-Bestellung kurz pausiert – rufen Sie an: 83 44 13." |
| Pizzen pro Ofengang | ganze Zahl | ja | hart, < 1: „Mindestens 1 Pizza pro Ofengang."; weich, > 10: „Passen wirklich so viele Pizzen gleichzeitig in den Ofen?" |
| Minuten pro Ofengang | Zahl, min | ja | hart, < 2 oder > 20: „Bitte einen Wert zwischen 2 und 20 Minuten eingeben."; weich, > 8: „Länger als üblich für Holzofenpizza – stimmt das?" |
| Vorbereitungszeit | Zahl, min | ja | hart, < 0 oder > 30: „Bitte 0 bis 30 Minuten." |
| Puffer | Zahl, min | ja | Standard 5, hart, < 0: „Der Puffer kann nicht negativ sein." |
| Maximale Wartezeit online | Zahl, min | ja | Standard 60; hart, < 15 oder > 180: „Bitte 15 bis 180 Minuten."; darüber gilt der Ofen als voll |
| Annahmeschluss | Zahl, min vor Ende des Zeitfensters | ja | Standard 30; hart, ≥ Länge des kürzesten Fensters: „So würde nie eine Bestellung angenommen. Bitte kleineren Wert wählen." |
| Max. Pizzen pro Online-Bestellung | ganze Zahl | ja | Standard 12; hart, < 1 |
| Abholhinweis | Text je Sprache, max. 160 | optional | z. B. „Bitte an der Theke links melden." |

Im Formular steht ein lesbares Rechenbeispiel mit den aktuellen Werten: „Mit 6 Pizzen pro Ofengang und 5 Minuten pro Ofengang wartet jemand mit 10 Pizzen vor sich etwa 15–20 Minuten."

**Erscheint auf:** Wartezeit-Anzeige (Startseite, Bestellseite), Statusseite. Im Live-Editor ist die Wartezeit-Anzeige ein Datenblock mit Abzeichen „Ofen einstellen".

### I5. Übersicht

**Schnellaktionen** (vier):

- „Online-Bestellung pausieren"
- „Gericht ausverkauft melden"
- „Gericht hinzufügen"
- „Öffnungszeiten ändern"

Dazu die Umriss-Kachel „Auf der Website bearbeiten".

**Kennzahlen:**

- Gerichte auf der Karte
- Gerichte ohne Allergene (soll 0 sein)
- Gerichte mit Beispieldaten (soll vor dem Livegang 0 sein)
- Fotos, die noch Platzhalter sind

### I6. Leiste im Live-Editor

Speichern, Rückgängig, Seiten, **Kaart**, **Uewen**, Mehr.

### I7. Beispieldaten

Die Speisekarte aus E6 und die Demo-Schlange aus C9 sind im Admin als „Beispieldaten – vor dem Livegang ersetzen" beschriftet. Auf der Live-Website erscheinen sie nie.

### I8. Externe Daten

In dieser Runde keine. In Phase 2 kommen die Bestellungen aus Supabase. Die Schlange auf der Website zeigt dann „aktualisiert vor {n} Sekunden" und hat einen Leerzustand, falls die Quelle ausfällt: „Wartezeit gerade nicht verfügbar – rufen Sie an: 83 44 13."

### I9. Nicht in dieser Runde

**Küchenansicht** (eingehende Bestellungen, Status setzen): Sie weicht vom Admin-Standard ab und wird **nicht gebaut**, bis Nave sie ausdrücklich freigibt. In der Demo ersetzt sie die Vorführleiste auf der Statusseite.
