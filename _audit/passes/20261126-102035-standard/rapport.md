# Rapport d’audit

Projet : `fauve-guitar-parts-maquette` · 26/11/2026 11:39:13 · 19 min · 6 page(s) · audit standard

## Résumé

- Statut : **58 échec(s)**
- Passe : `20261126-102035-standard` · version ?v=1
- Échecs : **58**
- À regarder : **18**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (12), souris immobile (2), vitesse (5), captures (1)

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

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-100857-rapide | rapide | toutes | toutes | 16 | 31 | 1 | échecs |
| 20261126-101610-rapide-partiel | rapide | toutes | fichiers, mesures, films, parcours | 5 | 6 | 0 | échecs |
| **20261126-102035-standard** (celle-ci) | standard | toutes | toutes | 58 | 18 | 1 | échecs |

## Échecs

### texte coupé (4)

- **texte coupé** — `/` — div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(2) > span.hero-ligne « TECHNOLOGIE » — coupé par section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(2) « TECHNOLOGIE » _(1920×1080 normal)_
- **texte coupé** — `/atelier` — h1.titre-geant > span.ligne-masque:nth-of-type(2) > span.ouv-ligne > em « est un choix » — coupé par div.conteneur.ouv-atelier-grille > div.ouv-atelier-texte > h1.titre-geant > span.ligne-masque:nth-of-type(2) « est un choix » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **texte coupé** — `/atelier` — div.ouv-atelier-texte > h1.titre-geant > span.ligne-masque:nth-of-type(1) > span.ouv-ligne « LA MATIÈRE » — coupé par div.conteneur.ouv-atelier-grille > div.ouv-atelier-texte > h1.titre-geant > span.ligne-masque:nth-of-type(1) « LA MATIÈRE » _(1920×1080 normal)_
- **texte coupé** — `/showroom-contact` — div.ouv-showroom-panneau > h1.titre-geant > span.ligne-masque > span.ouv-ligne « SE RENCONTRER » — coupé par div.conteneur.ouv-showroom-contenu > div.ouv-showroom-panneau > h1.titre-geant > span.ligne-masque « SE RENCONTRER » _(320×568 normal, 390×844 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, +3)_

### contraste sur image (7)

- **contraste sur image** — `/` — section#debut > div.hero-scene:nth-of-type(2) > p.hero-cote « ORBA · type Telecaster® · R 9,5″ » — 1.12:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_
- **contraste sur image** — `/404` — section#debut > div.conteneur.introuvable-texte > p.surtitre:nth-of-type(1) « 404 » — 1.42:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/404` — section#debut > div.conteneur.introuvable-texte > h1.titre-geant « PIÈCE INTROUVABLE » — 2.81:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(390×844 normal)_
- **contraste sur image** — `/404` — section#debut > div.conteneur.introuvable-texte > p:nth-of-type(2) « Cette page ne correspond à aucun plan. Revenons à  » — 2.05:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/404` — section#debut > div.conteneur.introuvable-texte > p.hero-info:nth-of-type(4) « Showroom du lundi au vendredi, 10 h à 18 h, sur re » — 1.58:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/404` — section#debut > div.conteneur.introuvable-texte > h1.titre-geant « PIÈCE INTROUVABLE » — 2.79:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(1366×768 normal)_
- **contraste sur image** — `/404` — section#debut > div.conteneur.introuvable-texte > p:nth-of-type(2) « Cette page ne correspond à aucun plan. Revenons à  » — 2.54:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_

### textes qui se chevauchent (5)

- **textes qui se chevauchent** — `/atelier` — div.ouv-atelier-texte > h1.titre-geant > span.ligne-masque:nth-of-type(1) > span.ouv-ligne « LA MATIÈRE » — avec h1.titre-geant > span.ligne-masque:nth-of-type(2) > span.ouv-ligne > em « est un choix » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **textes qui se chevauchent** — `/notre-histoire` — section#debut > div.conteneur.ouv-histoire-haut > p.millesime > span « 1956 » — avec div.ouv-histoire-texte > h1.titre-grand > span.ligne-masque > span.ouv-ligne « DES DÉCENNIES DE SAVOIR-FAIRE, UNE ÉTERNITÉ DE MUS » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/notre-histoire` — section#debut > div.conteneur.ouv-histoire-haut > p.millesime > span « 1956 » — avec section#debut > div.conteneur.ouv-histoire-haut > div.ouv-histoire-texte > p.masque-ecran-tres-bas:nth-of-type(2) « Tout commence en 1956, dans l’atelier d’usinage CA » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/notre-histoire` — section#debut > div.conteneur.ouv-histoire-haut > p.millesime > span « 1956 » — avec div.conteneur.ouv-histoire-haut > div.ouv-histoire-texte > p.hero-actions:nth-of-type(3) > a.bouton « Découvrir la collection » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/showroom-contact` — div.conteneur.rdv-grille > form.rdv-form.formulaire > p.rdv-recap:nth-of-type(1) > strong « Votre demande » — avec div.conteneur.rdv-grille > form.rdv-form.formulaire > p.rdv-recap:nth-of-type(1) > span « Choisissez un jour puis une heure. » _(320×568 normal, 390×844 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### accessibilité (axe) : color-contrast (3)

- **accessibilité (axe) : color-contrast** — `/atelier` — span[data-axe-apres=""] — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/collection` — .produit-lien[href="?modele=ferox"][data-fiche="ferox"] > .produit-technos > span ; .produit-lien[href="?modele=astral"][data-fiche="astral"] > .produit-technos > span ; .produit-lien[href="?modele=orba"][data-fiche="orba"] > .produit-technos > span — Elements must meet minimum color contrast ratio thresholds _(390×844 normal)_
- **accessibilité (axe) : color-contrast** — `/collection` — .puce--vide.puce:nth-child(5) > span ; .puce--vide.puce:nth-child(6) > span ; .produit-lien[href="?modele=ferox"][data-fiche="ferox"] > .produit-technos > span — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal)_

### contraste insuffisant (8)

- **contraste insuffisant** — `/collection` — li#modele-ferox > a.produit-lien > span.produit-technos:nth-of-type(4) > span « True Radius™ » — 4.23:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **contraste insuffisant** — `/collection` — li#modele-astral > a.produit-lien > span.produit-technos:nth-of-type(4) > span « True Radius™ » — 4.23:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **contraste insuffisant** — `/collection` — li#modele-orba > a.produit-lien > span.produit-technos:nth-of-type(4) > span « True Radius™ » — 4.23:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **contraste insuffisant** — `/collection` — li#modele-volute > a.produit-lien > span.produit-technos:nth-of-type(4) > span « True Radius™ » — 4.23:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **contraste insuffisant** — `/collection` — li#modele-aeon-x > a.produit-lien > span.produit-technos:nth-of-type(4) > span « True Axis™ » — 4.23:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **contraste insuffisant** — `/collection` — li#modele-rogue > a.produit-lien > span.produit-technos:nth-of-type(4) > span:nth-of-type(1) « True Load Path™ » — 4.23:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **contraste insuffisant** — `/collection` — li#modele-rogue > a.produit-lien > span.produit-technos:nth-of-type(4) > span:nth-of-type(2) « True Radius™ » — 4.23:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **contraste insuffisant** — `/notre-histoire` — section#debut > div.conteneur.ouv-histoire-haut > p.millesime > span « 1956 » — 1.00:1 (minimum 3:1) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### élément sans nom accessible (6)

- **élément sans nom accessible** — `/collection` — article#fiche-ferox > div.fiche-texte > p:nth-of-type(6) > a.plan-lien _(390×844 normal, 1366×768 normal, 390×844 sansJs, 1366×768 sansJs)_
- **élément sans nom accessible** — `/collection` — article#fiche-ferox > div.fiche-texte > figure.media.plan-mini > a.plan-lien _(390×844 normal, 1366×768 normal, 390×844 sansJs, 1366×768 sansJs)_
- **élément sans nom accessible** — `/collection` — article#fiche-astral > div.fiche-texte > p:nth-of-type(6) > a.plan-lien _(390×844 normal, 1366×768 normal, 390×844 sansJs, 1366×768 sansJs)_
- **élément sans nom accessible** — `/collection` — article#fiche-astral > div.fiche-texte > figure.media.plan-mini > a.plan-lien _(390×844 normal, 1366×768 normal, 390×844 sansJs, 1366×768 sansJs)_
- **élément sans nom accessible** — `/collection` — article#fiche-orba > div.fiche-texte > p:nth-of-type(6) > a.plan-lien _(390×844 normal, 1366×768 normal, 390×844 sansJs, 1366×768 sansJs)_
- **élément sans nom accessible** — `/collection` — article#fiche-orba > div.fiche-texte > figure.media.plan-mini > a.plan-lien _(390×844 normal, 1366×768 normal, 390×844 sansJs, 1366×768 sansJs)_

### zone tactile sous 44 px (3)

- **zone tactile sous 44 px** — `/collection` — article#fiche-ferox > div.fiche-texte > a.plan-lien « Plan coté » — 73 × 22 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/collection` — article#fiche-astral > div.fiche-texte > a.plan-lien « Plan coté » — 73 × 22 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/collection` — article#fiche-orba > div.fiche-texte > a.plan-lien « Plan coté » — 73 × 22 px _(390×844 sansJs, 320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/notre-histoire` — div.conteneur.ouv-histoire-haut > div.ouv-histoire-texte > p.hero-actions:nth-of-type(3) > a.bouton « Découvrir la collection » _(320×568 normal, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/showroom-contact` — div.conteneur.ouv-showroom-contenu > div.ouv-showroom-panneau > p.hero-actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Prendre rendez-vous » _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/notre-histoire` — section#debut > div.conteneur.ouv-histoire-haut > div.ouv-histoire-texte > p.hero-info:nth-of-type(4) « Quatre générations · bientôt 70 ans » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/showroom-contact` — section#debut > div.conteneur.ouv-showroom-contenu > div.ouv-showroom-panneau > p.hero-info:nth-of-type(4) « Du lundi au vendredi, 10 h à 18 h, uniquement sur  » _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 1366×768 sansJs, 320×568 sansJs)_

### accessibilité (axe) : aria-prohibited-attr (1)

- **accessibilité (axe) : aria-prohibited-attr** — `/notre-histoire` — .millesime — Elements must only use permitted ARIA attributes _(390×844 normal, 1366×768 normal)_

### photo faible affichée en grand (3)

- **photo faible affichée en grand** — `/notre-histoire` — div.griffe-images:nth-of-type(1) > figure.media.griffe-grande:nth-of-type(1) > picture > img « Guitare de type Telecaster équipée FAUVE » — griffe (4/5, faible, 25 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/showroom-contact` — section#luthier > figure.media.luthier-media > picture > img « Corps de guitare brut sur l’établi d’un luthier » — griffe (4/5, faible, 39 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/showroom-contact` — section#luthier > figure.media.luthier-media > picture > img « Corps de guitare brut sur l’établi d’un luthier » — griffe (4/5, faible, 37 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### texte sous 12 px (10)

- **texte sous 12 px** — `/showroom-contact` — div.rdv-cases:nth-of-type(2) > label.rdv-jour:nth-of-type(1) > span > small:nth-of-type(1) « lun. » — 11.5 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte sous 12 px** — `/showroom-contact` — div.rdv-cases:nth-of-type(2) > label.rdv-jour:nth-of-type(1) > span > small:nth-of-type(2) « passé » — 11.5 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte sous 12 px** — `/showroom-contact` — div.rdv-cases:nth-of-type(2) > label.rdv-jour:nth-of-type(2) > span > small:nth-of-type(1) « mar. » — 11.5 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte sous 12 px** — `/showroom-contact` — div.rdv-cases:nth-of-type(2) > label.rdv-jour:nth-of-type(2) > span > small:nth-of-type(2) « passé » — 11.5 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte sous 12 px** — `/showroom-contact` — div.rdv-cases:nth-of-type(2) > label.rdv-jour:nth-of-type(3) > span > small:nth-of-type(1) « mer. » — 11.5 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte sous 12 px** — `/showroom-contact` — div.rdv-cases:nth-of-type(2) > label.rdv-jour:nth-of-type(3) > span > small:nth-of-type(2) « passé » — 11.5 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte sous 12 px** — `/showroom-contact` — div.rdv-cases:nth-of-type(2) > label.rdv-jour.aujourdhui:nth-of-type(4) > span > small:nth-of-type(1) « jeu. » — 11.5 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte sous 12 px** — `/showroom-contact` — div.rdv-cases:nth-of-type(2) > label.rdv-jour.aujourdhui:nth-of-type(4) > span > small:nth-of-type(2) « aujourd’hui » — 11.5 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte sous 12 px** — `/showroom-contact` — div.rdv-cases:nth-of-type(2) > label.rdv-jour:nth-of-type(5) > span > small:nth-of-type(1) « ven. » — 11.5 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte sous 12 px** — `/showroom-contact` — div.rdv-cases:nth-of-type(2) > label.rdv-jour:nth-of-type(5) > span > small:nth-of-type(2) « nove. » — 11.5 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_

### débordement horizontal (2)

- **débordement horizontal** — `/collection` — page large de 810 px — largeurs : 320 à 640 px (9 largeurs) _(balayage 320–1920 normal)_
- **débordement horizontal** — `/showroom-contact` — page large de 854 px — largeurs : 800, 840, 880, 920, 960, 1000 px _(balayage 320–1920 normal)_

### section sans effet au défilement (2)

- **section sans effet au défilement** — `/atelier` — section#debut.ouv-atelier — ses effets (echantillons) ne bougent pas, ou sont cachés à cette taille _(1366×768 normal, 390×844 normal)_
- **section sans effet au défilement** — `/collection` — section#pro.pro.conteneur — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou effet du projet marqué data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (6)

- **« à compléter » visible** — `404.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `atelier.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `collection.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `index.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `notre-histoire.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `showroom-contact.html` — 3 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/atelier` — div.techno-sec-visuel:nth-of-type(2) > div.schema-cadre > svg.schema.schema-trajet > text.sch-txt:nth-of-type(1) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/atelier` — div.techno-sec-visuel:nth-of-type(2) > div.schema-cadre > svg.schema.schema-trajet > text.sch-txt:nth-of-type(2) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### section sans visuel (2)

- **section sans visuel** — `/collection` — section#pro « PROFESSIONNEL OU PARTICULIER ? LUTHIERS, ATELIERS, » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **section sans visuel** — `/collection` — section#fiches « Type Telecaster® FEROX Les fondamentaux du chevale » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_

### lien vers la page en cours (1)

- **lien vers la page en cours** — `/collection` — adresse non mise à jour ( au lieu de #collection)

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/collection` — écran différent à la même position après rechargement (17.9 %), voir comparaisons/rechargement-collection-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/showroom-contact` — écran différent à la même position après rechargement (5.8 %), voir comparaisons/rechargement-showroom-contact-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/atelier` — ul.echantillons — echantillons : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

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
- Journal v1 : 4 étape(s) notée(s), 30 min de travail pour 75 min de budget, 1 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /atelier, /collection, /notre-histoire, /showroom-contact.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2871 ms depuis le premier octet
- Ouverture /atelier (1366×768) : 2707 ms depuis le premier octet
- Ouverture /collection (1366×768) : 2696 ms depuis le premier octet
- film de l'ouverture /collection 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /notre-histoire (1366×768) : 2604 ms depuis le premier octet
- Ouverture /showroom-contact (1366×768) : 2644 ms depuis le premier octet
- film de l'ouverture /showroom-contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2753 ms depuis le premier octet
- Ouverture /atelier (390×844) : 2750 ms depuis le premier octet
- Ouverture /collection (390×844) : 2684 ms depuis le premier octet
- film de l'ouverture /collection 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /notre-histoire (390×844) : 2616 ms depuis le premier octet
- Ouverture /showroom-contact (390×844) : 2632 ms depuis le premier octet
- bords de l’écran /collection 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /notre-histoire 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 349 images d’intro, 11 de voile et 136 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /collection : aucune section épinglée ou plein écran.
- Tient dans l'écran /notre-histoire : aucune section épinglée ou plein écran.
- Tient dans l'écran /showroom-contact : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 538, tâche la plus longue 0 ms
- Fluidité /atelier 1366×768 (molette) : 0 % d'images lentes sur 385, tâche la plus longue 0 ms
- Fluidité /collection 1366×768 (molette) : 0 % d'images lentes sur 387, tâche la plus longue 0 ms
- Fluidité /notre-histoire 1366×768 (molette) : 0 % d'images lentes sur 322, tâche la plus longue 0 ms
- Fluidité /showroom-contact 1366×768 (molette) : 0 % d'images lentes sur 237, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1431, tâche la plus longue 0 ms
- Fluidité /atelier 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /collection 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /notre-histoire 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /showroom-contact 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Vitesse / : 0.61 s de calcul au chargement (téléphone ralenti).
- Vitesse /atelier : 0.54 s de calcul au chargement (téléphone ralenti).
- Vitesse /collection : 0.55 s de calcul au chargement (téléphone ralenti).
- Vitesse /notre-histoire : 0.49 s de calcul au chargement (téléphone ralenti).
- Vitesse /showroom-contact : 0.64 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/atelier,/collection,/notre-histoire,/showroom-contact --seulement=fichiers,mesures,mouvement
```
