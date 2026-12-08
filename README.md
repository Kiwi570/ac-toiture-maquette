# AC Toiture : maquette v8

Maquette de démonstration du futur site d'AC Toiture (couvreurs de père en fils, six agences en Île-de-France, siège aux Clayes-sous-Bois).
Adresse prévue : https://ac-toiture-maquette.vercel.app

Direction « Coup de vent » : ciel de traîne, nuit d'orage pour les bandes fortes, rouge et soleil du logo.
Le moment de l'accueil : la tempête que le visiteur fait souffler en défilant (anémomètre jusqu'à 120 km/h,
le toit cède point par point, puis bâche, éclaircie et réparation).

Pages : Accueil, Services, Nettoyage et urgence, Conseils (guides et glossaire), Nos agences (recherche de commune), six pages d'agence, Nettoyage de toiture à Clamart (modèle des pages offre × ville), Contact (diagnostic en trois étapes, agence choisie ou calculée), 404.

## Ce que le client doit fournir (à compléter)

| Information | Où | État |
|---|---|---|
| Mentions légales complètes (raison sociale, SAS, capital, RCS, directeur de la publication) | pied de page | à compléter |
| Politique de confidentialité (RGPD) | pied de page, formulaire de contact | à compléter |
| Hébergeur final : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse à revérifier sur vercel.com au moment de la mise en ligne) | mentions légales | à compléter |
| SIRET 984 740 555 00011 : vérifié le 7 décembre 2026 dans l'annuaire des entreprises (annuaire-entreprises.data.gouv.fr), au nom d'ANDRE CALLEWAERT TOITURE (AC TOITURE), SAS, siège 8 rue Tristan Bernard, Les Clayes-sous-Bois. TVA FR56 984 740 555 : clé cohérente avec le SIREN | pied de page | vérifié |
| Attestation d'assurance décennale (assureur, numéro de contrat, zone couverte) | mentions, page Services | à compléter |
| Statut RGE (oui ou non, pour quels travaux) | page Services, guide « aides » | à confirmer |
| Crédits : 18 illustrations générées par IA (Grok), marquées « Illustration générée » : garder cette mention sur le site final | toutes les pages | à garder |

## Retiré ou remplacé faute d'information

- **Horaires d'ouverture** : absents du site actuel. Aucun horaire ni « ouvert maintenant » n'est affiché ; la page Contact dit seulement que les messages sont rappelés à la reprise.
- **Photos de chantiers, de l'équipe, avant/après** : le site actuel n'en a aucune. Toutes les images sont des illustrations générées ; aucune n'est présentée comme une réalisation. Une page Réalisations pourra être ajoutée dès que le client fournit ses photos.
- **Avis clients, note Google** : aucun avis publié ; les 5 étoiles du logo ne sont pas reprises comme une note.
- **Prix des prestations** : seules les fourchettes publiées dans les articles du site sont reprises (réparation 150 à 600 €, bâchage 200 à 500 €, réfection ≈ 150 €/m², gouttières au mètre, ardoise et tuile). Le pack entretien reste « sur devis ».
- **Glossaire** : les 38 définitions de la page Conseils ont été réécrites pour la maquette (le site actuel n'affiche que l'index de 135 termes). À remplacer par les définitions du client.
- **Réseaux sociaux** : le site actuel les cite (Instagram, TikTok, Facebook, YouTube, LinkedIn) sans adresse lisible : liens à fournir.

## Incohérences relevées sur le site actuel

- Lignes directes reprises de la maquette du client (v2) : Les Clayes 01 39 67 00 86 (numéro principal), Versailles 07 88 29 15 99 (aussi donné comme mobile commun), Clamart 01 30 80 98 75, Paray-Vieille-Poste 01 83 53 93 79, Saint-Maur 01 80 87 24 25, Montévrain 01 60 31 90 95. À confirmer, en particulier la ligne de Versailles.
- Maquette du client (nos-agences) : badges de département décalés (« Versailles 92 », « Clamart 91 », « Paris 78 ») ; la v2 affiche les vrais départements.
- Deux e-mails : contact@ac-toiture.fr (retenu) et contact@rf-couverture.fr (mentions légales).
- Six agences pour une société créée en février 2024 : présentées comme agences en v2, à la demande du client. L'annuaire des entreprises compte 4 établissements pour la société (7 décembre 2026) : à faire confirmer par le client avant de créer une fiche Google par agence, chaque fiche devant correspondre à une vraie adresse.
- Prix de l'ardoise différents selon les articles (65 à 130 €/m² dans « Ardoise vs tuile », 120 à 200 €/m² dans « Rénovation de A à Z ») : la maquette reprend le premier ; à harmoniser.
- Article « Ardoise vs tuile » : pente minimale de l'ardoise donnée à 45 % dans le tableau et à 45° dans le texte.
- Article « Mon toit fuit » : un délai de 2 jours pour déclarer une catastrophe naturelle, non repris (le délai légal dépend de l'arrêté de catastrophe naturelle et du contrat) ; la maquette dit « dans le délai de votre contrat, 5 jours ouvrés en général ».
- Article « Aides financières 2025 » : plafond de l'éco-PTZ donné à 30 000 € et à 50 000 € ; montants à revérifier sur france-renov.gouv.fr avant mise en ligne.
- Accueil actuel sans titre principal (H1), og:site_name « TEST », pages À propos, Services et Réalisations en erreur.

## Pages d'agence : ce qui manque pour les finir

- Horaires et équipe de chaque agence : absents, rien n'est affiché à leur place.
- Chantiers et avis de chaque agence (v3) : deux emplacements réservés, marqués comme tels, sur chaque page d'agence et sur la page Nettoyage à Clamart. À fournir : trois chantiers récents par agence (commune, type de travaux, photos avant et après) ; à brancher : la note et les avis de la fiche Google de chaque agence.
- Les communes « les plus proches » sont calculées à vol d'oiseau, depuis le centre de chaque commune (données de l'IGN et de l'État) : la répartition réelle des demandes reste à confirmer par le client.
- Suivi des appels et des formulaires par agence : depuis la v3, une page d'agence n'affiche que la ligne de son agence (en-tête, menu, barre du téléphone, pied de page), et son bouton d'en-tête mène à son propre formulaire. Sur le site final, chaque ligne pourra être remplacée par un numéro de suivi, et le champ `agence` des formulaires existe déjà.

## Pages offre × ville (v3)

- Accès (v5) : bouton et carte sur la page de l'agence, lien dans le pied de page sous l'agence et sur la page Services. Une nouvelle page `nettoyage-toiture-<agence>` y apparaît d'elle-même.
- `nettoyage-toiture-clamart` est le modèle des douze pages prévues (réfection et nettoyage pour chacune des six agences) : gabarit `source/gabarits/nettoyage.mjs`, une page = un fichier de quatre lignes dans `source/pages/`. La page de réfection reste à écrire sur le même principe.
- Ouverture plein cadre (v4) : le toit à nettoyer couvre l'écran, la mousse part au défilement ou au doigt, et les quatre passes du site actuel (brossage, basse pression, anti-mousse, hydrofuge) s'allument dans la légende.
- Contenu repris du site actuel (pack entretien 2026, page démoussage) ; la ville, la ligne et les communes viennent de `donnees/agences.json`.
- Pour Google, douze pages presque identiques seraient vues comme des doublons : ce sont les chantiers et les avis propres à chaque agence qui les rendront différentes.

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`) ; les formulaires simulés (brancher un vrai envoi, photos comprises : la maquette les affiche en vignettes sans rien envoyer) ; les mentions « à compléter » du pied de page une fois les textes fournis ; les emplacements réservés des chantiers et des avis, remplacés par les vrais.
- Garder : la mention « Illustration générée » sur chaque image créée par IA.

## Fabrication

- Pages générées depuis `donnees/` et `source/pages/` : `node outils/generer.mjs` (ne jamais modifier les .html à la main).
- Images : `plan-images.json` puis le pipeline de la bibliothèque (`produire.mjs`, `partage.mjs`).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).
