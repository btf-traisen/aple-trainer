# APLE-Trainer · BTF Traisen

Lern-Website für die **Ausbildungsprüfung Löscheinsatz (APLE, NÖ)**. Startseite mit Auswahl der Feuerwehr + Zugangscode, danach sieht man nur den Trainer und die Downloads der eigenen Feuerwehr.
Repo: `btf-traisen/aple-trainer` (GitHub-Organisation, früher unter l33tjt1337). Online über **GitHub Pages** – Adresse in den Repo-Einstellungen unter Pages prüfen (vermutlich https://btf-traisen.github.io/aple-trainer/).

## Für Claude
- Mit dem Nutzer **auf Deutsch** sprechen, einfach erklären. Er ist kein Programmierer.
- Hauptsächlich **am Handy** benutzt, jede Änderung auch bei schmaler Breite prüfen (`@media (max-width: 560px)`).
- Kein Build-Tool, keine Frameworks. Jede Seite ist eine eigene `index.html`.
- Der Zugangscode ist nur eine **Hürde, kein Schutz** (GitHub Pages ist öffentlich, alle Dateien sind per direktem Link erreichbar).

## Aufbau
| Pfad | Inhalt |
|---|---|
| `index.html` | Startseite: Feuerwehr wählen, Code, dann Trainer-Link + Downloads. Feuerwehren in `FEUERWEHREN` (Abschnitt 1 im Script). |
| `fw/traisen/index.html` | Trainer TLFA 3000 AT2 (BTF Traisen), Daten in `const DATA` und `PHOTOS`, Fotos in `fw/traisen/img/`. Leitet zur Startseite, wenn nicht als `traisen` angemeldet. |
| `fw/traisen/lf/index.html` | Trainer LF (BTF Traisen), eigener Lernstand `aple_lf_stats_v1`, Fotos in `fw/traisen/lf/img/`. Stand 11.12.2026: Fahrerseite (`GL`), Beifahrerseite (`GR`, `gr-*.jpg`), Heck (`HECK`, `heck-*.jpg`), Mannschaftsraum (`MR`, `mr-*.jpg`), Fahrerraum (`FH`, `fh-*.jpg`); Dach fehlt noch (nur Schiebleiter). Fahrzeug: Mercedes-Benz 814 D „Susanne“, Vorbaupumpe R 240 (vorne, rote Schutzhülle) + Tragkraftspritze Fox III im Heck. `DATA` hier direkt von Hand gepflegt (kein gen_app.py). Beim LF ALLE beschrifteten Geräte eintragen, nicht nur Prüfungskarten (Wunsch: „das Auto können“); neue Namen brauchen einen `WOZU`-Eintrag. Startseite `geraete` = Anzahl verschiedener Gerätenamen in `DATA`. |
| `fw/feuerwehr2/` | Platzhalter für die zweite Feuerwehr |
| `downloads/<feuerwehr>/` | PDFs zum Herunterladen |
| `logos/` | voestalpine.svg, gf.svg, btf-traisen-wappen.svg/.png (Wappen im Kopf + Favicon, seit 10.12.2026), btf-traisen-logo.svg/.png (komplettes Logo mit Firmenlogos, auch App-Icons), btf-traisen.png (altes rundes Abzeichen, nicht mehr verwendet) |
| `fonts/` | Barlow + Barlow Condensed (woff2, lokal – keine Google-Fonts-Verbindung wegen DSGVO) |
| `manifest.webmanifest`, `icon-*.png` | „Als App aufs Handy“ (Home-Bildschirm-Symbol) |
| `fw/traisen/hero.jpg` | Titelbild auf der Startseite nach der Anmeldung |

## Neue Feuerwehr
1. In `index.html` einen Eintrag in `FEUERWEHREN` anlegen (`id`, `name`, `fahrzeug`, `code`, `trainer`, `downloads`).
2. `code` = SHA-256 vom Zugangscode in GROSSBUCHSTABEN.
3. Trainer nach `fw/<id>/` kopieren, Gate-Zeile oben auf `<id>` ändern, `DATA`/`PHOTOS`/Fotos ersetzen.

## Mehrere Fahrzeuge
- In `FEUERWEHREN` gibt es optional `fahrzeuge: [{name, info, trainer, statsKey, geraete}]` – dann zeigt die Startseite pro Fahrzeug einen Trainer-Button und einen eigenen Lernstand (Traisen: TLFA + LF).

## Daten Traisen
- `DATA` und `WOZU` im Trainer werden in der Claude-Arbeitsumgebung mit `gen_app.py` aus `data_voll.txt` + `pdf/cards.py` erzeugt – nicht von Hand doppelt pflegen.
- Prüfungskarten-Namen links, Name im Fahrzeug steht im Hinweis.

## Lernstand an Ausbilder
- `js/lernstand.js` (in beiden Trainern eingebunden): Name ist Pflicht (`localStorage` `aple_name`; ohne Namen zeigt der Trainer nur die Namensabfrage, alle Ansichten gesperrt), nach jeder Runde POST an ein Google Formular (Antworten nur für den Besitzer sichtbar).
- Formular-Adresse + `entry.`-Nummern oben in `FORM` eintragen. Solange `FORM.url` leer ist, wird weder gefragt noch geschickt.
- Formular (Fragen: Name, Fahrzeug, Modus, Runde, Gekonnt, Richtig) und Antwort-Tabelle „btf-traisen/aple-trainer/lernstand“ liegen im privaten Google Drive des Nutzers, Ordner „btf-traisen/aple-trainer“. Seit 11.12.2026 aktiv.
- Neue Feuerwehr: bekommt dieselbe `js/lernstand.js` mit; das Feld „Fahrzeug“ unterscheidet die Trainer. Eigene Tabelle nur, wenn gewünscht.

## Wichtig
- Anmeldung: `sessionStorage` `btf_feuerwehr` – gilt nur, solange Tab/App offen ist; bei jedem Öffnen Feuerwehr + Code neu eingeben (so gewünscht).
- Lernstand: `localStorage` `aple_tlfa_stats_v2` (Traisen) – nicht umbenennen.
- Offen: mit dem Kommando klären, ob Firmenlogos, Fotos und PDFs öffentlich online dürfen.
