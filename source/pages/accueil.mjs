/* Accueil AC Toiture, direction « Coup de vent ».
   Ordre (v3) : ouverture (six agences) → services → les agences sur la carte → la tempête (moment) → pack entretien
   → chantier en 5 temps → questions → appel. Les prix repères sont passés sur la page Services. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

/* Maison de la tempête : dessinée ici pour être lisible sans JavaScript (état calme).
   Pan de toit en parallélogramme : faîtage (290,200)→(730,200), égout (420,360)→(860,360). */
function maison() {
  const rangs = 8, hauteur = 20, largeur = 22, pente = 130 / 160;
  const mousse = new Set(['2-7', '2-8', '3-6', '3-7', '3-8', '4-7', '5-12', '5-13', '4-13', '6-4']);
  const volent = new Set(['2-8', '3-7', '4-13']);
  let tuiles = '';
  for (let r = 0; r < rangs; r++) {
    const y = 200 + r * hauteur, x0 = 290 + (r * hauteur) * pente, x1 = 730 + (r * hauteur) * pente;
    const n = Math.round((x1 - x0) / largeur);
    for (let i = 0; i < n; i++) {
      const x = x0 + i * largeur, cle = `${r}-${i}`, d = hauteur * pente;
      const teinte = ((r * 7 + i * 13) % 5 === 0) ? 'b' : ((r + i) % 4 === 0 ? 'c' : 'a');
      let type = '';
      if (i === 0) type = 'rive';
      else if (mousse.has(cle)) type = volent.has(cle) ? 'mousse vole' : 'mousse';
      const attr = type ? ` data-t="${type}" data-i="${r * 40 + i}"` : '';
      const forme = `M0 0 H${largeur} L${(largeur + d).toFixed(1)} ${hauteur} Q${(largeur / 2 + d).toFixed(1)} ${hauteur + 5} ${d.toFixed(1)} ${hauteur} Z`;
      const tache = type.includes('mousse') ? `<path class="mousse" d="M${(4 + d * .5).toFixed(1)} ${hauteur - 3} q3 -9 9 -7 q5 -5 9 1 q5 2 2 7 Z"/>` : '';
      tuiles += `<g transform="translate(${x.toFixed(1)} ${y})"><g class="tuile"${attr}><path class="tuile--${teinte}" d="${forme}"/>${tache}</g></g>`;
    }
  }
  let faitage = '';
  for (let i = 0; i < 17; i++) {
    const x = 296 + i * 26;
    faitage += `<g transform="translate(${x} 200)"><path class="faitiere" data-t="faitage" data-i="${i}" d="M0 2 Q13 -14 26 2 Z"/></g>`;
  }
  let liteaux = '';
  for (let r = 0; r <= rangs; r++) {
    const y = 200 + r * hauteur, x0 = 290 + r * hauteur * pente;
    liteaux += `<line x1="${x0.toFixed(1)}" y1="${y}" x2="${(x0 + 440).toFixed(1)}" y2="${y}"/>`;
  }
  return brut(`<svg class="tempete-maison" viewBox="110 80 900 560" preserveAspectRatio="xMidYMax meet" aria-hidden="true" data-visuel>
  <g class="t-soleil-g"><circle class="t-soleil" cx="660" cy="300" r="62"/></g>
  <path class="t-sol" d="M0 600 H1000 V640 H0 Z"/>
  <g class="t-arbre" transform="translate(935 600)"><g class="t-arbre-tige"><path class="t-tronc" d="M-7 0 L-4 -150 L4 -150 L7 0 Z"/><circle class="t-feuillage" cx="0" cy="-185" r="62"/><circle class="t-feuillage t-feuillage--b" cx="-38" cy="-150" r="40"/><circle class="t-feuillage t-feuillage--b" cx="36" cy="-145" r="44"/></g></g>
  <path class="t-mur t-mur--pignon" d="M160 600 V360 L290 200 L420 360 V600 Z"/>
  <path class="t-mur" d="M420 360 H860 V600 H420 Z"/>
  <path class="t-pierres" d="M440 400 H520 M560 430 H660 M700 410 H820 M460 470 H560 M620 500 H740 M780 470 H840 M440 540 H500 M540 560 H640 M690 545 H820 M190 420 H260 M300 450 H390 M200 520 H300 M330 560 H400"/>
  <rect class="t-fenetre" x="240" y="400" width="100" height="74" rx="3"/>
  <rect class="t-fenetre" x="470" y="410" width="90" height="80" rx="3"/>
  <rect class="t-fenetre" x="720" y="410" width="90" height="80" rx="3"/>
  <rect class="t-porte" x="600" y="470" width="70" height="130" rx="3"/>
  <path class="t-ecran" d="M290 200 H730 L860 360 H420 Z"/>
  <g class="t-liteaux">${liteaux}</g>
  <g class="t-tuiles">${tuiles}</g>
  <path class="t-rive" d="M286 196 L418 364" />
  <g class="t-cheminee"><path class="t-brique" d="M612 128 H662 V232 H612 Z"/><path class="t-solin" d="M604 226 H672 L680 240 H600 Z"/></g>
  <g class="t-faitage">${faitage}</g>
  <g class="t-gouttiere-g" transform="translate(868 366)"><g class="t-gouttiere"><path d="M-470 -6 H6 Q10 6 0 10 H-470 Q-476 4 -470 -6 Z"/></g></g>
  <path class="t-descente" d="M858 372 V600 H872 V372 Z"/>
  <path class="t-bache" d="M300 204 H726 L852 356 H424 Z"/>
</svg>`);
}

export default (c) => html`
<section class="ouv ecran" id="debut">
  ${c.media({ nom: 'grok/accueil-ouverture', alt: c.s('accueil.ouv.alt'), cadrage: '64% 50%', cadrageMobile: '46% 50%', priorite: true, classe: 'ouv-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="ouv-ciel" aria-hidden="true" data-effet="ciel" data-audit-ignorer><span class="ouv-nuage"></span><span class="ouv-nuage"></span><span class="ouv-nuage"></span></div>
  <div class="ouv-contenu conteneur">
    <p class="surtitre" data-anime="gsap">${c.t('accueil.ouv.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ouv-ligne">${c.t('accueil.ouv.titre1')}</span> <span class="ouv-ligne">${c.t('accueil.ouv.titre2a')} <span class="ouv-mot">${c.t('accueil.ouv.titre2b')}<svg class="ouv-trait" viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path d="M6 21 C 70 9, 150 7, 294 15" pathLength="1"/></svg></span>.</span></h1>
    <p class="ouv-texte masque-ecran-bas" data-anime="gsap">${c.t('accueil.ouv.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">
      ${c.lien('contact', { ancre: 'diagnostic', classe: 'bouton', texte: c.t('accueil.ouv.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('nos-agences', { classe: 'bouton bouton--clair', texte: c.t('accueil.ouv.agences') })}
    </p>
    <ul class="ouv-reperes masque-ecran-bas" data-anime="gsap">
      ${['r1', 'r2', 'r3'].map((k) => html`<li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"/><path d="M7 12.5l3.2 3.2L17 9"/></svg>${c.t(`accueil.ouv.${k}`)}</li>`)}
    </ul>
  </div>
  <p class="ouv-soleil" data-iris-centre="disque" data-info-cle><span class="ouv-halo" aria-hidden="true"></span><svg class="ouv-rayons" viewBox="-100 -100 200 200" aria-hidden="true">${brut(Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, r1 = i % 2 ? 60 : 58, r2 = i % 2 ? 70 : 78; return `<line x1="${(Math.cos(a) * r1).toFixed(1)}" y1="${(Math.sin(a) * r1).toFixed(1)}" x2="${(Math.cos(a) * r2).toFixed(1)}" y2="${(Math.sin(a) * r2).toFixed(1)}"/>`; }).join(''))}</svg><span class="ouv-soleil-chiffre">${c.t('accueil.ouv.soleilChiffre')}</span><span class="ouv-soleil-texte">${c.t('accueil.ouv.soleilTexte')}</span></p>
</section>

<section class="services-accueil" id="services">
  <div class="conteneur">
    <div class="tete-section">
      <h2 data-anime="lignes">${c.t('accueil.services.titre')}</h2>
      <p data-anime>${c.t('accueil.services.texte')}</p>
    </div>
    <ul class="cartes-services" data-anime="cascade">
      ${c.donnees.services.map((sv) => html`<li class="carte-service" data-survol="incline" data-survol-force="4">
        <a href="${c.url('services', sv.id)}" data-libelle="${c.libelle('services')}">
          ${c.media({ nom: sv.image, alt: '', classe: 'carte-service-media', sizes: '(max-width: 760px) 78vw, (max-width: 900px) 45vw, 160px', ratio: '1 / 1' })}
          <span class="carte-service-texte"><span class="carte-service-nom">${sv.nom}</span><span class="carte-service-court">${sv.court}</span></span>
        </a>
      </li>`)}
    </ul>
    <p class="glisser" data-glisser aria-hidden="true" data-anime>${c.t('commun.glisser')}<svg class="glisser-fleche" viewBox="0 0 24 12"><path d="M1 6h20M16 1l5 5-5 5"/></svg><span class="glisser-piste"><span class="glisser-barre"></span></span></p>
  </div>
</section>

<section class="zone" id="zone">
  <div class="conteneur zone-grille">
    <div class="zone-texte">
      <h2 data-anime="lignes">${c.t('accueil.zone.titre')}</h2>
      <p data-anime>${c.t('accueil.zone.texte')}</p>
      <ul class="zone-liste">
        ${c.donnees.agences.map((a, i) => html`<li><span class="zone-num${a.principale ? ' zone-num--siege' : ''}" aria-hidden="true">${i + 1}</span><strong>${c.lien(a.page, { texte: `${a.ville} (${a.dep})` })}</strong><span>${a.principale ? c.t('agences.principale') : c.t('agences.agence')} · <a href="tel:${a.telLien}">${a.tel}</a></span></li>`)}
      </ul>
      <p>${c.lien('nos-agences', { classe: 'bouton', texte: c.t('accueil.zone.action') })}</p>
    </div>
    <div class="zone-carte" aria-hidden="true" data-visuel>
      <img src="/assets/images/carte-idf.svg" alt="" width="1000" height="805" loading="lazy">
      <ul class="zone-points" data-anime="cascade">
        ${c.donnees.agences.map((a, i) => html`<li class="zone-point${a.principale ? ' zone-point--siege' : ''}" style="--x:${a.x}%;--y:${a.y}%" data-repere>${i + 1}</li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="tempete" id="tempete" data-moment data-scene data-effet="tempete" data-entete-cache aria-labelledby="tempete-titre">
  <div class="tempete-cadre" data-collant>
    <div class="tempete-ciel" aria-hidden="true"><span class="ciel ciel--calme"></span><span class="ciel ciel--orage"></span><span class="ciel ciel--eclaircie"></span></div>
    <svg class="tempete-nuages" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-audit-ignorer>
      <g class="nuages nuages--clairs">${brut([[120, 150, 1], [620, 90, 1.3], [1100, 190, .9], [1500, 120, 1.1]].map(([x, y, e]) => `<g class="nuage" data-x="${x}"><path transform="translate(0 ${y}) scale(${e})" d="M0 40 q10 -38 52 -30 q22 -34 66 -14 q42 -16 58 22 q36 2 30 34 H0 Z"/></g>`).join(''))}</g>
      <g class="nuages nuages--sombres">${brut([[40, 110, 2.2], [520, 60, 2.6], [980, 130, 2.1], [1420, 70, 2.4]].map(([x, y, e]) => `<g class="nuage" data-x="${x}"><path transform="translate(0 ${y}) scale(${e})" d="M0 40 q10 -38 52 -30 q22 -34 66 -14 q42 -16 58 22 q36 2 30 34 H0 Z"/></g>`).join(''))}</g>
    </svg>
    <canvas class="tempete-pluie" aria-hidden="true" data-audit-ignorer></canvas>
    ${maison()}
    <div class="tempete-anemo" role="img" aria-label="${c.s('accueil.tempete.anemoLabel')}">
      <svg viewBox="0 0 200 116" aria-hidden="true">
        <path class="anemo-fond" d="M20 100 A80 80 0 0 1 180 100"/>
        <path class="anemo-jaune" d="M20 100 A80 80 0 0 1 180 100" pathLength="140" stroke-dasharray="30 140" stroke-dashoffset="-70"/>
        <path class="anemo-rouge" d="M20 100 A80 80 0 0 1 180 100" pathLength="140" stroke-dasharray="40 140" stroke-dashoffset="-100"/>
        <g class="anemo-aiguille-g" transform="translate(100 100)"><path class="anemo-aiguille" d="M-4 0 L0 -70 L4 0 Z"/><circle r="8" class="anemo-axe"/></g>
      </svg>
      <p class="anemo-valeur"><output class="anemo-chiffre" aria-hidden="true">0</output><span> km/h</span></p>
    </div>
    <div class="tempete-texte">
      <h2 id="tempete-titre" class="tempete-titre">${c.t('accueil.tempete.titre')}</h2>
      <ol class="tempete-etapes">
        ${[1, 2, 3, 4, 5].map((n) => html`<li class="tempete-etape" data-etape="${n - 1}"><span class="etape-vent">${c.t(`accueil.tempete.e${n}.vent`)}</span><h3>${c.t(`accueil.tempete.e${n}.titre`)}</h3></li>`)}
      </ol>
      <div class="tempete-details">
        ${[1, 2, 3, 4, 5].map((n) => html`<div class="tempete-detail" data-etape="${n - 1}">
          <p><strong class="detail-vent">${c.t(`accueil.tempete.e${n}.vent`)}&nbsp;:</strong> ${c.t(`accueil.tempete.e${n}.texte`)}</p>
          ${n === 5 ? html`<p class="etape-actions"><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('accueil.tempete.appel')} ${c.site.contact.telephone}</a>${c.lien('contact', { ancre: 'diagnostic', params: 'besoin=entretien', classe: 'bouton bouton--contour', texte: c.t('accueil.tempete.verifier') })}</p>` : ''}
        </div>`)}
      </div>
      <p class="tempete-note">${c.t('accueil.tempete.note')}</p>
    </div>
  </div>
</section>

<section class="pack" id="entretien">
  <div class="conteneur pack-grille">
    ${c.media({ nom: 'grok/accueil-pack', alt: c.s('accueil.pack.alt'), classe: 'pack-media', sizes: '(max-width: 760px) 100vw, 40vw', ratio: '4 / 5', attrs: 'data-anime="rideau"' })}
    <div class="pack-texte">
      <p class="surtitre">${c.t('accueil.pack.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.pack.titre')}</h2>
      <p class="pack-chiffre" data-anime><span class="grand-chiffre">${c.t('accueil.pack.chiffre')}</span><span>${c.t('accueil.pack.chiffreTexte')}</span></p>
      <ul class="liste-coche" data-anime="cascade">
        ${[1, 2, 3, 4, 5, 6].map((n) => html`<li>${c.t(`accueil.pack.l${n}`)}</li>`)}
      </ul>
      <p class="pack-pratique">${c.t('accueil.pack.pratique')}</p>
      <p>${c.lien('contact', { ancre: 'diagnostic', params: 'besoin=entretien', classe: 'bouton', texte: c.t('accueil.pack.action') })}</p>
    </div>
  </div>
</section>

<section class="methode" id="methode">
  <div class="conteneur">
    <div class="tete-section">
      <h2 data-anime="lignes">${c.t('accueil.methode.titre')}</h2>
      <p data-anime>${c.t('accueil.methode.texte')}</p>
    </div>
    <div class="methode-faitage" aria-hidden="true" data-visuel>
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" data-fx="trace"><path d="M0 110 L240 40 L480 90 L720 30 L960 80 L1200 20" pathLength="1"/></svg>
    </div>
    <div class="methode-rangee" data-rangee="${c.s('accueil.methode.titre')}">
    <ol class="methode-etapes" data-anime="cascade">
        ${[1, 2, 3, 4, 5].map((n) => html`<li><span class="methode-num" aria-hidden="true">${n}</span><h3>${c.t(`accueil.methode.m${n}.titre`)}</h3><p>${c.t(`accueil.methode.m${n}.texte`)}</p></li>`)}
      </ol>
    </div>
    <p class="glisser" data-glisser aria-hidden="true" data-anime>${c.t('commun.glisser')}<svg class="glisser-fleche" viewBox="0 0 24 12"><path d="M1 6h20M16 1l5 5-5 5"/></svg><span class="glisser-piste"><span class="glisser-barre"></span></span></p>
    <ul class="engagements" data-anime="cascade">
      ${[1, 2, 3, 4].map((n) => html`<li>${c.t(`accueil.methode.g${n}`)}</li>`)}
    </ul>
  </div>
</section>


<section class="questions" id="questions">
  <div class="conteneur questions-grille">
    <div class="questions-tete">
      <h2 data-anime="lignes">${c.t('accueil.questions.titre')}</h2>
      <div class="questions-aide" data-anime>
        <p class="questions-aide-titre">${c.t('accueil.questions.autreTitre')}</p>
        <p>${c.t('accueil.questions.autreTexte')}</p>
        <p class="questions-aide-actions"><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('accueil.questions.appeler')} ${c.site.contact.telephone}</a>${c.lien('contact', { ancre: 'diagnostic', classe: 'bouton bouton--contour', texte: c.t('accueil.questions.ecrire') })}</p>
      </div>
    </div>
    <div class="faq-liste">
      ${c.donnees.faq.map((f) => html`<details class="faq-item"><summary>${f.q}</summary><p>${f.r}</p></details>`)}
    </div>
  </div>
</section>

<section class="appel" id="appel" data-effet="eclaircie">
  ${c.media({ nom: 'grok/accueil-appel', alt: c.s('accueil.appel.alt'), classe: 'appel-media', cadrage: '50% 60%', sizes: '100vw' })}
  <span class="appel-orage" aria-hidden="true"></span>
  <div class="conteneur appel-contenu">
    <div class="appel-carte">
      <h2 data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
      <p>${c.t('accueil.appel.texte')}</p>
      <p class="appel-actions">
        ${c.lien('contact', { ancre: 'diagnostic', classe: 'bouton', texte: c.t('accueil.ouv.action') })}
        <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
      </p>
    </div>
  </div>
</section>
`;
