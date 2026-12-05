/* Page d'une agence : ouverture scindée (ligne directe, devis) avec la carte qui zoome sur l'agence,
   les deux chantiers que le client veut développer (réfection, nettoyage), un devis envoyé à l'agence,
   les communes dont elle est la plus proche, puis les autres métiers et les autres agences. */
import { html } from '../../outils/gabarit.mjs';
import { carteAgences } from './carte-agences.mjs';

export function pageAgence(id) {
  const page = { cle: `agence-${id}`, fichier: `agence-${id}` };
  const images = { 'les-clayes': 'service-renovation', versailles: 'service-zinguerie', clamart: 'service-gouttieres', paray: 'service-etancheite', 'saint-maur': 'entretien-gouttiere', montevrain: 'service-demoussage' };
  page.imagePartage = `grok/${images[id]}-1168.webp`;
  const rendu = (c) => {
    const A = c.donnees.agences, a = A.find((x) => x.id === id), o = c.donnees.agenceOffres;
    const p = { ville: a.ville, deVille: a.deVille, dep: `${a.depNom} (${a.dep})`, n: a.nbCommunes };
    const t = (k) => c.t(`agence.${k}`, p);
    const alt = (n) => (c.donnees.images[n] || {}).alt || '';
    return html`
<section class="agp-ouv" id="debut">
  <div class="conteneur agp-grille">
    <div class="agp-texte">
      <p class="surtitre" data-anime>${a.principale ? t('surtitreP') : t('surtitre')}</p>
      <h1 data-anime="lignes">${c.t(`pages.agence-${id}.accroche`)}</h1>
      <p class="agp-intro" data-anime>${t('intro')}</p>
      <p class="agp-ligne" data-anime data-info-cle><span>${t('ligne')}</span><a href="tel:${a.telLien}">${a.tel}</a></p>
      <p class="agp-actions" data-anime><a class="bouton" href="#devis" data-action-principale>${t('devis')}</a><a class="lien-fleche" href="${a.itineraire}" target="_blank" rel="noopener">${c.t('agences.itineraire')}</a></p>
      <p class="agp-adresse" data-anime><span>${t('adresse')}</span> ${a.adresse}, ${a.cp} ${a.ville}</p>
    </div>
    <div class="agp-carte" data-iris-centre data-effet="zoom-carte">${carteAgences(c, { actif: id, classe: 'ag-carte--zoom', zoom: true })}</div>
  </div>
</section>

<section class="agp-offres" id="offres">
  <div class="conteneur">
    <div class="tete-section">
      <h2 data-anime="lignes">${t('offresTitre')}</h2>
      <p data-anime>${t('offresTexte')}</p>
    </div>
    <div class="agp-offres-grille">
      <article class="agp-offre">
        ${c.media({ nom: 'grok/service-renovation', alt: alt('grok/service-renovation'), classe: 'agp-offre-media', sizes: '(max-width: 760px) 100vw, 45vw', ratio: '16 / 10' })}
        <div class="agp-offre-texte">
          <h3>${t('refTitre')}</h3>
          <ul class="liste-coche">${o.refPoints.map((s) => html`<li>${s}</li>`)}</ul>
          <p><a class="bouton" href="#devis" data-choisir="renovation">${t('refAction')}</a></p>
        </div>
      </article>
      <article class="agp-offre">
        ${c.media({ nom: 'grok/accueil-pack', alt: alt('grok/accueil-pack'), classe: 'agp-offre-media', sizes: '(max-width: 760px) 100vw, 45vw', ratio: '16 / 10' })}
        <div class="agp-offre-texte">
          <h3>${t('netTitre')}</h3>
          <ul class="liste-coche">${o.netPoints.map((s) => html`<li>${s}</li>`)}</ul>
          <p><a class="bouton" href="#devis" data-choisir="entretien">${t('netAction')}</a></p>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="agp-devis" id="devis">
  <div class="conteneur agp-devis-grille">
    <form class="formulaire" data-formulaire action="#" novalidate>
      <h2>${t('devisTitre')}</h2>
      <p class="agp-devis-texte">${t('devisTexte')}</p>
      <input type="hidden" name="agence" value="${id}">
      <p class="champ-titre" id="besoin-${id}">${t('besoin')}</p>
      <div class="choix" role="radiogroup" aria-labelledby="besoin-${id}">
        ${['renovation', 'entretien', 'reparation', 'urgence'].map((b, i) => html`<label class="choix-puce"><input type="radio" name="besoin" value="${b}"${i === 0 ? ' checked' : ''}><span>${c.t(`agence.besoins.${b}`)}</span></label>`)}
      </div>
      <div class="champs-duo">
        <div class="champ"><label for="d-commune">${t('commune')}</label><input id="d-commune" name="commune" autocomplete="address-level2" required></div>
        <div class="champ"><label for="d-surface">${t('surface')}</label><select id="d-surface" name="surface">${['inconnue', 'petite', 'moyenne', 'grande'].map((k) => html`<option value="${k}">${c.t(`agence.surfaces.${k}`)}</option>`)}</select></div>
      </div>
      <div class="champs-duo">
        <div class="champ"><label for="d-nom">${t('nom')}</label><input id="d-nom" name="nom" autocomplete="family-name" required></div>
        <div class="champ"><label for="d-tel">${t('tel')}</label><input id="d-tel" name="tel" type="tel" autocomplete="tel" required></div>
      </div>
      <p class="mention-donnees">${c.t('contact.donnees')}</p>
      <button type="submit" class="bouton">${t('envoyer')}</button>
      <p data-message-envoi data-texte="${c.s('agence.envoye', p)}" role="status" tabindex="-1" hidden></p>
    </form>
    <aside class="agp-appel">
      <p>${t('ouAppeler')}</p>
      <p><a class="agp-appel-tel" href="tel:${a.telLien}">${a.tel}</a></p>
      <p class="agp-appel-urgence">${t('urgence')}</p>
    </aside>
  </div>
</section>

<section class="agp-communes" id="communes">
  <div class="conteneur">
    <div class="tete-section">
      <h2 data-anime="lignes">${t('communesTitre')}</h2>
      <p>${t('communesTexte')}</p>
    </div>
    <ul class="agp-communes-liste">${a.communes.map(([n, cp, d]) => html`<li><span>${n}</span><span class="agp-km">${c.t('agence.km', { d: String(d).replace('.', ',') })}</span></li>`)}</ul>
    <p class="petite-note">${t('communesNote')}</p>
  </div>
</section>

<section class="agp-suite" id="suite">
  <div class="conteneur agp-suite-grille">
    <div class="carte-blanche">
      <h2>${t('metiersTitre')}</h2>
      <ul class="agp-liens">
        ${o.metiers.map(([ancre, nom]) => html`<li>${c.lien('services', { ancre, classe: 'lien-fleche', texte: nom })}</li>`)}
        <li>${c.lien('entretien-urgence', { ancre: 'fuite', classe: 'lien-fleche', texte: t('urgenceLien') })}</li>
      </ul>
    </div>
    <div class="carte-blanche">
      <h2>${t('autresTitre')}</h2>
      <ul class="agp-liens">
        ${a.autres.map(([bid, d]) => { const b = A.find((x) => x.id === bid); return html`<li>${c.lien(b.page, { classe: 'lien-fleche', texte: b.ville })} <span class="agp-km">${c.t('agence.km', { d: String(d) })}</span></li>`; })}
      </ul>
    </div>
  </div>
</section>
`;
  };
  return { page, rendu };
}
