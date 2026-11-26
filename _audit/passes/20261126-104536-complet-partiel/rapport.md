# Rapport d’audit

Projet : `fauve-guitar-parts-maquette` · 26/11/2026 11:51:48 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261126-104536-complet-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-100857-rapide | rapide | toutes | toutes | 16 | 31 | 1 | échecs |
| 20261126-101610-rapide-partiel | rapide | toutes | fichiers, mesures, films, parcours | 5 | 6 | 0 | échecs |
| 20261126-102035-standard | standard | toutes | toutes | 58 | 18 | 1 | échecs |
| 20261126-104038-standard-cible-partiel | standard | /,/404,/atelier,/collection,/notre-histoire,/showroom-contact | fichiers, mesures, mouvement | 2 | 10 | 0 | échecs |
| **20261126-104536-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 1 | 2 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.hero-info:nth-of-type(4) « Fabriqué en France · boutique réservée aux profess » _(1000×560 sansJs)_

## À regarder

### section sans visuel (2)

- **section sans visuel** — `/collection` — section#pro « PROFESSIONNEL OU PARTICULIER ? LUTHIERS, ATELIERS, » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/collection` — section#fiches « Type Telecaster® FEROX Les fondamentaux du chevale » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +20)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /collection : aucune section épinglée ou plein écran.
- Tient dans l'écran /notre-histoire : aucune section épinglée ou plein écran.
- Tient dans l'écran /showroom-contact : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/ --seulement=fichiers,mesures
```
