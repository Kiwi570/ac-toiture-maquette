/* Conseils : ouverture centrée, la recherche du glossaire posée sur une bande photo ; guides dépliables ; glossaire A–Z filtrable. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'conseils', fichier: 'conseils', imagePartage: 'grok/conseils-ouverture-1280.webp' };

const sansAccent = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');

export default (c) => {
  const { glossaire, guides } = c.donnees.conseils;
  const lettres = [...new Set(glossaire.map(([m]) => sansAccent(m[0]).toUpperCase()))];
  return html`
<section class="cns-ouv" id="debut">
  ${c.media({ nom: 'grok/conseils-ouverture', alt: c.s('conseils.alt'), priorite: true, classe: 'cns-bande', cadrage: '58% 50%', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="12"' })}
  <div class="conteneur cns-carte" data-iris-centre>
    <p class="surtitre" data-anime>${c.t('pages.conseils.nav')}</p>
    <h1 data-anime="lignes">${c.t('conseils.titre')}</h1>
    <p class="masque-ecran-bas" data-anime>${c.t('conseils.texte')}</p>
    <p class="cns-actions" data-anime><span class="info-cle" data-info-cle>${c.t('conseils.info', { n: glossaire.length, g: guides.length })}</span>${c.lien('contact', { ancre: 'diagnostic', params: 'besoin=question', classe: 'bouton', texte: c.t('conseils.action'), attrs: 'data-action-principale' })}</p>
    <form class="cns-recherche" role="search" action="#glossaire" data-recherche-glossaire data-anime>
      <label for="q-glossaire">${c.t('conseils.rechercheLabel')}</label>
      <div class="cns-recherche-ligne">
        <input id="q-glossaire" name="q" type="search" autocomplete="off" placeholder="${c.s('conseils.recherchePlaceholder')}">
      </div>
    </form>
  </div>
</section>

<section class="cns-guides" id="guides">
  <div class="conteneur">
    <div class="tete-section">
      <h2 data-anime="lignes">${c.t('conseils.guidesTitre')}</h2>
      <p data-anime>${c.t('conseils.guidesTexte')}</p>
    </div>
    <div class="guides" data-anime="cascade">
      ${guides.map((g) => html`<details class="guide" id="guide-${g.id}">
        <summary><h3>${g.titre}</h3></summary>
        <ul class="liste-coche">${g.points.map((p) => html`<li>${p}</li>`)}</ul>
        <p>${c.lien(g.page, { ancre: g.ancre, classe: 'lien-fleche', texte: g.lien })}</p>
      </details>`)}
    </div>
  </div>
</section>

<section class="cns-glossaire" id="glossaire">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <h2 data-anime="lignes">${c.t('conseils.glossaireTitre')}</h2>
      <p data-anime>${c.t('conseils.glossaireTexte')}</p>
    </div>
    <nav class="lettres" aria-label="${c.s('conseils.lettres')}"><ul>${lettres.map((l) => html`<li><a href="#lettre-${l.toLowerCase()}" data-lettre="${l}">${l}</a></li>`)}</ul></nav>
    <p class="glossaire-compte" role="status" data-glossaire-compte hidden></p>
    <div class="glossaire">
      ${lettres.map((l) => html`<div class="glossaire-groupe" id="lettre-${l.toLowerCase()}" data-groupe="${l}">
        <h3 class="glossaire-lettre">${l}</h3>
        <dl>${glossaire.filter(([m]) => sansAccent(m[0]).toUpperCase() === l).map(([m, d]) => html`<div class="terme" data-terme="${sansAccent(m).toLowerCase()} ${sansAccent(d).toLowerCase()}"><dt>${m}</dt><dd>${d}</dd></div>`)}</dl>
      </div>`)}
    </div>
    <p class="glossaire-aucun" data-glossaire-aucun hidden>${c.t('conseils.aucun')}</p>
  </div>
</section>

<section class="fin-carte" id="fin">
  <div class="conteneur">
    <div class="fin-carte-boite">
      <div>
        <h2 data-anime="lignes">${c.t('conseils.finTitre')}</h2>
        <p>${c.t('conseils.finTexte')}</p>
      </div>
      <p class="fin-carte-actions">${c.lien('contact', { ancre: 'diagnostic', params: 'besoin=question', classe: 'bouton', texte: c.t('conseils.action') })}<a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    </div>
  </div>
</section>
`;
};
