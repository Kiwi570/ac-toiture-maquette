/* AC Toiture : effets propres au client.
   - intro : le toit rouge du logo se trace, le soleil se lève puis glisse jusqu'au disque de l'ouverture ;
   - tempete (le moment de l'accueil) : le défilement fait monter le vent, le toit cède point par point, puis l'éclaircie ;
   - eclaircie : le ciel du grand appel se dégage à l'arrivée ;
   - brossage (v3, page nettoyage) : la mousse quitte le toit au défilement, ou sous le doigt et la souris ;
   - photos (v3) : photos facultatives des formulaires, en vignettes, 5 au plus (rien n'est envoyé). */
import { demarrer, boucle, versObjet } from './socle/index.js?v=8';

const gsap = window.gsap;
const borne = (x) => Math.max(0, Math.min(1, x));
const interp = (pts, x) => {
  for (let i = 1; i < pts.length; i++) {
    if (x <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return y0 + (y1 - y0) * borne((x - x0) / (x1 - x0)); }
  }
  return pts[pts.length - 1][1];
};

/* Le moment : la tempête. Tout se calcule à partir de la progression p (0 → 1) : retour arrière, rechargement
   au milieu et lien profond retrouvent le même état. Une boucle (à l'écran seulement) lisse p et fait battre les tuiles. */
function tempete() {
  const s = document.querySelector('.tempete');
  if (!s || !window.ScrollTrigger) return;
  const cadre = s.querySelector('.tempete-cadre');
  const q = (sel) => [...s.querySelectorAll(sel)];
  const mousses = q('[data-t~="mousse"]:not([data-t~="vole"])'), volent = q('[data-t~="vole"]');
  const bords = [...q('[data-t="rive"]').reverse(), ...q('[data-t="faitage"]')];
  const gout = s.querySelector('.t-gouttiere'), arbre = s.querySelector('.t-arbre-tige');
  const bache = s.querySelector('.t-bache'), soleil = s.querySelector('.t-soleil-g');
  const orage = s.querySelector('.ciel--orage'), eclaircie = s.querySelector('.ciel--eclaircie');
  const fenetres = q('.t-fenetre'), aiguille = s.querySelector('.anemo-aiguille'), chiffre = s.querySelector('.anemo-chiffre');
  const etapes = q('.tempete-etape'), details = q('.tempete-detail');
  const canvas = s.querySelector('.tempete-pluie'), ctx = canvas.getContext('2d');
  const nuages = q('.nuage').map((el, i) => ({ el, x: +el.dataset.x, v: 10 + (i % 4) * 4 }));
  const sombres = s.querySelector('.nuages--sombres'), clairs = s.querySelector('.nuages--clairs');
  let derive = 0;
  const VENT = [[0, 0], [0.1, 0], [0.24, 76], [0.38, 80], [0.45, 100], [0.58, 104], [0.65, 120], [0.8, 124], [0.86, 12], [0.9, 0], [1, 0]];
  let p = 0, pl = 0, etape = -1, valeur = -1, allume = null, w = 0, h = 0, dpr = 1;
  const gouttes = Array.from({ length: 260 }, () => ({ x: Math.random(), y: Math.random(), v: 0.6 + Math.random() * 0.8, l: 0.5 + Math.random() }));
  const feuilles = Array.from({ length: 14 }, (_, i) => ({ x: Math.random(), y: 0.3 + Math.random() * 0.6, v: 0.5 + Math.random(), r: Math.random() * 6, c: i % 3 }));

  const mesurer = () => {
    dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 761 ? 1 : 1.25);
    w = cadre.clientWidth; h = cadre.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  };
  mesurer();
  window.addEventListener('resize', mesurer);

  const ecrire = (el, t) => { el.style.transform = t; };
  function rendre(pp, t, dt) {
    const v = interp(VENT, pp), force = v / 120;
    const repare = borne((pp - 0.9) / 0.06), d = Math.min(pp, 0.8), k = 1 - repare;
    /* Mousse et vieilles tuiles : elles se soulèvent et battent dès 70 km/h. */
    const leve = borne((d - 0.2) / 0.12) * k;
    mousses.forEach((el, i) => ecrire(el, `rotate(${(-leve * (10 + 7 * Math.sin(t * 17 + i * 1.7)) * Math.min(1, force + 0.2)).toFixed(2)}deg)`));
    volent.forEach((el, i) => {
      const f = borne((d - 0.3 - i * 0.02) / 0.1) * k;
      ecrire(el, `translate(${(620 * f).toFixed(1)}px, ${(-200 * f + 120 * f * f).toFixed(1)}px) rotate(${(430 * f - leve * 12).toFixed(1)}deg)`);
      el.style.opacity = (1 - borne((f - 0.75) / 0.25)).toFixed(3);
    });
    /* Gouttière : le bout gauche se décroche autour de 100 km/h. */
    const g = borne((d - 0.44) / 0.1) * k;
    ecrire(gout, `rotate(${(-21 * g + Math.sin(t * 13) * 2.5 * g * force).toFixed(2)}deg)`);
    /* Rive puis faîtage : les tuiles partent une à une vers 120 km/h. */
    bords.forEach((el, i) => {
      const f = borne((d - 0.62 - i * 0.0055) / 0.07) * k;
      const sens = i % 2 ? 1 : -1;
      ecrire(el, `translate(${(560 * f + 40 * f * i % 90).toFixed(1)}px, ${(-240 * f + 170 * f * f).toFixed(1)}px) rotate(${(sens * 480 * f).toFixed(1)}deg)`);
      el.style.opacity = (1 - borne((f - 0.7) / 0.3)).toFixed(3);
    });
    /* Bâche posée 48 h plus tard, puis retirée quand le toit est refait. */
    const bOn = borne((pp - 0.82) / 0.04), bOff = borne((pp - 0.93) / 0.04);
    bache.style.opacity = (bOn * (1 - bOff)).toFixed(3);
    ecrire(bache, `scaleY(${Math.max(0.001, bOn).toFixed(3)})`);
    /* Ciel, fenêtres, soleil du logo. */
    const o = borne((pp - 0.12) / 0.2) * (1 - borne((pp - 0.84) / 0.08));
    orage.style.opacity = o.toFixed(3);
    sombres.style.opacity = o.toFixed(3);
    clairs.style.opacity = (1 - o).toFixed(3);
    derive += dt * (1 + v * 0.9);
    nuages.forEach((n) => ecrire(n.el, `translateX(${(((n.x + derive * n.v * 0.6) % 1800) - 220).toFixed(1)}px)`));
    eclaircie.style.opacity = borne((pp - 0.86) / 0.1).toFixed(3);
    const nuit = o > 0.5;
    if (nuit !== allume) { allume = nuit; fenetres.forEach((f) => f.classList.toggle('allumee', nuit)); }
    ecrire(soleil, `translateY(${(-200 * borne((pp - 0.86) / 0.12)).toFixed(1)}px)`);
    ecrire(arbre, `rotate(${(force * 11 + Math.sin(t * (1.6 + force * 4)) * (0.8 + force * 3)).toFixed(2)}deg)`);
    /* Anémomètre. */
    ecrire(aiguille, `rotate(${(-90 + 180 * Math.min(v, 140) / 140).toFixed(1)}deg)`);
    const vr = Math.round(v);
    if (vr !== valeur) { valeur = vr; chiffre.textContent = String(vr); }
    /* Étape en cours. */
    const e = Math.min(4, Math.floor(pp * 5 + 0.0001));
    if (e !== etape) {
      etape = e;
      etapes.forEach((el, i) => el.classList.toggle('en-cours', i === e));
      details.forEach((el, i) => el.classList.toggle('en-cours', i === e));
    }
    /* Pluie et feuilles. */
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const pluie = borne((pp - 0.14) / 0.12) * (1 - borne((pp - 0.8) / 0.06));
    if (pluie > 0.01) {
      const n = Math.round(gouttes.length * pluie * (w < 761 ? 0.55 : 1)), dx = 0.15 + force * 0.9;
      ctx.strokeStyle = 'rgba(214, 226, 236, 0.55)'; ctx.lineWidth = 1.2; ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const gt = gouttes[i];
        gt.y += dt * gt.v * 1.6; gt.x += dt * gt.v * dx * 1.6 * (h / w);
        if (gt.y > 1) { gt.y -= 1; gt.x = Math.random(); }
        if (gt.x > 1) gt.x -= 1;
        const x = gt.x * w, y = gt.y * h, len = 14 + gt.l * 16;
        ctx.moveTo(x, y); ctx.lineTo(x - dx * len * 0.6, y - len);
      }
      ctx.stroke();
    }
    if (force > 0.35 && pp < 0.84) {
      const nf = Math.round(feuilles.length * borne((force - 0.35) / 0.5));
      for (let i = 0; i < nf; i++) {
        const f = feuilles[i];
        f.x += dt * f.v * force * 0.55; f.r += dt * 6;
        if (f.x > 1.05) { f.x = -0.05; f.y = 0.25 + Math.random() * 0.6; }
        const x = f.x * w, y = f.y * h + Math.sin(f.r) * 12;
        ctx.save(); ctx.translate(x, y); ctx.rotate(f.r);
        ctx.fillStyle = ['#6f8a4a', '#a9783c', '#8aa35a'][f.c];
        ctx.beginPath(); ctx.ellipse(0, 0, 7, 3.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    }
  }

  window.ScrollTrigger.create({
    trigger: s, start: 'top top', end: 'bottom bottom',
    onUpdate: (self) => { p = self.progress; },
    onRefresh: (self) => { p = self.progress; pl = p; mesurer(); rendre(p, 0, 0); },
  });
  boucle(cadre, (dt, t) => {
    pl += (p - pl) * Math.min(1, dt * 9);
    if (Math.abs(p - pl) < 0.0005) pl = p;
    rendre(pl, t, dt);
  });
  rendre(0, 0, 0);
}

/* Grand appel : la couche d'orage se dissipe à mesure que la section entre à l'écran. */
function eclaircie() {
  const s = document.querySelector('.appel');
  if (!s || !gsap || !window.ScrollTrigger) return;
  gsap.fromTo(s.querySelector('.appel-orage'), { opacity: 0.62 }, { opacity: 0.12, ease: 'none', scrollTrigger: { trigger: s, start: 'top 85%', end: 'center 55%', scrub: true } });
}

/* Ouverture de la page Entretien et urgence : une averse sur la photo, qui s'arrête à mesure qu'on descend. */
function averse() {
  const canvas = document.querySelector('.urg-pluie');
  if (!canvas) return;
  const ctx = canvas.getContext('2d'), boite = canvas.parentElement;
  const gouttes = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), v: 0.7 + Math.random() * 0.7, l: 0.5 + Math.random() }));
  let w = 0, h = 0, dpr = 1, force = 1;
  const mesurer = () => { dpr = Math.min(window.devicePixelRatio || 1, 1.25); w = boite.clientWidth; h = boite.clientHeight; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); };
  mesurer(); window.addEventListener('resize', mesurer);
  if (window.ScrollTrigger) window.ScrollTrigger.create({ trigger: boite, start: 'top top', end: 'bottom top', onUpdate: (st) => { force = 1 - st.progress; }, onRefresh: (st) => { force = 1 - st.progress; } });
  boucle(boite, (dt) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    const n = Math.round(gouttes.length * (0.25 + 0.75 * force) * (w < 500 ? 0.6 : 1));
    ctx.strokeStyle = 'rgba(220, 230, 240, 0.5)'; ctx.lineWidth = 1.1; ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const g = gouttes[i];
      g.y += dt * g.v * 1.3; g.x += dt * g.v * 0.25;
      if (g.y > 1) { g.y -= 1; g.x = Math.random(); } if (g.x > 1) g.x -= 1;
      const x = g.x * w, y = g.y * h, len = 12 + g.l * 14;
      ctx.moveTo(x, y); ctx.lineTo(x - len * 0.2, y - len);
    }
    ctx.stroke();
  });
}

/* Glossaire : recherche sans accents, majuscules ni pluriels ; le terme cherché reste dans l'adresse (?q=). */
function glossaire() {
  const champ = document.getElementById('q-glossaire');
  if (!champ) return;
  const form = champ.closest('form'), termes = [...document.querySelectorAll('.terme')], groupes = [...document.querySelectorAll('.glossaire-groupe')];
  const compte = document.querySelector('[data-glossaire-compte]'), aucun = document.querySelector('[data-glossaire-aucun]');
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const racine = (m) => m.replace(/(aux|eaux|s|x)$/, '');
  const filtrer = (q, maj = true) => {
    const mots = norm(q).split(/\s+/).filter(Boolean).map(racine);
    let n = 0;
    termes.forEach((t) => { const ok = mots.every((m) => t.dataset.terme.includes(m)); t.hidden = !ok; if (ok) n++; });
    groupes.forEach((g) => { g.hidden = !g.querySelector('.terme:not([hidden])'); });
    document.querySelectorAll('[data-lettre]').forEach((a) => a.classList.toggle('vide', !!document.getElementById(`lettre-${a.dataset.lettre.toLowerCase()}`)?.hidden));
    compte.hidden = !mots.length; compte.textContent = mots.length ? `${n} mot${n > 1 ? 's' : ''} affiché${n > 1 ? 's' : ''}` : '';
    aucun.hidden = n > 0;
    if (maj) { const u = new URL(location.href); if (q.trim()) u.searchParams.set('q', q.trim()); else u.searchParams.delete('q'); history.replaceState(history.state, '', u); }
    window.ScrollTrigger && window.ScrollTrigger.refresh();
  };
  let minuterie = 0;
  champ.addEventListener('input', () => { clearTimeout(minuterie); minuterie = setTimeout(() => filtrer(champ.value), 120); });
  form.addEventListener('submit', (e) => { e.preventDefault(); filtrer(champ.value); document.getElementById('glossaire').scrollIntoView({ behavior: 'instant' }); });
  const q = new URLSearchParams(location.search).get('q');
  if (q) { champ.value = q; filtrer(q, false); }
}

/* Formulaire de diagnostic en trois étapes : une étape à la fois, hauteur animée, récapitulatif en direct. */
function etapes() {
  const f = document.querySelector('[data-etapes]');
  if (!f) return;
  const blocs = [...f.querySelectorAll('.etape')], nav = f.querySelector('[data-etapes-nav]'), progres = f.querySelector('[data-etapes-progres]');
  const suiv = f.querySelector('[data-etape-suivante]'), prec = f.querySelector('[data-etape-precedente]');
  const modele = progres.textContent;
  let i = 0;
  const montrer = (n, focus) => {
    const h0 = f.offsetHeight;
    i = n;
    blocs.forEach((b, k) => { b.hidden = k !== n; });
    nav.hidden = false; progres.hidden = false;
    progres.textContent = modele.replace(/\d/, String(n + 1));
    prec.hidden = n === 0; suiv.hidden = n === blocs.length - 1;
    if (gsap) gsap.fromTo(f, { height: h0 }, { height: f.scrollHeight, duration: 0.35, ease: 'power2.out', clearProps: 'height', onComplete: () => window.ScrollTrigger && window.ScrollTrigger.refresh() });
    if (focus) { const c = blocs[n].querySelector('input:not([type=radio]), select, textarea, input:checked'); c && c.focus({ preventScroll: false }); }
  };
  const valide = () => {
    let premier = null;
    blocs[i].querySelectorAll('[required]').forEach((c) => {
      const vide = !c.value.trim();
      c.toggleAttribute('aria-invalid', vide);
      let p = document.getElementById('erreur-' + c.id);
      if (vide && !p) { p = document.createElement('p'); p.id = 'erreur-' + c.id; p.className = 'champ-erreur'; p.setAttribute('aria-live', 'polite'); c.closest('.champ').appendChild(p); c.setAttribute('aria-describedby', p.id); }
      if (p) p.textContent = vide ? 'Ce champ est à remplir.' : '';
      if (vide && !premier) premier = c;
    });
    if (premier) premier.focus();
    return !premier;
  };
  suiv.addEventListener('click', () => { if (valide()) montrer(i + 1, true); });
  prec.addEventListener('click', () => montrer(i - 1, true));
  /* Récapitulatif. */
  const recap = (nom) => {
    const dd = document.querySelector(`[data-recap-champ="${nom}"]`); if (!dd) return;
    const c = f.querySelector(`[name="${nom}"]:checked`) || f.querySelector(`[name="${nom}"]`);
    let v = c ? (c.tagName === 'SELECT' ? c.options[c.selectedIndex].text : c.type === 'radio' ? c.nextElementSibling.textContent : c.value.trim()) : '';
    dd.textContent = v || dd.dataset.vide || '';
  };
  const champs = ['besoin', 'couverture', 'surface', 'commune'];
  f.addEventListener('input', () => champs.forEach(recap));
  f.addEventListener('change', () => champs.forEach(recap));
  champs.forEach(recap);
  blocs.forEach((b, k) => { b.hidden = k !== 0; });
  nav.hidden = false; progres.hidden = false; prec.hidden = true;
}

/* ===== v2 : agences. ===== */
const normaliser = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/[’'`-]/g, ' ').replace(/\bsaint(e?)\b/g, 'st$1').replace(/^(l|le|la|les)\s+/, '').replace(/\s+/g, ' ').trim();
let communesPromesse = null;
const chargerCommunes = () => {
  communesPromesse = communesPromesse || fetch('/assets/data/communes.json?v=3').then((r) => r.json()).then((liste) => liste.map((r) => ({ nom: r[0], dep: r[1], cp: r[2], x: r[3], y: r[4], lat: r[5], lon: r[6], cle: normaliser(r[0]) })));
  return communesPromesse;
};
const chercherCommunes = (liste, q) => {
  const n = normaliser(q);
  if (!n) return [];
  if (/^\d{2,5}$/.test(n)) return liste.filter((c) => c.cp.startsWith(n)).slice(0, 7);
  const debut = liste.filter((c) => c.cle.startsWith(n));
  const dedans = n.length > 2 ? liste.filter((c) => !c.cle.startsWith(n) && c.cle.includes(n)) : [];
  return [...debut, ...dedans].slice(0, 7);
};
const km = (a, b) => {
  const r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lon - a.lon) * r;
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};
const lireAgences = () => [...document.querySelectorAll('[data-pin]')].map((el) => ({ id: el.dataset.pin, x: parseFloat(el.style.left), y: parseFloat(el.style.top), el }));
let AGENCES = null;
const agencesGeo = () => AGENCES || (AGENCES = fetch('/assets/data/agences.json?v=3').then((r) => r.json()));
const plusProche = (agences, commune) => agences.map((a) => ({ a, d: km(commune, a) })).sort((p, q) => p.d - q.d)[0];

/* Liste de suggestions accessible (combobox) : flèches, Entrée, Échap. */
function suggestions(champ, liste, choisir) {
  let items = [], i = -1, communes = [];
  const fermer = () => { liste.hidden = true; champ.setAttribute('aria-expanded', 'false'); champ.removeAttribute('aria-activedescendant'); i = -1; };
  const marquer = () => items.forEach((li, k) => li.setAttribute('aria-selected', String(k === i)));
  const montrer = (res) => {
    communes = res;
    liste.innerHTML = '';
    items = res.map((c, k) => {
      const li = document.createElement('li');
      li.id = `${liste.id}-${k}`; li.setAttribute('role', 'option');
      li.append(document.createTextNode(c.nom));
      const sp = document.createElement('span'); sp.textContent = `${c.cp} · ${c.dep}`; li.append(sp);
      li.addEventListener('mousedown', (e) => { e.preventDefault(); champ.value = c.nom; fermer(); choisir(c); });
      liste.append(li); return li;
    });
    liste.hidden = !items.length; champ.setAttribute('aria-expanded', String(!!items.length));
  };
  champ.addEventListener('focus', chargerCommunes, { once: true });
  champ.addEventListener('input', async () => { const l = await chargerCommunes(); montrer(chercherCommunes(l, champ.value)); });
  champ.addEventListener('keydown', async (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!items.length) return; e.preventDefault();
      i = (i + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length; marquer(); champ.setAttribute('aria-activedescendant', items[i].id);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const l = await chargerCommunes();
      const c = i >= 0 ? communes[i] : chercherCommunes(l, champ.value)[0];
      fermer();
      if (c) { champ.value = c.nom; choisir(c); } else choisir(null);
    } else if (e.key === 'Escape') fermer();
  });
  champ.addEventListener('blur', () => setTimeout(fermer, 120));
}

/* Page Nos agences : commune → épingle, tracé et agence la plus proche ; fiche lue → épingle allumée. */
function trouverAgence() {
  const form = document.querySelector('[data-trouver-agence]');
  if (!form) return;
  const champ = form.querySelector('input'), liste = form.querySelector('[role="listbox"]');
  const res = document.querySelector('[data-resultat]'), carte = document.querySelector('.ag-carte-collee .ag-carte');
  const moi = carte.querySelector('[data-moi]'), trace = carte.querySelector('.ag-trace'), ligne = trace.querySelector('line');
  const pins = lireAgences();
  const allumer = (id) => {
    pins.forEach((p) => p.el.classList.toggle('ag-pin--actif', p.id === id));
    document.querySelectorAll('[data-fiche]').forEach((f) => f.classList.toggle('actif', f.dataset.fiche === id));
  };
  form.addEventListener('submit', (e) => e.preventDefault());
  suggestions(champ, liste, async (commune) => {
    res.hidden = false;
    const intro = res.querySelector('[data-r-introuvable]');
    if (!commune) { intro.hidden = false; res.querySelector('.ag-resultat-agence').hidden = true; res.querySelector('.ag-resultat-actions').hidden = true; moi.hidden = true; trace.classList.remove('trace-on'); return; }
    intro.hidden = true; res.querySelector('.ag-resultat-agence').hidden = false; res.querySelector('.ag-resultat-actions').hidden = false;
    const agences = await agencesGeo();
    const { a, d } = plusProche(agences, commune);
    res.querySelector('[data-r-ville]').textContent = `Agence ${a.deVille}`;
    res.querySelector('[data-r-distance]').textContent = d < 0.5 ? 'dans votre commune' : `à ${d.toFixed(1).replace('.', ',')} km à vol d'oiseau`;
    const tel = res.querySelector('[data-r-tel]'); tel.textContent = a.tel; tel.href = `tel:${a.telLien}`;
    res.querySelector('[data-r-devis]').href = `/contact?agence=${a.id}&commune=${encodeURIComponent(commune.nom)}#diagnostic`;
    moi.hidden = false; moi.style.left = `${commune.x}%`; moi.style.top = `${commune.y}%`;
    moi.classList.remove('tombe'); void moi.offsetWidth; moi.classList.add('tombe');
    trace.classList.remove('trace-on');
    ligne.setAttribute('x1', commune.x * 10); ligne.setAttribute('y1', commune.y * 8.05);
    ligne.setAttribute('x2', a.x * 10); ligne.setAttribute('y2', a.y * 8.05);
    requestAnimationFrame(() => requestAnimationFrame(() => trace.classList.add('trace-on')));
    allumer(a.id);
    const u = new URL(location.href); u.searchParams.set('commune', commune.nom); history.replaceState(history.state, '', u);
    window.ScrollTrigger && window.ScrollTrigger.refresh();
  });
  /* Une épingle touchée mène à sa fiche ; une fiche au centre de l'écran allume son épingle. */
  pins.forEach((p) => p.el.addEventListener('click', () => { const f = document.getElementById(`fiche-${p.id}`); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' }); }));
  const io = new IntersectionObserver((entrees) => entrees.forEach((en) => { if (en.isIntersecting) allumer(en.target.dataset.fiche); }), { rootMargin: '-45% 0px -45% 0px' });
  document.querySelectorAll('[data-fiche]').forEach((f) => io.observe(f));
  const q = new URLSearchParams(location.search).get('commune');
  if (q) chargerCommunes().then((l) => { const c = chercherCommunes(l, q)[0]; if (c) { champ.value = c.nom; champ.dispatchEvent(new Event('input')); setTimeout(() => { liste.hidden = true; }, 0); } });
}

/* Page d'une agence : la carte d'Île-de-France zoome sur l'agence à l'ouverture ; les boutons d'offre choisissent le projet. */
function zoomCarte(immediat) {
  const c = document.querySelector('[data-zoom-carte]');
  if (!c) return;
  c.classList.toggle('sans-transition', !!immediat);
  c.classList.add('zoome');
}
function choisirProjet() {
  document.querySelectorAll('[data-choisir]').forEach((b) => b.addEventListener('click', () => {
    const r = document.querySelector(`input[name="besoin"][value="${b.dataset.choisir}"]`);
    if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
  }));
}

/* Contact : la commune choisie indique l'agence qui recevra la demande (si « la plus proche » est choisi). */
function agenceContact() {
  const champ = document.querySelector('[data-commune-agence]');
  if (!champ) return;
  const sel = document.getElementById('f-agence'), vers = document.querySelector('[data-agence-vers]');
  const maj = async () => {
    const recap = document.querySelector('[data-recap-champ="agence"]');
    if (sel.value !== 'auto') { vers.hidden = true; if (recap) recap.textContent = sel.options[sel.selectedIndex].text; return; }
    const l = await chargerCommunes(), c = l.find((x) => x.cle === normaliser(champ.value));
    if (!c) { vers.hidden = true; if (recap) recap.textContent = sel.options[0].text; return; }
    const { a } = plusProche(await agencesGeo(), c);
    vers.textContent = vers.dataset.modele.replace('{deVille}', a.deVille); vers.hidden = false;
    if (recap) recap.textContent = a.ville;
  };
  champ.addEventListener('input', maj); champ.addEventListener('change', maj); sel.addEventListener('change', maj);
  setTimeout(maj, 0);
}

/* Premier écran de l'accueil : après l'intro, le halo du soleil respire et des voiles de nuages glissent sur le ciel
   de la photo (l'éclaircie qui s'installe). Boucle du socle : arrêtée hors écran et onglet caché. */
function ciel() {
  const c = document.querySelector('[data-effet="ciel"]');
  if (!c) return;
  const halo = document.querySelector('.ouv-halo'), rayons = document.querySelector('.ouv-rayons');
  let w = window.innerWidth;
  /* Vitesse en pixels par seconde, la même sur téléphone et sur ordinateur ; largeurs mesurées hors de la boucle. */
  const nuages = [...c.querySelectorAll('.ouv-nuage')].map((n, i) => ({ n, l: n.offsetWidth, x: [-0.15, 0.35, 0.75][i] * w, v: [26, 18, 34][i] ?? 24 }));
  window.addEventListener('resize', () => { w = window.innerWidth; nuages.forEach((e) => { e.l = e.n.offsetWidth; }); }, { passive: true });
  boucle(c, (dt, t) => {
    nuages.forEach((e) => {
      e.x += e.v * dt;
      if (e.x > w * 1.05) e.x = -e.l;
      e.n.style.transform = `translate3d(${e.x.toFixed(1)}px, 0, 0)`;
    });
    if (halo) { const s = Math.sin(t * 1.3); halo.style.transform = `scale(${(1.04 + s * 0.08).toFixed(3)})`; halo.style.opacity = (0.62 + s * 0.3).toFixed(3); }
    if (rayons) rayons.style.transform = `rotate(${((t * 7) % 360).toFixed(2)}deg)`;
  });
}

/* Sous-menu « Nos agences » (v5) : s'ouvre au survol de la souris (avec un court délai à la sortie, pour laisser
   le temps de descendre dans le panneau) et au clavier quand le lien reçoit le focus ; Échap le ferme et rend le focus
   au lien. La fiche survolée allume son épingle sur la carte. Sur écran tactile, le lien mène à la page Nos agences. */
function sousMenu() {
  const li = document.querySelector('[data-sous-menu]'), panneau = document.querySelector('[data-sous-panneau]');
  if (!li || !panneau) return;
  const lien = li.querySelector(':scope > a'), html = document.documentElement;
  const liens = () => [...panneau.querySelectorAll('a')];
  const suivant = () => { const n = li.nextElementSibling; return n && n.querySelector('a, button'); };
  const souris = window.matchMedia('(hover: hover) and (pointer: fine)');
  let minuteur = 0, sansFocus = false;
  const ouvert = () => panneau.classList.contains('ouvert');
  const ouvrir = () => {
    clearTimeout(minuteur);
    if (html.classList.contains('nav-compacte')) return;
    li.classList.add('ouvert'); panneau.classList.add('ouvert'); lien.setAttribute('aria-expanded', 'true');
  };
  const fermer = (vite) => {
    clearTimeout(minuteur);
    const f = () => { li.classList.remove('ouvert'); panneau.classList.remove('ouvert'); lien.setAttribute('aria-expanded', 'false'); };
    if (vite) f(); else minuteur = setTimeout(f, 220);
  };
  const dedans = (el) => li.contains(el) || panneau.contains(el);
  [li, panneau].forEach((el) => {
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && souris.matches) ouvrir(); });
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !dedans(document.activeElement)) fermer(false); });
    el.addEventListener('focusout', (e) => { if (!dedans(e.relatedTarget)) fermer(true); });
  });
  lien.addEventListener('focus', () => { if (!sansFocus) ouvrir(); });
  panneau.addEventListener('click', (e) => { if (e.target.closest('a')) fermer(true); });
  /* Tab depuis « Nos agences » entre dans le panneau ; Tab depuis son dernier lien reprend la navigation. */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ouvert()) {
      fermer(true);
      if (dedans(document.activeElement)) { sansFocus = true; lien.focus(); sansFocus = false; }
      return;
    }
    if (e.key !== 'Tab' || !ouvert()) return;
    const l = liens(), a = document.activeElement;
    if (a === lien && !e.shiftKey) { e.preventDefault(); l[0].focus(); }
    else if (a === l[0] && e.shiftKey) { e.preventDefault(); sansFocus = true; lien.focus(); sansFocus = false; }
    else if (a === l[l.length - 1] && !e.shiftKey) { const s = suivant(); if (s) { e.preventDefault(); fermer(true); s.focus(); } }
  });
  window.addEventListener('scroll', () => { if (ouvert() && !dedans(document.activeElement)) fermer(true); }, { passive: true });
  panneau.querySelectorAll('[data-agence-sous]').forEach((a) => {
    const pin = panneau.querySelector(`[data-pin-sous="${a.dataset.agenceSous}"]`);
    const allumer = (v) => () => pin && pin.classList.toggle('actif', v);
    a.addEventListener('pointerenter', allumer(true)); a.addEventListener('pointerleave', allumer(false));
    a.addEventListener('focus', allumer(true)); a.addEventListener('blur', allumer(false));
  });
}

/* ===== v3 : photos des formulaires, brossage du toit. ===== */
/* Rangée qui défile à l'horizontale sur téléphone (étapes du chantier) : atteignable au clavier seulement quand elle défile. */
function rangees() {
  const els = [...document.querySelectorAll('[data-rangee]')];
  if (!els.length) return;
  const maj = () => els.forEach((el) => {
    const defile = el.scrollWidth > el.clientWidth + 1;
    if (defile) { el.setAttribute('tabindex', '0'); el.setAttribute('role', 'region'); el.setAttribute('aria-label', el.dataset.rangee); }
    else ['tabindex', 'role', 'aria-label'].forEach((a) => el.removeAttribute(a));
  });
  maj();
  window.addEventListener('resize', maj, { passive: true });
}

function photos() {
  document.querySelectorAll('[data-photos]').forEach((bloc) => {
    const input = bloc.querySelector('.photos-input'), liste = bloc.querySelector('[data-photos-apercu]'), compte = bloc.querySelector('[data-photos-compte]');
    const max = Number(bloc.dataset.max) || 5, recap = document.querySelector('[data-recap-champ="photos"]'), vide = recap ? recap.textContent : '';
    let fichiers = [], urls = [];
    const afficher = (trop) => {
      urls.forEach((u) => URL.revokeObjectURL(u));
      urls = fichiers.map((f) => URL.createObjectURL(f));
      liste.replaceChildren(...fichiers.map((f, i) => {
        const li = document.createElement('li'), im = document.createElement('img'), b = document.createElement('button');
        im.src = urls[i]; im.alt = ''; im.width = 72; im.height = 72;
        b.type = 'button'; b.className = 'photos-retirer'; b.setAttribute('aria-label', bloc.dataset.retirer.replace('{n}', i + 1)); b.textContent = '×';
        b.addEventListener('click', () => { fichiers.splice(i, 1); afficher(false); input.focus(); });
        li.append(im, b); return li;
      }));
      const n = fichiers.length, texte = n ? bloc.dataset.compte.replace('{n}', n) : '';
      compte.textContent = [texte, trop ? bloc.dataset.trop : ''].filter(Boolean).join(' ');
      if (recap) recap.textContent = texte || vide;
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    };
    input.addEventListener('change', () => {
      const nouveaux = [...input.files].filter((f) => f.type.startsWith('image/')), place = Math.max(0, max - fichiers.length);
      fichiers = fichiers.concat(nouveaux.slice(0, place));
      input.value = '';
      afficher(nouveaux.length > place);
    });
  });
}

/* Le toit à nettoyer (page nettoyage, v4). Une progression p de 0 à 1 vient du défilement (du haut de la page à
   60 % de l'ouverture), d'un premier passage tout seul à l'arrivée en haut de page (arrêté pour de bon au premier geste),
   et de la main : le doigt ou la souris retirent la mousse là où ils passent. Les quatre passes du site actuel se suivent :
   brossage (la mousse part, bande par bande, jusqu'à p = 0,5), basse pression (rinçage), anti-mousse (le voile vert s'en va),
   hydrofuge (lustre). La légende allume la passe en cours ; son texte change dans une boîte de taille fixe. */
function brossage() {
  const scene = document.querySelector('[data-effet="brossage"]');
  if (!scene) return;
  const svg = scene.querySelector('.nt-toit'), taches = [...svg.querySelectorAll('.nt-tache')], brosse = svg.querySelector('.nt-brosse');
  const eclat = svg.querySelector('.nt-eclat'), ouv = scene.closest('section');
  const legende = document.querySelector('[data-legende]'), items = legende ? [...legende.querySelectorAll('[data-passe]')] : [];
  const detail = legende && legende.querySelector('[data-passe-detail]'), textes = detail ? detail.dataset.textes.split('|') : [];
  const N = taches.length, main = new Set(), SEUILS = [0.5, 0.67, 0.84];
  const centres = taches.map((t) => { const b = t.getBBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; });
  let pDefil = 0, pAuto = 0, front = 0, pointeur = null, passe = -1, demo = null;
  const balayer = () => { if (eclat.animate) eclat.animate([{ transform: 'translateX(0)', opacity: 1 }, { transform: 'translateX(1500px)', opacity: 1 }], { duration: 1300, easing: 'ease-out' }); };
  const etat = () => {
    const pMain = (main.size / N) * 0.5, p = Math.max(pDefil, pAuto, pMain), k = (p / 0.5) * N * 1.04;
    let propres = 0;
    taches.forEach((t, i) => { const ok = i < k || main.has(i); t.classList.toggle('partie', ok); if (ok) propres++; });
    front = Math.min(N - 1, Math.floor(k));
    const n = p >= SEUILS[2] ? 3 : p >= SEUILS[1] ? 2 : p >= SEUILS[0] ? 1 : 0;
    scene.style.setProperty('--propre', Math.min(1, Math.max(propres / N * 0.5, p) / SEUILS[2]).toFixed(3));
    scene.classList.toggle('hydro', p >= SEUILS[2]);
    if (n !== passe) {
      if (passe >= 0 && n > passe) balayer();
      passe = n;
      items.forEach((li, i) => { li.classList.toggle('en-cours', i === n); li.classList.toggle('faite', i < n); });
      if (detail && textes[n]) detail.textContent = textes[n];
    }
  };
  const finDemo = () => { if (demo) { demo.kill(); demo = null; } };
  if (window.ScrollTrigger) {
    window.ScrollTrigger.create({
      start: 0, end: () => Math.max(240, ouv.offsetHeight * 0.6),
      onUpdate: (st) => { if (st.progress > 0) finDemo(); pDefil = st.progress; etat(); },
      onRefresh: (st) => { pDefil = st.progress; etat(); },
    });
  }
  if (gsap && window.scrollY < 40) {
    const o = { p: 0 };
    demo = gsap.to(o, { p: 0.14, duration: 2.2, ease: 'power1.inOut', delay: 2.2, onUpdate: () => { pAuto = o.p; etat(); } });
  }
  const versSvg = (e) => { const m = svg.getScreenCTM(); if (!m) return null; const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return { x: pt.x, y: pt.y }; };
  svg.addEventListener('pointermove', (e) => {
    pointeur = versSvg(e);
    if (!pointeur) return;
    finDemo();
    centres.forEach((c, i) => { if (Math.hypot(c.x - pointeur.x, c.y - pointeur.y) < 52) main.add(i); });
    etat();
  });
  svg.addEventListener('pointerleave', () => { pointeur = null; });
  let bx = 0, by = 0;
  boucle(scene, (dt, t) => {
    const cible = pointeur || (centres[front] ? { x: centres[front].x + 18, y: centres[front].y - 6 + Math.sin(t * 9) * 14 } : { x: 20, y: 60 });
    bx += (cible.x - bx) * Math.min(1, dt * 10); by += (cible.y - by) * Math.min(1, dt * 10);
    brosse.setAttribute('transform', `translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${(Math.sin(t * 9) * 8).toFixed(1)})`);
  });
  etat();
}

/* ===== v8 : indication « Faites glisser » qui suit la rangée ; épingle de la carte allumée depuis la liste des agences. ===== */
function glisser() {
  document.querySelectorAll('[data-glisser]').forEach((indice) => {
    const rangee = indice.previousElementSibling;
    if (!rangee) return;
    const largeurs = () => {
      const part = rangee.scrollWidth > 0 ? Math.min(1, rangee.clientWidth / rangee.scrollWidth) : 1;
      indice.style.setProperty('--part', part.toFixed(3));
      indice.hidden = part > 0.99;
      position();
    };
    const position = () => {
      const max = rangee.scrollWidth - rangee.clientWidth;
      indice.style.setProperty('--pos', max > 0 ? Math.min(1, Math.max(0, rangee.scrollLeft / max)).toFixed(3) : 0);
    };
    rangee.addEventListener('scroll', () => { position(); indice.classList.add('glisse'); }, { passive: true });
    window.addEventListener('resize', largeurs, { passive: true });
    largeurs();
  });
}

function zoneCarte() {
  const liste = document.querySelector('.zone-liste');
  const points = [...document.querySelectorAll('.zone-points .zone-point')];
  if (!liste || !points.length) return;
  [...liste.children].forEach((li, i) => {
    const point = points[i];
    if (!point) return;
    const allumer = () => point.classList.add('actif');
    const eteindre = () => { if (!li.matches(':hover') && !li.contains(document.activeElement)) point.classList.remove('actif'); };
    li.addEventListener('pointerenter', allumer);
    li.addEventListener('pointerleave', eteindre);
    li.addEventListener('focusin', allumer);
    li.addEventListener('focusout', () => setTimeout(eteindre, 0));
  });
}

demarrer({
  preparer() {
    sousMenu();
    ciel();
    tempete();
    eclaircie();
    averse();
    glossaire();
    etapes();
    trouverAgence();
    choisirProjet();
    agenceContact();
    photos();
    brossage();
    rangees();
    glisser();
    zoneCarte();
  },
  /* Intro (≈ 2,3 s) : le toit du logo se trace, le soleil se lève, puis il glisse jusqu'au disque « 48 h »
     (objet d'ouverture de l'accueil) ou au centre de l'objet d'ouverture des autres pages, et la page s'ouvre en cercle. */
  jouer() {
    if (!gsap) return null;
    const soleil = document.querySelector('.intro-soleil');
    if (soleil) gsap.set(soleil, { scale: 1, y: 0 });
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.intro-toit-trait', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }, 0)
      .fromTo(soleil, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)', immediateRender: false }, 0.35)
      .fromTo('.ouverture-nom, .ouverture-ligne', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.08 }, 0.45)
      .to('.intro-toit, .ouverture-nom, .ouverture-ligne', { opacity: 0, duration: 0.25 }, 1.0);
    versObjet(tl, { a: 1.05, objet: soleil });
    tl.call(() => zoomCarte(false), null, 1.7);
    if (document.querySelector('.ouv-titre')) {
      tl.fromTo('.ouv .surtitre, .ouv-titre, .ouv-texte, .ouv-actions, .ouv-reperes', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, 1.6);
      tl.fromTo('.ouv-trait path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 2.25);
    }
    return tl;
  },
  etatFinal() {
    zoomCarte(true);
    if (!gsap) return;
    gsap.set('.ouv .surtitre, .ouv-titre, .ouv-texte, .ouv-actions, .ouv-reperes', { clearProps: 'transform,opacity' });
    gsap.set('.ouv-trait path', { strokeDashoffset: 0 });
  },
  arrivee() {
    setTimeout(() => zoomCarte(false), 250);
    if (!gsap || !document.querySelector('.ouv-titre')) return;
    gsap.fromTo('.ouv .surtitre, .ouv-titre, .ouv-texte, .ouv-actions, .ouv-reperes', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', delay: 0.1 });
    gsap.fromTo('.ouv-trait path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut', delay: 0.7 });
  },
});
