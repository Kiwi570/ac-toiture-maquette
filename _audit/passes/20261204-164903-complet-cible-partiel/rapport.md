# Rapport d’audit

Projet : `ac-toiture-maquette` · 04/12/2026 17:56:38 · 8 min · 8 page(s) · audit complet ciblé sur /nos-agences,/agence-les-clayes,/agence-versailles,/agence-clamart,/agence-paray,/agence-saint-maur,/agence-montevrain,/contact (étapes : fichiers, mesures, ecran)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261204-164903-complet-cible-partiel` · version ?v=2
- Échecs : **3**
- À regarder : **30**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (312), balayage (8)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261204-162405-standard | standard | toutes | toutes | 16 | 45 | 1 | échecs |
| **20261204-164903-complet-cible-partiel** (celle-ci) | complet | /nos-agences,/agence-les-clayes,/agence-versailles,/agence-clamart,/agence-paray,/agence-saint-maur,/agence-montevrain,/contact | fichiers, mesures, ecran | 3 | 30 | 0 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/agence-paray` — div.conteneur.agp-grille > div.agp-texte:nth-of-type(1) > p.agp-actions:nth-of-type(4) > a.bouton:nth-of-type(1) « Demander un devis à cette agence » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_
- **premier écran : bouton principal hors de l’écran** — `/nos-agences` — div.ag-colonne:nth-of-type(1) > div.ag-tete:nth-of-type(1) > p.ag-actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Demander un devis gratuit » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/nos-agences` — div.conteneur.ag-grille > div.ag-colonne:nth-of-type(1) > div.ag-tete:nth-of-type(1) > p.ag-info:nth-of-type(4) « Six lignes directes, urgence sous 24 à 48 h » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

## À regarder

### « à compléter » visible (7)

- **« à compléter » visible** — `agence-clamart.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `agence-les-clayes.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `agence-montevrain.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `agence-paray.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `agence-saint-maur.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `agence-versailles.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (23)

- **section sans visuel** — `/agence-clamart` — section#devis « Demander un devis à l'agence de Clamart Deux minut » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 844×390 normal, 320×568 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-clamart` — section#communes « Les communes autour de l'agence L'agence de Clamar » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 844×390 normal, 320×568 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-clamart` — section#suite « Les autres métiers Rénovation complète Zinguerie e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 844×390 normal, 320×568 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-les-clayes` — section#devis « Demander un devis à l'agence des Clayes-sous-Bois  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-les-clayes` — section#communes « Les communes autour de l'agence L'agence des Claye » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-les-clayes` — section#suite « Les autres métiers Rénovation complète Zinguerie e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-montevrain` — section#devis « Demander un devis à l'agence de Montévrain Deux mi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-montevrain` — section#communes « Les communes autour de l'agence L'agence de Montév » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-montevrain` — section#suite « Les autres métiers Rénovation complète Zinguerie e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-paray` — section#devis « Demander un devis à l'agence de Paray-Vieille-Post » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-paray` — section#communes « Les communes autour de l'agence L'agence de Paray- » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-paray` — section#suite « Les autres métiers Rénovation complète Zinguerie e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-saint-maur` — section#devis « Demander un devis à l'agence de Saint-Maur-des-Fos » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-saint-maur` — section#communes « Les communes autour de l'agence L'agence de Saint- » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-saint-maur` — section#suite « Les autres métiers Rénovation complète Zinguerie e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-versailles` — section#devis « Demander un devis à l'agence de Versailles Deux mi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-versailles` — section#communes « Les communes autour de l'agence L'agence de Versai » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agence-versailles` — section#suite « Les autres métiers Rénovation complète Zinguerie e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#debut « Contact Demandez votre diagnostic gratuit Devis so » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 320×568 sansJs, 375×667 sansJs, 320×568 sansWebgl, 375×667 sansWebgl)_
- **section sans visuel** — `/contact` — section#coordonnees « Nous joindre 01 39 67 00 86 contact@ac-toiture.fr  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#debut « Contact Demandez votre diagnostic gratuit Trois qu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **section sans visuel** — `/nos-agences` — section#urgence « Une urgence, quel que soit le département ? Bâche  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/nos-agences` — section#fin « Vous hésitez entre deux agences ? Pas besoin de ch » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 3 étape(s) notée(s), 28 min de travail, 36 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran /agence-clamart : aucune section épinglée ou plein écran.
- Tient dans l'écran /agence-les-clayes : aucune section épinglée ou plein écran.
- Tient dans l'écran /agence-montevrain : aucune section épinglée ou plein écran.
- Tient dans l'écran /agence-paray : aucune section épinglée ou plein écran.
- Tient dans l'écran /agence-saint-maur : aucune section épinglée ou plein écran.
- Tient dans l'écran /agence-versailles : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /nos-agences : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/agence-paray,/nos-agences --seulement=fichiers,mesures
```
