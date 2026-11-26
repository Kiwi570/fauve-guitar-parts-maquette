/* Bouton FAUVE vu de dessus (illustratif) : graduations fixes, rotor qui tourne (corps + cœur).
   Quatre silhouettes, une par modèle (data-silhouette), affichées selon data-modele sur le SVG. */
import { brut } from '../../outils/gabarit.mjs';

const R = (n) => n.toFixed(1);
const polaire = (r, a) => [200 + r * Math.cos(a), 200 + r * Math.sin(a)];

function festons(r, n, creux) {
  let d = '';
  for (let i = 0; i <= n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const rr = i % 2 ? r - creux : r;
    const [x, y] = polaire(rr, a);
    d += (i ? 'L' : 'M') + R(x) + ' ' + R(y);
  }
  return d + 'Z';
}
function stries(r0, r1, n) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const [x0, y0] = polaire(r0, a), [x1, y1] = polaire(r1, a);
    d += `M${R(x0)} ${R(y0)}L${R(x1)} ${R(y1)}`;
  }
  return d;
}
function graduations() {
  let d = '', t = '';
  for (let i = 0; i <= 20; i++) {
    const a = (-240 + i * 15) * Math.PI / 180;
    const [x0, y0] = polaire(i % 2 ? 176 : 170, a), [x1, y1] = polaire(186, a);
    d += `M${R(x0)} ${R(y0)}L${R(x1)} ${R(y1)}`;
    if (i % 2 === 0) { const [x, y] = polaire(204, a); t += `<text x="${R(x)}" y="${R(y)}">${i / 2}</text>`; }
  }
  return `<path class="btn-grad" d="${d}"/><g class="btn-chiffres">${t}</g>`;
}

const DEGRADES = [
  ['laiton', '#6f5428', '#f0d797', '#9b7a3d'],
  ['acier', '#4b4f52', '#d4d8da', '#7b8083'],
  ['aluminium', '#8d9193', '#f4f5f5', '#b9bcbd'],
  ['laiton-vieilli', '#3e2f17', '#a88a4c', '#5d4826'],
  ['acier-vieilli', '#2d3032', '#8e9294', '#4c5052'],
  ['aluminium-vieilli', '#5d6062', '#b8bbbc', '#7d8082'],
];

export function svgBouton() {
  const defs = DEGRADES.map(([id, a, b, c]) => `<linearGradient id="m-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".48" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`).join('');
  return brut(`<svg class="btn-svg" viewBox="-20 -20 440 440" data-modele="sentinel" aria-hidden="true" focusable="false">
  <defs>${defs}<radialGradient id="btn-ombre"><stop offset=".6" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
  <circle cx="200" cy="208" r="168" fill="url(#btn-ombre)"/>
  ${graduations()}
  <g class="btn-rotor" data-rotor>
    <g data-silhouette="sentinel">
      <circle class="btn-corps" cx="200" cy="200" r="138"/>
      <path class="btn-corps btn-relief" d="${festons(104, 12, 9)}"/>
      <circle class="btn-coeur" cx="200" cy="200" r="58"/>
    </g>
    <g data-silhouette="legacy">
      <circle class="btn-corps" cx="200" cy="200" r="150"/>
      <circle class="btn-trait" cx="200" cy="200" r="122"/>
      <circle class="btn-corps btn-relief" cx="200" cy="200" r="96"/>
      <circle class="btn-coeur" cx="200" cy="200" r="56"/>
    </g>
    <g data-silhouette="crown">
      <circle class="btn-corps" cx="200" cy="200" r="122"/>
      <path class="btn-stries" d="${stries(100, 122, 72)}"/>
      <circle class="btn-trait" cx="200" cy="200" r="100"/>
      <circle class="btn-coeur" cx="200" cy="200" r="64"/>
    </g>
    <g data-silhouette="classic">
      <circle class="btn-corps" cx="200" cy="200" r="112"/>
      <path class="btn-stries" d="${stries(92, 112, 96)}"/>
      <circle class="btn-corps btn-relief" cx="200" cy="200" r="92"/>
      <circle class="btn-coeur" cx="200" cy="200" r="70"/>
    </g>
    <path class="btn-repere" d="M200 36V96"/>
  </g>
</svg>`);
}
