# Offene Punkte – La Belle Vallée, Fouhren

Wofür: jede Angabe, die fehlt oder noch nicht bestätigt ist, mit „Wer liefert“ und „Wo eintragen“.
Pflege: der obere Teil von Hand (Nave), der Abschnitt „Automatisch gefunden im Code“ von `npm run check`.
Regel: Nichts davon wird erfunden. In der Vorschau ist jede dieser Stellen gelb markiert (`<mark data-open-point>`).
Der Live-Build bricht ab, solange Domain oder Impressumsangaben unbestätigt sind.

Stand: 09.12.2026

---

## 1. Blockiert den Livegang

| # | Was | Wer liefert | Wo eintragen |
|---|---|---|---|
| 1 | **Live-Domain** (eine Schreibweise, mit oder ohne `www`) | Nave | `src/data/config.json` → `liveOrigin`, `liveOriginConfirmed: true`; `wrangler.jsonc` → `env.live.routes` |
| 2 | **Genaue Firmierung** laut RCS-Auszug (Vorschlag aus Recherche: „La Belle Vallée Sàrl“) | Kunde / Nave über lbr.lu | `src/data/business.ts` → `legalName` |
| 3 | **Rechtsform** (Sàrl?) | Kunde / lbr.lu | `business.ts` → `legalForm` |
| 4 | **RCS-Nummer** B164103 bestätigen (Quelle nur yellow.lu) | Kunde / lbr.lu | `business.ts` → `rcs` |
| 5 | **MwSt-Nummer** (LU…) | Kunde | `business.ts` → `vat` |
| 6 | **Niederlassungsgenehmigung** (Nummer) | Kunde | `business.ts` → `businessPermit` |
| 7 | **E-Mail-Adresse** für Impressum und Kontakt | Kunde | `business.ts` → `email` |
| 8 | **Verantwortliche Person(en)** für das Impressum (yellow.lu nennt Dino Battista als „Gérant administratif“, Domenica Massaro ohne Funktion; tandel.lu „Café Pizzeria Battista Vito“) | Kunde | `business.ts` → `managers` |
| 9 | **Schreibweise der Straße** festlegen. Vorschlag: „6, J.B. Zewenstrooss“ (wie Google Maps). Danach überall gleich, auch in den Portalen (Abschnitt 5) | Kunde / Nave | `business.ts` → `street` |
| 10 | **Öffnungszeiten** bestätigen (Mi–Mo 12:00–14:00 und 18:00–23:00, Di Ruhetag), dazu **Küchenschluss** je Fenster (Startwert 30 Min. vor Schluss) und **Betriebsferien** | Kunde | `business.ts` → `hours`; ab Etappe 6 im Admin |
| 11 | **Mailversand-Dienst** mit Servern in der EU; Absenderdomain mit SPF, DKIM, DMARC | Nave | Worker-Secrets `MAIL_API_KEY`, `MAIL_FROM` (Etappe 5) |
| 12 | **Empfänger der Tischanfragen** | Kunde | Worker-Secret `MAIL_TO_RESERVATION` |
| 13 | **Datenschutzerklärung**: Mailversand-Dienst und Übersetzungsdienst namentlich nennen, sobald festgelegt | Nave | `src/i18n/*.ts` → `privacy.*` |

## 2. Inhalte vom Kunden

| # | Was | Warum | Wo eintragen |
|---|---|---|---|
| 14 | **Vollständige Speisekarte**: Gerichte, Beläge, Preise, Allergene (14 EU-Allergene), Kategorien, gibt es Größen? | Die Karte ist Beispieldaten (`example: true`, Preis `null`, Demo-Preis). Auf der Live-Website erscheinen Beispieldaten nie | `src/data/menu.json`; ab Etappe 6 im Admin |
| 15 | **Kommt Pasta in den Ofen?** (Lasagne) | bestimmt die Ofenlast im Ofenplan | `menu.json` → Kategorie „Pasta“ → `oven` |
| 16 | **Startwerte des Ofens** bestätigen: 6 Pizzen pro Ofengang, 5 Min. pro Ofengang, 5 Min. Vorbereitung, 5 Min. Puffer, max. 60 Min. Wartezeit, Annahmeschluss 30 Min., max. 12 Pizzen pro Bestellung | Grundlage der Wartezeit-Anzeige | `src/data/ofen.json` |
| 17 | **Holzofen-Aussagen** bestätigen: ca. 4 Minuten Backzeit, mit Holz geheizt, von Hand gemauert (stammt aus Bewertungen) | steht in Holzofen-Sektion, FAQ 3, Startseite | `src/i18n/*.ts` → `home.oven.*`, `home.faq` |
| 18 | **„Beim Vito“**: Wer ist Vito? Darf der Name auf die Seite? | steht im Titel der Familien-Sektion und als `alternateName` im JSON-LD | `business.ts` → `alternateName` |
| 19 | **Familie / Team**: wer ist wer, seit wann, Namen mit Rolle, zwei bis drei Sätze | Sektion „Beim Vito“ ist in der Vorschau markiert, im Live-Build ausgeblendet | `src/i18n/*.ts` → `home.family.*` |
| 20 | **Lieferung?** Texte sagen bisher „nur Abholung“ | FAQ 9, Fußnote „So bestellen Sie online“ | `business.ts` → `delivery`; `home.faq`, `home.howto.note` |
| 21 | **FAQ 4, 9 und 10** bestätigen (Online direkt bezahlen; keine Lieferung; Gruppen ab 12 Personen telefonisch). **Parkmöglichkeiten** erfragen und ggf. als Frage ergänzen | Antworten dürfen nichts versprechen, was nicht stimmt | `src/i18n/*.ts` → `home.faq` |
| 22 | **Fotos in voller Auflösung** (siehe Abschnitt 6) und **Logo** (bis dahin Wortmarke in Bodoni Moda) | Platzhalter-Illustrationen ersetzen | `src/assets/photos/`, ab Etappe 6 über den Admin |
| 23 | **Adventsfoto jetzt im Dezember** fotografieren lassen (geschmückte Gaststube) | Advent-Modus zeigt es vom 1. Advent bis 6. Januar | Foto-Platz `advent` |
| 24 | **Google-Business-Profil-URL** bestätigen | erst dann in `sameAs` des JSON-LD | `business.ts` → `googleProfile` |
| 25 | **WhatsApp** gewünscht? Nummer? | nicht erfinden | `business.ts` → `whatsapp` |
| 26 | **Admin-Konten** (Etappe 6): wer pflegt die Seite, E-Mail, Admin-Sprache (Deutsch oder Französisch; Italienisch gibt es im Admin nicht) | `npm run account:add` | – |
| 27 | **Preisspanne** (`priceRange`) erst mit echter Karte | JSON-LD | `business.ts` → `priceRange` |

## 3. Nave entscheidet

| # | Was | Notiz |
|---|---|---|
| 28 | **Niederländisch** als fünfte Sprache | Struktur ist vorbereitet (`src/i18n/config.ts`: `LANGS`, Prüfskript, Umschalter); noch keine NL-Seiten |
| 29 | Zeile **„Website: Nave“** in der Fußzeile | zurzeit sichtbar mit `rel="nofollow"`, markiert; `src/data/config.json` → `credit` |
| 30 | **Zahlungsanbieter** (Vorschlag Mollie, EU) und **Bestelldaten** (Supabase, Region EU) | Phase 2; Schnittstellen `OrderSource` und `PaymentProvider` in `src/lib/orders/` stehen |
| 31 | **Kartons statt Alufolie** und Abläufe in der Küche | Kritik aus den Bewertungen; Foto `bestellen.tuete` zeigt bewusst einen Karton |
| 32 | **Küchenansicht** | weicht vom Admin-Standard ab, braucht eigene Freigabe (Briefing I9) |
| 33 | **Übersetzungsdienst** für den Admin (muss Luxemburgisch können) | Worker-Secret `TRANSLATE_API_KEY` (Etappe 6) |
| 34 | **Nave-Konto** für den Admin (E-Mail-Adresse) | Etappe 6 |
| 35 | **Bestellbedingungen** und Datenschutz-Abschnitte „Bestellung“ und „Zahlung“ | Phase 2; Seite `OrderTerms` liegt als Platzhalter im Repo, nicht verlinkt, nicht gebaut |

## 4. LB-Lektorat

Alle luxemburgischen Texte sind Entwürfe nach der deutschen Vorlage und müssen ins Lektorat (Schreibweise nach LOD, lod.lu).

- **Datei:** `src/i18n/lb.ts` vollständig, dazu die Wortliste in `WORTLISTE.md`.
- **URLs (LB-Slugs):** `/lb/kaart/`, `/lb/bestellen/`, `/lb/bestellen/status/`, `/lb/bestellen/demo-bezuelen/`, `/lb/desch-ufroen/`, `/lb/desch-ufroen/merci/`, `/lb/impressum/`, `/lb/dateschutz/`, später `/lb/bestellconditiounen/`.
- **Besonders prüfen:**
  - 404-Text „Dës Säit ass eis vum Schieber gerutscht.“
  - Statuszeilen („Elo op, bis …“, „Dënschdes ass Ruhdag – fir den Uewen och.“)
  - Ofenplan-Texte („Ären Tour am Uewen“, „Virun Iech: … Bestellungen“)
  - Pluralformen und die Beschriftungen der Demo-Vorführleiste
  - Titles und Descriptions (Länge 50–60 / 150–160 Zeichen)
- **Weiche Trennstellen** für lange Wörter: `src/i18n/index.ts` → `SOFT_HYPHENS`.

## 5. Schreibweisen in Portalen angleichen (beim Livegang)

Name, Adresse und Telefon stehen überall genau wie auf der Website (Quelle: `src/data/business.ts`).

| Portal | Steht dort heute | Zu ändern |
|---|---|---|
| Google-Business-Profil | „Restaurant-Pizzeria La Belle Vallée Sàrl“, Website-Link auf Fremdseite `pizzeria-sarl.slue.io` | Website auf die neue Domain, Name und Adresse angleichen |
| editus.lu | „La Belle Vallée - Beim Vito“, „6 J. B. Zewenstrooss“ | Straße angleichen, Website eintragen |
| yellow.lu | „Pizzeria-Restaurant la Belle Vallee“, „6, Rue j-b zewen“ | Name und Straße angleichen |
| visitluxembourg.com, visit-eislek.lu | „Pizzeria-Restaurant La Belle Vallée“, „6, JB Zewenstrooss“ | Straße angleichen, Website eintragen |
| tandel.lu | „Auberge de la Belle Vallée“; im Verzeichnis „Café Pizzeria Battista Vito“ | Gemeinde um Korrektur bitten |

## 6. Bilder

Für diese Runde gibt es **keine Stockfotos**, sondern selbst gezeichnete Platzhalter-Illustrationen (`scripts/assets/build-assets.mjs`) in derselben Lichtstimmung: abends, warm, Licht von unten. Begründung: Die Unsplash- und Pexels-Suche aus dem Briefing war aus dieser Umgebung nicht erreichbar, und ein Stockbild mit ungeprüfter Lizenz ist schlechter als eine ehrliche Skizze. Jede Illustration trägt in der Vorschau die Zeile „Platzhalter – das richtige Foto liefert der Kunde“.

| Foto-Platz | Sektion | Platzhalter heute | Quelle später |
|---|---|---|---|
| `hero.ofen` | Hero | `platzhalter-holzofen-glut-schieber.jpg` | Kunde; sonst Stock ohne Personen |
| `ofen.feuer` | Holzofen | `platzhalter-holzofen-glut-ziegel.jpg` | Kunde; sonst Stock |
| `karte.pizza` | Speisekarte | `platzhalter-pizza-holzbrett.jpg` | Kunde; sonst Stock |
| `familie` | Beim Vito | keins (Sektion ohne Bild) | **nur echtes Foto** |
| `stuff.innen` | Gaststube | `platzhalter-gaststube-abend.jpg` | Kunde oder Google-Profil nach Absprache, kein Stock |
| `terrass` | Gaststube | `platzhalter-terrasse.jpg` | Kunde, kein Stock |
| `advent` | Gaststube (Advent) | `platzhalter-gaststube-advent.jpg` | Kunde, jetzt fotografieren |
| `bestellen.tuete` | Bestellseite | `platzhalter-pizzakarton-theke.jpg` | Kunde; Stock nur ohne Gesicht, keine Alufolie |
| `og.default` | Open Graph | aus dem Hero-Platzhalter erzeugt (`public/og/`) | wird mit dem echten Hero-Foto neu erzeugt |
| Favicon | – | „B“ in Bodoni Moda, Glut auf Ruß | mit dem Logo ersetzen |

---

## Automatisch gefunden im Code

<!-- AUTO:BEGIN – von scripts/open-points.mjs erzeugt, nicht von Hand ändern -->
Stand: automatisch bei jedem `npm run check`. 81 Vermerke (confirmed: false: 10, FEHLT: 58, UNBESTÄTIGT: 13).

| Art | Vermerk | Stelle | × |
|---|---|---|---|
| confirmed: false | googleProfile: f<string \| null>(null, false, 'Google-Business-Profil (Name dort: „Restaurant-Pizzeria La Belle | `src/data/business.ts:100` | 1 |
| confirmed: false | delivery: f(false, false, 'wird nirgends erwähnt', 'Lieferung mit dem Kunden klären (Texte sagen: nur Abholung | `src/data/business.ts:113` | 1 |
| confirmed: false | priceRange: f<string \| null>(null, false, 'Google-Nutzer: 20–30 € pro Person', 'priceRange erst mit echter Kar | `src/data/business.ts:114` | 1 |
| confirmed: false | /** Alle Fakten mit confirmed: false (für OFFENE-PUNKTE.md und die Vorschau-Markierungen) */ | `src/data/business.ts:120` | 1 |
| confirmed: false | * confirmed: false erscheint in der Vorschau als <mark data-open-point> und steht in OFFENE-PUNKTE.md. | `src/data/business.ts:4` | 1 |
| confirmed: false | legalForm: f('Sàrl', false, 'visitluxembourg.com, Google Maps', 'Rechtsform aus dem RCS-Auszug bestätigen'), | `src/data/business.ts:50` | 1 |
| confirmed: false | rcs: f('B164103', false, 'yellow.lu', 'RCS-Nummer beim Kunden nachfragen, mit lbr.lu abgleichen'), | `src/data/business.ts:70` | 1 |
| confirmed: false | nace: f('56.101', false, 'yellow.lu', 'NACE-Code bestätigen'), | `src/data/business.ts:73` | 1 |
| confirmed: false | "confirmed": false, | `src/data/config.json:12` | 1 |
| confirmed: false | "confirmed": false, | `src/data/ofen.json:3` | 1 |
| FEHLT | nicht erfinden | `src/data/business.ts:68` | 4 |
| FEHLT | wer ist wer, seit wann, nicht erfinden | `src/i18n/de.ts:157` | 1 |
| FEHLT | Namen mit Rolle | `src/i18n/de.ts:158` | 1 |
| FEHLT | – | `src/i18n/de.ts:160` | 1 |
| FEHLT | Belag laut Karte | `src/i18n/de.ts:247` | 1 |
| FEHLT | Allergene laut Karte | `src/i18n/de.ts:249` | 1 |
| FEHLT | Belag und Allergene laut Karte | `src/i18n/de.ts:250` | 1 |
| FEHLT | Phase 2 | `src/i18n/de.ts:333` | 4 |
| FEHLT | Nave nennt den Mailversand-Dienst | `src/i18n/de.ts:599` | 1 |
| FEHLT | Nave nennt den Übersetzungsdienst | `src/i18n/de.ts:600` | 1 |
| FEHLT | E-Mail-Adresse | `src/i18n/de.ts:601` | 1 |
| FEHLT | wer ist wer, seit wann, nicht erfinden | `src/i18n/en.ts:130` | 1 |
| FEHLT | Namen mit Rolle | `src/i18n/en.ts:131` | 1 |
| FEHLT | – | `src/i18n/en.ts:133` | 1 |
| FEHLT | Belag laut Karte | `src/i18n/en.ts:220` | 1 |
| FEHLT | Allergene laut Karte | `src/i18n/en.ts:222` | 1 |
| FEHLT | Belag und Allergene laut Karte | `src/i18n/en.ts:223` | 1 |
| FEHLT | Phase 2 | `src/i18n/en.ts:306` | 4 |
| FEHLT | Nave nennt den Mailversand-Dienst | `src/i18n/en.ts:572` | 1 |
| FEHLT | Nave nennt den Übersetzungsdienst | `src/i18n/en.ts:573` | 1 |
| FEHLT | E-Mail-Adresse | `src/i18n/en.ts:574` | 1 |
| FEHLT | wer ist wer, seit wann, nicht erfinden | `src/i18n/fr.ts:131` | 1 |
| FEHLT | Namen mit Rolle | `src/i18n/fr.ts:132` | 1 |
| FEHLT | – | `src/i18n/fr.ts:134` | 1 |
| FEHLT | Belag laut Karte | `src/i18n/fr.ts:221` | 1 |
| FEHLT | Allergene laut Karte | `src/i18n/fr.ts:223` | 1 |
| FEHLT | Belag und Allergene laut Karte | `src/i18n/fr.ts:224` | 1 |
| FEHLT | Phase 2 | `src/i18n/fr.ts:307` | 4 |
| FEHLT | Nave nennt den Mailversand-Dienst | `src/i18n/fr.ts:573` | 1 |
| FEHLT | Nave nennt den Übersetzungsdienst | `src/i18n/fr.ts:574` | 1 |
| FEHLT | E-Mail-Adresse | `src/i18n/fr.ts:575` | 1 |
| FEHLT | wer ist wer, seit wann, nicht erfinden | `src/i18n/lb.ts:133` | 1 |
| FEHLT | Namen mit Rolle | `src/i18n/lb.ts:134` | 1 |
| FEHLT | – | `src/i18n/lb.ts:136` | 1 |
| FEHLT | Belag laut Karte | `src/i18n/lb.ts:223` | 1 |
| FEHLT | Allergene laut Karte | `src/i18n/lb.ts:225` | 1 |
| FEHLT | Belag und Allergene laut Karte | `src/i18n/lb.ts:226` | 1 |
| FEHLT | Phase 2 | `src/i18n/lb.ts:309` | 4 |
| FEHLT | Nave nennt den Mailversand-Dienst | `src/i18n/lb.ts:575` | 1 |
| FEHLT | Nave nennt den Übersetzungsdienst | `src/i18n/lb.ts:576` | 1 |
| FEHLT | E-Mail-Adresse | `src/i18n/lb.ts:577` | 1 |
| FEHLT | – | `src/views/Imprint.astro:25` | 1 |
| FEHLT | Phase 2 | `src/views/Privacy.astro:2` | 1 |
| UNBESTÄTIGT | Schreibweise | `src/components/Footer.astro:27` | 1 |
| UNBESTÄTIGT | Nave entscheidet | `src/components/Footer.astro:57` | 1 |
| UNBESTÄTIGT | beim Kunden bestätigen | `src/components/HoursTable.astro:24` | 1 |
| UNBESTÄTIGT | Nave entscheidet | `src/data/config.json:10` | 1 |
| UNBESTÄTIGT | nur als Beispiel | `src/data/menu.json:148` | 1 |
| UNBESTÄTIGT | Nave klärt mit dem Kunden | `src/i18n/config.ts:6` | 1 |
| UNBESTÄTIGT | Lieferung wird mit dem Kunden geklärt | `src/i18n/de.ts:151` | 1 |
| UNBESTÄTIGT | Lieferung wird mit dem Kunden geklärt | `src/i18n/en.ts:124` | 1 |
| UNBESTÄTIGT | Lieferung wird mit dem Kunden geklärt | `src/i18n/fr.ts:125` | 1 |
| UNBESTÄTIGT | Lieferung wird mit dem Kunden geklärt | `src/i18n/lb.ts:127` | 1 |
| UNBESTÄTIGT | Schreibweise der Straße | `src/views/Home.astro:216` | 1 |
| UNBESTÄTIGT | ${f.open ?? 'bestätigen'} | `src/views/Imprint.astro:26` | 1 |
| UNBESTÄTIGT | Kategorien und Karte liefert der Kunde | `src/views/Menu.astro:38` | 1 |
<!-- AUTO:END -->
