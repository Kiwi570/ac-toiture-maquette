/* Carte des agences : la carte d'Île-de-France (SVG en image) et une épingle en forme de toit du logo par agence.
   Les positions viennent de donnees/agences.json (en % de la carte). Décorative : les liens sont dans les listes voisines. */
import { html, brut } from '../../outils/gabarit.mjs';

const toit = '<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M3 20 L14 5 L22 16 L30 9 L37 18" /></svg>';

export function carteAgences(c, { actif = '', classe = '', zoom = false } = {}) {
  const A = c.donnees.agences;
  const ici = A.find((a) => a.id === actif);
  const style = ici ? ` style="--x:${ici.x};--y:${ici.y}"` : (classe.includes('cadre') ? ' style="--x:44;--y:41"' : '');
  return html`<div class="ag-carte ${classe}"${brut(style)} aria-hidden="true" data-visuel${zoom ? brut(' data-zoom-carte') : ''}>
  <div class="ag-carte-plan">
    <img src="/assets/images/carte-idf.svg" alt="" width="1000" height="805" decoding="async">
    <svg class="ag-trace" viewBox="0 0 1000 805" preserveAspectRatio="none"><line x1="0" y1="0" x2="0" y2="0" pathLength="1"/></svg>
    ${A.map((a) => html`<span class="ag-pin${a.principale ? ' ag-pin--principale' : ''}${a.id === actif ? ' ag-pin--actif' : ''}" data-pin="${a.id}" style="left:${a.x}%;top:${a.y}%">${brut(toit)}<span class="ag-pin-nom">${a.court}</span></span>`)}
    <span class="ag-moi" data-moi hidden></span>
  </div>
</div>`;
}
