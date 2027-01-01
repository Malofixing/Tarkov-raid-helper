# Tarkov Raid Helper

[English](README.md) · [Français](README.fr.md) · **Deutsch** · [Русский](README.ru.md)

[![Lizenz: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Läuft lokal](https://img.shields.io/badge/runs-locally-brightgreen)](#schnellstart)
[![Kein Konto](https://img.shields.io/badge/account-not%20required-brightgreen)](#schnellstart)
[![Aktuelle Season](https://img.shields.io/badge/current%20season-UNTAR%20Control-blue)](docs/untar-control.md)

Tarkov Raid Helper ist eine lokale Webseite zur Vorbereitung von Escape-from-Tarkov-Raids vor dem Einstieg ins Spiel. Charakterangaben — **PvP**-, **PvE**- oder **Season**-Profil, Level und Prestige — stehen dort neben aktiven Aufgaben, **Hideout**-Ausbau, Collector-/Kappa-**Items**, Schlüsseln, Loadout und dem Ziel für jeden Raid, je nach Bedarf.

Die ZIP-Datei enthält eine direkt zu öffnende `index.html`. Konto und Installation sind nicht nötig; die Daten bleiben im Browser, außer bei einem JSON-Export.

Fan-Projekt von **Malo**. Nicht mit Battlestate Games verbunden.

## Schnellstart

1. **Code → Download ZIP**
2. Irgendwo auf dem PC entpacken
3. `index.html` im Browser öffnen
4. English, Français, Deutsch oder Русский wählen
5. PMC-Profil ausfüllen (Level + Prestige), Aufgaben / Hideout / Kappa-Items abhaken, Raid-Plan bauen
6. JSON exportieren, um Fortschritt zu sichern oder zu teilen

Keine Installation, kein Konto, kein Server. Deine Daten bleiben im Browser, außer beim Export.

## Was es trackt

- **Aufgaben** — eigene Aufgabenliste, plus die Aufgaben der aktuellen Season im Season-Profil
- **Hideout** — aktuelles Level jedes der 26 Module
- **Items** — Quest-, Hideout-, Barter-Items, Schlüssel und Found-in-Raid-Items zum Behalten
- **Collector / Kappa** — 44 Items, vorhanden oder noch fehlend
- **Raid-Plan** — Map, Ziel, Loadout, Bedarf, kopierbare Checkliste
- **Profile** — PvE-, PvP- und Season-Fortschritt getrennt, jeweils mit eigenem Level und Prestige (P1–P6, neben dem Level)
- **Rüstung & Munition** — T2/T3/T4-Planung, Penetrations-Faustregel, Beispiele je Patch prüfen: [docs/ammo-armor-tiers.md](docs/ammo-armor-tiers.md)
- **JSON-Import / -Export** — PMC-Profil sichern oder übertragen

## Sicherheit

Das ist eine separate Browser-Seite mit eigener Oberfläche. Kein In-Game-Overlay über Tarkov und kein Cheat: kein Speicherlesen, keine Injektion, kein Radar/ESP, kein automatisches Lesen von Logs oder Battlestate-Ordnern, kein Login. Fortschritt manuell oder per gewählter JSON-Datei importiert.

## Daten

Season-Daten werden bei neuer Season oder Event gegen Wiki und Patch Notes geprüft. Aktuelle Season: **UNTAR Control** (geprüft 2027-01-02). Details, Quellen und Update-Notizen in [docs/](docs/), damit diese Seite kurz bleibt: [aktuelle Season](docs/untar-control.md) · [Rüstung & Munition](docs/ammo-armor-tiers.md) · [Übersetzungsglossar](docs/translation-glossary.md) · [Sicherheit](docs/SAFETY.md) · [Roadmap](docs/ROADMAP.md) · [Update-Check](docs/weekly-wiki-check.md). Doku geprüft 2027-01-02.

## Roadmap

Fertig: lokaler EN/FR/DE/RU-Tracker, PMC-Level + Prestige, Aufgaben, Hideout, Collector/Kappa, Raid-Plan, JSON-Import/Export, Daten der aktuellen Season.

Als Nächstes: Hideout-Item-Bedarf je Level, Map-Checklisten und Extract-Notizen, Squad-Checklisten per exportiertem JSON teilen, echte Screenshots und GitHub-Pages-Demo. Volle Liste: [docs/ROADMAP.md](docs/ROADMAP.md).

## Mitwirken

Issues und Pull Requests willkommen: fehlender Aufgabenablauf, Hideout-Items, Übersetzungen, Raid-Checklisten, UI-Fixes. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Forken, für Squad oder Discord verbessern, MIT-Copyright behalten, Credit/Link gern gesehen.

## Auch gesucht als

Tarkov quest tracker · EFT task tracker · hideout tracker · Kappa tracker · Collector items · FIR items · FiR checklist · Found in Raid items · quest items to keep · hideout items · raid planner · loadout planner · PMC tracker · Scav runs · wipe tracker · flea market / flea · trader loyalty / LL · barter items · keys to keep · ammo chart · best ammo · ammo tier list · penetration chart · armor class 2 3 4 · T2 T3 T4 armor · budget build · meta build · weapon build · recoil ergo · loot guide · money guide · quest order · hideout priority · boss spawn · extract guide · prestige tracker · New Beginning.

FIR · quest · hideout · Kappa · Collector · flea · wipe · PMC · Scav · трекер заданий Тарков · задания торговцев · трекер убежища · убежище · найдено в рейде · FiR · Коллекционер · Каппа · барахолка · ЧВК · Дикий · вайп · таблица патронов · лучшие патроны · броня класс 2 3 4 · пробитие · тир лист · сборка оружия · бюджетная сборка · лут · заработок · порядок квестов · приоритет убежища · спавн босса · выходы · престиж.

## Credits

Originalidee, Designentscheidungen und finale Entscheidungen von **Malo**. Mit KI-Hilfe für Code, Doku und Übersetzungen gebaut, danach von Hand geprüft und angepasst.

## Lizenz

MIT. Escape-from-Tarkov-Namen gehören Battlestate Games.
