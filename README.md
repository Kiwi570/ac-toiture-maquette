# AC Toiture : maquette v2

Maquette de démonstration du futur site d'AC Toiture (couvreurs de père en fils, Les Clayes-sous-Bois).
Adresse prévue : https://ac-toiture-maquette.vercel.app

Direction « Coup de vent » : ciel de traîne, nuit d'orage pour les bandes fortes, rouge et soleil du logo.
Le moment de l'accueil : la tempête que le visiteur fait souffler en défilant (anémomètre jusqu'à 120 km/h,
le toit cède point par point, puis bâche, éclaircie et réparation).

Pages : Accueil, Services, Entretien et urgence, Conseils (guides et glossaire), Nos agences (recherche de commune), six pages d'agence, Contact (diagnostic en trois étapes, agence choisie ou calculée), 404.

## Ce que le client doit fournir (à compléter)

| Information | Où | État |
|---|---|---|
| Mentions légales complètes (raison sociale, SAS, capital, RCS, directeur de la publication) | pied de page | à compléter |
| Politique de confidentialité (RGPD) | pied de page, formulaire de contact | à compléter |
| Hébergeur final : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse à revérifier sur vercel.com au moment de la mise en ligne) | mentions légales | à compléter |
| SIRET 984 740 555 00011, TVA FR56 984 740 555 (repris du site actuel) | pied de page | à vérifier |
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
- Six agences pour une société créée en février 2024 : présentées comme agences en v2, à la demande du client.
- Prix de l'ardoise différents selon les articles (65 à 130 €/m² dans « Ardoise vs tuile », 120 à 200 €/m² dans « Rénovation de A à Z ») : la maquette reprend le premier ; à harmoniser.
- Article « Ardoise vs tuile » : pente minimale de l'ardoise donnée à 45 % dans le tableau et à 45° dans le texte.
- Article « Mon toit fuit » : un délai de 2 jours pour déclarer une catastrophe naturelle, non repris (le délai légal dépend de l'arrêté de catastrophe naturelle et du contrat) ; la maquette dit « dans le délai de votre contrat, 5 jours ouvrés en général ».
- Article « Aides financières 2025 » : plafond de l'éco-PTZ donné à 30 000 € et à 50 000 € ; montants à revérifier sur france-renov.gouv.fr avant mise en ligne.
- Accueil actuel sans titre principal (H1), og:site_name « TEST », pages À propos, Services et Réalisations en erreur.

## Pages d'agence : ce qui manque pour les finir

- Horaires, équipe, photos de chaque agence et de ses chantiers : absents, rien n'est affiché à leur place.
- Les communes « les plus proches » sont calculées à vol d'oiseau, depuis le centre de chaque commune (données de l'IGN et de l'État) : la répartition réelle des demandes reste à confirmer par le client.
- Suivi des appels et des formulaires par agence : sur le site final, chaque page d'agence portera son numéro de suivi et son formulaire marqué de l'agence (le champ `agence` existe déjà dans les formulaires de la maquette).

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`) ; le formulaire simulé (brancher un vrai envoi) ; les mentions « à compléter » du pied de page une fois les textes fournis.
- Garder : la mention « Illustration générée » sur chaque image créée par IA.

## Fabrication

- Pages générées depuis `donnees/` et `source/pages/` : `node outils/generer.mjs` (ne jamais modifier les .html à la main).
- Images : `plan-images.json` puis le pipeline de la bibliothèque (`produire.mjs`, `partage.mjs`).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).
