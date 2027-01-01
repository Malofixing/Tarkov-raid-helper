# Tarkov Raid Helper

Outil personnel, non affilié à Battlestate Games, pour suivre son personnage **hors Escape from Tarkov** et préparer ses raids proprement.

Version Kai : courte, logique, sans filler.

## But réaliste
- Suivre niveau, faction, mode PvP/PvE/saison, quêtes faites/en cours, planque, déblocages, loadouts.
- Préparer un raid par map : quêtes actives, items à emmener/trouver/garder, besoins planque, risques, sortie.
- Fonctionner hors Muse, sur PC, depuis GitHub : ouvrir `index.html` dans un navigateur, ou publier avec GitHub Pages.
- Langues interface : français, English, Deutsch, Русский.
- Mises à jour saison : UNTAR Control, saison 2 commencée le 26 décembre 2026, fin annoncée 30 juin 2027 selon wiki officiel à revérifier à chaque patch.

## Ce que ce n'est pas
- Pas d'overlay par-dessus Tarkov type Blitz/DPM.
- Pas de lecture mémoire, injection, hook, position, loot caché, joueurs, IA.
- Pas de lecture automatique des logs/fichiers du jeu par défaut : les règles Battlestate peuvent interdire la récupération d'informations stockées par le jeu/launcher sans permission. Donc saisie manuelle et import/export JSON choisi par l'utilisateur.
- Pas affilié à Battlestate Games. Données à vérifier en jeu, wiki officiel et tarkov.dev.

## Utilisation PC
1. Télécharger le dépôt GitHub, Code > Download ZIP, décompresser.
2. Ouvrir `index.html`.
3. Choisir langue, remplir profil, cocher quêtes/planque, préparer raid.
4. Exporter le profil JSON pour sauvegarde/transfert. Importer sur autre PC.

Données locales navigateur, aucun compte, aucun envoi serveur par l'outil.

## Données et pistes
- tarkov.dev API communautaire : items, quêtes, planque, prix, langues dont en/de/ru/fr.
- Import TarkovTracker par token personnel : piste future, seulement si l'utilisateur le choisit.
- Cartes vectorielles annotées : garder les cartes refaites, ne pas retélécharger au hasard.
- Prix/balles/armures : afficher date de relevé, saison, source.

## État
Prototype utilisable local. Données d'exemple limitées, à brancher ensuite sur tarkov.dev avec cache local et date de mise à jour.

## Licence
MIT pour le code de ce dépôt. Escape from Tarkov et noms du jeu appartiennent à Battlestate Games.
