# Wortliste – Fachbegriffe der Website

Wofür: Diese Begriffe werden überall gleich geschrieben (Standard 7), in Texten, Knöpfen, Alt-Texten, Titles und Admin.
Pflege: Nave. Neue Begriffe hier eintragen, bevor sie in `src/i18n/*.ts` auftauchen.
Luxemburgisch nach LOD (lod.lu). Alle LB-Einträge sind Entwürfe für das Lektorat (`OFFENE-PUNKTE.md`, Abschnitt 4).

| DE (Vorlage) | LB | FR | EN | Hinweis |
|---|---|---|---|---|
| Holzofen | Holzuewen | four à bois | wood-fired oven | „handgemauert“: LB „handgemauert“, FR „maçonné à la main“, EN „hand-built“ |
| Ofen | Uewen | four | oven | im Ofenplan immer „Ofen“, nie „Backofen“ |
| Ofenplan (intern) | – | – | – | Name des Signature-Features, erscheint nicht auf der Website |
| Ihr Platz am Ofen | Ären Tour am Uewen | Votre place au four | Your place at the oven | H1 der Statusseite |
| Ofengang | – | – | – | nur im Admin: so viele Pizzen backen gleichzeitig |
| Abholung, abholen | Ofhuelen, ofhuelen | retrait, à emporter | pickup, pick up | Online gibt es nur Abholung (unbestätigt) |
| zum Mitnehmen | zum Matuhuelen | à emporter | to take away | |
| Gaststube | Stuff | salle | dining room | |
| Terrasse | Terrass | terrasse | terrace | |
| Speisekarte, Karte | Kaart | carte | menu | |
| Sonderwunsch, Sonderwünsche | Sonderwonsch, Sonderwënsch | souhait particulier | special request | |
| Theke | Theek | comptoir | counter | |
| Ruhetag | Ruhdag | jour de repos; in Tabellen „fermé“ | day off; in Tabellen „closed“ | dienstags |
| Tisch anfragen | Dësch ufroen | réserver une table | book a table | Anfrage, keine verbindliche Reservierung: „Wir rufen Sie zur Bestätigung an“ |
| Hausspezialität | Hausspezialitéit | spécialité de la maison | house speciality | Merkmal in der Karte, klein geschrieben als Wort, kein Abzeichen |
| vegetarisch | vegetaresch | végétarien | vegetarian | |
| scharf | schaarf | épicé | spicy | |
| Allergene | Allergener | allergènes | allergens | 14 EU-Allergene, Ziffern 1–14 |
| Beispielpreis | Beispillpräis | prix d’exemple | example price | nur Vorschau |
| Beispieldaten | Beispilldaten | données d’exemple | example data | nur Vorschau und Admin |
| Fouhren | Furen | Fouhren | Fouhren | Adresse immer „L-9454 Fouhren“, auch auf Luxemburgisch |
| Vianden | Veianen | Vianden | Vianden | |
| Diekirch | Dikrech | Diekirch | Diekirch | |
| Beim Vito | Beim Vito | Beim Vito | Beim Vito | unbestätigt, wird nicht übersetzt |

## Weiche Trennstellen

Lange Komposita bekommen weiche Trennstellen (`hyphens: auto` kennt kein Luxemburgisch). Die Liste steht im Code:
`src/i18n/index.ts` → `SOFT_HYPHENS`. Neue lange Wörter dort ergänzen und bei 375 px prüfen.
