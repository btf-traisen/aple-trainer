# APLE-Trainer · BTF Traisen

Lern-Website für die **Ausbildungsprüfung Löscheinsatz (APLE, NÖ)**. Startseite mit Auswahl der Feuerwehr + Zugangscode, danach sieht man nur den Trainer und die Downloads der eigenen Feuerwehr.
Online über **GitHub Pages**: https://l33tjt1337.github.io/aple-trainer/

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
| `fw/feuerwehr2/` | Platzhalter für die zweite Feuerwehr |
| `downloads/<feuerwehr>/` | PDFs zum Herunterladen |
| `logos/` | voestalpine.svg, gf.svg, btf-traisen.png |

## Neue Feuerwehr
1. In `index.html` einen Eintrag in `FEUERWEHREN` anlegen (`id`, `name`, `fahrzeug`, `code`, `trainer`, `downloads`).
2. `code` = SHA-256 vom Zugangscode in GROSSBUCHSTABEN.
3. Trainer nach `fw/<id>/` kopieren, Gate-Zeile oben auf `<id>` ändern, `DATA`/`PHOTOS`/Fotos ersetzen.

## Wichtig
- localStorage: `btf_feuerwehr` (Anmeldung), `aple_tlfa_stats_v2` (Lernstand Traisen) – nicht umbenennen.
- Offen: mit dem Kommando klären, ob Firmenlogos, Fotos und PDFs öffentlich online dürfen.
