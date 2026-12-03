# Rapport d’audit

Projet : `ac-toiture-maquette` · 03/12/2026 15:41:46 · 5 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **16 échec(s)**
- Passe : `20261203-143636-rapide` · version ?v=1
- Échecs : **16**
- À regarder : **16**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (12), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (3), souris immobile (2), vitesse (1), captures (1)

## Échecs

### image de partage (5)

- **image de partage** — `conseils.html` — fichier introuvable : /assets/partage/conseils-fr.jpg
- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `entretien-urgence.html` — fichier introuvable : /assets/partage/entretien-urgence-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `services.html` — fichier introuvable : /assets/partage/services-fr.jpg

### texte sous 12 px (1)

- **texte sous 12 px** — `/` — section#debut > p.ouv-soleil > span.ouv-soleil-texte:nth-of-type(2) « bâche posée en urgence » — 11.2 px _(844×390 normal)_

### texte coupé (1)

- **texte coupé** — `/` — div.tempete-texte:nth-of-type(3) > div.tempete-details > div.tempete-detail:nth-of-type(2) > p « 70 à 80 km/h : Mousse, âge, anciennes réparations  » — coupé par section#tempete > div.tempete-cadre « 0 km/h Ce que le vent fait à un toit 0 km/h Un jou » _(320×568 sansJs)_

### textes qui se chevauchent (9)

- **textes qui se chevauchent** — `/` — li.carte-service:nth-of-type(1) > a > figure.media.carte-service-media > figcaption.mention-ia « Illustration générée » — avec div.tempete-texte:nth-of-type(3) > ol.tempete-etapes > li.tempete-etape:nth-of-type(4) > h3 « La rive et le faîtage s'envolent » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — li.carte-service:nth-of-type(1) > a > span.carte-service-texte > span.carte-service-nom:nth-of-type(1) « Rénovation de toiture » — avec div.tempete-texte:nth-of-type(3) > ol.tempete-etapes > li.tempete-etape:nth-of-type(4) > h3 « La rive et le faîtage s'envolent » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — li.carte-service:nth-of-type(1) > a > span.carte-service-texte > span.carte-service-court:nth-of-type(2) « Dépose, écran sous-toiture, lattage, couverture ne » — avec div.tempete-texte:nth-of-type(3) > ol.tempete-etapes > li.tempete-etape:nth-of-type(5) > span.etape-vent « 48 h plus tard » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — li.carte-service:nth-of-type(1) > a > span.carte-service-texte > span.carte-service-court:nth-of-type(2) « Dépose, écran sous-toiture, lattage, couverture ne » — avec div.tempete-texte:nth-of-type(3) > ol.tempete-etapes > li.tempete-etape:nth-of-type(5) > h3 « L'éclaircie » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — li.carte-service:nth-of-type(1) > a > span.carte-service-texte > span.carte-service-court:nth-of-type(2) « Dépose, écran sous-toiture, lattage, couverture ne » — avec div.tempete-details > div.tempete-detail:nth-of-type(1) > p > strong.detail-vent « 0 km/h : » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — li.carte-service:nth-of-type(1) > a > span.carte-service-texte > span.carte-service-court:nth-of-type(2) « Dépose, écran sous-toiture, lattage, couverture ne » — avec div.tempete-texte:nth-of-type(3) > div.tempete-details > div.tempete-detail:nth-of-type(1) > p « 0 km/h : La mousse retient l'eau, quelques tuiles  » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — li.carte-service:nth-of-type(2) > a > span.carte-service-texte > span.carte-service-court:nth-of-type(2) « Brossage, anti-mousse et hydrofuge, sans haute pre » — avec div.tempete-texte:nth-of-type(3) > div.tempete-details > div.tempete-detail:nth-of-type(1) > p « 0 km/h : La mousse retient l'eau, quelques tuiles  » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.tempete-cadre > div.tempete-anemo:nth-of-type(2) > p.anemo-valeur > output.anemo-chiffre « 0 » — avec div.tempete-texte:nth-of-type(3) > div.tempete-details > div.tempete-detail:nth-of-type(3) > p « 100 km/h : Encombrées de feuilles, gouttières et c » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.tempete-cadre > div.tempete-anemo:nth-of-type(2) > p.anemo-valeur > span « km/h » — avec div.tempete-texte:nth-of-type(3) > div.tempete-details > div.tempete-detail:nth-of-type(3) > p « 100 km/h : Encombrées de feuilles, gouttières et c » _(320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (9)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.carte-service:nth-of-type(1) > a > figure.media.carte-service-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.carte-service:nth-of-type(2) > a > figure.media.carte-service-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.carte-service:nth-of-type(3) > a > figure.media.carte-service-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.carte-service:nth-of-type(4) > a > figure.media.carte-service-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.carte-service:nth-of-type(5) > a > figure.media.carte-service-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.carte-service:nth-of-type(6) > a > figure.media.carte-service-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#entretien > div.conteneur.pack-grille > figure.media.pack-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.appel-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (3)

- **section sans visuel** — `/` — section#prix « Des prix repères, avant même le devis Fourchettes  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/` — section#questions « Les questions qu'on nous pose Le diagnostic est-il » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/` — section#methode « Comment se passe un chantier Le même interlocuteur » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### typographie française (1)

- **typographie française** — `/` — div.tempete-details > div.tempete-detail.en-cours:nth-of-type(5) > p:nth-of-type(1) > strong.detail-vent « 48 h plus tard : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/services` — à 83 ms (différence 49 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/services` — à 78 ms (différence 38 %) (films/retour-avant-390.png) _(390×844 retour avant)_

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
- Journal v1 : 5 étape(s) notée(s), 31 min de travail pour 60 min de budget, 10 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2716 ms depuis le premier octet
- Ouverture / (390×844) : 2725 ms depuis le premier octet
- Bords de l’écran : 55 images d’intro, 5 de voile et 22 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 537, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1402, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- Vitesse / : 0.39 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures
```
