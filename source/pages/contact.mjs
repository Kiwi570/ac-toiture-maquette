/* Contact : le formulaire de diagnostic dès l'ouverture (trois étapes, récapitulatif), coordonnées, délais, points de rendez-vous.
   v3 : les deux chantiers du client en tête des besoins, surface en tranches et photos facultatives. */
import { html } from '../../outils/gabarit.mjs';
import { champPhotos } from '../gabarits/agence.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-maison-1024.webp' };

export default (c) => {
  const t = (k) => c.t(`contact.${k}`);
  return html`
<section class="ct-ouv" id="debut">
  <div class="conteneur ct-grille">
    <div class="ct-formulaire-col">
      <p class="surtitre" data-anime>${c.t('pages.contact.nav')}</p>
      <h1 data-anime="lignes">${t('titre')}</h1>
      <p class="ct-intro masque-ecran-bas" data-anime>${t('texte')}</p>
      <p class="ct-info" data-info-cle data-anime>${t('infoCle')} <a href="tel:${c.site.contact.telephoneLien}" data-action-principale>${c.site.contact.telephone}</a></p>
      <form class="formulaire etapes-form" id="diagnostic" data-formulaire data-etapes action="#" novalidate data-iris-centre>
        <p class="etapes-progres" aria-live="polite" data-etapes-progres hidden>${c.t('contact.etapes', { n: 1 })}</p>
        <fieldset class="etape" data-etape="1">
          <legend>${t('e1')}</legend>
          <p class="champ-titre" id="besoin-titre">${t('besoin')}</p>
          <div class="choix" role="radiogroup" aria-labelledby="besoin-titre">
            ${['renovation', 'entretien', 'reparation', 'urgence', 'zinguerie', 'etancheite', 'isolation', 'question'].map((b, i) => html`<label class="choix-puce"><input type="radio" name="besoin" value="${b}"${i === 0 ? ' checked' : ''}><span>${c.t(`contact.besoins.${b}`)}</span></label>`)}
          </div>
        </fieldset>
        <fieldset class="etape" data-etape="2">
          <legend>${t('e2')}</legend>
          <div class="champs-duo">
            <div class="champ"><label for="f-couverture">${t('couverture')}</label>
              <select id="f-couverture" name="couverture">${['tuile', 'beton', 'ardoise', 'plat', 'inconnu'].map((k) => html`<option value="${k}">${c.t(`contact.couvertures.${k}`)}</option>`)}</select></div>
            <div class="champ"><label for="f-surface">${t('surface')}</label>
              <select id="f-surface" name="surface">${['inconnue', 'petite', 'moyenne', 'grande'].map((k) => html`<option value="${k}">${c.t(`agence.surfaces.${k}`)}</option>`)}</select></div>
          </div>
          <div class="champs-duo">
            <div class="champ"><label for="f-commune">${t('commune')}</label><input id="f-commune" name="commune" autocomplete="address-level2" required data-commune-agence></div>
            <div class="champ"><label for="f-agence">${t('agence')}</label><select id="f-agence" name="agence"><option value="auto">${t('agenceAuto')}</option>${c.donnees.agences.map((a) => html`<option value="${a.id}">${a.ville}</option>`)}</select></div>
          </div>
          <p class="agence-vers" data-agence-vers data-modele="${c.s('contact.agenceVers', { deVille: '{deVille}' })}" aria-live="polite" hidden></p>
          <div class="champ"><label for="f-message">${t('message')}</label><textarea id="f-message" name="message" rows="3"></textarea></div>
          ${champPhotos(c, 'f-photos')}
        </fieldset>
        <fieldset class="etape" data-etape="3">
          <legend>${t('e3')}</legend>
          <div class="champs-duo">
            <div class="champ"><label for="f-nom">${t('nom')}</label><input id="f-nom" name="nom" autocomplete="family-name" required></div>
            <div class="champ"><label for="f-prenom">${t('prenom')}</label><input id="f-prenom" name="prenom" autocomplete="given-name"></div>
          </div>
          <div class="champs-duo">
            <div class="champ"><label for="f-tel">${t('tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel" required></div>
            <div class="champ"><label for="f-email">${t('email')}</label><input id="f-email" name="email" type="email" autocomplete="email"></div>
          </div>
          <p class="mention-donnees">${t('donnees')}</p>
          <button type="submit" class="bouton">${t('envoyer')}</button>
          <p data-message-envoi data-texte="${c.s('contact.envoye')}" role="status" tabindex="-1" hidden></p>
        </fieldset>
        <p class="etapes-nav" data-etapes-nav hidden>
          <button type="button" class="bouton bouton--contour" data-etape-precedente>${t('precedent')}</button>
          <button type="button" class="bouton" data-etape-suivante>${t('suivant')}</button>
        </p>
      </form>
    </div>
    <aside class="ct-cote">
      ${c.media({ nom: 'grok/contact-maison', alt: c.s('contact.alt'), priorite: true, classe: 'ct-media', sizes: '(max-width: 900px) 100vw, 36vw', ratio: '4 / 3' })}
      <div class="ct-recap" data-recap>
        <p class="ct-recap-titre">${t('recap')}</p>
        <dl>
          <div><dt>${t('e1')}</dt><dd data-recap-champ="besoin">${c.t('contact.besoins.renovation')}</dd></div>
          <div><dt>${t('couverture')}</dt><dd data-recap-champ="couverture">${c.t('contact.couvertures.tuile')}</dd></div>
          <div><dt>${t('surface')}</dt><dd data-recap-champ="surface">${c.t('agence.surfaces.inconnue')}</dd></div>
          <div><dt>${c.t('contact.recapPhotos')}</dt><dd data-recap-champ="photos">${t('photosAucune')}</dd></div>
          <div><dt>${t('commune')}</dt><dd data-recap-champ="commune" data-vide="${c.s('contact.recapVide')}">${t('recapVide')}</dd></div>
          <div><dt>${t('agence')}</dt><dd data-recap-champ="agence">${t('agenceAuto')}</dd></div>
        </dl>
      </div>
      <p class="ct-urgence"><a href="tel:${c.site.contact.telephoneLien}">${t('info')}</a></p>
    </aside>
  </div>
</section>

<section class="ct-infos" id="coordonnees">
  <div class="conteneur ct-infos-grille">
    <div class="carte-blanche">
      <h2>${t('coordTitre')}</h2>
      <p><a class="ct-gros" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
      <p><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
      <p>${c.site.contact.adresse}</p>
      <p class="petite-note">${t('horaires')}</p>
    </div>
    <div class="carte-blanche">
      <h2>${t('delaisTitre')}</h2>
      <ul class="liste-coche">${c.donnees.contactDelais.map((s) => html`<li>${s}</li>`)}</ul>
    </div>
    <div class="carte-blanche ct-zone">
      <h2>${t('zoneTitre')}</h2>
      <ul class="zone-liste">
        ${c.donnees.agences.map((a, i) => html`<li><span class="zone-num${a.principale ? ' zone-num--siege' : ''}" aria-hidden="true">${i + 1}</span><strong>${c.lien(a.page, { texte: `${a.ville} (${a.dep})` })}</strong><span><a href="tel:${a.telLien}">${a.tel}</a></span></li>`)}
      </ul>
      <p>${c.lien('nos-agences', { classe: 'lien-fleche', texte: c.t('accueil.zone.action') })}</p>
    </div>
  </div>
</section>
`;
};
