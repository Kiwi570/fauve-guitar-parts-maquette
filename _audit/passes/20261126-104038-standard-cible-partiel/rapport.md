# Rapport d’audit

Projet : `fauve-guitar-parts-maquette` · 26/11/2026 11:44:49 · 4 min · 6 page(s) · audit standard ciblé sur /,/404,/atelier,/collection,/notre-histoire,/showroom-contact (étapes : fichiers, mesures, mouvement)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261126-104038-standard-cible-partiel` · version ?v=1
- Échecs : **2**
- À regarder : **10**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (66), balayage (5), mouvement (10), effets du plan (12), souris immobile (2)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-100857-rapide | rapide | toutes | toutes | 16 | 31 | 1 | échecs |
| 20261126-101610-rapide-partiel | rapide | toutes | fichiers, mesures, films, parcours | 5 | 6 | 0 | échecs |
| 20261126-102035-standard | standard | toutes | toutes | 58 | 18 | 1 | échecs |
| **20261126-104038-standard-cible-partiel** (celle-ci) | standard | /,/404,/atelier,/collection,/notre-histoire,/showroom-contact | fichiers, mesures, mouvement | 2 | 10 | 0 | échecs |

## Échecs

### texte coupé (1)

- **texte coupé** — `/showroom-contact` — div.ouv-showroom-panneau > h1.titre-geant > span.ligne-masque > span.ouv-ligne « SE RENCONTRER » — coupé par section#debut « SHOWROOM ET CONTACT SE RENCONTRER Prendre rendez-v » _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### débordement horizontal (1)

- **débordement horizontal** — `/showroom-contact` — page large de 854 px — largeurs : 800, 840, 880, 920, 960, 1000 px _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (6)

- **« à compléter » visible** — `404.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `atelier.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `collection.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `index.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `notre-histoire.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `showroom-contact.html` — 3 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/atelier` — div.techno-sec-visuel:nth-of-type(2) > div.schema-cadre > svg.schema.schema-trajet > text.sch-txt:nth-of-type(1) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/atelier` — div.techno-sec-visuel:nth-of-type(2) > div.schema-cadre > svg.schema.schema-trajet > text.sch-txt:nth-of-type(2) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### section sans visuel (2)

- **section sans visuel** — `/collection` — section#pro « PROFESSIONNEL OU PARTICULIER ? LUTHIERS, ATELIERS, » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/collection` — section#fiches « Type Telecaster® FEROX Les fondamentaux du chevale » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 30 min de travail pour 75 min de budget, 1 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /atelier, /collection, /notre-histoire, /showroom-contact.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/showroom-contact --seulement=fichiers,mesures
```
