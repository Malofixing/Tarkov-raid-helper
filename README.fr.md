# Tarkov Raid Helper

[English](README.md) · **Français** · [Deutsch](README.de.md) · [Русский](README.ru.md)

[![Licence : MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Fonctionne en local](https://img.shields.io/badge/runs-locally-brightgreen)](#démarrage-rapide)
[![Aucun compte](https://img.shields.io/badge/account-not%20required-brightgreen)](#démarrage-rapide)
[![Saison actuelle](https://img.shields.io/badge/current%20season-UNTAR%20Control-blue)](docs/untar-control.md)

Tarkov Raid Helper est une page web locale destinée à préparer les raids Escape from Tarkov avant l’entrée en jeu. Les informations du personnage — profil **PvP**, **PvE** ou **saison**, niveau et prestige — y sont réunies avec les quêtes en cours, la **planque**, les **objets** Collector/Kappa, les clés, l’équipement et l’objectif de chaque raid, selon le besoin.

Le ZIP contient un `index.html` prêt à ouvrir. Aucun compte ni installation n’est nécessaire, et les données restent dans le navigateur sauf export en JSON.

Projet fan par **Malo**. Non affilié à Battlestate Games.

## Démarrage rapide

1. **Code → Download ZIP**
2. Dézippe n’importe où sur ton PC
3. Ouvre `index.html` dans ton navigateur
4. Choisis English, Français, Deutsch ou Русский
5. Remplis ton profil PMC (niveau + prestige), coche tâches / planque / objets Kappa, prépare ton plan de raid
6. Exporte en JSON pour sauvegarder ou partager ta progression

Aucune installation, aucun compte, aucun serveur. Tes données restent dans ton navigateur sauf export.

## Ce que ça suit

- **Tâches** — ta propre liste de tâches, plus les tâches de la saison actuelle sur le profil saison
- **Planque** — niveau actuel de chacun des 26 modules
- **Objets** — objets de quête, planque, troc, clés et Found in Raid à garder
- **Collector / Kappa** — 44 objets, possédés ou encore manquants
- **Plan de raid** — carte, objectif, équipement, besoins, checklist à copier
- **Profils** — progressions PvE, PvP et saison séparées, chacune avec son niveau et son prestige (P1–P6, à côté du niveau)
- **Armures et balles** — repères T2/T3/T4, règle de pénétration, exemples à vérifier par patch : [docs/ammo-armor-tiers.md](docs/ammo-armor-tiers.md)
- **Import / export JSON** — sauvegarder ou déplacer ton profil PMC

## Sécurité

C’est une page navigateur séparée, avec sa propre interface. Pas un overlay affiché par-dessus Tarkov, pas un outil de triche : pas de lecture mémoire, pas d’injection, pas de radar/ESP, pas de lecture automatique des logs ou dossiers Battlestate, pas de connexion. Saisie manuelle ou import JSON choisi.

## Données

Les données de saison sont vérifiées sur le wiki et les patch notes quand une nouvelle saison ou un événement arrive. Saison actuelle : **UNTAR Control** (vérifié le 2027-01-02). Détails, sources et notes de mise à jour dans [docs/](docs/), pour garder cette page courte : [saison actuelle](docs/untar-control.md) · [armures et balles](docs/ammo-armor-tiers.md) · [glossaire de traduction](docs/translation-glossary.md) · [sécurité](docs/SAFETY.md) · [roadmap](docs/ROADMAP.md) · [check de mise à jour](docs/weekly-wiki-check.md). Doc relue le 2027-01-02.

## Roadmap

Fait : tracker local EN/FR/DE/RU, niveau PMC + prestige, tâches, planque, Collector/Kappa, plan de raid, import/export JSON, données de la saison actuelle.

Ensuite : besoins d’objets de planque par niveau, checklists de cartes et notes d’extract, partage de checklist d’escouade via JSON exporté, vraies captures et démo GitHub Pages. Liste complète : [docs/ROADMAP.md](docs/ROADMAP.md).

## Contribuer

Issues et pull requests bienvenues : flux de tâches manquant, objets de planque, traductions, checklists de raid, corrections d’interface. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Fork, améliore pour ton escouade ou ton Discord, garde le copyright MIT, crédit/lien apprécié.

## Recherché aussi comme

Tarkov quest tracker · EFT task tracker · hideout tracker · Kappa tracker · Collector items · FIR items · FiR checklist · Found in Raid items · quest items to keep · hideout items · raid planner · loadout planner · PMC tracker · Scav runs · wipe tracker · flea market / flea · trader loyalty / LL · barter items · keys to keep · ammo chart · best ammo · ammo tier list · penetration chart · armor class 2 3 4 · T2 T3 T4 armor · budget build · meta build · weapon build · recoil ergo · loot guide · money guide · quest order · hideout priority · boss spawn · extract guide · prestige tracker · New Beginning.

FIR · quest · hideout · Kappa · Collector · flea · wipe · PMC · Scav · трекер заданий Тарков · задания торговцев · трекер убежища · убежище · найдено в рейде · FiR · Коллекционер · Каппа · барахолка · ЧВК · Дикий · вайп · таблица патронов · лучшие патроны · броня класс 2 3 4 · пробитие · тир лист · сборка оружия · бюджетная сборка · лут · заработок · порядок квестов · приоритет убежища · спавн босса · выходы · престиж.

## Crédits

Idée originale, choix de design et décisions finales par **Malo**. Construit avec l’aide d’une IA pour le code, la doc et les traductions, puis relu et ajusté à la main.

## Licence

MIT. Les noms Escape from Tarkov appartiennent à Battlestate Games.
