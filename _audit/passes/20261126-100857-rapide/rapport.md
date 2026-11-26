# Rapport d’audit

Projet : `fauve-guitar-parts-maquette` · 26/11/2026 11:14:42 · 6 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **16 échec(s)**
- Passe : `20261126-100857-rapide` · version ?v=1
- Échecs : **16**
- À regarder : **31**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (14), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (11), souris immobile (2), vitesse (1), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en rideau |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### image de partage (5)

- **image de partage** — `atelier.html` — fichier introuvable : /assets/partage/atelier-fr.jpg
- **image de partage** — `collection.html` — fichier introuvable : /assets/partage/catalogue-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `notre-histoire.html` — fichier introuvable : /assets/partage/histoire-fr.jpg
- **image de partage** — `showroom-contact.html` — fichier introuvable : /assets/partage/showroom-fr.jpg

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.hero-info:nth-of-type(4) « Fabriqué en France · boutique réservée aux profess » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### texte coupé (4)

- **texte coupé** — `/` — h1.hero-titre > span.ligne-masque:nth-of-type(3) > span.hero-ligne > em « sans compromis » — coupé par section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(3) « sans compromis » _(390×844 sansWebgl, 390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte coupé** — `/` — div.bouton-scene > svg.btn-svg > g.btn-chiffres:nth-of-type(1) > text:nth-of-type(8) — coupé par section#bouton « BOUTONS MODULABLES LE CORPS ET LE CŒUR SE COMPOSEN » _(844×390 normal)_
- **texte coupé** — `/` — div.bouton-scene > svg.btn-svg > g.btn-chiffres:nth-of-type(1) > text:nth-of-type(10) — coupé par section#bouton « BOUTONS MODULABLES LE CORPS ET LE CŒUR SE COMPOSEN » _(844×390 normal)_
- **texte coupé** — `/` — section#fin > div.conteneur.fin-contenu > h2.titre-geant « ÉQUIPEZ VOTRE PROCHAIN INSTRUMENT » — coupé par section#fin « ÉQUIPEZ VOTRE PROCHAIN INSTRUMENT Une pièce ou un  » _(320×568 sansJs)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(2) > span.hero-ligne « TECHNOLOGIE » — avec h1.hero-titre > span.ligne-masque:nth-of-type(3) > span.hero-ligne > em « sans compromis » _(390×844 sansWebgl, 390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.hero-actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Demander un devis » _(320×568 sansJs)_

### accessibilité (axe) : listitem (1)

- **accessibilité (axe) : listitem** — `/` — .rail-carte[data-fx="vitesse"][data-effet="vitesse"]:nth-child(1) ; .rail-carte[data-fx="vitesse"][data-effet="vitesse"]:nth-child(2) ; .rail-carte[data-fx="vitesse"][data-effet="vitesse"]:nth-child(3) — <li> elements must be contained in a <ul> or <ol> _(1366×768 normal, 390×844 normal)_

### ouverture : élément visible, caché puis réaffiché (flash) (1)

- **ouverture : élément visible, caché puis réaffiché (flash)** — `/` — section#debut > div.hero-scene > p.hero-cote « ORBA · type Telecaster® · R 9,5″ » _(1366×768 film)_

### lien profond (2)

- **lien profond** — `/ → /collection#collection` — section pas en haut de l'écran (4984 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /collection#collection` — section pas en haut de l'écran (4334 px) _(390×844 lien profond)_

## À regarder

### « à compléter » visible (6)

- **« à compléter » visible** — `404.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `atelier.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `collection.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `index.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `notre-histoire.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `showroom-contact.html` — 3 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 1 de donnees/site.json

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (19)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « ACCASTILLAGE DE GUITARE ÉLECTRIQUE · GIÈRES » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.hero-info:nth-of-type(4) « Fabriqué en France · boutique réservée aux profess » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-scene:nth-of-type(2) > p.hero-cote « ORBA · type Telecaster® · R 9,5″ » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#esprit > div.esprit-texte > p.surtitre:nth-of-type(1) « L’ESPRIT FAUVE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#eclatee > div.vec__cadre.conteneur > div.vec__tete:nth-of-type(1) > p.surtitre:nth-of-type(1) « PIÈCE PAR PIÈCE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.vec__cadre.conteneur > div.vec__scene:nth-of-type(2) > div.vec__plan > p.vec__mention « SCHÉMA ILLUSTRATIF » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — p#vec-liste « LES PIÈCES, DE HAUT EN BAS » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#technologies > div.technos-tete > p.surtitre « TROIS TECHNOLOGIES MAISON » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.technos-liste.fx-fini > li.techno.techno--schema:nth-of-type(2) > div.techno-schema > p.techno-legende « Rayon de touche 9,5″ » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.conteneur > div.collection-tete:nth-of-type(1) > div > p.surtitre « LA COLLECTION » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.rail.fx-fini > li.rail-carte:nth-of-type(1) > a > span.rail-type:nth-of-type(2) « Type Telecaster® » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.rail.fx-fini > li.rail-carte:nth-of-type(2) > a > span.rail-type:nth-of-type(2) « Type Telecaster® » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.rail.fx-fini > li.rail-carte:nth-of-type(3) > a > span.rail-type:nth-of-type(2) « Type Telecaster® » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.rail.fx-fini > li.rail-carte:nth-of-type(4) > a > span.rail-type:nth-of-type(2) « Type Telecaster® » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.rail.fx-fini > li.rail-carte:nth-of-type(5) > a > span.rail-type:nth-of-type(2) « Type Tune-o-matic™ » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.rail.fx-fini > li.rail-carte:nth-of-type(6) > a > span.rail-type:nth-of-type(2) « Type Tune-o-matic™ » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.rail.fx-fini > li.rail-carte:nth-of-type(7) > a > span.rail-type:nth-of-type(2) « Offset, Wraparound » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#bouton > div.conteneur.composeur-grille > div.composeur-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « BOUTONS MODULABLES » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#luthiers > div.conteneur.luthiers-grille:nth-of-type(1) > div > p.surtitre:nth-of-type(1) « SYNERGIE D’EXCELLENCE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### typographie française (1)

- **typographie française** — `/` — p#confidentialite « Mentions légales · Politique de confidentialité ·  » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2789 ms depuis le premier octet
- Ouverture / (390×844) : 2784 ms depuis le premier octet
- Bords de l’écran : 80 images d’intro, 3 de voile et 22 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 521, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1432, tâche la plus longue 75 ms
- Vitesse / : 0.81 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,films,parcours
```
