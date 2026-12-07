/* Services : ouverture « titre puis bandeau » (sommaire des six métiers, photo en bande qui se déroule),
   puis une composition différente par service, et les prix repères (venus de l'accueil en v3). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'services', fichier: 'services', imagePartage: 'grok/services-ouverture-1280.webp' };

export default (c) => {
  const d = c.donnees['services-detail'];
  const alt = (n) => (c.donnees.images[n] || {}).alt || '';
  const r = d.renovation, m = d.materiaux, dm = d.demoussage, et = d.etancheite, is = d.isolation, z = d.zinguerie;
  return html`
<section class="svc-ouv" id="debut">
  <div class="conteneur svc-ouv-tete">
    <p class="surtitre" data-anime>${c.t('pages.services.nav')}</p>
    <h1 data-anime="lignes">${c.t('services.titre')}</h1>
    <div class="svc-ouv-bas">
      <p data-anime>${c.t('services.texte')}</p>
      <p class="svc-ouv-actions" data-anime>${c.lien('contact', { ancre: 'diagnostic', classe: 'bouton', texte: c.t('services.action'), attrs: 'data-action-principale' })}<span class="info-cle" data-info-cle>${c.t('services.info')}</span></p>
    </div>
  </div>
  ${c.media({ nom: 'grok/services-ouverture', alt: c.s('services.alt'), priorite: true, classe: 'svc-ouv-bande', cadrage: '50% 62%', cadrageMobile: '62% 60%', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="10" data-iris-centre' })}
  <nav class="svc-sommaire conteneur" aria-label="${c.s('services.sommaire')}">
    <ul data-anime="cascade">${c.donnees.services.map((sv) => html`<li><a href="#${sv.id}">${sv.nom}</a></li>`)}<li><a href="#prix">${c.t('services.prixLien')}</a></li></ul>
  </nav>
</section>

<section class="svc-renov" id="renovation">
  <div class="conteneur">
    <div class="svc-tete">
      <h2 data-anime="lignes">${r.titre}</h2>
      <p data-anime>${r.texte}</p>
    </div>
    <div class="frise" role="table" aria-label="${c.s('services.frise')}">
      <div class="frise-regle" role="row" aria-hidden="true"><span class="frise-vide"></span><span class="frise-jours">${Array.from({ length: 14 }, (_, i) => html`<span>${i + 1}</span>`)}</span></div>
      ${r.etapes.map((e) => html`<div class="frise-ligne" role="row" data-anime>
        <span class="frise-nom" role="rowheader"><strong>${e.nom}</strong><span>${e.quand} · ${e.detail}</span></span>
        <span class="frise-piste" role="cell"><span class="frise-barre${e.a === 0 ? ' frise-barre--avant' : ''}" style="--de:${e.de};--a:${e.a}"></span></span>
      </div>`)}
    </div>
    <div class="svc-renov-bas">
      ${c.media({ nom: 'grok/service-renovation', alt: alt('grok/service-renovation'), classe: 'svc-renov-media', sizes: '(max-width: 760px) 100vw, 30vw', ratio: '4 / 5', attrs: 'data-fx="parallaxe"' })}
      <div class="carte-blanche">
        <h3>${r.signesTitre}</h3>
        <ul class="liste-coche">${r.signes.map((s) => html`<li>${s}</li>`)}</ul>
      </div>
      <div class="carte-blanche">
        <h3>${c.t('services.budgetTitre')}</h3>
        <dl class="budgets">${r.budget.map(([k, v]) => html`<div><dt>${k}</dt><dd data-prix>${v}</dd></div>`)}</dl>
        <p class="petite-note">${r.budgetNote}</p>
      </div>
    </div>
  </div>
</section>

<section class="svc-materiaux" id="materiaux">
  <div class="conteneur svc-materiaux-grille">
    <div>
      <h2 data-anime="lignes">${m.titre}</h2>
      <p data-anime>${m.texte}</p>
      <div class="materiaux-images">
        ${c.media({ nom: 'grok/texture-ardoise', alt: c.s('services.altArdoise'), classe: 'materiau-media', sizes: '(max-width: 760px) 50vw, 20vw', ratio: '1 / 1', legende: m.colonnes[1] })}
        ${c.media({ nom: 'grok/texture-tuile', alt: c.s('services.altTuile'), classe: 'materiau-media', sizes: '(max-width: 760px) 50vw, 20vw', ratio: '1 / 1', legende: m.colonnes[2] })}
      </div>
    </div>
    <div class="tableau-carte" data-anime>
      <table class="tableau">
        <thead><tr>${m.colonnes.map((col) => html`<th scope="col">${col}</th>`)}</tr></thead>
        <tbody>${m.lignes.map(([k, a, b]) => html`<tr><th scope="row">${k}</th><td>${a}</td><td>${b}</td></tr>`)}</tbody>
      </table>
      <p class="petite-note">${m.note}</p>
    </div>
  </div>
</section>

<section class="svc-demoussage" id="demoussage">
  <div class="conteneur svc-demoussage-grille">
    ${c.media({ nom: 'grok/service-demoussage', alt: alt('grok/service-demoussage'), classe: 'svc-demoussage-media', sizes: '(max-width: 760px) 100vw, 35vw', ratio: '4 / 5', attrs: 'data-anime="rideau"' })}
    <div>
      <h2 data-anime="lignes">${dm.titre}</h2>
      <p data-anime>${dm.texte}</p>
      <h3 class="sous-titre">${c.t('services.passes')}</h3>
      <ol class="passes" data-anime="cascade">${dm.passes.map(([k, v], i) => html`<li><span class="passe-num" aria-hidden="true">${i + 1}</span><strong>${k}</strong><span>${v}</span></li>`)}</ol>
      <p class="frequence">${dm.frequence}</p>
      <ul class="svc-liens">
        <li>${c.lien('entretien-urgence', { ancre: 'pack', classe: 'lien-fleche', texte: dm.lien })}</li>
        ${c.donnees.agences.filter((a) => c.pages[`nettoyage-toiture-${a.id}`]).map((a) => html`<li>${c.lien(`nettoyage-toiture-${a.id}`, { classe: 'lien-fleche', texte: c.t('services.nettoyageLocal', { aVille: a.aVille }) })}</li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="svc-duo" id="etancheite-isolation">
  <div class="conteneur svc-duo-grille">
    <article class="duo-carte" id="etancheite">
      ${c.media({ nom: 'grok/service-etancheite', alt: alt('grok/service-etancheite'), classe: 'duo-media', sizes: '(max-width: 760px) 100vw, 45vw', ratio: '16 / 10' })}
      <div class="duo-texte">
        <h2 data-anime="lignes">${et.titre}</h2>
        <p>${et.texte}</p>
        <ul class="liste-coche">${et.points.map((s) => html`<li>${s}</li>`)}</ul>
        <h3 class="sous-titre">${c.t('services.membranes')}</h3>
        <dl class="paires">${et.membranes.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
      </div>
    </article>
    <article class="duo-carte" id="isolation">
      ${c.media({ nom: 'grok/service-isolation', alt: alt('grok/service-isolation'), classe: 'duo-media', sizes: '(max-width: 760px) 100vw, 45vw', ratio: '16 / 10' })}
      <div class="duo-texte">
        <h2 data-anime="lignes">${is.titre}</h2>
        <p>${is.texte}</p>
        <h3 class="sous-titre">${c.t('services.techniques')}</h3>
        <dl class="paires">${is.techniques.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
        <p><strong>${c.t('services.isolantsTitre')}&nbsp;:</strong> ${is.isolants}</p>
        <p class="petite-note">${is.aides}</p>
      </div>
    </article>
  </div>
</section>

<section class="svc-zinc" id="zinguerie">
  <div class="conteneur svc-zinc-grille">
    <div class="svc-zinc-images">
      ${c.media({ nom: 'grok/service-zinguerie', alt: alt('grok/service-zinguerie'), classe: 'zinc-media', sizes: '(max-width: 760px) 50vw, 22vw', ratio: '4 / 5', attrs: 'data-fx="parallaxe"' })}
      ${c.media({ nom: 'grok/service-gouttieres', alt: alt('grok/service-gouttieres'), classe: 'zinc-media zinc-media--bas', sizes: '(max-width: 760px) 50vw, 22vw', ratio: '4 / 5', attrs: 'data-fx="parallaxe" data-fx-force="14"' })}
    </div>
    <div>
      <h2 data-anime="lignes">${z.titre}</h2>
      <p data-anime>${z.texte}</p>
      <dl class="paires paires--grille">${z.elements.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
      <h3 class="sous-titre" id="gouttieres">${z.gouttTitre}</h3>
      <div class="tableau-carte">
        <table class="tableau">
          <thead><tr>${z.colonnes.map((col) => html`<th scope="col">${col}</th>`)}</tr></thead>
          <tbody>${z.goutt.map(([a, b, p]) => html`<tr><th scope="row">${a}</th><td>${b}</td><td data-prix>${p}</td></tr>`)}</tbody>
        </table>
        <p class="petite-note">${z.gouttNote}</p>
      </div>
    </div>
  </div>
</section>

<section class="prix" id="prix">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <h2 data-anime="lignes">${c.t('services.prix.titre')}</h2>
      <p data-anime>${c.t('services.prix.texte')}</p>
    </div>
    <dl class="prix-grille" data-anime="cascade">
      ${[1, 2, 3, 4].map((n) => html`<div class="prix-item"><dt>${c.t(`services.prix.p${n}.libelle`)}</dt><dd><span class="prix-montant" data-prix>${c.t(`services.prix.p${n}.montant`)}</span><span class="prix-detail">${c.t(`services.prix.p${n}.detail`)}</span></dd></div>`)}
    </dl>
    <p class="prix-note">${c.t('services.prix.note')}</p>
  </div>
</section>

<section class="fin-courte" id="fin">
  <div class="conteneur fin-courte-grille">
    <h2 data-anime="lignes">${c.t('services.finTitre')}</h2>
    <p>${c.t('services.finTexte')}</p>
    <p class="fin-courte-actions">${c.lien('contact', { ancre: 'diagnostic', classe: 'bouton', texte: c.t('services.action') })}<a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
</section>
`;
};
