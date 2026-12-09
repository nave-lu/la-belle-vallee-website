@BRIEFING.md

# Nave-Standard

=== NAVE-STANDARD — BEGINN ===

## 0. So arbeitest du mit diesem Standard

Bevor du die erste Zeile Code schreibst: Leg diesen Standard als `CLAUDE.md` und den projektspezifischen Teil des Prompts (A bis I) als `BRIEFING.md` ins Wurzelverzeichnis des Repos. `CLAUDE.md` beginnt mit der Zeile `@BRIEFING.md`, damit das Briefing in jeder späteren Sitzung mitgelesen wird. Widerspricht das Briefing dem Standard, gilt das Briefing — außer beim Admin (Abschnitt 13), der nur mit meiner ausdrücklichen Freigabe abweicht. Sag mir in jedem Fall, an welcher Stelle.

Referenz für alles, was hier steht: die Website von Garage Um Rond Point, Vorschau unter `https://rondpoint-website.nave-7c0.workers.dev/lb/`, Repo `xjamie007/rondpoint-website`.

## 1. Technik

| Bereich | Festlegung |
|---|---|
| Framework | Astro, statisch generiert |
| Interaktive Teile | React-Islands, nur wo wirklich nötig |
| Admin | TypeScript ohne UI-Kit, wird nur nach dem Login geladen |
| Styling | Tailwind CSS mit projekteigenen Tokens |
| Animation | CSS und Intersection Observer; Bibliothek nur, wenn CSS es nicht kann |
| Hosting | Cloudflare Workers, Plan „Workers Paid" (der Free-Plan hat zu wenig CPU-Zeit für sicheres Passwort-Hashing): statische Seiten und API-Routen (`/api/…`) aus einem Worker |
| Statische Dateien | `run_worker_first` für `/api/*` und `/admin/*`, Header über `public/_headers` — sonst laufen geschützte Pfade und Sicherheits-Header am Worker vorbei |
| Code und Inhalte | privates GitHub-Repo; was der Kunde im Admin ändert, liegt als JSON im Repo |
| Deployment | Push auf `main` → zwei Builds aus demselben Stand: `SITE_ENV=preview` auf `<slug>-preview.<konto>.workers.dev` (immer `noindex`, offene Punkte sichtbar markiert, Demo-Modus möglich) und `SITE_ENV=live` auf die Live-Domain (strenge Prüfungen, kein Demo-Code). Scheitert der Live-Build, bleibt die bisherige Live-Fassung stehen |
| Datenbank | keine für Inhalte — die liegen in Git. Konten, Reset-Links und Sitzungen in Workers KV, Fehlversuche über das Rate-Limiting-Binding. Supabase (Region EU) nur, wenn Besucher echte Datensätze erzeugen: Konten, Buchungen, Bestellungen |
| Veröffentlichen | eine GitHub-App „Nave Publisher", auf dem Repo installiert; ihr privater Schlüssel ist ein Worker-Secret. Keine persönlichen Tokens — die laufen ab |
| Mailversand | Worker-Route plus Mailversand-Dienst mit Servern in der EU |
| Schriften | selbst gehostet als WOFF2 im Projekt |
| Geheimnisse | Worker-Secrets (`wrangler secret put`) und Repo-Secrets — nie im Code, nie im ausgelieferten JavaScript |

Astro liefert fertiges HTML aus statt es im Browser zusammenzubauen, hat Mehrsprachigkeit eingebaut und läuft statisch — genau das, was für Ranking und Ladezeit zählt. Die wenigen Dinge, die einen Server brauchen — Formular, Admin-Login, Veröffentlichen, Übersetzen — laufen als kleine Routen im selben Worker. Kein eigener Server, nichts zu warten.

**Niemals Google Fonts über die Google-CDN einbinden.** Das überträgt die IP des Besuchers in die USA und ist in der EU abgemahnt worden. Schriften kommen als Datei ins Projekt und werden per `@font-face` geladen.

Kein UI-Kit, das dem Projekt sein Aussehen aufzwingt — wenn eine Komponentenbibliothek genutzt wird, dann ungestylt. Keine Bibliothek für etwas, das mit 20 Zeilen eigenem Code geht. Achte auf die Spezifität deiner CSS-Selektoren; Klassen, die sich gegenseitig aufheben, entstehen leicht bei Abständen zwischen Sektionen.

## 2. Projektstruktur und die eine Datenquelle

- `src/data/business.ts` — Stammdaten: Name, Rechtsform, Adresse, Telefon, WhatsApp, E-Mail, RCS, MwSt, Genehmigung, Geo, Social, Portale, Öffnungszeiten (Zeitzone `Europe/Luxembourg`). Jede Angabe als `{ value, confirmed, source }`.
- `src/i18n/<sprache>.ts` — Grundtexte, ein Schlüssel pro Text, nach Bereich benannt (`pages.workshop.lead`)
- `src/data/overrides/` — was der Kunde im Admin ändert: `texts.json`, `lists.json`, `photos.json`, `hours.json`, `notice.json`. Overrides haben Vorrang vor den Grundtexten. (Nicht unter `src/content/` — dort erwartet Astro Collections und warnt.)
- `src/data/<modul>.json` — Datensätze der Projektmodule
- `src/assets/upload/` — Fotos aus dem Admin, Dateiname ist der Inhalts-Hash; über `import.meta.glob` eingebunden, damit Astro sie wie alle anderen Bilder optimiert (Dateien in `public/` optimiert Astro nicht)
- `worker/` — API-Routen
- `scripts/` — unter anderem `npm run account:add -- <email> <name> <sprache>` und `npm run account:reset -- <email>` für Nave
- `tests/` — Playwright und Prüfskripte
- `OFFENE-PUNKTE.md` — jede unbestätigte oder fehlende Angabe, mit Wer-liefert
- `README.md`, `CLAUDE.md`, `BRIEFING.md`

Regeln:

- **Jede Tatsache steht genau einmal im Code.** Öffnungszeiten-Tabelle, Fußzeile, Fließtext („heute bis 18 Uhr"), Statuszeile und JSON-LD lesen dieselbe Quelle. Wer Öffnungszeiten an zwei Stellen hart hinschreibt, baut den ersten Fehler der Website ein.
- **`confirmed: false`** erscheint in der Vorschau als sichtbare Markierung (`<mark data-open-point>`) und steht in `OFFENE-PUNKTE.md`. Ein Build für die Live-Domain bricht ab, solange Impressumsangaben unbestätigt sind.
- Jede Datendatei beginnt mit einem `_info`-Feld in Klartext: wofür sie gilt, wer sie ändert, was Vorrang hat.
- **Zeitabhängiges wird im Browser berechnet**, mit der vollständigen Tabelle als Fallback im HTML. Ein statischer Build, der „jetzt geöffnet" ins HTML schreibt, lügt ab der nächsten Stunde. Hat die Website datierte Inhalte (Termine, Sondertage, befristete Hinweise), wird sie zusätzlich jede Nacht neu gebaut — sonst stehen Abgelaufenes im HTML, im JSON-LD und in der Sitemap, bis zufällig jemand etwas veröffentlicht.
- Daten aus externen Quellen zeigen, wie frisch sie sind („Liste heute um 11:25 aktualisiert"), und haben einen Leerzustand, falls die Quelle ausfällt.
- **Jedes änderbare Element bekommt seine Admin-Markierung beim Rendern**: Text mit Schlüssel, Attribut (Alt, Placeholder) mit Schlüssel, Foto mit Foto-Platz, Listeneintrag mit Listenpfad und Index, Datenblock mit Modul und ID. Der Editor rät nie anhand des Textinhalts, welcher Schlüssel gemeint ist.

## 3. Bauablauf in Etappen

| Etappe | Ergebnis |
|---|---|
| 0 | Repo, `CLAUDE.md`, `BRIEFING.md`, `OFFENE-PUNKTE.md`, Stammdaten-Datei, `npm run check` läuft (auch wenn noch fast nichts da ist), Vorschau-Deployment steht. Dazu eine nummerierte Liste der Handgriffe, die nur Nave erledigen kann: Worker für Vorschau und Live anlegen, KV-Namespaces, Secrets setzen, GitHub-App installieren, Domain verbinden. Wo du darauf wartest, hältst du an und fragst — du umgehst es nicht |
| 1 | Alle Seiten in allen Sprachen mit echten Texten, semantisch vollständig, noch ohne Gestaltung; Admin-Markierungen, `hreflang`, Sitemap, Canonicals, JSON-LD, Weiterleitungen |
| 2 | Tokens, Typografie, Atmosphäre, Grundkomponenten; Hero und je eine Sektion pro Rhythmus-Typ |
| 3 | Alle Sektionen, Bilder, Scroll-Leitidee, Maus-Interaktion, menschliche Details, 404 |
| 4 | Signature-Feature, mit reduzierter Fassung ohne JavaScript |
| 5 | Formular von Ende zu Ende, mit echtem Versand auf der Vorschau |
| 6 | Admin: API mit Login, Live-Editor, Dashboard, Projektmodule, Prüfen und Veröffentlichen |
| 7 | Vollständige Prüfung, Checkliste, README, Übergabe |

Die Inhaltsstruktur für den Admin — Schlüssel, Overrides, Markierungen, eine Datenquelle — entsteht ab Etappe 0 und 1, nicht in Etappe 6. Nachrüsten heißt umbauen.

Jede Etappe endet mit: `npm run check` grün, Screenshots angesehen und korrigiert, ein kurzer Bericht — was fertig ist, was offen ist, was ich prüfen soll. Eine Etappe, die „im Prinzip" funktioniert, ist nicht fertig.

## 4. Atmosphäre ist Pflicht, nicht Kür

Ein flacher Vollton als Seitenhintergrund gilt als unfertig. Das im Briefing beschriebene Hintergrundsystem wird umgesetzt: Verläufe als CSS, nicht als Bild; Rauschebene gegen Banding; eine konsistente Lichtrichtung; weiche Übergänge zwischen Sektionen statt harter Kanten; höchstens zwei Hintergrundebenen. Kontrast wird an der ungünstigsten Stelle jedes Verlaufs geprüft, nicht im Durchschnitt. Große unscharfe Flächen auf einem echten Handy gegentesten. Bewegte Hintergründe stoppen bei `prefers-reduced-motion`.

## 5. Scroll und Bewegung

Es gibt eine Leitidee fürs Scrollen, keine Effektsammlung. Nicht jede Sektion fadet von unten ein — wenn eingeblendet wird, dann gestaffelt, mit ungleichmäßigem Versatz, aus verschiedenen Richtungen, und nur wo es einen Grund gibt. Jedes Element blendet einmal ein, nicht erneut beim Zurückscrollen. Wer schnell scrollt, sieht trotzdem sofort alles. Nur `transform` und `opacity` animieren. CSS Scroll-Driven Animations oder Intersection Observer, nie ein Scroll-Listener, der bei jedem Pixel feuert. Genau eine Maus-Interaktion, nur unter `@media (hover: hover)`. Bei `prefers-reduced-motion: reduce` ist alles sofort sichtbar und vollständig benutzbar.

## 6. Bilder

Echte Fotos schlagen Stock. Stockbilder stammen aus Quellen mit freier kommerzieller Lizenz, sind im Projekt dokumentiert und als ersetzbar markiert. Niemals Stock-Personen als Team oder Kundenstimme. Keine Klischees: Handschlag, Headset, Laptop-Runde, Zahnräder, Weltkugeln. Besser Material, Werkzeug, Textur, Ort, Hände bei der Arbeit. Eine einheitliche Lichtstimmung und ein gemeinsames Grading über alle Bilder, an die Palette angeglichen — als CSS oder Build-Schritt, damit auch spätere Kundenfotos dazu passen. Wenige große gute Bilder statt vieler kleiner. Ein Bild steht neben dem Text, zu dem es gehört — das Foto der Werkstatt bei der Werkstatt, nicht in einer Galerie ohne Zusammenhang; Google liest den Text daneben mit. Bilder, die du ins Projekt legst, heißen nach ihrem Motiv (`werkstatt-hebebuehne.jpg`, nicht `IMG_4711.jpg`); Astro hängt den Hash selbst an.

Technisch: AVIF oder WebP, `srcset` in mehreren Größen, `width`/`height` oder `aspect-ratio` gesetzt, `object-fit: cover` für Fotos mit fremdem Seitenverhältnis, alles außer dem Hero verzögert geladen, Hero vorgeladen, farbiger Unschärfe-Platzhalter, Alt-Texte in allen Sprachen — sie sagen, was zu sehen ist und wofür es auf dieser Seite steht („Marc schließt einen Sicherungskasten in einem Altbau an"), nicht „Bild1" und keine Keyword-Kette. Jedes Foto hat einen Foto-Platz, den der Admin kennt.

## 7. Sprachen

Standard sind Luxemburgisch, Deutsch, Französisch und Englisch; Portugiesisch kommt als fünfte dazu, wenn das Briefing es vorsieht. URL-Struktur mit Sprachpräfix (`/lb/`, `/de/`, `/fr/`, `/en/`, `/pt/`). Die Standardsprache steht im Briefing; `/` leitet fest per 301 dorthin, `x-default` zeigt dorthin. **Nie nach Browsersprache, IP oder Standort umleiten oder Inhalte austauschen** — Google crawlt meist aus den USA mit englischer Browsersprache und muss trotzdem jede Sprachfassung unter ihrer eigenen URL bekommen. Ein Hinweis „Diese Seite gibt es auch auf Deutsch" darf erscheinen; umgeleitet wird nicht.

- Alle Texte in Übersetzungsdateien, nie fest im Markup. Jeder Satz ist ein ganzer Schlüssel — nie Sätze aus mehreren Schlüsseln zusammensetzen, das zerbricht in jeder anderen Sprache. Werte wie Telefonnummer oder Öffnungszeiten als Platzhalter im Satz: `Rufen Sie uns an: {phone}`.
- `hreflang` auf jeder Seite inklusive `x-default` — ohne die hält Google die Fassungen für doppelten Inhalt. Sprachumschalter bleibt auf derselben Seite und besteht aus echten Links (`<a href>`, mit `hreflang`), nicht aus einem Skript. `<html lang>` korrekt setzen. Auch Formularfehler, Datumsformate, Buttons und Alt-Texte werden übersetzt.
- Ein Prüfskript vergleicht die Schlüssel aller Sprachen. Fehlt ein Schlüssel oder ist er leer, schlägt der Build fehl.
- Fehlt eine luxemburgische Übersetzung, wird die Stelle deutlich als offen markiert statt erfunden. Luxemburgisch folgt der offiziellen Schreibweise (LOD, lod.lu). Fachbegriffe des Projekts kommen in eine Wortliste im Repo und werden überall gleich geschrieben.
- **Typografie je Sprache:** Französisch mit schmalem geschütztem Leerzeichen (U+202F) vor `; : ! ?` und innerhalb von `« »`. In allen Sprachen ein geschütztes Leerzeichen zwischen Zahl und Einheit. Zahlen, Beträge, Datum und Uhrzeit über `Intl` mit Zeitzone `Europe/Luxembourg` — das ergibt je Sprache die richtige Form: FR `3 500 kg` und `15 €`, DE und LB `3.500 kg` und `15 €`, EN `3,500 kg` und `€15`; unterstützt `Intl` eine Sprache nicht (Luxemburgisch), prüf das per `supportedLocalesOf` und fall auf eine Nachbarsprache zurück. Pluralformen über `Intl.PluralRules` (`one`/`other`), nie per `if`.
- Lange Komposita in Luxemburgisch und Deutsch bekommen weiche Trennstellen (`&shy;`) über eine Wortliste — `hyphens: auto` kennt Luxemburgisch nicht, und „Dateschutzerklärung" sprengt sonst jede Handybreite.

## 8. SEO

Google findet Seiten über Links, sieht sie so, wie ein Besucher sie sieht, und zeigt pro Inhalt genau eine URL. Alles in diesem Abschnitt dient einem dieser drei Punkte. Tricks gibt es keine; was Google ignoriert oder abstraft, steht am Ende.

#### Google sieht, was der Besucher sieht

- Semantisches HTML: eine `<h1>` pro Seite, saubere Überschriftenhierarchie, `<nav>`, `<main>`, `<footer>`, echte `<button>`- und `<a>`-Elemente. Für Google ist die Reihenfolge der Überschriften gleichgültig, für Screenreader nicht — deshalb gilt sie.
- Alle Inhalte im ausgelieferten HTML — was erst JavaScript nachlädt, wird schlechter indexiert. Das gilt auch für das Signature-Feature: Was es zeigt, steht in seiner reduzierten Fassung im HTML.
- `robots.txt` sperrt weder CSS noch JavaScript noch Bilder (`/_astro/` bleibt offen). Ohne sie kann Google die Seite nicht so darstellen, wie ein Besucher sie sieht.
- Nichts verdeckt beim Laden den Inhalt: keine Popups, keine Vollbild-Overlays, kein Newsletter-Fenster. Hinweis-Banner sind Leisten, keine Sperrflächen.

#### Jede Seite ist über Links erreichbar

- Jede Seite ist von mindestens einer anderen Seite über einen normalen Link erreichbar — nicht nur über die Sitemap, nicht nur über ein Skript. Das gilt auch für alles, was das Signature-Feature filtert oder anzeigt.
- **Linktexte sagen, wohin der Link führt:** „Preise für Anhänger", nicht „Mehr erfahren", „Hier klicken" oder ein bloßes „→" — in allen Sprachen. Bei Karten ist die Überschrift der Link (per CSS auf die ganze Karte ausgedehnt), kein „Mehr" darunter.
- Verwandte Seiten verweisen aufeinander, wie im Briefing festgelegt; auch Fließtext darf verlinken.
- Externe Links: Sponsoren und alles, wofür Geld oder eine Gegenleistung geflossen ist, mit `rel="sponsored"`; Links, für die die Firma nicht geradestehen will, mit `rel="nofollow"`; Links in Inhalten von Besuchern mit `rel="ugc"`. Der Link „Login" in der Fußzeile trägt `rel="nofollow"`.

#### Eine URL pro Inhalt

- Jede Seite ist unter genau einer URL erreichbar: `https`, die Live-Domain in genau einer Schreibweise (mit oder ohne `www` — die andere leitet per 301 um), mit Schrägstrich am Ende (Astro `trailingSlash: 'always'` und `build.format: 'directory'`, Workers-Assets `html_handling: "force-trailing-slash"`). Interne Links, Canonicals, `hreflang`, Sitemap, JSON-LD und Weiterleitungsziele benutzen exakt diese Form — kein interner Link landet auf einer Weiterleitung.
- **Der Live-Worker antwortet nur auf der Live-Domain:** in seiner Wrangler-Konfiguration `workers_dev = false` und `preview_urls = false`. Sonst steht dieselbe Website ein zweites Mal unter `*.workers.dev` im Netz.
- Kanonische URL auf jeder Seite, auf sich selbst zeigend, ohne Parameter. Aufrufe mit Parametern (Vorbefüllung des Formulars, Filter des Signature-Features) zeigen per Canonical auf die saubere URL.
- `sitemap.xml` mit allen Sprachfassungen und nur mit indexierbaren, kanonischen URLs. `lastmod` nur, wenn er die echte letzte Inhaltsänderung wiedergibt (aus Git) — sonst weglassen.
- Sprechende URLs in der jeweiligen Sprache, wie im Briefing festgelegt: klein, mit Bindestrich, ohne IDs.

#### Titel, Beschreibung, Vorschau

- Pro Seite und Sprache: Title mit 50 bis 60 Zeichen, Description mit 150 bis 160, Open Graph und Twitter Card mit projekteigenem Bild.
- Title und Description sind auf jeder Seite einzigartig — keine zwei Seiten derselben Sprache teilen sie. Der Title nennt zuerst, was auf der Seite ist, dann Ort und Firmenname. Die Description fasst die Seite in ein bis zwei Sätzen so zusammen, dass ein Suchender weiß, ob er hier richtig ist — keine Keyword-Liste.
- Das Wichtigste der Seite steht im ersten Absatz; Google nimmt das Snippet oft von dort statt aus der Description.

#### Strukturierte Daten und Ort

JSON-LD nach dem im Briefing festgelegten Typ; alle Angaben müssen mit dem übereinstimmen, was auf der Seite steht, und kommen aus der einen Datenquelle. Öffnungszeiten als `openingHoursSpecification`; Sondertage ebenfalls als `openingHoursSpecification` mit `validFrom` und `validThrough` (so wertet Google sie aus), bei geschlossenen Tagen mit `opens` und `closes` auf `00:00`. NAP-Daten überall exakt gleich schreiben, auch bei Straßenabkürzungen. Ortsbezug natürlich in Fließtext und Überschriften unterbringen, nicht als Keyword-Liste.

Keine Bewertungen und keine Sterne (`Review`, `AggregateRating`) im JSON-LD der eigenen Firma: Google zeigt für Bewertungen, die eine Firma über sich selbst auszeichnet, keine Sterne an, und Bewertungen von anderen Plattformen (Google, Facebook) dürfen nicht ins Markup übernommen werden.

#### Vorschau, Admin, Umzug

- **Vorschau-Domains** (`*.workers.dev`) senden `noindex`; Canonical und `hreflang` zeigen schon dort auf die Live-Domain.
- `/admin/` und `/api/` senden `X-Robots-Tag: noindex` und stehen nicht in der Sitemap — und werden **nicht** in der `robots.txt` gesperrt: Eine gesperrte URL ruft Google nicht ab, sieht das `noindex` nie und kann sie trotzdem listen.
- **Weiterleitungen:** Jede URL der alten Website zeigt per 301 auf die passende neue — in einem Schritt, ohne Kette, ohne Umweg über `/`. Gibt es keine Entsprechung, zeigt sie auf die nächste passende übergeordnete Seite, nie pauschal auf die Startseite; das wertet Google wie eine gelöschte Seite. Die Liste liegt im Repo und wird im Test geprüft.

#### Was du nicht tust — es bringt nichts oder schadet

- Kein `<meta name="keywords">`. Google liest es nicht.
- Keine Begriffe wiederholen, damit sie häufiger vorkommen; keine versteckten Texte; keine Ortslisten in der Fußzeile. Das verstößt gegen Googles Spamrichtlinien.
- Keine Seiten, die sich nur durch den Ortsnamen unterscheiden.
- Keine Mindest- oder Höchstlänge für Texte. Ein Text ist so lang, wie sein Inhalt es braucht.
- Keine Suchbegriffe in Pfade stopfen. Der Pfad beschreibt die Seite, mehr nicht.

## 9. Barrierefreiheit — WCAG 2.2 AA

Seit Juni 2025 gilt der European Accessibility Act; für uns ist das ohnehin die Untergrenze — für die Website und für den Admin.

Kontrast mindestens 4.5:1 bei Fließtext, 3:1 bei großem Text und Bedienelementen — über Verläufen an der ungünstigsten Stelle gemessen. Alles per Tastatur bedienbar, sichtbarer Fokusring, logische Tab-Reihenfolge, „Zum Inhalt springen"-Link. Alt-Texte für inhaltstragende Bilder, `alt=""` für dekorative. Farbe nie als einziger Bedeutungsträger. Klickflächen mindestens 24×24 Pixel, im Admin mindestens 44×44. Menüs, Akkordeons und Modals mit korrekten ARIA-Attributen und Fokusverwaltung. Videos mit Untertiteln. Bei 200 % Zoom noch benutzbar.

## 10. Formulare

Jedes Feld mit sichtbarem `<label>`, Platzhalter sind kein Ersatz. Passende `type`- und `autocomplete`-Attribute, Schriftgröße in Feldern mindestens 16 px (sonst zoomt iOS hinein). Fehlermeldungen am Feld, mit Lösungshinweis, für Screenreader angekündigt — sie entschuldigen sich nicht und bleiben nie vage. Nach dem Absenden eine echte Bestätigung: was passiert jetzt, wann kommt Antwort. Buttons sagen, was passiert: „Anfrage senden", nicht „Absenden", und behalten denselben Namen über den ganzen Ablauf. Ein Button im Ladezustand nimmt keinen zweiten Klick an.

Versand über die Worker-Route `/api/contact`: Prüfung auf dem Server, Honeypot, Zeitfalle (abgeschickt weniger als drei Sekunden nach dem Laden = Bot), Ratenbegrenzung pro IP — kein Captcha, Captchas kosten echte Anfragen. Mailversand über einen EU-Dienst; die Absenderdomain hat SPF, DKIM und DMARC, `Reply-To` ist der Besucher, damit der Kunde einfach auf „Antworten" tippen kann. Empfänger und Schlüssel als Worker-Secrets. Scheitert der Versand, sieht der Besucher sofort Telefonnummer und E-Mail als Ausweg und seine Eingaben bleiben stehen — eine Anfrage geht nie still verloren.

DSGVO: nur erheben was gebraucht wird, aktive Checkbox für die Einwilligung, niemals vorangekreuzt, mit Link zur Datenschutzerklärung, Verarbeitung in der EU.

## 11. Recht (Luxemburg/EU)

Impressum mit vollständigem Firmennamen, Rechtsform, Adresse, Telefon, E-Mail, RCS-Nummer, MwSt-Nummer und gegebenenfalls Niederlassungsgenehmigung; bei Vereinen (a.s.b.l.) entsprechend Vereinsname, Sitz, RCS-Nummer und Vorstand.

Datenschutzerklärung nach DSGVO/RGPD: welche Daten, wozu, auf welcher Rechtsgrundlage, wie lange, wer verarbeitet mit (Hosting, Mailversand, Übersetzungsdienst des Admins), welche Rechte. Aufsichtsbehörde in Luxemburg ist die CNPD.

Cookie-Banner nur, wenn wirklich nicht-essenzielle Cookies gesetzt werden — erste Wahl ist, gar keine zu setzen. Das Sitzungs-Cookie des Admins ist technisch notwendig. Keine externen Einbindungen, die still Daten in Drittländer schicken; Karten, Videos und Schriften selbst hosten oder erst nach Klick laden. Impressum und Datenschutz in allen Sprachen der Seite.

## 12. Sicherheit

- Sicherheits-Header auf jeder Antwort, gesetzt über `public/_headers` und im Worker: `Content-Security-Policy` (nur eigene Quellen; Inline-Skripte nur mit Hash — eine statische Seite hat keine Nonce —, die Hashes erzeugt der Build; `img-src 'self' data: blob:`, damit die Foto-Vorschau im Admin funktioniert), `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` mit allem aus, was nicht gebraucht wird.
- Gehashte Dateien mit langem Cache (`immutable`), HTML mit kurzem.
- **Im ausgelieferten JavaScript stehen keine Zugangsdaten, keine Passwort-Hashes, keine Demo-Logins und keine Schlüssel** — auch nicht „nur für die Demo". Ein Prüfskript durchsucht Bundle und Repo danach.
- Abhängigkeiten so wenige wie möglich; `npm audit` ohne hohe Befunde.

## 13. Der Nave-Admin

Jede Nave-Website hat einen Admin, und er ist bei jedem Kunden gleich aufgebaut. Vorbild und Referenz ist die Website von Garage Um Rond Point (Repo `xjamie007/rondpoint-website`). **Wenn du auf dieses Repo zugreifen kannst, übernimm Struktur, API und Admin-Code von dort** und passe nur Marke, Texte und Module an — schreib ihn nicht neu. Kannst du es nicht, baue nach dieser Beschreibung. Sie ist so genau gemeint, wie sie dasteht; wo sie schweigt, entscheide im Geist der Referenz und schreib die Entscheidung in die README.

Für wen er gebaut ist: eine Person ohne Technikkenntnis, am Handy, zwischen zwei Kunden, vielleicht mit schmutzigen Händen. Jede Entscheidung im Admin wird an dieser Person gemessen. Er wird bei 375 px Breite entworfen; der Desktop ist die Erweiterung.

### 13.1 Zwei Ebenen, ein Speicher

- **Live-Editor** auf der Website selbst: Texte antippen und ändern, Fotos tauschen, Listeneinträge verschieben, kopieren, löschen. Für alles, was man am besten dort ändert, wo man es sieht.
- **Dashboard** unter `/admin/`: Übersicht, Module für strukturierte Daten, alle Texte durchsuchbar, alle Fotos, Google-Einträge.
- Beide schreiben in **denselben Entwurf** (IndexedDB, je Konto; offene Tabs gleichen sich über `BroadcastChannel` ab), nutzen dieselbe API und denselben Ablauf zum Prüfen und Veröffentlichen. Eine Änderung im Dashboard ist im Live-Editor sichtbar und umgekehrt.
- Einstieg: dezenter Link „Login" in der Fußzeile jeder Seite (öffnet die Anmeldung als Bottom-Sheet) und `/admin/`. Im Dashboard führt die Schnellaktion „Auf der Website bearbeiten" in den Live-Editor; im Live-Editor führt „Mehr → Dashboard" zurück.

### 13.2 Architektur

- **Inhalt ist Git.** Grundtexte im Code, Änderungen des Kunden als Overrides in `src/data/overrides/` — Texte als Sprache → Schlüssel → `{ text, auto }` (`auto: true` heißt maschinell übersetzt und noch nicht geprüft), Listen als ganze Liste mit ursprünglicher Reihenfolge, Fotos als Foto-Platz → `{ src, alt, hidden }`. Projektmodule als Datensätze in `src/data/<modul>.json`. Jede Veröffentlichung ist ein Commit: jede Änderung ist nachvollziehbar und rückholbar, ohne Datenbank.
- **Veröffentlichen:** `POST /api/publish` holt sich über die GitHub-App ein kurzlebiges Token, liest den aktuellen Stand von `main`, mischt die Änderungen Schlüssel für Schlüssel hinein und schreibt sie über die Git-Data-API als **einen** Commit — Referenz ohne `force` setzen; hat sich `main` inzwischen bewegt, neu lesen, neu mischen, erneut versuchen. Ändern zwei Personen denselben Schlüssel, gewinnt die spätere Änderung; beide stehen im Verlauf. Commit-Nachricht lesbar („Admin: Öffnungszeiten, 3 Texte (LB, FR)"), mit dem Namen der angemeldeten Person. Die Antwort enthält Commit-SHA und Commit-Zeit von GitHub.
- **Build-Kennung:** Jeder Build schreibt `<meta name="<slug>-build" content="<Commit-Zeit>">` und `<meta name="<slug>-commit" content="<SHA>">` in jede Seite. Daran erkennt der Admin, dass seine Änderung online ist — verglichen wird mit der Commit-Zeit von GitHub, nie mit der Uhr des Geräts, abgefragt mit `cache: 'no-store'`.
- **Fotos:** Der Browser verkleinert vor dem Hochladen (lange Kante 2400 px, Fotos in Listen 1600 px), speichert als WebP, notfalls JPEG, Qualität 0,82, und lädt über `/api/publish` (Aktion `blob`) hoch; Ablage als `src/assets/upload/<sha>.<ext>`. Bis der Build fertig ist, zeigt der Admin das Foto aus dem lokalen Entwurf. Erwartet die Website mehr als rund 200 Fotos, kommen sie in Cloudflare R2 statt ins Repo.
- **Anmeldung:** `POST /api/login` mit E-Mail und Passwort, `GET /api/session`, `POST /api/logout`, `POST /api/reset` für „Passwort vergessen" (Link per Mail, 30 Minuten gültig, nach Benutzung gelöscht). Sitzung als Cookie mit `HttpOnly; Secure; SameSite=Strict`; mit „Angemeldet bleiben" 30 Tage, sonst bis der Browser schließt. Passwörter als PBKDF2-SHA-256 mit eigenem Salz je Konto und so vielen Iterationen, wie die Workers-Laufzeit zulässt (derzeit 100 000). Konten, Sitzungen und Reset-Links in Workers KV. Ein Konto pro Person, kein geteiltes Passwort; Nave hat ein eigenes Konto; angelegt werden Konten mit `npm run account:add`. Nach fünf Fehlversuchen 15 Minuten Pause, je Konto und je IP.
- **Jede Route unter `/api/` verlangt eine gültige Sitzung** — ausgenommen sind nur `login`, `session`, `reset` und `contact`, die dafür eine Ratenbegrenzung haben. Schreibende Routen verlangen zusätzlich Same-Origin und den Header `x-<slug>-editor: 1` gegen CSRF. Auch `/api/translate` verlangt eine Sitzung — sonst übersetzt die ganze Welt auf unsere Kosten.
- **Besucher laden keinen einzigen Byte Admin-Code.** Die Seite enthält nur ein winziges Startskript; der Editor wird per dynamischem Import geholt, wenn jemand auf „Login" tippt oder ein Sitzungshinweis in `localStorage` liegt. Das Sitzungs-Cookie selbst ist für JavaScript unlesbar; der Hinweis ist ein eigenes Merkzeichen, das beim Abmelden gelöscht wird und nichts freischaltet.
- **Schalter `admin.dashboard`** in der Konfiguration. Solange `false`, zeigt `/admin/` eine gestaltete Seite „Am Opbau · En construction · Im Aufbau" mit Logo, Fortschrittsbalken und Link zurück zur Website, und `/admin/data.json` liefert `{ "disabled": true }`.
- **Demo-Modus** für Vorschau und Verkaufsgespräch: speichert in IndexedDB im Browser, Abzeichen „Demo" und Banner „Änderungen bleiben nur in diesem Browser". Er existiert nur in Vorschau-Builds. Produktions-Builds enthalten weder Demo-Code noch Demo-Zugangsdaten.
- `/admin/data.json` und alle Moduldaten, die nicht öffentlich sind, gibt es nur mit Sitzung.

### 13.3 Dashboard `/admin/` — Aufbau

Anmeldung: zentrierte weiße Karte (max. 440 px, Radius 18, Schatten `0 24px 60px -30px rgba(0,0,0,.45)`) auf dem Admin-Grund, darüber ein großer, weicher Lichtfleck in der Akzentfarbe oben links (`radial-gradient(40rem 24rem at 0 0, color-mix(in srgb, var(--accent) 18%, transparent), transparent 70%)`). Darin: Logo, Umschalter der Admin-Sprache, E-Mail, Passwort, „Angemeldet bleiben", „Passwort vergessen?", Primärknopf über die volle Breite. Fehlermeldung: „E-Mail oder Passwort stimmt nicht."

Rahmen:

- **Kopfleiste**, schwarz, klebt oben, rund 52 px hoch: Logo oder Name, Link „Website ansehen" (ab Tablet), Modus-Abzeichen („Live" grün, „Demo" in Akzentfarbe), Sprachumschalter der Oberfläche, „Abmelden".
- **Navigation:** am Handy eine waagerecht scrollbare Reihe von Pillen, die unter der Kopfleiste klebt; ab 64 rem eine linke Seitenleiste (240 px, klebt, volle Höhe, Einträge linksbündig, Radius 10). Aktiver Eintrag schwarz mit weißer Schrift. Reihenfolge: Übersicht, Projektmodule, Öffnungszeiten, Hinweis, Texte, Fotos, Google, Hilfe.
- **Inhalt:** max. 1000 px breit, Rand 16 px am Handy, 24–32 px am Desktop, Karten untereinander mit 16 px Abstand.
- **Karte:** weiß, Radius 16, Innenabstand 20, Schatten `0 1px rgba(0,0,0,.04), 0 10px 30px -24px rgba(0,0,0,.4)`. Kopf mit Titel links und Aktion rechts („+ Neu").

Übersicht:

1. **Begrüßung** mit Vornamen und Tageszeit in der Admin-Sprache („Moien Marc"), darunter ein Satz zum Stand („Alles online. Letzte Änderung heute um 11:25.").
2. **Schnellaktionen:** Raster (`auto-fit`, min. 200 px), schwarze Kacheln, mind. 64 px hoch, Radius 14, Symbol in einem 40-px-Kreis in Akzentfarbe, Beschriftung als Verb. Dazu eine Umriss-Kachel (weiß, 2 px schwarzer Rand): „Auf der Website bearbeiten". Hover hebt um 2 px an.
3. **Kennzahlen:** Raster (`auto-fit`, min. 180 px), große Zahl in der Überschriftenschrift (rund 2,25 rem, Gewicht 800), Beschriftung darunter.
4. **Veröffentlichungsstatus:** Karte mit 5 px Rand links — Akzent: läuft, grün: online, rot: fehlgeschlagen — mit Link „Website ansehen".
5. **Was noch fehlt**, wenn es offene Punkte gibt, die der Kunde selbst nachtragen kann („Noch 2 Fotos sind Platzhalter").

Module:

- **Listen** (Projektmodule): Zeilen mit Vorschaubild (80×56, am Handy 64×48, Radius 8), Titel, Kurzinfo, Schlagworten („Neu" in Akzentfarbe, „Ausgeblendet", „Beispiel") und den Aktionen „Bearbeiten" und „Löschen". Ein fehlerhafter Eintrag hat einen roten Rand. Gelöschte, noch nicht veröffentlichte Einträge liegen in einem aufklappbaren Bereich „Gelöscht – hier zurückholbar". Leerzustand: Satz plus Knopf („Noch keine Anhänger eingetragen." · „+ Neuer Anhänger").
- **Formular eines Eintrags:** Felder im Raster (`auto-fit`, min. 200 px), Gruppen mit Zwischenüberschrift, Einheit im Label (`kg`, `°C`, `€`), „optional" klein hinter optionalen Feldern, Mehrfachauswahl als Chips, Ja/Nein als Schalter, zwei bis vier Optionen als Segment-Umschalter, Foto mit Vorschau. Die Standardsprache ist offen, die anderen Sprachen liegen aufklappbar darunter, mit „Leere Sprachen automatisch übersetzen". Abgeleitete Werte bietet das Formular an, statt sie zu verlangen („Nutzlast = Gesamtgewicht − Leergewicht übernehmen (650 kg)").
- **Öffnungszeiten:** je Tag bis zu zwei Zeitfenster (für die Mittagspause), „geschlossen" als Schalter, „Montag auf Dienstag–Freitag übertragen", „Wie zurzeit auf der Website", Vorschau „So steht es in der Fußzeile". Darunter **Sondertage**: Datum oder Zeitraum, geschlossen oder abweichende Zeiten, optional mit Text — sie erscheinen automatisch in Tabelle, Statuszeile und Hinweis. Die Zeiten gelten überall: Tabelle, Fußzeile, Texte, JSON-LD.
- **Hinweis-Banner:** Text je Sprache, an/aus, optional von–bis (schaltet sich dann selbst ab), Vorschau als schwarze Leiste.
- **Texte:** Suchfeld und Gruppen-Reiter (je Seite oder Bereich) mit einem Zähler-Punkt in Akzentfarbe für geänderte Texte. Je Text: verständliche Bezeichnung, das Original grau als Referenz, Textfeld. Geändert heißt: Rand in Akzentfarbe, leicht getönter Grund. Der technische Schlüssel steht höchstens klein und grau daneben, nie als Hauptbeschriftung.
- **Fotos:** Raster (`auto-fill`, min. 230 px), Karten mit Bild im Format 16:10, Name des Foto-Platzes und wo er vorkommt, Knöpfe „Ersetzen", „Ausblenden", „Bildbeschreibung". Ersetzen bietet „Foto aus Galerie" und „Foto aufnehmen" (Kamera am Handy).
- **Google:** je Seite und Sprache Titel (Zähler bis 60) und Beschreibung (Zähler bis 160, rot bei Überschreitung) mit Live-Vorschau im Stil eines Suchergebnisses, dazu die Bildbeschreibungen der Seite. Seiten, deren Titel aus Daten entstehen, sagen das in einem Satz statt ein Feld zu zeigen.
- **Hilfe:** Kurzanleitung in fünf bis acht nummerierten Schritten, die genau die Knöpfe nennt, die es gibt, plus Telefon und Mail von Nave.

**Speicherleiste:** erscheint nur, solange es ungespeicherte Änderungen gibt. Fest unten, 12 px vom Rand, am Desktop rechts neben der Seitenleiste; schwarz, Radius 16; gleitet von unten herein (260 ms, `cubic-bezier(.22,.61,.36,1)`). Links „3 Änderungen", rechts „Verwerfen" und „Speichern". „Speichern" öffnet wie im Live-Editor die Prüfung; veröffentlicht wird erst dort mit „Jetzt veröffentlichen".

**Meldungen:** unten mittig über der Leiste, grün für Erfolg, rot für Fehler, je nach Länge 2,5 bis 7 Sekunden sichtbar, mit `role="status"`.

### 13.4 Live-Editor — Aufbau

Nach der Anmeldung sieht die Website aus wie immer. Dazu kommt:

- **Leiste unten**, `#111`, volle Breite, mit Abstand zur Safe Area, über allem: vier bis sechs große Knöpfe (mind. 56 px hoch, max. 150 px breit, Radius 12, Symbol über Beschriftung): **Speichern** (grün; zeigt „Speichern (3)", „Speichert …" oder „Gespeichert" und leuchtet, solange etwas offen ist), **Rückgängig**, **Seiten**, bis zu zwei Projektmodule, **Mehr**. Die Seite bekommt unten Platz (`padding-bottom` rund 84 px); feste Kontaktleisten der Website werden ausgeblendet.
- **Texte:** beim Überfahren ein gestrichelter blauer Rahmen; antippen und direkt tippen (`contenteditable="plaintext-only"`, Rechtschreibprüfung an); im Fokus ein durchgezogener Rahmen und eine leichte Tönung. Texte mit eingesetzten Werten (Telefon, Adresse, Öffnungszeiten) oder mit Links öffnen stattdessen ein kleines Fenster, in dem nur der freie Text änderbar ist.
- **Fotos:** gestrichelter Rahmen beim Überfahren, Abzeichen oben links „Bild ändern". Antippen öffnet ein Fenster mit Vorschau, „Foto aus Galerie", „Foto aufnehmen", Bildbeschreibung und „Ausblenden". Ein Foto ändert sich überall, wo derselbe Foto-Platz vorkommt.
- **Datenblöcke** (Öffnungszeiten, Karten aus Projektmodulen) tragen ein Abzeichen („Zeiten ändern", „Bearbeiten") und öffnen beim Antippen das passende Modul.
- **Listeneinträge:** Antippen markiert den Eintrag; über der Leiste erscheint eine zweite Leiste mit ↑, ↓, „Kopieren", „Löschen" und ✕.
- Solange der Editor aktiv ist, **navigieren Links nicht und Formulare senden nicht.** Seitenwechsel über „Seiten": Liste aller Seiten und die Sprache der aktuellen Seite; der Entwurf bleibt dabei erhalten.
- **Mehr:** Google (Titel, Beschreibung, Bildbeschreibungen dieser Seite), Projektmodule, automatische Übersetzung an/aus, Kurzanleitung, Dashboard öffnen, „Diese Seite zurücksetzen", „Ganze Website zurücksetzen" (rot), Abmelden.
- **Fenster** sind am Handy Bottom-Sheets (oben Radius 18, klebender Kopf mit Titel und rundem 44-px-Schließen-Knopf, max. 92 % der Höhe), am Desktop zentriert (560 px, breite Variante 900 px). Escape und Tippen daneben schließen; der Fokus wandert hinein und danach zurück. Während ein Foto verarbeitet wird, ist das Fenster gesperrt und sagt „Bild wird vorbereitet …".

### 13.5 Bearbeiten, prüfen, veröffentlichen

1. **Entwurf:** Jede Änderung landet sofort im Entwurf (IndexedDB, Fotos als Blobs) und überlebt Seitenwechsel, Neuladen und den Wechsel zwischen Dashboard und Live-Editor. „Rückgängig" kennt 60 Schritte.
2. **Prüfen:** „Speichern" öffnet „Änderungen prüfen" — alle Änderungen, aktuelle Sprache zuerst. Je Änderung: Sprache, „an 3 Stellen" wenn ein Text mehrfach vorkommt, der Text vorher und der neue Text als Feld zum Nachbessern, „Verwerfen". Fotos, Öffnungszeiten, Listen und Moduldaten als eigene Einträge („Neu", „Umbenannt: A → B", „Entfernt", „Reihenfolge geändert"). Automatisch übersetzte Texte tragen gelb „automatisch übersetzt – bitte prüfen". Sprachen, in denen noch der alte Text steht, werden genannt, mit „Jetzt übersetzen". Gibt es nichts: „Keine ungespeicherten Änderungen."
3. **Veröffentlichen:** „Jetzt veröffentlichen". Danach oben mittig ein Hinweis, blau mit Drehkreis: „Wird veröffentlicht … meist 1–3 Minuten. Hier sehen Sie den neuen Stand schon, Besucher gleich danach." Der Admin fragt alle 15 bis 20 Sekunden die Seite ab (`cache: 'no-store'`); ist die Build-Kennung so neu wie der eigene Commit oder neuer: grün „✓ Veröffentlicht – jetzt für alle Besucher sichtbar." (verschwindet nach 9 Sekunden).
4. **Hängt es:** Nach 20 Minuten ohne neuen Build: „Die letzte Speicherung ist noch nicht online. Nave ist informiert." — und Nave ist wirklich informiert: Ein fehlgeschlagener Build schickt uns automatisch eine Mail, und ein Cron im Worker prüft alle 15 Minuten, ob der letzte Commit auf `main` online ist, und meldet sich bei uns, wenn nicht. Der Kunde ist nie unser Monitoring.
5. **Sitzung abgelaufen:** „Bitte erneut anmelden – Ihre Änderungen bleiben erhalten." Nach der Anmeldung geht es genau dort weiter.
6. **Abmelden oder Seite schließen mit offenen Änderungen:** Rückfrage „Es gibt ungespeicherte Änderungen. Ohne Speichern abmelden?"
7. **Zurücksetzen:** „Verwerfen" (alles seit dem letzten Speichern), „Diese Seite zurücksetzen" (Kopf- und Fußbereich bleiben), „Ganze Website zurücksetzen" — jeweils mit einer Rückfrage, die die Folge nennt. Weil alles in Git liegt, kann Nave jeden früheren Stand zurückholen.

### 13.6 Schutzgeländer

- Eingesetzte Werte in `{geschweiften Klammern}` sind weder änderbar noch einfügbar. Bei Links ist nur das Wort änderbar, nicht das Ziel. Das Fenster erklärt beides in einem Satz.
- Kein Formatieren: Texte bleiben Text. Fett, Farbe und Schriftgröße setzt das Design, nicht der Kunde.
- Der letzte Eintrag einer Liste kann nicht gelöscht werden („Ändern Sie stattdessen den Text.").
- **Löschen ist nicht Ausblenden.** Ausblenden behält den Eintrag. Löschen fragt nach und nennt die Folge („„Anhänger 750 kg" wird nach dem Speichern von der Website entfernt.") und bleibt bis zum Veröffentlichen rückholbar.
- **Prüfregeln in zwei Stufen:** harte Fehler blockieren das Übernehmen („„Bis" muss nach „Von" liegen."), weiche Warnungen lassen es zu („Wert außerhalb des Üblichen"). Die Meldung steht am Feld, rot, in Klartext, mit der Lösung; das Formular springt zum ersten Fehler.
- Fotos im falschen Format: „Dieses Bildformat wird nicht unterstützt. Bitte ein JPG oder PNG wählen." Scheitert ein Upload, bleibt das alte Foto stehen.
- Doppeltes Tippen löst nichts doppelt aus; Knöpfe zeigen ihren Ladezustand.
- Beispieldaten sind im Admin sichtbar beschriftet („Beispieldaten – vor dem Livegang ersetzen") und erscheinen auf der Live-Website nie.

### 13.7 Sprachen im Admin

- Die Oberfläche gibt es auf Luxemburgisch, Französisch und Deutsch, auf Wunsch auch Portugiesisch und Englisch; umschaltbar, die Wahl wird gemerkt — im Dashboard und im Live-Editor gleich. Voreinstellung ist die Sprache, die im Konto steht.
- Der Kunde bearbeitet die Sprache der Seite, auf der er steht. Ändert er einen Text, übersetzt `/api/translate` ihn nach rund einer Sekunde Pause in die anderen Sprachen — **aber nur dort, wo noch der Originaltext oder eine frühere automatische Übersetzung steht.** Von Hand geschriebene Übersetzungen werden nie überschrieben. Abschaltbar unter „Mehr". Der Übersetzungsdienst muss Luxemburgisch können — nicht jeder kann das —, sein Schlüssel liegt nur im Worker, und er steht in der Datenschutzerklärung.
- Luxemburgische Maschinenübersetzungen sind immer „bitte prüfen".

### 13.8 Optik — fest

Vom Kunden kommen genau drei Dinge: **Logo**, **Akzentfarbe** (mit dunklerer Textvariante, falls die Akzentfarbe auf Weiß keine 4.5:1 erreicht) und **Überschriftenschrift** (nur für große Überschriften und Kennzahlen). Alles andere ist fest:

| Rolle | Wert |
|---|---|
| Grund | `#F2F1EE` |
| Karten, Fenster | `#FFFFFF` |
| Schrift, Kopfleiste, Speicherleiste | `#000000`; Live-Editor-Leiste `#111111` |
| Linien | `#E3E1DC`; Feldrand `#C9C7C2` |
| Nebentext | `#5F6266` |
| Erfolg, Live | `#1E7A3C`; Speichern im Editor `#1F6F43`, mit offenen Änderungen zusätzlich ein 3-px-Leuchtring in `#22A05A` (nie als Fläche unter weißer Schrift — das wären nur 3,4:1) |
| Fehler | `#B3261E` auf `#FDECEA` |
| Veröffentlichen läuft | `#1D3B66` |
| Markierung im Editor | `#1863DC` |
| Warnung, Auto-Übersetzung | `#7A5200` auf `#FFF3CD` |

- Felder mind. 44 px hoch (Dashboard) beziehungsweise 50 px (Live-Editor), Rand 1,5 px, Radius 10, Schrift mind. 16 px. Fokus im Dashboard: schwarzer Rand plus 3 px Leuchten in Akzentfarbe; im Editor: blauer Rand plus blaues Leuchten.
- Knöpfe mind. 44 px (Dashboard) beziehungsweise 52 px (Live-Editor), Radius 10–12, Gewicht 600–650. Primär: Akzentfarbe (Dashboard) beziehungsweise Schwarz (Live-Editor); sekundär: Hellgrau; Gefahr: rot.
- Chips und Pillen Radius 999, ausgewählt schwarz mit weißer Schrift. Schalter 46×28, an in Akzentfarbe.
- Symbole aus **einer** SVG-Familie mit einer Strichstärke. Keine Emojis als Symbole — sie sehen auf jedem System anders aus.
- Nur heller Modus. Oberflächenschrift: Systemschrift.
- Bewegung nur bei Speicherleiste, Meldungen und Kachel-Hover; alles aus bei `prefers-reduced-motion`.
- Die zehn verbotenen Standardmuster des Website-Designs gelten hier nicht. Der Admin soll ruhig und vorhersehbar sein, nicht überraschend.

### 13.9 Texte im Admin

- Deutsch in der Sie-Form, Luxemburgisch mit „Dir", Französisch mit „vous".
- Kein Technikwort: nicht „deployen", „Commit", „Cache", „Build", „Server", „Fehler 500". Stattdessen „veröffentlichen", „online", „gespeichert".
- Knöpfe sind Verben und heißen im ganzen Ablauf gleich.
- Rückfragen nennen die Folge, nicht „Sind Sie sicher?".
- Leerzustände sagen, was jetzt zu tun ist, und bieten genau diese Aktion an.
- Jede Fehlermeldung sagt, was der Kunde jetzt tun kann.

### 13.10 Tests für den Admin — Playwright, gegen die Vorschau, mit Testkonto

- Besucher laden keinen Admin-Code (im Netzwerk geprüft)
- Jede Route unter `/api/` außer `login`, `session`, `reset` und `contact` antwortet ohne Sitzung mit 401; `/admin/data.json` ohne Sitzung ist leer
- Falsches Passwort zeigt die Meldung; nach dem fünften Fehlversuch greift die Sperre — mit eigenem Testkonto, als letzter Test, und in der Vorschau per Skript zurücksetzbar, damit die übrigen Tests nicht mitgesperrt werden
- Text ändern → prüfen → veröffentlichen (im Test gegen einen Test-Branch oder simuliert) → Status grün
- Rückgängig, Seitenwechsel mit Entwurf, Abmelden mit offenen Änderungen, abgelaufene Sitzung
- Foto hochladen: JPG, PNG, sehr groß, falsches Format
- Jede Prüfregel jedes Moduls einmal rot und einmal grün
- Bei 375 px: die Leiste verdeckt nichts, alle Knöpfe mind. 44 px, Fenster vollständig erreichbar
- Nur mit Tastatur: anmelden, Text ändern, speichern
- Jeder Knopf hat einen zugänglichen Namen

## 14. Performance, mobil geprüft unter gedrosselter Verbindung

| Kennzahl | Ziel |
|---|---|
| Lighthouse Performance | ≥ 95 |
| Lighthouse Accessibility | 100 |
| Lighthouse Best Practices | ≥ 95 |
| Lighthouse SEO | 100 |
| Largest Contentful Paint | < 2,0 s |
| Interaction to Next Paint | < 200 ms |
| Cumulative Layout Shift | < 0,1 |
| JavaScript für Besucher, komprimiert | < 100 KB |

Mobile First. Die Seite wird am Handy entworfen und geprüft, nicht am großen Monitor nachträglich verkleinert. Hintergründe und Animationen sind der häufigste Grund für schlechte Werte — wenn ein Ziel gerissen wird, zuerst dort suchen, statt den Effekt ersatzlos zu streichen. Der Admin zählt nicht ins JavaScript-Budget, weil Besucher ihn nie laden — genau das wird geprüft.

## 15. Automatische Prüfungen

`npm run check` führt alles Folgende aus und muss grün sein, bevor eine Etappe als fertig gilt:

- `astro check` und TypeScript `strict` ohne Fehler; Build ohne Warnungen
- Sprachen: jeder Schlüssel in jeder Sprache, keine leeren Werte
- Offene Punkte: Liste aus `confirmed: false`, `[FEHLT]` und `[UNBESTÄTIGT]`; der Build für die Live-Domain bricht bei Lücken im Impressum ab
- Links und Anker: keine toten, intern vollständig, extern per Statuscode
- Playwright: jede Seite in jeder Sprache lädt ohne Konsolenfehler; Formular, Signature-Feature und Admin-Tests
- axe-core auf jeder Seite: keine Verstöße
- Lighthouse CI mobil gegen die Zielwerte
- JSON-LD gültig, `hreflang`-Paare gegenseitig, Sitemap vollständig, Weiterleitungen liefern 301 in einem Schritt
- SEO je Seite und Sprache: Title und Description vorhanden, in der Länge, ohne Doppelung; Canonical zeigt auf sich selbst; jede Seite der Sitemap hat mindestens einen internen Link; kein interner Link führt auf eine Weiterleitung; `robots.txt` sperrt keine Assets und nicht `/admin/`; kein `meta keywords`; kein Linktext, der nur aus einer nichtssagenden Floskel besteht (Sperrliste in allen Sprachen: „mehr", „hier klicken", „en savoir plus", „cliquez ici", „méi", „read more", „saiba mais" …)
- Suche nach Geheimnissen in Bundle und Repo: Schlüssel, Tokens, Passwort-Hashes, Demo-Logins
- Screenshots: jede Seite bei 375, 768 und 1280 px in der Standardsprache, die Startseite und das längste Formular in allen Sprachen, der Admin bei 375 und 1280 px. Du schaust sie dir an und korrigierst, was dir nicht gefällt, bevor du „fertig" sagst.

## 16. Zurückhaltung

Setz deine Kühnheit an einer Stelle ein. Ein Element ist das Erinnerungswürdige, alles drumherum bleibt still und diszipliniert. Streich jede Dekoration, die dem Auftrag nicht dient. Kritisier deine eigene Arbeit beim Bauen — mach Screenshots und schau sie an, ein Bild sagt mehr als tausend Token. Und bevor du fertig meldest: nimm ein Element wieder raus.

## 17. Vor der Übergabe

*Prüft Claude Code und liefert das Ergebnis mit:*

- [ ] `npm run check` grün, Ausgabe liegt der Übergabe bei
- [ ] Keine Seite der Website zeigt eine flache einfarbige Fläche als Hintergrund
- [ ] Sektionen unterscheiden sich im Rhythmus, nicht nur im Inhalt
- [ ] Die Scroll-Leitidee ist auf der fertigen Seite erkennbar
- [ ] Mindestens drei menschliche Details sind umgesetzt
- [ ] Alle Bilder folgen einer Lichtstimmung und einem Grading
- [ ] Kein Stockbild gibt eine Person als Mitarbeiter oder Kunde aus
- [ ] Alle Sprachen vollständig, keine erfundenen Übersetzungen; was im Luxemburgischen noch ins Lektorat muss, steht in `OFFENE-PUNKTE.md`
- [ ] Rechtschreibung und Typografie in allen Sprachen geprüft
- [ ] Nur mit Tastatur komplett bedienbar
- [ ] Mit reduzierter Bewegung geprüft: nichts fehlt, nichts ruckelt
- [ ] Kontrast über jedem Verlauf an der ungünstigsten Stelle geprüft
- [ ] Lighthouse-Werte erreicht
- [ ] Strukturierte Daten gültig
- [ ] `hreflang`, Sitemap, `robots.txt`, Canonicals gesetzt
- [ ] Weiterleitungen aller alten URLs geprüft
- [ ] Vorschau-Domain `noindex`, Live-Build indexierbar
- [ ] Keine toten Links, keine toten Anker
- [ ] 404-Seite gestaltet, mehrsprachig und zur Firma passend
- [ ] Favicon und Open-Graph-Bild vorhanden
- [ ] Keine Schlüssel, Zugangsdaten, Passwort-Hashes oder Demo-Logins im Repository oder im ausgelieferten Code
- [ ] Admin-Tests aus 13.10 grün, Admin-Screenshots bei 375 und 1280 px angesehen
- [ ] Kurzanleitung im Admin stimmt mit den echten Knöpfen überein
- [ ] `README.md`: wie starten, wie deployen, wie Inhalte ändern, welche Bilder ersetzt werden müssen, wie der Kunde sich anmeldet, wie Nave ein Konto anlegt oder ein Passwort zurücksetzt, wie man einen früheren Stand zurückholt
- [ ] Liste für Nave (unten) mit konkreten Schritten vorbereitet

*Prüft Nave von Hand — Claude Code bereitet die Schritte vor und meldet sie als offen:*

- [ ] Auf echtem Handy getestet, iPhone und Android, nicht nur im Emulator
- [ ] Formular real abgeschickt: Mail angekommen, nicht im Spam, „Antworten" geht an den Besucher
- [ ] Rich-Results-Test von Google fehlerfrei
- [ ] Google Search Console: Domain-Property per DNS-TXT-Eintrag bestätigt, Sitemap eingereicht, Startseite jeder Sprache mit dem URL-Prüftool geprüft — Google sieht die Seite vollständig, wie ein Besucher
- [ ] Bei Domainwechsel: Adressänderung in der Search Console gemeldet; die alte Domain bleibt mindestens ein Jahr registriert und leitet weiter
- [ ] Google-Business-Profil zeigt auf die neue Website; Name, Adresse und Telefon stehen dort genau wie auf der Website. Dasselbe in den Social-Media-Profilen und Branchenportalen aus der Recherche
- [ ] Impressum und Datenschutz vollständig, mit echten, bestätigten Daten
- [ ] Admin: Anmeldung mit dem Kundenkonto auf der Live-Domain
- [ ] Admin: eine echte Änderung veröffentlicht, online gesehen, wieder zurückgesetzt
- [ ] Admin am echten Handy bedient: Text, Foto mit der Kamera, Öffnungszeiten, jedes Projektmodul
- [ ] Admin: ein absichtlich fehlgeschlagener Build hat Nave per Mail erreicht
- [ ] `admin.dashboard` steht auf `true`
- [ ] `OFFENE-PUNKTE.md` ist leer oder vom Kunden abgezeichnet
- [ ] Der Kunde weiß: Bei Google wirken Änderungen erst nach Wochen, manchmal Monaten. Eine Platzierung versprechen wir nicht.

*Vier bis sechs Wochen nach dem Livegang — prüft Nave; Claude Code schreibt die Schritte in die README:*

- [ ] Search Console: Seiten aller Sprachen indexiert; keine 404 aus alten URLs; keine Fehler bei strukturierten Daten; keine Seite, die Google als „Duplikat" einer anderen führt
- [ ] Wofür die Seite gefunden wird (Leistung → Suchanfragen) mit den Suchbegriffen aus dem Briefing verglichen; wo Lücken sind, Texte nachschärfen

## 18. Arbeitsweise

Fehlt eine Angabe — Öffnungszeiten, RCS-Nummer, Teamfoto — frag nach, statt sie zu erfinden. Falsche Impressumsangaben sind ein echtes Problem. Hältst du eine Vorgabe für dieses Projekt für falsch, sag es und begründe es. Der Standard ist ein Standard, kein Dogma — außer beim Admin, den du nur dann anders baust, wenn ich es ausdrücklich freigebe.

„Fertig" heißt belegt: Zu jeder Etappe gehören die Ausgabe von `npm run check`, die Screenshots und eine Liste dessen, was du nicht testen konntest. „Sollte funktionieren" ist kein Zustand.

=== NAVE-STANDARD — ENDE ===
