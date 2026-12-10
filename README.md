# La Belle Vallée – Website

Website der Pizzeria La Belle Vallée („Beim Vito“) in Fouhren: Speisekarte, Tischanfrage, Online-Bestellung zum Abholen mit dem **Ofenplan** (Warteschlange und Wartezeit live) und später der Nave-Admin.
Sprachen: Luxemburgisch (Standard, `/lb/`), Deutsch, Französisch, Englisch. Niederländisch ist vorbereitet, aber nicht angelegt.

- Auftrag und Inhalte: `BRIEFING.md`
- Arbeitsregeln: `CLAUDE.md` (Nave-Standard)
- Was fehlt: `OFFENE-PUNKTE.md`
- Fachbegriffe: `WORTLISTE.md`
- Bildnachweis: `src/assets/CREDITS.md`

**Stand: Etappen 0–4** (Präsentation am 11.12.2026). Alle Seiten sind gestaltet, und der Ofenplan ist als klickbare Demo fertig. Noch nicht gebaut:

| Was | Etappe |
|---|---|
| Echter Mailversand der Tischanfrage | 5 |
| Admin | 6 |
| Zahlung, Bestelldatenbank, Küchenansicht | Phase 2 |

---

## Starten

```bash
npm ci
npm run dev                 # Astro-Entwicklungsserver, http://localhost:4321/lb/
```

`npm run dev` zeigt nur die Seiten. Die Formulare und die Bestellung ohne JavaScript laufen über den Worker. So startet die Website so, wie sie ausgeliefert wird:

```bash
npm run build:preview       # SITE_ENV=preview → dist/
npm run preview             # wrangler dev auf http://127.0.0.1:8787 (Seiten + /api/*)
```

`wrangler dev` liest `dist/` beim Start ein. Nach jedem neuen Build muss es neu starten.

## Prüfen

```bash
npm run check               # alles aus Standard 15, muss grün sein
npm run check:quick         # ohne Playwright
npm test                    # Unit-Tests: Ofenplan-Formel, Öffnungszeiten, Sprachdateien
npm run test:e2e            # Playwright gegen eigenen wrangler dev (Port 8790)
npm run screenshots         # screenshots/ bei 375, 768, 1280 px und der Bestellablauf (Worker auf 8787 muss laufen)
npm run lighthouse          # Lighthouse mobil gegen 8787 (holt Lighthouse per npx, keine Abhängigkeit)
npm run open-points         # OFFENE-PUNKTE.md aktualisieren
```

`npm run check` prüft:

- `astro check` (TypeScript strict) und die Unit-Tests
- **Live-Build:** muss abbrechen, solange Domain oder Impressum unbestätigt sind (erwartet)
- **Vorschau-Build** ohne Warnungen; die GitHub-Pages-Variante unter dem Unterpfad ohne Pfade, die an ihm vorbeigehen
- **SEO:** Title und Description (Länge, Doppelung), eine `h1`, Überschriftenfolge, Canonical, `hreflang` (gegenseitig, `x-default`), `noindex` der Vorschau
- **Links:** tote Links und Anker, nichtssagende Linktexte, Alt-Texte
- **Technik:** JSON-LD, Sitemap, `robots.txt`, Weiterleitungen, Sicherheits-Header
- **Offene Punkte, Geheimnisse und JavaScript-Budget**
- **Playwright:** jede Seite in jeder Sprache ohne Konsolenfehler, axe-core ohne Verstöße, Tischanfrage mit und ohne JavaScript, Ofenplan-Demo mit und ohne JavaScript, Worker-Routen, kein Admin-Code für Besucher

## Deployen

Push auf `main` startet `.github/workflows/deploy.yml`:

1. **Vorschau:** `npm run check`, dann `wrangler deploy` auf den Worker `bellevallee-preview` (`*.workers.dev`). Er ist immer `noindex`, offene Punkte sind gelb markiert, der Ofenplan ist eine Demo.
2. **Live:** nur, wenn die Repo-Variable `LIVE_ENABLED` auf `true` steht. Dann laufen `npm run build:live` und `wrangler deploy --env live`. Scheitert der Live-Build, wird nichts hochgeladen, und die bisherige Live-Fassung bleibt.
3. **Jede Nacht** wird neu gebaut: Sondertage, befristete Hinweise, „Heute ausverkauft“ und der Advent-Modus veralten so nicht.

Von Hand:

```bash
npm run build:preview && npx wrangler deploy
npm run build:live    && npx wrangler deploy --env live
```

### Vorschau auf GitHub Pages (Zwischenlösung)

Solange der Cloudflare-Worker nicht eingerichtet ist, gibt es denselben Vorschau-Build zusätzlich als reine Dateien auf GitHub Pages: **https://nave-lu.github.io/la-belle-vallee-website/lb/**. Den Workflow `.github/workflows/pages.yml` startet jeder Push auf `main` oder `claude/new-session-xsu9tb`; liegt er auf `main`, auch „Run workflow“.

Einmalig in GitHub einzurichten (Nave):

1. **Settings → Pages → Build and deployment → Source: „GitHub Actions“.** Pages für ein privates Repo setzt einen bezahlten GitHub-Plan der Organisation voraus (Team oder Enterprise). Mit Team ist die Seite **öffentlich erreichbar** für jeden, der den Link kennt (mit Enterprise Cloud lässt sie sich auf Mitglieder beschränken); Suchmaschinen sperrt `noindex` in jeder Seite aus.
2. Läuft der Workflow von einem anderen Branch als `main`: **Settings → Environments → github-pages → Deployment branches and tags** → den Branch hinzufügen.
3. Den letzten Lauf unter **Actions → „Vorschau auf GitHub Pages“** öffnen und **„Re-run all jobs“** klicken (oder neu pushen). Der erste Lauf vor diesen Einstellungen scheitert erwartungsgemäß beim Schritt „Pages-Einstellungen lesen“.

Gebaut wird mit `SITE_HOST=static` und `SITE_BASE=/la-belle-vallee-website/`: Alle Links, Bilder und Schriften liegen unter dem Unterpfad; Canonical, `hreflang`, Sitemap und JSON-LD zeigen weiter auf die Live-Domain. Weil es dort keinen Worker gibt:

- Die Tischanfrage geht in der Demo direkt zur Danke-Seite (verschickt wird in der Vorschau ohnehin nichts).
- Die Abläufe **ohne JavaScript** (Bestellung und Tischanfrage per POST, Statusseite vom Worker) funktionieren nur auf dem Worker.
- Die Sicherheits-Header aus `_headers` gelten nicht.

`npm run check` baut die Pages-Variante mit und meldet jeden Pfad, der am Unterpfad vorbeigeht. Lokal ansehen: `SITE_HOST=static SITE_BASE=la-belle-vallee-website npx astro build` und `dist/` unter `/la-belle-vallee-website/` ausliefern.

| Build | Schalter |
|---|---|
| Vorschau (`SITE_ENV=preview`) | `noindex`; Demo-Bestellung (`ordering.mode = demo`); Beispieldaten der Karte mit „Beispielpreis“; Fotos mit kleiner Herkunftszeile (Stock / Freigabe offen); Sektion „Beim Vito“ mit Markierung |
| Live (`SITE_ENV=live`) | indexierbar; Bestellseite zeigt die Karte mit „Online-Bestellung kommt bald“ (`ordering.mode = off`); kein Demo-Code, keine Beispieldaten, keine Markierungen; „Beim Vito“ ausgeblendet, bis Inhalte bestätigt sind |

## Inhalte ändern

Jede Tatsache steht genau einmal im Code. Jede Datendatei beginnt mit einem `_info`-Feld.

| Was | Wo |
|---|---|
| Name, Adresse, Telefon, RCS, MwSt, Verantwortliche, Öffnungszeiten, Geo | `src/data/business.ts`. Jede Angabe als `{ value, confirmed, source }`; `confirmed: false` erscheint in der Vorschau markiert |
| Texte aller Seiten | `src/i18n/<sprache>.ts`, ein Schlüssel pro Text. Deutsch ist die Vorlage. Fehlt ein Schlüssel in einer Sprache, schlägt `npm test` fehl |
| Speisekarte | `src/data/menu.json` (zurzeit Beispieldaten mit `example: true`) |
| Ofen-Einstellungen (Wartezeit-Formel) | `src/data/ofen.json` |
| Live-Domain, Bestellmodus, Admin-Schalter | `src/data/config.json` |
| Änderungen aus dem Admin (ab Etappe 6) | `src/data/overrides/`: `texts.json`, `lists.json`, `photos.json`, `hours.json` (inkl. Sondertage), `notice.json` (Hinweis-Leiste, Advent-Modus). Sie haben Vorrang vor den Grundtexten |
| Weiterleitungen alter Adressen | `src/data/redirects.json` (leer: es gibt keine alte Website) |

Die Wartezeit-Formel (`src/lib/ofen.ts`, `estimateQueue()`) geht so:

1. Ofengänge vor Ihnen = Pizzen vor Ihnen ÷ Pizzen pro Ofengang, aufgerundet.
2. Wartezeit = Ofengänge × Minuten pro Ofengang + Vorbereitung + Puffer.
3. Angezeigt wird die Spanne [Wartezeit, Wartezeit + Minuten pro Ofengang], auf 5 Minuten gerundet.

## Bilder ersetzen

Zurzeit: zwei echte Fotos des Restaurants (visitluxembourg, Freigabe des Kunden offen) und vier Stockfotos von Unsplash.
Liste mit Foto-Platz, Motiv und was fehlt: `OFFENE-PUNKTE.md`, Abschnitt 6; Herkunft und Lizenz: `src/assets/CREDITS.md`.

1. Foto des Kunden nach dem Motiv benennen (`holzofen-glut-schieber.jpg`) und nach `src/assets/photos/` legen.
2. In `src/lib/photos.ts` beim Foto-Platz `file` auf die neue Datei setzen und `source: 'client'`. Stock darf nur, wo `stockAllowed: true` steht.
3. Alt-Text in allen Sprachen prüfen: der Schlüssel steht beim Foto-Platz unter `altKey` (z. B. `home.hero.photoAlt` in `src/i18n/`).
4. Bei neuem Hero-Foto die Open-Graph-Bilder neu erzeugen: `npm run assets` (liest `holzofen-pizza-margherita-feuer.jpg`; bei anderem Dateinamen `HERO` im Skript anpassen).
5. `src/assets/CREDITS.md` nachführen.

Grading (Briefing F) passiert per CSS (`.foto`), nicht in der Datei. Spätere Kundenfotos passen dadurch automatisch.

## Admin (ab Etappe 6)

- **Noch nicht gebaut.** `/admin/` zeigt „Am Opbau · En construction · Im Aufbau“, `/admin/data.json` liefert `{ "disabled": true }` (Schalter `admin.dashboard` in `src/data/config.json`).
- Die Inhaltsstruktur steht schon: Schlüssel, Overrides, `data-k`/`data-photo`/`data-list`/`data-module`-Markierungen beim Rendern, Build-Kennung `bellevallee-build`/`bellevallee-commit` in jeder Seite.
- In Etappe 6 kommen hierher:
  - Anmeldung für den Kunden
  - `npm run account:add -- <email> <name> <sprache>` und `npm run account:reset -- <email>`
  - das Veröffentlichen über die GitHub-App „Nave Publisher“

## Einen früheren Stand zurückholen

Jede Änderung ist ein Commit auf `main`, auch die aus dem Admin (Etappe 6).

```bash
git log --oneline -- src/data src/i18n     # die Änderung finden
git revert <commit>                         # zurücknehmen, als neuer Commit
git push origin main                        # Vorschau (und Live) bauen neu
```

---

## Handgriffe, die nur Nave erledigen kann

Nummeriert in der Reihenfolge, in der sie gebraucht werden. Bis 1–4 erledigt sind, gibt es keine öffentliche Vorschau-URL.

1. **Cloudflare-Konto auf „Workers Paid“** stellen. Der Free-Plan hat zu wenig CPU-Zeit für das Passwort-Hashing im Admin.
2. **API-Token** in Cloudflare anlegen (Vorlage „Edit Cloudflare Workers“) und im GitHub-Repo als Secrets eintragen: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
3. **Ersten Push auf `main`**: Der Workflow legt den Worker `bellevallee-preview` an. Die Vorschau-URL steht danach im Cloudflare-Dashboard (`bellevallee-preview.<konto>.workers.dev`).
4. **Rate-Limiting-Binding:** Die Namespaces `1001` (Vorschau) und `1002` (Live) in `wrangler.jsonc` sind frei gewählt. Falls das Konto sie schon nutzt, andere Nummern eintragen.
5. **Live-Domain** nennen und eintragen:
   - `src/data/config.json` → `liveOrigin`, `liveOriginConfirmed: true`
   - `wrangler.jsonc` → `env.live.routes` (`{ "pattern": "<domain>", "custom_domain": true }`)
   - die andere Schreibweise (mit/ohne `www`) per 301 umleiten
6. **Impressumsangaben** bestätigen (`OFFENE-PUNKTE.md`, Abschnitt 1), dann in GitHub die Repo-Variable `LIVE_ENABLED=true` setzen.
7. **Mailversand** (Etappe 5): EU-Dienst wählen, Absenderdomain mit SPF, DKIM, DMARC einrichten, dann:
   ```bash
   npx wrangler secret put MAIL_API_KEY
   npx wrangler secret put MAIL_FROM
   npx wrangler secret put MAIL_TO_RESERVATION
   ```
   Dasselbe mit `--env live`.
8. **Admin** (Etappe 6):
   - KV-Namespaces für Konten und Sitzungen anlegen (`npx wrangler kv namespace create bellevallee-auth`, je Vorschau und Live) und in `wrangler.jsonc` eintragen
   - GitHub-App „Nave Publisher“ auf dem Repo installieren und ihren privaten Schlüssel als Worker-Secret setzen
   - Übersetzungsdienst wählen (muss Luxemburgisch können), `TRANSLATE_API_KEY` setzen
9. **Phase 2** (nach Freigabe): Mollie und Supabase (Region EU), Secrets `PAYMENT_API_KEY`, `PAYMENT_WEBHOOK_SECRET`, `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`.

## Vor dem Livegang von Hand prüfen (Nave)

- Auf echtem iPhone und Android getestet, nicht nur im Emulator; Fotos im Bogen und FAQ-Animation laufen flüssig.
- Tischanfrage real abgeschickt: Mail angekommen, nicht im Spam, „Antworten“ geht an den Gast.
- Rich-Results-Test von Google fehlerfrei.
- Search Console: Domain-Property per DNS-TXT bestätigt, Sitemap eingereicht, Startseite jeder Sprache mit dem URL-Prüftool geprüft.
- Google-Business-Profil zeigt auf die neue Website (zurzeit auf eine Fremdseite `slue.io`); Name, Adresse, Telefon dort genau wie auf der Website. Dasselbe bei editus, yellow.lu, visitluxembourg, visit-eislek, tandel.lu (`OFFENE-PUNKTE.md`, Abschnitt 5).
- `OFFENE-PUNKTE.md` leer oder vom Kunden abgezeichnet.
- Der Kunde weiß: Bei Google wirken Änderungen erst nach Wochen, manchmal Monaten. Eine Platzierung versprechen wir nicht.

## Vier bis sechs Wochen nach dem Livegang (Nave)

1. Search Console → Seiten:
   - Alle Sprachfassungen sind indexiert.
   - Keine Seite wird als „Duplikat“ geführt.
   - Strukturierte Daten haben keine Fehler.
2. Search Console → Leistung → Suchanfragen: mit den Suchbegriffen aus `BRIEFING.md`, Abschnitt H1 vergleichen, zum Beispiel „Pizzeria Fouhren“, „Holzofenpizza Vianden“, „pizza à emporter Vianden“. Wo Lücken sind, Texte nachschärfen, ohne Begriffe zu wiederholen.
3. Google-Business-Profil: Klicks auf „Website“ und „Anrufen“ ansehen.

---

## Struktur

```
src/
  data/          business.ts (Stammdaten), menu.json, ofen.json, config.json, redirects.json, overrides/
  i18n/          config.ts (Sprachen, URLs), lb.ts de.ts fr.ts en.ts, index.ts (Typografie, Plural, Trennstellen)
  lib/           hours-core.ts (Öffnungszeiten, auch im Browser), ofen.ts (estimateQueue), orders/ (OrderSource,
                 PaymentProvider, Demo), jsonld.ts, seo.ts, photos.ts, menu.ts, notice.ts, oven-svg.ts
  views/         eine Datei je Seite (Home, Menu, Order, OrderStatus, DemoPayment, Table, …)
  components/    Header, Footer, Photo, WaitDisplay, OvenArch, TableForm, …
  scripts/       Browser-Skripte (Statuszeile, Wartezeit, Bestellung, Statusseite, Formular)
  pages/         [lang]/[...path].astro erzeugt alle Seiten aller Sprachen; sitemap.xml, robots.txt, admin/
worker/          index.ts: /api/contact, /api/order, /api/order/pay, /api/order-status, Header, /admin/*
scripts/         check.mjs, open-points.mjs, screenshots.mjs, lighthouse.mjs, assets/, fonts/, build/postbuild.mjs
tests/           unit/ (vitest), e2e/ (Playwright)
```

## Entscheidungen, die vom Briefing oder Standard abweichen

Jede ist begründet und mit Nave abzustimmen.

1. **Bestell-Routen ohne Sitzung.** `/api/order`, `/api/order/pay` und `/api/order-status` sind öffentlich (Besucher bestellen ohne Konto). Sie haben Same-Origin-Prüfung; Zahlung und Status sind nur in der Vorschau aktiv. Standard 13.2 nennt als Ausnahmen nur `login`, `session`, `reset`, `contact`.
2. **Zeiten und Preise in Proportionalziffern** (Briefing C3 verlangt `tabular-nums`). Schibsted Grotesk setzt Doppelpunkt und Komma mit `tnum` doppelt breit („18 : 00“, „9 , 00 €“). Tabellenziffern bleiben nur, wo Zahlen live wechseln.
3. **Bodoni Moda nur für die Wortmarke:** Die Website lädt `bodoni-moda-wortmarke.woff2` mit genau den Buchstaben von „La Belle Vallée“ (2,5 KB statt 29 KB). Soll Bodoni wieder für andere Texte dienen, in `scripts/fonts/build-fonts.py` den Zeichensatz erweitern oder `bodoni-moda.woff2` einbinden (die vollständige Datei nutzt der Admin). Die frühere Umleitung der Gedankenstriche auf Schibsted Grotesk ist damit entfallen.
4. **Redesign 10.12.2026 „Gaststube aus Stein und Holz“ statt des dunklen Ofen-Konzepts aus Briefing C2–C7.** Auf Wunsch des Kunden (über Nave): heller, freundlicher, keine Kistenstapel, keine leuchtenden orangenen Kreise, echte Fotos. Was sich ändert:
   - Grund ist heller Kalkputz (`#F5F0E8`) mit weichen Wolken und Korn, Bänder in Natursteinfarbe; Schiefer (`#2A2724`) nur für das Ofen-Band, die Statusseite, die 404 und die Fußzeile. Es gibt keinen dunklen Seitengrund mehr.
   - Das Glutlicht (Ebene 2 mit Blur, Atmen, Advent-Lichtpunkt) und der Glutschein unter dem Mauszeiger im Hero sind entfernt. Die Scroll-Leitidee heißt jetzt „durch die Gaststube zum Ofen“: Putz, dann Stein, dann das Schiefer-Band mit flachem Bogen wie die Ofenöffnung, in dem sich die Ofenzeichnung einmal über einer blassen Vorzeichnung nachzeichnet und die drei Schritte gestaffelt erscheinen. Die Schritte starten halb sichtbar, damit das Band auch beim schnellen Scrollen nie leer ist.
   - Die eine Maus-Interaktion ist jetzt das Zoomen der Fotos in der Angebotsreihe (der Titel unterstreicht sich dabei), nur unter `hover: hover`.
   - Die „Mehlbretter“ entfallen; helle Tafeln (`#FFFDF9`) gibt es nur noch für Formulare und Bestellschritte. Speisekarte und Rechtstexte stehen ohne Kasten auf dem Putz.
   - Ecken nach Flächengröße statt einer Form (zweite Runde, siehe Punkt 8); den Rundbogen der Ofenöffnung zeichnet nur noch der Ofenplan.
   - Glut (`#E8703A`) nur für Knöpfe und Feuer; Ziffern, Hervorhebungen und „heute“ in der Öffnungszeiten-Tabelle sind dunkel beziehungsweise Mehl.
   - Bestellseite ab 1024 px mit mitlaufender rechter Spalte (Kurzliste, Summe, Weiter-Knopf, Wartezeit); am Handy bleibt die feste Leiste unten.
   - Hero mit Bestellknopf, Anruf-Link und Wartezeit (Briefing C5 sah keine Knöpfe im Hero vor; Ziel des Kunden: in fünf Sekunden sehen, was es gibt, und bestellen können).
   - Neue Sektion „Was es bei uns gibt“ (Pizza, Pasta, In der Gaststube essen, Zum Mitnehmen) direkt nach dem Hero.
   - Google-Siegel „4,1 von 5 bei Google, 145 Bewertungen“ in der Fußzeile, verlinkt auf Google; keine Bewertungstexte, kein `AggregateRating`.
   - Richtungsvertrag: `.impeccable/surfaces/src-views-home-astro.md`; Gestaltungssystem: `DESIGN.md`.
5. **Vorführ-Schalter „so tun, als wäre geöffnet“** auf der Bestellseite der Vorschau. Ohne ihn lässt sich die Demo außerhalb der Öffnungszeiten (z. B. am Dienstag) nicht vorführen. Im Live-Build gibt es ihn nicht.
6. **Zeitfalle nur mit JavaScript.** Das Ladezeitfeld füllt ein Skript. Ohne JavaScript greifen Honeypot und Ratenbegrenzung, die Zeitfalle nicht.
7. **Live-Build blendet aus**, was im Live-Modus nicht stimmt: Sektion „Beim Vito“ (bis Inhalte bestätigt sind) und die Schritte „So bestellen Sie online“ sowie die FAQ zur Online-Bestellung, solange `ordering.mode = off`.
8. **Zweite Runde 10.12.2026: Bewegung und Material nach Apples Prinzipien** (Kunde: „sieht immer noch nach KI aus“). Was sich gegenüber Punkt 4 und dem Standard ändert:
   - Keine Bogenfenster und keine gewölbten Bandkanten mehr. Ecken richten sich nach der Flächengröße (16 / 22–26 / 28–36 px, wo der Browser es kann als Squircle). Schiefer ist eine eingesetzte Platte mit runden Ecken, nie eine Kante über die volle Breite.
   - **Kopfzeile klebt oben** (64 px, ab 768 px 76 px) und bekommt erst beim Scrollen ein mattiertes Putz-Material (CSS Scroll-Driven Animation, sonst Intersection Observer; kein Scroll-Listener). Bei reduzierter Transparenz oder erhöhtem Kontrast ist sie massiv.
   - **Angebotsreihe statt Nischen:** waagerecht scrollbare Fotokacheln mit Einrasten. Am Handy nativ; mit der Maus lässt sich die Reihe zusätzlich 1:1 ziehen und rollt mit Schwung aus. Das ist eine direkte Bedienung wie mit dem Finger, keine zweite Hover-Interaktion (Standard 5: „genau eine Maus-Interaktion“ bleibt das Foto-Zoomen).
   - **Federn statt fester Animationsdauern** (`src/scripts/spring.ts`, unter 1 KB komprimiert): Menü-Blatt, Warenkorb-Blatt, FAQ und Angebotsreihe folgen dem Finger, übernehmen beim Loslassen dessen Tempo und lassen sich mitten in der Bewegung umkehren. Rückmeldung schon beim Drücken (`scale(0.97)`), keine Tipp-Verzögerung.
   - **FAQ animiert die Höhe** (Standard 5: nur `transform` und `opacity`). Die Antwort klappt mit einer Feder auf; das ist eine Layout-Eigenschaft, betrifft aber immer nur ein Element und nur auf Antippen. Ohne JavaScript und bei reduzierter Bewegung bleibt es das native `<details>`.
   - Warenkorb am Handy: die Positionsliste steigt als Blatt aus der Leiste (antippen oder hochziehen).
9. **Dritte Runde 10.12.2026: „Klassisch“** (Kunde über Nave: Cremefarbe, orangene Punkte, der große Titel und die Kisten wirken „nach KI“). Nave hat aus mehreren Richtungen die klassische Restaurant-Website gewählt. Sie ersetzt die Gestaltung aus Punkt 4 und 8; Bewegung mit Federn bleibt, wo sie hilft. Was sich ändert:
   - **Weißer Seitengrund ohne Verlauf und ohne Korn** (Standard 4 verlangt Atmosphäre und keinen flachen Vollton). Tiefe kommt jetzt aus dem großen Foto über die ganze Breite, aus hellgrauen Bändern (`#F4F3F1`) und aus dunklen Bändern (`#191817`) für Ofen, Ofenplan und Fußzeile. Der Kunde wollte ausdrücklich Ruhe statt Effekte.
   - **Palette statt Briefing C1:** Schrift `#1C1A19`, Nebentext `#5B5753`, ein Akzent Tomatenrot `#A82418` (weiße Schrift 7,2:1) nur für Knöpfe und Links; auf dunklem Grund `#E2564B`. Ruß, Mehl, Glut, Asche, Ziegel und der Cremegrund entfallen. Favicon (weißes „B“ auf Rot) und Open-Graph-Bilder (Foto mit weißem Titel) sind neu erzeugt (`npm run assets`).
   - **Hero:** das Foto über die ganze Breite; ab 768 px steht der Titel weiß auf dem Foto (Verlauf von links), am Handy steht das Foto oben und der Text darunter auf Weiß. Titel deutlich kleiner (bis 3,5 rem statt 5,25 rem). Darunter eine Leiste „auf einen Blick“: heute geöffnet, Abholung online, Adresse mit „Weg zu uns“, Telefon. Der Statuspunkt entfällt, der Status ist reiner Text.
   - **Keine Kästen:** Formulare und Bestellschritte liegen flach auf Hellgrau ohne Schatten; Ecken 4 px (Fotos) und 6 px (Knöpfe, Felder). Bänder gehen über die volle Breite mit klarer Kante. Die Angebote stehen ab 1024 px als Raster mit vier Fotos, am Handy bleibt die Reihe zum Wischen.
   - Kopfzeile weiß mit Haarlinie (kein Glas mehr). Bodoni Moda nur noch für die Wortmarke und die Überschriften im dunklen Ofenband und auf der Statusseite.
   - Ofenzeichnung und Ofenplan in hellem Grau auf Dunkel, Feuer und die eigene Bestellung in Tomatenrot.
   - Richtungsvertrag: `.impeccable/surfaces/src-views-home-astro.md`; feste Vorliebe in `PRODUCT.md`; Gestaltungssystem: `DESIGN.md`.
10. **Vierte Runde 10.12.2026: „Pizzakarton“** (Kunde über Nave zur dritten Runde: „langweiliges basic Design aus Orange, Weiß und Schwarz“, die Kisten und Knöpfe wirkten „KI-generiert“, die Seite soll „Lust auf Pizza machen“; als Vorbild zwei Bilder: ein Pizza-Plakat auf Tomatenrot und eine Bäckerei-Anzeige auf Packpapier). Ersetzt die Gestaltung aus Punkt 9. Was sich ändert:
   - **Palette:** Tomatenrot `#CF3A26` als Fläche (Kopf, Hero, „So bestellen“, häufige Fragen, Statusseite, 404), Packpapier `#D2AC80` mit gezeichneter Faser als Grund aller Unterseiten und der ruhigen Sektionen, cremeweiße Blätter `#FFF8EE` für alles zum Lesen und Bedienen, Espresso `#24160E` als Schrift und für die Fußzeile, Gold `#F2B544` als Akzent auf Rot. Briefing C1 und der weiße Grund aus Punkt 9 entfallen. Rote Schrift steht nie direkt auf Packpapier (2,5:1): Links sind dort espressofarben mit roter Unterstreichung.
   - **Schriften:** Anton (OFL, selbst gehostet) für das eine große Wort im Hero („HOLZUEWEN“), die Überschriften und die Knöpfe; Caveat Brush (OFL) als Handschrift für den Rest des Hero-Titels und für Notizen mit gezeichneten Pfeilen. Bodoni Moda bleibt nur für die Wortmarke (Briefing C3 sah Bodoni für Überschriften auf dunklem Grund vor). Schibsted Grotesk bleibt für Text, Preise und Formulare.
   - **Hero:** eine echte, freigestellte Pizza (aus dem Stockfoto, ersetzbar) liegt über der Schrift, dazu zwei freigestellte Kirschtomaten und ein Kassenbon mit Status und Wartezeit. Der Hero hat wieder Knöpfe (wie seit Punkt 4).
   - **Material statt Kästen:** Fotos als aufgeklebte Abzüge mit Klebestreifen, leicht schräg; Speisekarte, Formulare, Bestellschritte und Rechtstexte auf Papierblättern; Übergänge als gerissene Kanten (SVG-Maske), nie als gerade Linie über die volle Breite. Der Warenkorb ist ab 1024 px ein Kassenbon mit Zackenrand, die Mengenwahl hat einen roten Plus-Knopf.
   - **Scroll-Leitidee neu: „Die Pizza dreht sich, das Band läuft mit“.** Die Hero-Pizza dreht sich beim Wegscrollen um bis zu 38°, das schräge Laufband mit dem Angebot bewegt sich nur mit dem Scrollen (CSS Scroll-Driven Animations, kein Autoplay), die Ofenzeichnung zeichnet sich wie bisher einmal nach. Bei reduzierter Bewegung steht alles still.
   - **Die eine Maus-Interaktion** ist jetzt das Neigen der Hero-Pizza zum Zeiger (die Tomaten wandern leicht mit), nur unter `hover: hover` und `pointer: fine`, gedrosselt mit `requestAnimationFrame`. Abzüge richten sich beim Überfahren auf; das ist Hover-Rückmeldung wie bei Knöpfen, keine zweite Interaktion.
   - **Statusseite und 404** liegen auf Tomatenrot statt auf Espresso. Die Ofenzeichnung des Ofenplans ist ein gemauerter Ofen in Espresso mit goldener Glut; die eigene Bestellung ist eine goldene Scheibe mit dem Anfangsbuchstaben in Anton. Auf der 404 liegt die heruntergerutschte Pizza angeschnitten unten rechts.
   - Google-Siegel in der Fußzeile als runder Packpapier-Aufkleber.
   - **Lighthouse, LCP:** Performance 97–99, Barrierefreiheit, Best Practices und SEO 100 auf allen geprüften Seiten. LCP liegt simuliert bei 2,1–2,5 s (Startseite am höchsten, Tisch anfragen 1,9 s), gemessen ohne Drosselung bei 0,2–0,3 s. Die Schriften sind dafür um ein Drittel kleiner geworden (Handschrift nur mit den Buchstaben der vier Sprachen, Bodoni nur mit der Wortmarke). Was übrig bleibt, sind HTML mit eingebettetem Stylesheet und das Hero-Bild: ohne alle Schriften und Skripte käme die Startseite simuliert auf 1,9 s. Unter 2,0 s käme sie nur ohne die Handschrift im ersten Bildschirm oder mit einem Stylesheet je Seite; beides ist für Nave zur Entscheidung offen.
   - **Nachtrag (Rückmeldung zur vierten Runde: „ganze Seite noch bisschen im Design der ersten Seite, die erste Pizza schärfer“):** Die Köpfe aller Unterseiten sind jetzt wie der Hero gebaut: H1 in Handschrift mit einem großen Wort in Plakatschrift (in den Texten als `*Wort*` markiert, in allen vier Sprachen), goldener Strich darunter. Speisekarte und Tisch anfragen zeigen einen freigestellten Teller Lasagne (neuer Foto-Platz `karte.teller`, Stock), die Bestellseite die freigestellte Pizza der Startseite, jeweils mit zwei Kirschtomaten; Rechtsseiten und Danke-Seite bleiben ohne Bild. Die Hero-Pizza ist aus dem Freisteller in voller Auflösung neu nachgeschärft; die 3D-Neigung zur Maus gibt es nur noch mit Maus, weil sie das Foto auf Handys weich zeichnen kann. Lighthouse danach: Startseite 96 (LCP 2,6 s; das schärfere Foto ist rund 14 KB größer), Speisekarte 98, Bestellen 96, Tisch anfragen 99; die anderen Kategorien 100.
   - Richtungsvertrag: `.impeccable/surfaces/src-views-home-astro.md`; feste Vorliebe in `PRODUCT.md`; Gestaltungssystem: `DESIGN.md` und `.impeccable/design.json`.
