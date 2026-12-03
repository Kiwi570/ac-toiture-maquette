/* Page 404 : la tuile envolée. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable ecran" id="debut">
  ${c.media({ nom: 'grok/404', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', cadrage: '50% 60%', sizes: '100vw', attrs: 'data-iris-centre' })}
  <div class="conteneur introuvable-carte">
    <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-anime>${c.t('introuvable.texte')}</p>
    <p data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}" data-info-cle>${c.site.contact.telephone}</a></p>
  </div>
</section>
`;
