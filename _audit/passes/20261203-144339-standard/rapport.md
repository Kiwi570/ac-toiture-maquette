# Rapport d’audit

Projet : `ac-toiture-maquette` · 03/12/2026 15:58:52 · 15 min · 6 page(s) · audit standard

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261203-144339-standard` · version ?v=1
- Échecs : **6**
- À regarder : **19**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (3), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (3), souris immobile (2), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-143636-rapide | rapide | toutes | toutes | 16 | 16 | 1 | échecs |
| **20261203-144339-standard** (celle-ci) | standard | toutes | toutes | 6 | 19 | 1 | échecs |

## Échecs

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/conseils` — section#debut > figure.media.cns-bande > figcaption.mention-ia « Illustration générée » — avec section#debut > div.conteneur.cns-carte > p.masque-ecran-bas:nth-of-type(2) « Les guides d'AC Toiture et le vocabulaire du couvr » _(768×1024 normal)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/conseils` — section#debut > div.conteneur.cns-carte > p.cns-actions:nth-of-type(3) > a.bouton « Poser votre question » _(320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/contact` — form#diagnostic > p.etapes-nav:nth-of-type(2) > button.bouton:nth-of-type(2) « Continuer » _(320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 1366×768 sansJs, +1)_

### zone tactile sous 44 px (3)

- **zone tactile sous 44 px** — `/contact` — div.conteneur.ct-infos-grille > div.carte-blanche:nth-of-type(1) > p:nth-of-type(1) > a.ct-gros « 01 30 80 98 75 » — 230 × 27 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/contact` — div.conteneur.ct-infos-grille > div.carte-blanche:nth-of-type(1) > p:nth-of-type(2) > a « contact@ac-toiture.fr » — 155 × 21 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/entretien-urgence` — section#debut > div.urg-ouv-texte:nth-of-type(1) > p.urg-numero:nth-of-type(3) > a « 01 30 80 98 75 » — 273 × 32 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (14)

- **section sans visuel** — `/` — section#prix « Des prix repères, avant même le devis Fourchettes  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#methode « Comment se passe un chantier Le même interlocuteur » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/` — section#questions « Les questions qu'on nous pose Le diagnostic est-il » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/conseils` — section#guides « Les guides L'essentiel des articles d'AC Toiture,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/conseils` — section#glossaire « Glossaire de la toiture Les définitions ont été ré » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/conseils` — section#fin « Une question sur votre toit ? Décrivez ce que vous » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « Contact Demandez votre diagnostic gratuit Trois qu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **section sans visuel** — `/contact` — section#coordonnees « Nous joindre 01 30 80 98 75 contact@ac-toiture.fr  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « Contact Demandez votre diagnostic gratuit Devis so » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 320×568 sansJs)_
- **section sans visuel** — `/entretien-urgence` — section#fuite « Votre toit fuit : six réflexes En attendant notre  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/entretien-urgence` — section#tempete « Après une tempête Après un coup de vent, AC Toitur » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/entretien-urgence` — section#calendrier « Le calendrier d'un toit en bonne santé Ce que vous » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/entretien-urgence` — section#fin « Fuite en cours ? Appelez : bâche posée sous 24 à 4 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/services` — section#fin « Un projet, une question ? Diagnostic gratuit sur p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### typographie française (1)

- **typographie française** — `/services` — article#isolation > div.duo-texte > p:nth-of-type(2) > strong « Isolants : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/services` — à 64 ms (différence 49 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/services` — à 88 ms (différence 38 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/entretien-urgence` — écran différent à la même position après rechargement (6.8 %), voir comparaisons/rechargement-entretien-urgence-*.png _(1366×768)_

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
- Journal v1 : 8 étape(s) notée(s), 48 min de travail pour 95 min de budget, 22 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /contact, /entretien-urgence, /services.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2730 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2490 ms depuis le premier octet
- Ouverture /entretien-urgence (1366×768) : 2550 ms depuis le premier octet
- Ouverture /services (1366×768) : 2501 ms depuis le premier octet
- Ouverture / (390×844) : 2705 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2499 ms depuis le premier octet
- Ouverture /entretien-urgence (390×844) : 2487 ms depuis le premier octet
- film de l'ouverture /entretien-urgence 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /services (390×844) : 2504 ms depuis le premier octet
- Bords de l’écran : 335 images d’intro, 25 de voile et 124 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /conseils : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /entretien-urgence : aucune section épinglée ou plein écran.
- Tient dans l'écran /services : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 520, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 113, tâche la plus longue 0 ms
- Fluidité /entretien-urgence 1366×768 (molette) : 0 % d'images lentes sur 285, tâche la plus longue 0 ms
- Fluidité /services 1366×768 (molette) : 0 % d'images lentes sur 332, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1383, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /entretien-urgence 390×844 (doigt) : 0 % d'images lentes sur 1362, tâche la plus longue 0 ms
- Fluidité /services 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /contact 1366×768 : 1 section(s) sur 2 bougent au défilement
- mouvement /entretien-urgence 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /services 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /contact 390×844 : 1 section(s) sur 2 bougent au défilement
- mouvement /entretien-urgence 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /services 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /conseils : 0.19 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.23 s de calcul au chargement (téléphone ralenti).
- Vitesse /entretien-urgence : 0.23 s de calcul au chargement (téléphone ralenti).
- Vitesse /services : 0.25 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/conseils,/contact,/entretien-urgence --seulement=fichiers,mesures
```
