/* Gabarit commun : head, en-tête, menu, pied de page, barre fixe du téléphone, voile.
   Les conventions data-* sont celles que lisent le socle JavaScript et l'audit (voir le README). */
import { html, brut } from '../../outils/gabarit.mjs';

/* Ligne à appeler sur la page : celle de l'agence sur ses pages (page.agence), sinon l'agence principale.
   Le client veut compter les appels par agence : chaque page d'agence n'affiche que sa propre ligne. */
export const agenceDe = (c) => (c.page.agence ? (c.donnees.agences || []).find((a) => a.id === c.page.agence) : null);
const ligne = (c) => { const a = agenceDe(c); return a ? { tel: a.tel, telLien: a.telLien } : { tel: c.site.contact.telephone, telLien: c.site.contact.telephoneLien }; };

/* Bouton d'action de l'en-tête et de la barre du téléphone : sur une page d'agence, le devis de cette agence (même page). */
function action(c) {
  const a = c.site.actionEntete;
  if (agenceDe(c) && c.page.devis !== false) return html`<a class="bouton" href="#devis">${c.t('commun.actionAgence')}</a>`;
  return a ? html`<a class="bouton" href="${c.url(a.page, a.ancre || '')}" data-libelle="${c.libelle(a.page)}">${c.t('commun.actionEntete')}</a>` : '';
}

/* Données structurées propres à une agence (son adresse, sa ligne, ses communes), en plus de celles de l'entreprise. */
function structureAgence(c) {
  const a = agenceDe(c), s = c.donnees.structure;
  if (!a || !s) return '';
  const d = (s.department || []).find((x) => x.url.endsWith('/' + a.page));
  if (!d) return '';
  const o = { '@context': 'https://schema.org', ...d, areaServed: a.communes.map(([n]) => ({ '@type': 'City', name: n })), parentOrganization: { '@type': 'RoofingContractor', name: s.name, url: s.url } };
  return JSON.stringify(o).replace(/</g, '\\u003c');
}

const navigation = (c) => c.site.navigation.filter((cle) => c.pages[cle] && (c.pages[cle].langues || c.langues).includes(c.l));

function tete(c) {
  const p = c.page, cle = p.cle;
  const titre = c.s(`pages.${cle}.titre`), description = c.s(`pages.${cle}.description`);
  const ici = c.abs(c.url(cle));
  const imagePartage = c.abs(`/assets/partage/${p.partage === false ? 'accueil' : cle}-${c.l}.jpg`);
  const autres = c.alternatives(cle);
  const structure = c.donnees.structure ? JSON.stringify(c.donnees.structure).replace(/</g, '\\u003c') : '';
  return html`<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titre}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${ici}">
${autres.length > 1 ? autres.map((a) => html`<link rel="alternate" hreflang="${a.l}" href="${c.abs(a.url)}">\n`) : ''}${autres.length > 1 ? html`<link rel="alternate" hreflang="x-default" href="${c.abs(c.alternatives(cle)[0].url)}">` : ''}
<style>${brut(c.critique.css)}</style>
<script>${brut(c.critique.js)}</script>
${(c.site.polices || []).map((f) => html`<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>\n`)}<link rel="stylesheet" href="${c.asset('css/socle.css')}">
<link rel="stylesheet" href="${c.asset('css/site.css')}">
<link rel="modulepreload" href="${c.asset('js/site.js')}">
<link rel="modulepreload" href="${c.asset('js/socle/index.js')}">
<script src="/assets/vendor/gsap.min.js" defer></script>
<script src="/assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="/assets/vendor/SplitText.min.js" defer></script>
<script type="module" src="${c.asset('js/site.js')}"></script>
<meta name="theme-color" content="${c.site.couleurs.theme || c.site.couleurs.fond}">
<link rel="icon" href="/assets/images/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${c.site.nom}">
<meta property="og:locale" content="${c.l === 'fr' ? 'fr_FR' : c.l === 'en' ? 'en_GB' : c.l}">
<meta property="og:title" content="${titre}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${ici}">
<meta property="og:image" content="${imagePartage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${c.s(`pages.${p.partage === false ? 'accueil' : cle}.partageAlt`)}">
<meta name="twitter:card" content="summary_large_image">
${structure ? html`<script type="application/ld+json">${brut(structure)}</script>` : ''}
${structureAgence(c) ? html`<script type="application/ld+json">${brut(structureAgence(c))}</script>` : ''}
</head>`;
}

/* Sous-menu « Nos agences » (v5) : au survol ou au clavier sur ordinateur, un panneau sous l'en-tête avec la carte
   et les six agences (ville, département, ligne directe). Il est placé dans l'en-tête, après la rangée et hors de la
   navigation (qui ne doit montrer que ses liens) ; le clavier y entre depuis « Nos agences » : assets/js/site.js, sousMenu(). */
function sousAgences(c) {
  const A = c.donnees.agences;
  return html`<div class="sous-agences" id="sous-agences" data-sous-panneau>
  <div class="sous-agences-grille">
    <div class="sous-agences-carte" aria-hidden="true">
      <div class="sous-carte-plan"><img src="/assets/images/carte-idf.svg" alt="" width="1000" height="805" loading="lazy"></div>
      ${A.map((a, i) => html`<span class="sous-pin${a.principale ? ' sous-pin--siege' : ''}" style="--px:${a.x};--py:${a.y};--i:${i}" data-pin-sous="${a.id}">${i + 1}</span>`)}
    </div>
    <div class="sous-agences-corps">
      <p class="sous-agences-titre">${c.t('commun.sousAgencesTitre')} <span>${c.t('commun.sousAgencesTexte')}</span></p>
      <ul class="sous-agences-liste">
        ${A.map((a, i) => html`<li style="--i:${i}"><a href="${c.url(a.page)}" data-libelle="${c.libelle(a.page)}" data-agence-sous="${a.id}"${c.page.cle === a.page ? brut(' aria-current="page"') : ''}>
          <span class="sous-num${a.principale ? ' sous-num--siege' : ''}" aria-hidden="true">${i + 1}</span>
          <span class="sous-ville">${a.ville} <span class="sous-dep">(${a.dep})</span></span>
          <span class="sous-info">${a.principale ? c.t('agences.principale') : c.t('agences.ligne')} · ${a.tel}</span>
        </a></li>`)}
      </ul>
      <p class="sous-agences-pied">${c.lien('nos-agences', { classe: 'lien-fleche', texte: c.t('commun.sousAgencesTrouver') })}</p>
    </div>
  </div>
</div>`;
}

function entete(c) {
  const autreLangue = c.alternatives(c.page.cle).filter((a) => a.l !== c.l);
  return html`<header data-entete>
  <div class="entete-rangee">
    <a class="entete-logo" href="${c.url('accueil')}" aria-label="${c.site.nom}" data-libelle="${c.libelle('accueil')}"${c.page.cle === 'accueil' ? brut(' aria-current="page"') : ''}>
      <img src="/assets/images/logo-entete.png" alt="" width="300" height="207"><span class="visuellement-cache">${c.site.nom}</span>
    </a>
    <nav data-nav aria-label="${c.s('commun.navigation')}">
      <ul>${navigation(c).filter((k) => k !== 'accueil').map((k) => (k === 'nos-agences' && (c.donnees.agences || []).length
        ? html`<li class="nav-agences" data-sous-menu>${c.lien(k, { attrs: 'aria-haspopup="true" aria-expanded="false" aria-controls="sous-agences"' })}</li>`
        : html`<li>${c.lien(k)}</li>`))}</ul>
    </nav>
    <div class="entete-actions">
      ${autreLangue.map((a) => html`<a class="entete-langue" href="${a.url}" hreflang="${a.l}" lang="${a.l}" data-langue="${a.l}" aria-label="${c.s('commun.langueAutre')}">${a.l}</a>`)}
      ${action(c)}
      <button type="button" data-menu-bouton aria-controls="menu" aria-expanded="false" data-libelle-ouvrir="${c.s('commun.menu')}" data-libelle-fermer="${c.s('commun.fermer')}"><span data-libelle-bouton>${c.t('commun.menu')}</span></button>
      <a class="menu-sansjs" href="#menu" data-menu-lien>${c.t('commun.menu')}</a>
    </div>
  </div>
  ${navigation(c).includes('nos-agences') && (c.donnees.agences || []).length ? sousAgences(c) : ''}
</header>
<script>/* Avant le premier affichage : rangées de la navigation (même règle que ajusterNav dans assets/js/socle/entete.js)
   et hauteur réelle de l'en-tête, pour que rien ne saute quand le JavaScript du site prend la main. */
(function () {
  var h = document.documentElement, u = document.querySelector('[data-nav] ul'), e = document.querySelector('[data-entete]');
  if (u) {
    var deborde = function () { return u.scrollWidth > u.clientWidth + 1; }, c = deborde();
    if (c && window.matchMedia('(min-width: 900px)').matches) {
      h.classList.add('nav-deux-rangees'); c = deborde();
      if (c) { h.classList.add('nav-deux-lignes'); var a = u.querySelector('a'); c = !a || u.getBoundingClientRect().height > a.getBoundingClientRect().height * 2.5; }
      if (c) h.classList.remove('nav-deux-rangees', 'nav-deux-lignes');
    }
    if (c) h.classList.add('nav-compacte');
  }
  if (e) h.style.setProperty('--entete-h', Math.round(e.getBoundingClientRect().height) + 'px');
})();</script>
<span id="menu-ferme" aria-hidden="true"></span>
<div id="menu" data-menu role="dialog" aria-modal="true" aria-label="${c.s('commun.menu')}">
  <p class="menu-sansjs-fermer"><a href="#menu-ferme">${c.t('commun.fermer')}</a></p>
  <ul>${navigation(c).map((k, i) => html`<li style="--i:${i}">${c.lien(k, { classe: 'menu-lien' })}${k === 'nos-agences' && (c.donnees.agences || []).length
    ? html`<ul class="menu-agences" aria-label="${c.s('commun.menuAgences')}">${c.donnees.agences.map((a) => html`<li>${c.lien(a.page, { texte: a.ville })}</li>`)}</ul>`
    : ''}</li>`)}</ul>
  <p><a class="bouton" href="tel:${ligne(c).telLien}">${c.t('commun.appeler')} ${ligne(c).tel}</a></p>
  ${autreLangue.map((a) => html`<p><a class="entete-langue" href="${a.url}" hreflang="${a.l}" lang="${a.l}" data-langue="${a.l}">${c.s('commun.langueAutre')}</a></p>`)}
</div>`;
}

function pied(c) {
  const services = c.donnees.services || [];
  return html`<footer class="pied" id="pied">
  <div class="conteneur pied-grille">
    <div class="pied-marque">
      <img src="/assets/images/logo-entete-clair.png" alt="${c.site.nom}" width="300" height="207" loading="lazy">
      <p>${c.t('commun.piedSignature')}</p>
      <p>${c.t('commun.piedUrgence')}. ${c.t('commun.piedDevis')}.</p>
      ${agenceDe(c)
        ? html`<p><strong>${c.t('commun.piedAgence', { deVille: agenceDe(c).deVille })}</strong><br>${agenceDe(c).adresse}, ${agenceDe(c).cp} ${agenceDe(c).ville}<br><a href="tel:${agenceDe(c).telLien}">${agenceDe(c).tel}</a><br><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>`
        : html`<p><strong>${c.t('commun.piedSiege')}</strong><br>${c.site.contact.adresse}<br><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a><br><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>`}
    </div>
    <nav aria-label="${c.s('commun.sommaire')}">
      <p class="pied-titre">${c.t('commun.sommaire')}</p>
      <ul>${navigation(c).map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    <div>
      <p class="pied-titre">${c.t('commun.piedServices')}</p>
      <ul>${services.map((sv) => html`<li>${c.lien('services', { ancre: sv.id, texte: sv.nom })}</li>`)}</ul>
    </div>
    <div>
      <p class="pied-titre">${c.t('commun.piedAgences')}</p>
      <ul class="pied-agences">${(c.donnees.agences || []).map((a) => html`<li>${c.lien(a.page, { texte: a.ville })}<a href="tel:${a.telLien}">${a.tel}</a></li>${c.pages[`nettoyage-toiture-${a.id}`] ? html`<li class="pied-sous">${c.lien(`nettoyage-toiture-${a.id}`, { texte: c.t('commun.piedNettoyage', { aVille: a.aVille }) })}</li>` : ''}`)}</ul>
    </div>
  </div>
  <div class="conteneur pied-bas">
    <p>${c.t('commun.mentions')}</p>
    <p>${c.t('commun.maquette')}</p>
    <p>© ${c.site.nom} · SIRET 984 740 555 00011</p>
  </div>
</footer>`;
}

function barre(c) {
  return html`<div data-barre-fixe>
  <a class="bouton bouton--contour" href="tel:${ligne(c).telLien}">${c.t('commun.appeler')}</a>
  ${action(c)}
</div>`;
}

/* Voile : sa forme (glisse, iris, vague, rideau) vient de donnees/site.json (formeVoile) ; voir assets/js/socle/voile.js. */
const FORMES_VOILE = ['glisse', 'iris', 'vague', 'rideau'];
function voile(c) {
  const forme = FORMES_VOILE.includes(c.site.formeVoile) ? c.site.formeVoile : 'glisse';
  const vagues = forme === 'vague'
    ? html`<svg class="voile-vague voile-vague--haut" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C 240 20 480 20 720 70 S 1200 130 1440 40 V 120 H 0 Z"/></svg><svg class="voile-vague voile-vague--bas" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 C 240 100 480 100 720 50 S 1200 -10 1440 80 V 0 H 0 Z"/></svg>`
    : '';
  return html`<div data-voile data-forme="${forme}" aria-hidden="true">${vagues}<div class="voile-contenu"><img src="/assets/images/logo-blanc.png" alt="" width="300" height="207"><span data-voile-libelle>${c.libelle(c.page.cle)}</span></div></div>`;
}

export function page(c, contenu) {
  return html`<!doctype html>
<html lang="${c.l}" data-v="${c.v}"${c.site.curseur ? brut(' data-curseur') : ''}>
${tete(c)}
<body id="haut">
${voile(c)}
<div class="ouverture-panneau" data-ouverture aria-hidden="true">
  <svg class="intro-toit" viewBox="0 0 600 300" aria-hidden="true"><path class="intro-toit-trait" d="M20 170 L128 22 L292 248 L520 92 L580 152" pathLength="1"/></svg>
  <span class="intro-soleil" data-ouverture-objet></span>
  <p class="ouverture-nom">${c.site.nom}</p>
  <p class="ouverture-ligne">${c.t('commun.introLigne')}</p>
</div>
<a class="evitement" href="#contenu">${c.t('commun.evitement')}</a>
${entete(c)}
<main id="contenu" tabindex="-1"${c.page.sansAction ? brut(' data-sans-action') : ''}${c.page.sansEffet ? brut(' data-sans-effet') : ''}>
${contenu}
</main>
${pied(c)}
${barre(c)}
</body>
</html>`;
}
