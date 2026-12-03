/* Entretien et urgence : ouverture scindée sur fond nuit, numéro d'urgence en très grand, averse sur la photo. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'entretien-urgence', fichier: 'entretien-urgence', imagePartage: 'grok/urgence-ouverture-1280.webp' };

export default (c) => {
  const u = c.donnees.urgence, alt = (n) => (c.donnees.images[n] || {}).alt || '';
  return html`
<section class="urg-ouv ecran" id="debut">
  <div class="urg-ouv-texte">
    <p class="surtitre" data-anime>${c.t('pages.entretien-urgence.nav')}</p>
    <h1 data-anime="lignes">${c.t('urgence.titre')}</h1>
    <p class="urg-ouv-intro masque-ecran-bas" data-anime>${c.t('urgence.texte')}</p>
    <p class="urg-numero" data-anime><a href="tel:${c.site.contact.telephoneLien}" data-action-principale aria-label="${c.s('urgence.appeler')} ${c.site.contact.telephone}">${c.site.contact.telephone}</a></p>
    <p class="urg-info" data-info-cle data-anime>${c.t('urgence.info')}</p>
    <p class="urg-message masque-ecran-bas" data-anime>${c.t('urgence.message')}</p>
  </div>
  <div class="urg-ouv-image" data-iris-centre>
    ${c.media({ nom: 'grok/urgence-ouverture', alt: c.s('urgence.alt'), priorite: true, classe: 'urg-media', cadrage: '62% 50%', sizes: '(max-width: 760px) 100vw, 55vw' })}
    <canvas class="urg-pluie" aria-hidden="true" data-effet="averse" data-audit-ignorer></canvas>
  </div>
</section>

<section class="urg-fuite" id="fuite">
  <div class="conteneur">
    <div class="tete-section">
      <h2 data-anime="lignes">${c.t('urgence.fuiteTitre')}</h2>
      <p data-anime>${c.t('urgence.fuiteTexte')}</p>
    </div>
    <ol class="reflexes" data-anime="cascade">
      ${u.reflexes.map(([k, v], i) => html`<li class="${i === 0 || i === 5 ? 'reflexe--non' : ''}"><span class="reflexe-num" aria-hidden="true">${i + 1}</span><h3>${k}</h3><p>${v}</p></li>`)}
    </ol>
  </div>
</section>

<section class="urg-tempete" id="tempete">
  <div class="conteneur urg-tempete-grille">
    <div>
      <h2 data-anime="lignes">${c.t('urgence.tempeteTitre')}</h2>
      <p data-anime>${c.t('urgence.tempeteTexte')}</p>
      <h3 class="sous-titre">${c.t('urgence.vigilanceTitre')}</h3>
      <dl class="paires">${u.vigilance.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
    </div>
    <div class="assurance" data-anime>
      <div class="assurance-col assurance-col--oui"><h3>${c.t('urgence.couvertTitre')}</h3><ul>${u.assurance.couvert.map((s) => html`<li>${s}</li>`)}</ul></div>
      <div class="assurance-col assurance-col--non"><h3>${c.t('urgence.pasCouvertTitre')}</h3><ul>${u.assurance.pasCouvert.map((s) => html`<li>${s}</li>`)}</ul></div>
      <p class="assurance-conseil">${u.assurance.conseil}</p>
    </div>
  </div>
</section>

<section class="urg-pack" id="pack">
  <div class="conteneur">
    <div class="urg-pack-tete">
      <div>
        <p class="surtitre">${c.t('urgence.packSurtitre')}</p>
        <h2 data-anime="lignes">${c.t('urgence.packTitre')}</h2>
        <p data-anime>${c.t('urgence.packTexte')}</p>
      </div>
      ${c.media({ nom: 'grok/entretien-gouttiere', alt: alt('grok/entretien-gouttiere'), classe: 'urg-pack-media', sizes: '(max-width: 760px) 100vw, 30vw', ratio: '4 / 3', attrs: 'data-fx="zoom"' })}
    </div>
    <h3 class="sous-titre">${c.t('urgence.packContenu')}</h3>
    <ul class="pack-cases" data-anime="cascade">${u.pack.contenu.map(([k, v]) => html`<li><strong>${k}</strong><span>${v}</span></li>`)}</ul>
    <h3 class="sous-titre">${c.t('urgence.packDeroule')}</h3>
    <ol class="deroule" data-anime="cascade">${u.pack.deroule.map(([k, v]) => html`<li><strong>${k}</strong><span>${v}</span></li>`)}</ol>
    <div class="urg-pack-bas">
      <div class="carte-blanche">
        <h3>${c.t('urgence.packConditions')}</h3>
        <ul class="liste-coche">${u.pack.conditions.map((s) => html`<li>${s}</li>`)}</ul>
      </div>
      <div class="urg-pack-action">
        <p>${c.t('urgence.packPrix')}</p>
        <p>${c.lien('contact', { ancre: 'diagnostic', params: 'besoin=entretien', classe: 'bouton', texte: c.t('urgence.packAction') })}</p>
      </div>
    </div>
  </div>
</section>

<section class="urg-calendrier" id="calendrier">
  <div class="conteneur">
    <div class="tete-section">
      <h2 data-anime="lignes">${c.t('urgence.calendrierTitre')}</h2>
      <p data-anime>${c.t('urgence.calendrierTexte')}</p>
    </div>
    <ol class="saisons" data-anime="cascade">
      ${u.calendrier.map(([k, v], i) => html`<li class="saison saison--${i}"><span class="saison-pictogramme" aria-hidden="true"></span><h3>${k}</h3><p>${v}</p></li>`)}
    </ol>
  </div>
</section>

<section class="fin-urgence" id="fin">
  <div class="conteneur fin-urgence-grille">
    <h2 data-anime="lignes">${c.t('urgence.finTitre')}</h2>
    <p>${c.t('urgence.finTexte')}</p>
    <p><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a></p>
  </div>
</section>
`;
};
