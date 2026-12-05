/* Nos agences : l'outil d'abord. La carte reste en place à côté de la recherche de commune et des six fiches. */
import { html } from '../../outils/gabarit.mjs';
import { carteAgences } from '../gabarits/carte-agences.mjs';

export const page = { cle: 'nos-agences', fichier: 'nos-agences', imagePartage: 'grok/accueil-appel-1280.webp' };

export default (c) => {
  const A = c.donnees.agences, t = (k, p) => c.t(`agences.${k}`, p);
  return html`
<section class="ag-ouv" id="debut">
  <div class="conteneur ag-grille">
    <div class="ag-colonne">
      <div class="ag-tete">
        <p class="surtitre" data-anime>${t('surtitre')}</p>
        <h1 data-anime="lignes">${t('titre')}</h1>
        <p class="ag-intro" data-anime>${t('texte')}</p>
        <form class="ag-recherche" role="search" action="#agences" data-trouver-agence data-anime autocomplete="off">
          <label for="ag-commune">${t('rechercheLabel')}</label>
          <div class="ag-champ">
            <input id="ag-commune" name="commune" type="search" placeholder="${c.s('agences.recherchePlaceholder')}" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="ag-suggestions" aria-describedby="ag-aide">
            <ul class="ag-suggestions" id="ag-suggestions" role="listbox" hidden></ul>
          </div>
          <p class="ag-aide" id="ag-aide">${t('rechercheAide')}</p>
        </form>
        <div class="ag-resultat" data-resultat aria-live="polite" hidden>
          <p class="ag-resultat-titre">${t('resultatTitre')}</p>
          <p class="ag-resultat-agence"><strong data-r-ville></strong> <span data-r-distance></span></p>
          <p class="ag-resultat-actions"><a class="bouton" data-r-devis href="${c.url('contact', 'diagnostic')}">${t('devisAgence')}</a><a class="ag-resultat-tel" data-r-tel href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
          <p class="ag-introuvable" data-r-introuvable hidden>${t('introuvable')}</p>
        </div>
        <p class="ag-actions" data-anime>${c.lien('contact', { ancre: 'diagnostic', classe: 'bouton', texte: t('action'), attrs: 'data-action-principale' })}<a class="lien-fleche" href="#agences">${t('voir')}</a></p>
        <p class="ag-info" data-info-cle data-anime>${t('info')}</p>
      </div>
      <div class="ag-liste" id="agences">
        ${A.map((a) => html`<article class="ag-fiche${a.principale ? ' ag-fiche--principale' : ''}" id="fiche-${a.id}" data-fiche="${a.id}">
          <p class="ag-badge">${a.principale ? t('principale') : t('agence')} · ${a.depNom} (${a.dep})</p>
          <h2>${c.lien(a.page, { texte: a.ville })}</h2>
          <p class="ag-adresse">${a.adresse}, ${a.cp} ${a.ville}</p>
          <p class="ag-tel"><span>${t('ligne')}</span> <a href="tel:${a.telLien}">${a.tel}</a></p>
          <p class="ag-fiche-actions">
            ${c.lien('contact', { ancre: 'diagnostic', params: `agence=${a.id}`, classe: 'bouton bouton--petit', texte: t('devisAgence') })}
            ${c.lien(a.page, { classe: 'lien-fleche', texte: t('pageAgence') })}
            <a class="lien-fleche" href="${a.itineraire}" target="_blank" rel="noopener">${t('itineraire')}</a>
          </p>
        </article>`)}
      </div>
    </div>
    <div class="ag-colonne-carte">
      <div class="ag-carte-collee" data-iris-centre data-effet="trouver">${carteAgences(c, { classe: 'ag-carte--cadre' })}</div>
    </div>
  </div>
</section>

<section class="ag-urgence" id="urgence">
  <div class="conteneur ag-urgence-grille">
    <div>
      <h2 data-anime="lignes">${t('urgenceTitre')}</h2>
      <p>${t('urgenceTexte')}</p>
    </div>
    <p class="ag-urgence-actions"><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a>${c.lien('entretien-urgence', { ancre: 'fuite', classe: 'lien-fleche lien-fleche--clair', texte: t('urgenceLien') })}</p>
  </div>
</section>

<section class="fin-courte" id="fin">
  <div class="conteneur fin-courte-grille">
    <h2 data-anime="lignes">${t('hesiterTitre')}</h2>
    <p>${t('hesiterTexte')}</p>
    <p class="fin-courte-actions">${c.lien('contact', { ancre: 'diagnostic', classe: 'bouton', texte: t('action') })}</p>
  </div>
</section>
`;
};
