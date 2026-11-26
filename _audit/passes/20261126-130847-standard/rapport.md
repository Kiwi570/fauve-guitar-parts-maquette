# Rapport d’audit

Projet : `fauve-guitar-parts-maquette` · 26/11/2026 14:27:15 · 18 min · 6 page(s) · audit standard

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261126-130847-standard` · version ?v=2
- Échecs : **1**
- À regarder : **15**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (15), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (11), souris immobile (2), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil et 1 autre(s) page(s) |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en rideau |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✓ présent | sur /atelier, /collection, /, /notre-histoire, /showroom-contact |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### texte coupé (1)

- **texte coupé** — `/collection` — ul.onglets > li:nth-of-type(3) > a > span.onglet-nom:nth-of-type(1) « MÉCANIQUES ET ACCESSOIRES » — coupé par section#debut « COLLECTION LA COLLECTION, PIÈCE PAR PIÈCE Chaque p » _(320×568 normal, 320×568 sansJs)_

## À regarder

### « à compléter » visible (6)

- **« à compléter » visible** — `404.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `atelier.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `collection.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `index.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `notre-histoire.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `showroom-contact.html` — 3 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### typographie française (1)

- **typographie française** — `/atelier` — section#true-radius > div.techno-sec-visuel:nth-of-type(2) > p.jeu-statut:nth-of-type(1) « Pontets identiques : montez chaque paire jusqu’aux » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### section sans visuel (2)

- **section sans visuel** — `/collection` — section#pro « PROFESSIONNEL OU PARTICULIER ? LUTHIERS, ATELIERS, » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/collection` — section#fiches « Type Telecaster® FEROX Les fondamentaux du chevale » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_

### lien vers la page en cours (1)

- **lien vers la page en cours** — `/collection` — adresse non mise à jour ( au lieu de #collection)

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/collection` — écran différent à la même position après rechargement (14.1 %), voir comparaisons/rechargement-collection-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/showroom-contact` — écran différent à la même position après rechargement (6.5 %), voir comparaisons/rechargement-showroom-contact-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /atelier, /collection, /notre-histoire, /showroom-contact.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2780 ms depuis le premier octet
- Ouverture /atelier (1366×768) : 2745 ms depuis le premier octet
- Ouverture /collection (1366×768) : 2679 ms depuis le premier octet
- Ouverture /notre-histoire (1366×768) : 2687 ms depuis le premier octet
- Ouverture /showroom-contact (1366×768) : 2734 ms depuis le premier octet
- Ouverture / (390×844) : 2824 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /atelier (390×844) : 2692 ms depuis le premier octet
- Ouverture /collection (390×844) : 2657 ms depuis le premier octet
- Ouverture /notre-histoire (390×844) : 2715 ms depuis le premier octet
- Ouverture /showroom-contact (390×844) : 2666 ms depuis le premier octet
- bords de l’écran /showroom-contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 362 images d’intro, 12 de voile et 135 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /collection : aucune section épinglée ou plein écran.
- Tient dans l'écran /notre-histoire : aucune section épinglée ou plein écran.
- Tient dans l'écran /showroom-contact : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 435, tâche la plus longue 0 ms
- Fluidité /atelier 1366×768 (molette) : 0 % d'images lentes sur 381, tâche la plus longue 0 ms
- Fluidité /collection 1366×768 (molette) : 0 % d'images lentes sur 387, tâche la plus longue 52 ms
- Fluidité /notre-histoire 1366×768 (molette) : 0 % d'images lentes sur 286, tâche la plus longue 0 ms
- Fluidité /showroom-contact 1366×768 (molette) : 0 % d'images lentes sur 233, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1420, tâche la plus longue 0 ms
- Fluidité /atelier 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /collection 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /notre-histoire 390×844 (doigt) : 0 % d'images lentes sur 1350, tâche la plus longue 0 ms
- Fluidité /showroom-contact 390×844 (doigt) : 0 % d'images lentes sur 1354, tâche la plus longue 0 ms
- Vitesse / : 0.86 s de calcul au chargement (téléphone ralenti).
- Vitesse /atelier : 0.59 s de calcul au chargement (téléphone ralenti).
- Vitesse /collection : 0.69 s de calcul au chargement (téléphone ralenti).
- Vitesse /notre-histoire : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /showroom-contact : 0.64 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/collection --seulement=fichiers,mesures
```
