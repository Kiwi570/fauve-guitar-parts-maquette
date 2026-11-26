# Rapport d’audit

Projet : `fauve-guitar-parts-maquette` · 26/11/2026 12:12:57 · 19 min · 6 page(s) · audit standard

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261126-105414-standard` · version ?v=1
- Échecs : **2**
- À regarder : **15**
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
| 20261126-102035-standard | standard | toutes | toutes | 58 | 18 | 1 | échecs |
| 20261126-104038-standard-cible-partiel | standard | /,/404,/atelier,/collection,/notre-histoire,/showroom-contact | fichiers, mesures, mouvement | 2 | 10 | 0 | échecs |
| 20261126-104536-complet-partiel | complet | toutes | mesures, ecran | 1 | 2 | 0 | échecs |
| 20261126-105154-complet-cible-partiel | complet | / | fichiers, mesures | 1 | 6 | 0 | échecs |
| **20261126-105414-standard** (celle-ci) | standard | toutes | toutes | 2 | 15 | 1 | échecs |

## Échecs

### contraste sur image (1)

- **contraste sur image** — `/` — section#debut > div.hero-scene:nth-of-type(2) > p.hero-cote « ORBA · type Telecaster® · R 9,5″ » — 3.20:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_

### ouverture : élément visible, caché puis réaffiché (flash) (1)

- **ouverture : élément visible, caché puis réaffiché (flash)** — `/` — section#debut > div.hero-scene > p.hero-cote « ORBA · type Telecaster® · R 9,5″ » _(1366×768 film, 390×844 film)_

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

### section sans visuel (2)

- **section sans visuel** — `/collection` — section#pro « PROFESSIONNEL OU PARTICULIER ? LUTHIERS, ATELIERS, » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/collection` — section#fiches « Type Telecaster® FEROX Les fondamentaux du chevale » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_

### lien vers la page en cours (1)

- **lien vers la page en cours** — `/collection` — adresse non mise à jour ( au lieu de #collection)

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/collection` — écran différent à la même position après rechargement (16.2 %), voir comparaisons/rechargement-collection-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/showroom-contact` — écran différent à la même position après rechargement (6.1 %), voir comparaisons/rechargement-showroom-contact-*.png _(1366×768)_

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
- Ouverture / (1366×768) : 2812 ms depuis le premier octet
- Ouverture /atelier (1366×768) : 2757 ms depuis le premier octet
- film de l'ouverture /atelier 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /collection (1366×768) : 2706 ms depuis le premier octet
- Ouverture /notre-histoire (1366×768) : 2639 ms depuis le premier octet
- Ouverture /showroom-contact (1366×768) : 2657 ms depuis le premier octet
- Ouverture / (390×844) : 2765 ms depuis le premier octet
- Ouverture /atelier (390×844) : 2715 ms depuis le premier octet
- Ouverture /collection (390×844) : 2735 ms depuis le premier octet
- Ouverture /notre-histoire (390×844) : 2656 ms depuis le premier octet
- Ouverture /showroom-contact (390×844) : 2636 ms depuis le premier octet
- Bords de l’écran : 359 images d’intro, 14 de voile et 129 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /collection : aucune section épinglée ou plein écran.
- Tient dans l'écran /notre-histoire : aucune section épinglée ou plein écran.
- Tient dans l'écran /showroom-contact : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 524, tâche la plus longue 0 ms
- Fluidité /atelier 1366×768 (molette) : 0 % d'images lentes sur 401, tâche la plus longue 0 ms
- Fluidité /collection 1366×768 (molette) : 0 % d'images lentes sur 390, tâche la plus longue 0 ms
- Fluidité /notre-histoire 1366×768 (molette) : 0 % d'images lentes sur 288, tâche la plus longue 0 ms
- Fluidité /showroom-contact 1366×768 (molette) : 0 % d'images lentes sur 244, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1433, tâche la plus longue 0 ms
- Fluidité /atelier 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /collection 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /notre-histoire 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /showroom-contact 390×844 (doigt) : 0 % d'images lentes sur 1355, tâche la plus longue 0 ms
- Vitesse / : 0.65 s de calcul au chargement (téléphone ralenti).
- Vitesse /atelier : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /collection : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /notre-histoire : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /showroom-contact : 0.60 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/ --seulement=fichiers,mesures,films
```
