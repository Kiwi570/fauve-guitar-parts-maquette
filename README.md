# FAUVE guitar parts · maquette v1.1

Maquette de présentation du nouveau site de FAUVE guitar parts (accastillage de guitare électrique, Gières).
Adresse prévue : https://fauve-guitar-parts-maquette.vercel.app

Direction « Taillé dans la masse » : graphite et laiton, pièces éclairées comme des bijoux, fond clair pour la collection et le contact.
Pages : accueil, L'atelier, Notre histoire, Collection (catalogue pro avec fiches et demande de devis), Showroom et contact, page 404.

## Ce que le client doit fournir

| Information | Où | État |
|---|---|---|
| Mentions légales (raison sociale, SIRET, directeur de la publication, capital) | pied de page | à compléter |
| Hébergeur (Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis : adresse relevée le 26 novembre 2026 dans les documents de Vercel) | mentions légales | à compléter |
| Politique de confidentialité (formulaires de contact, de rendez-vous et de devis) | pied de page, formulaires | à compléter |
| Conditions générales de vente (le site actuel les fait pointer vers la même page que la confidentialité) | pied de page | à compléter |
| Crédits photo : séance Franck Ardito (février 2025), à confirmer pour chaque image | mentions légales | à compléter |
| Crédits des illustrations générées (Grok) : gardent la mention « Illustration générée » | mentions légales | à garder |

### Retiré ou remplacé faute d'information

| Élément | Page | Ce qui est affiché à la place |
|---|---|---|
| Prix public et prix pro (0,00 € partout sur le site actuel) | Collection | aucun prix : « le devis tient compte des matières, des finitions et de votre compte professionnel » |
| Noms des matières et finitions de chaque modèle (listes vides sur le site actuel) | Collection, fiches | « Matière et finition … à choisir avec nous » ; le bouton à composer de l'accueil est marqué illustratif |
| Modèles de mécaniques et d'accessoires (pages illisibles de l'extérieur) | Collection, accueil | bloc « Mécaniques et accessoires » qui invite à demander les pièces adaptées |
| Dimensions, poids et plans cotés des modèles autres que FEROX, ASTRAL et ORBA | fiches | rien ; les trois plans reçus s'ouvrent en grand |
| Rayon de passage des cordes du CORDIER AEON-X (« XX″ » sur le site actuel) | fiche | retiré |
| Horaires des jours fériés et congés du showroom | Showroom | seuls « lundi au vendredi, 10 h à 18 h, sur rendez-vous » sont affichés |
| Noms des luthiers partenaires : lus sur leurs logos (Lutherie Letourneau, Val Martins, J.Bro custom guitars, Müller guitare, Lutherie Mantello, Altis, Boxis Guitars) | accueil, showroom | à confirmer |
| Lieu exact de l'atelier CATTiN usinage en 1956 | Notre histoire | non précisé |

### Incohérences du site actuel

- Le lien e-mail du bloc contact pointe vers info@monsite.fr au lieu de contact@fauveguitarparts.com.
- « Conditions générales de vente » et « Politique de confidentialité » mènent à la même page (/rgpd).
- « Nos offres » et « Catalogue » mènent à l'accueil, « Le Showroom » mène au contact.
- La page des accessoires a pour adresse /copie-de-chevalets.
- Fautes : « experience », « le soucis du détail », « aperçut ».

## À la mise en ligne définitive

- Retirer : la balise `noindex` (dans `source/gabarits/commun.mjs`) et l'en-tête `X-Robots-Tag` (dans `vercel.json`) ; les formulaires, la demande de devis et la prise de rendez-vous simulés (à brancher sur un vrai service) ; les mentions « à compléter » du pied de page ; la mention « Aperçu illustratif » du bouton à composer quand la vraie liste des finitions est disponible.
- Garder : la mention « Illustration générée » sur chaque image créée par IA.

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` ; catalogue : `donnees/catalogue.json` ; FAQ : `donnees/faq.json` ; luthiers : `donnees/partenaires.json`.
- Après toute modification : `node outils/generer.mjs` (les pages HTML sont générées, ne jamais les modifier à la main).
- Images : `plan-images.json`, puis le pipeline de la bibliothèque des maquettes (`images/produire.mjs`).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).
