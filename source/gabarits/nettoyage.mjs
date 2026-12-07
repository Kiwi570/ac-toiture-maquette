/* Page « Nettoyage de toiture à <ville> » (v3) : une offre × une agence, pour la recherche locale et les annonces.
   Modèle des douze pages prévues (réfection et nettoyage pour chacune des six agences) ; seule celle de Clamart existe dans la maquette.
   Tout le contenu vient du site actuel (pack entretien 2026, page démoussage) ; la ville et la ligne viennent de donnees/agences.json.
   Ouverture plein cadre (v4) : le toit à nettoyer couvre l'écran ; la mousse part au défilement, ou au doigt et à la souris,
   et les quatre passes du nettoyage (données du site actuel) s'allument l'une après l'autre dans la légende. */
import { html, brut } from '../../outils/gabarit.mjs';
import { formDevis, preuves } from './agence.mjs';

/* Pan de toit vu de face, en plein écran : rangées de tuiles, mousse et lichens sur un tiers d'entre elles.
   Chaque tache porte son ordre de passage (data-o) : par bandes, de haut en bas, comme un couvreur qui brosse le toit,
   ce qui se voit aussi bien sur un écran large que sur un téléphone en portrait (le dessin est recadré au centre). */
function toit() {
  const rangs = 11, cols = 15, l = 64, h = 52, W = 940, H = 580;
  let tuiles = '';
  const taches = [];
  for (let r = 0; r < rangs; r++) {
    for (let i = 0; i < cols; i++) {
      const x = 10 + i * l + (r % 2 ? l / 2 : 0) - l / 2, y = 20 + r * h;
      const teinte = ((r * 5 + i * 7) % 4 === 0) ? 'b' : ((r + i) % 3 === 0 ? 'c' : 'a');
      tuiles += `<path class="nt-tuile nt-tuile--${teinte}" d="M${x} ${y} h${l - 4} q4 ${h * .55} -2 ${h + 8} h${-(l - 8)} q-6 ${-h * .45} 0 ${-(h + 8)} Z"/>`;
      tuiles += `<path class="nt-reflet" d="M${x + 10} ${y + 8} q4 ${h * .4} 0 ${h * .8}"/>`;
      const graine = (r * 31 + i * 17) % 11;
      if (graine < 7) {
        const cx = x + 14 + (graine * 7) % 30, cy = y + 16 + (graine * 5) % 24, e = 0.8 + (graine % 3) * 0.25;
        taches.push({ r, x: cx, html: `<path class="nt-mousse" d="M${cx} ${cy} q${6 * e} ${-14 * e} ${16 * e} ${-8 * e} q${10 * e} ${-6 * e} ${16 * e} ${4 * e} q${8 * e} ${4 * e} ${2 * e} ${12 * e} q${-12 * e} ${8 * e} ${-26 * e} ${2 * e} Z"/><circle class="nt-lichen" cx="${cx + 26 * e}" cy="${cy + 14 * e}" r="${3 + e * 2}"/>` });
      }
    }
  }
  const bande = (t) => Math.floor(t.r / 2);
  taches.sort((a, b) => bande(a) - bande(b) || (bande(a) % 2 ? b.x - a.x : a.x - b.x));
  const mousse = taches.map((t, k) => `<g class="nt-tache" data-o="${k}">${t.html}</g>`).join('');
  return brut(`<svg class="nt-toit" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="nt-eclat" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="nt-lustre" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".14"/></linearGradient></defs>
  <rect class="nt-fond" width="${W}" height="${H}"/>
  <g class="nt-tuiles">${tuiles}</g>
  <rect class="nt-crasse" width="${W}" height="${H}"/>
  <g class="nt-mousses">${mousse}</g>
  <rect class="nt-lustre" width="${W}" height="${H}" fill="url(#nt-lustre)"/>
  <rect class="nt-eclat" x="-320" y="0" width="260" height="${H}" fill="url(#nt-eclat)"/>
  <g class="nt-brosse"><rect x="-38" y="-14" width="76" height="22" rx="6"/><path d="M-32 8 v14 M-20 8 v14 M-8 8 v14 M4 8 v14 M16 8 v14 M28 8 v14"/><rect x="-6" y="-56" width="12" height="44" rx="5"/></g>
</svg>`);
}

export function pageNettoyage(id) {
  const page = { cle: `nettoyage-toiture-${id}`, fichier: `nettoyage-toiture-${id}`, agence: id };
  const rendu = (c) => {
    const a = c.donnees.agences.find((x) => x.id === id), d = c.donnees['services-detail'].demoussage;
    const p = { ville: a.ville, deVille: a.deVille, dep: `${a.depNom} (${a.dep})`, n: a.nbCommunes };
    const t = (k) => c.t(`nettoyage.${k}`, p);
    const alt = (n) => (c.donnees.images[n] || {}).alt || '';
    return html`
<section class="nt-ouv" id="debut">
  <div class="nt-scene" data-effet="brossage" data-iris-centre data-visuel>${toit()}</div>
  <div class="conteneur nt-ouv-grille">
    <div class="nt-carte">
      <p class="surtitre" data-anime>${t('surtitre')}</p>
      <h1 data-anime="lignes">${c.t(`pages.nettoyage-toiture-${id}.accroche`)}</h1>
      <p class="nt-intro" data-anime>${t('intro')}</p>
      <p class="agp-ligne" data-anime data-info-cle><span>${t('ligne')}</span><a href="tel:${a.telLien}">${a.tel}</a></p>
      <p class="agp-actions" data-anime><a class="bouton" href="#devis" data-action-principale>${t('action')}</a>${c.lien(a.page, { classe: 'lien-fleche', texte: c.t('nettoyage.finAgence', p) })}</p>
    </div>
    <div class="nt-legende" data-legende>
      <p class="nt-legende-titre">${t('passesTitre')}</p>
      <ol class="nt-legende-liste">
        ${d.passes.map(([nom], i) => html`<li data-passe="${i}"${i === 0 ? ' class="en-cours"' : ''}><span class="nt-num" aria-hidden="true">${i + 1}</span><span>${nom}</span></li>`)}
      </ol>
      <p class="nt-passe-detail" data-passe-detail data-textes="${d.passes.map(([, texte]) => texte).join('|')}">${d.passes[0][1]}</p>
      <p class="nt-consigne">${t('brosse')}</p>
    </div>
  </div>
</section>

<section class="nt-pourquoi-section" id="pourquoi">
  <div class="conteneur nt-pourquoi">
    <p class="pack-chiffre" data-anime><span class="grand-chiffre">${t('pourquoiChiffre')}</span><span>${t('pourquoiChiffreTexte')}</span></p>
    <div>
      <h2 data-anime="lignes">${t('pourquoiTitre')}</h2>
      <p data-anime>${d.texte} ${t('passesTexte')}</p>
      <p>${t('frequence')}</p>
      <p class="petite-note">${t('refection')} ${c.lien('services', { ancre: 'renovation', classe: 'lien-fleche', texte: t('refectionLien') })}</p>
    </div>
  </div>
</section>

<section class="nt-pack" id="pack">
  <div class="conteneur pack-grille">
    ${c.media({ nom: 'grok/accueil-pack', alt: alt('grok/accueil-pack') || c.s('accueil.pack.alt'), classe: 'pack-media', sizes: '(max-width: 760px) 100vw, 40vw', ratio: '4 / 5', attrs: 'data-anime="rideau"' })}
    <div class="pack-texte">
      <h2 data-anime="lignes">${t('inclusTitre')}</h2>
      <ul class="liste-coche" data-anime="cascade">
        ${[1, 2, 3, 4, 5, 6].map((n) => html`<li>${c.t(`accueil.pack.l${n}`)}</li>`)}
      </ul>
      <h3>${t('pratiqueTitre')}</h3>
      <ul class="nt-pratique">${c.donnees.nettoyagePratique.map((s) => html`<li>${s}</li>`)}</ul>
      <p><a class="bouton" href="#devis" data-choisir="entretien">${t('action')}</a></p>
    </div>
  </div>
</section>

${preuves(c, a, { titre: c.t('agence.preuvesTitre', p) })}

<section class="agp-devis" id="devis">
  <div class="conteneur agp-devis-grille">
    ${formDevis(c, a, { titre: t('devisTitre'), besoin: 'entretien' })}
    <aside class="agp-appel">
      <p>${c.t('agence.ouAppeler')}</p>
      <p><a class="agp-appel-tel" href="tel:${a.telLien}">${a.tel}</a></p>
      <p class="agp-appel-urgence">${c.t('agence.urgence')}</p>
    </aside>
  </div>
</section>

<section class="agp-communes" id="communes">
  <div class="conteneur">
    <div class="tete-section">
      <h2 data-anime="lignes">${t('communesTitre')}</h2>
      <p>${t('communesTexte')}</p>
    </div>
    <ul class="agp-communes-liste">${a.communes.map(([n, , km]) => html`<li><span>${n}</span><span class="agp-km">${c.t('agence.km', { d: String(km).replace('.', ',') })}</span></li>`)}</ul>
  </div>
</section>

<section class="fin-courte" id="fin">
  <div class="conteneur fin-courte-grille">
    <h2 data-anime="lignes">${t('finTitre')}</h2>
    <p>${t('finTexte')}</p>
    <p class="fin-courte-actions">${c.lien(a.page, { classe: 'bouton', texte: t('finAgence') })}<a class="bouton bouton--contour" href="tel:${a.telLien}">${a.tel}</a></p>
  </div>
</section>
`;
  };
  return { page, rendu };
}
