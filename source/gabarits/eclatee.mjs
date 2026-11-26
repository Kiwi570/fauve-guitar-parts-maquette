/* Schéma isométrique d'un chevalet de type Telecaster® (illustratif), dessiné pour la vue éclatée de l'accueil.
   v1.1 : plus grand (échelle 1,3), faces en dégradés acier et laiton, ombre portée.
   Pièces peintes du bas vers le haut ; data-ancre = départ du trait de légende (repère du viewBox 760 × 600). */
import { brut } from '../../outils/gabarit.mjs';

const S = 1.3, CX = 300, CY = 200, C = 0.866;
const P = (x, y, z) => [CX + (x - y) * C * S, CY + ((x + y) * 0.5 - z) * S];
const pts = (...l) => l.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join(' ');
const poly = (cls, ...l) => `<polygon class="${cls}" points="${pts(...l)}"/>`;

function boite(x0, x1, y0, y1, z0, z1) {
  return poly('vec__flanc vec__flanc--g', P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1))
    + poly('vec__flanc vec__flanc--d', P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1))
    + poly('vec__dessus', P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1));
}
const trou = (x, y, z, r = 5) => {
  const [a, b] = P(x, y, z);
  return `<ellipse class="vec__creux" cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" rx="${(r * 1.22 * S).toFixed(1)}" ry="${(r * 0.7 * S).toFixed(1)}"/>`;
};
const ligne = (cls, a, b) => `<path class="${cls}" d="M${pts(a)}L${pts(b)}"/>`;

const SADDLES = [4, 53, 102];
const HAUTEUR = [0, 2.5, 0];
const YS = 64, YE = 82;

function vis() {
  return SADDLES.map((a, i) => [a + 9, a + 31].map((x) => boite(x, x + 5, YS + 6, YS + 12, 26 + HAUTEUR[i], 33 + HAUTEUR[i])).join('')).join('');
}
function pontets() {
  return SADDLES.map((a, i) => {
    const z = HAUTEUR[i];
    return boite(a, a + 44, YS, YE, 10 + z, 26 + z)
      + ligne('vec__detail', P(a + 2, YS + 9, 26 + z), P(a + 42, YS + 9, 26 + z))
      + ligne('vec__detail vec__detail--tirets', P(a + 15, YS, 26 + z), P(a + 15, YE, 26 + z))
      + ligne('vec__detail vec__detail--tirets', P(a + 29, YS, 26 + z), P(a + 29, YE, 26 + z));
  }).join('');
}
function intonation() {
  return SADDLES.map((a) => {
    const x = a + 22, z = 18;
    let ressort = `M${pts(P(x, 14, z))}`;
    for (let k = 0, y = 14; y < 58; k++, y += 4) ressort += `L${pts(P(x + (k % 2 ? 4 : -4), y + 2, z + (k % 2 ? 3 : -3)))}`;
    return `<path class="vec__tige" d="M${pts(P(x, 2, z))}L${pts(P(x, YS + 4, z))}"/>`
      + `<path class="vec__ressort" d="${ressort}"/>`
      + boite(x - 4, x + 4, -6, 2, z - 4, z + 4);
  }).join('');
}
function plaque() {
  return poly('vec__ombre', P(6, 8, -14), P(160, 8, -14), P(160, 240, -14), P(6, 240, -14))
    + boite(0, 150, 0, 230, 0, 8)
    + boite(0, 150, 0, 8, 8, 36)
    + poly('vec__creux', P(34, 148, 8), P(116, 148, 8), P(116, 206, 8), P(34, 206, 8))
    + [[16, 30], [134, 30], [16, 218], [134, 218]].map(([x, y]) => trou(x, y, 8)).join('')
    + SADDLES.map((a) => trou(a + 22, 4, 22, 3)).join('')
    + ligne('vec__reflet', P(4, 226, 8.2), P(146, 226, 8.2));
}
function fixation() {
  return [[16, 30], [134, 30], [16, 218], [134, 218]].map(([x, y]) => {
    const [a, b] = P(x, y, -6), [c, d] = P(x, y, -40);
    return `<path class="vec__tige" d="M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${d.toFixed(1)}"/>`
      + `<ellipse class="vec__dessus" cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" rx="${(9 * S).toFixed(1)}" ry="${(5 * S).toFixed(1)}"/>`;
  }).join('');
}

const ancre = (x, y, z) => P(x, y, z).map((n) => n.toFixed(0)).join(' ');
const degrade = (id, a, b, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;

export function svgEclatee() {
  return brut(`<svg class="vec__svg" viewBox="0 0 760 620" data-etiquettes="500" aria-hidden="true" focusable="false">
  <defs>
    ${degrade('e-acier-dessus', '#d9dcde', '#9fa4a8', '#c8cccf')}${degrade('e-acier-g', '#6f7478', '#565a5e', '#3e4245')}${degrade('e-acier-d', '#8a8f93', '#6c7175', '#55595c')}
    ${degrade('e-laiton-dessus', '#f3dc9e', '#c9a45c', '#a7843f')}${degrade('e-laiton-g', '#9c7a37', '#7d5f28', '#5f471b')}${degrade('e-laiton-d', '#b8934b', '#93723a', '#755a2c')}
    <radialGradient id="e-ombre"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  </defs>
  <g class="vec__piece mat-acier" data-piece="5" data-ancre="${ancre(134, 218, -10)}">${fixation()}</g>
  <g class="vec__piece mat-acier" data-piece="4" data-ancre="${ancre(150, 100, 8)}">${plaque()}</g>
  <g class="vec__piece mat-acier" data-piece="3" data-ancre="${ancre(124, 30, 18)}">${intonation()}</g>
  <g class="vec__piece mat-laiton" data-piece="2" data-ancre="${ancre(146, YE - 8, 22)}">${pontets()}</g>
  <g class="vec__piece mat-acier" data-piece="1" data-ancre="${ancre(138, YS + 9, 33)}">${vis()}</g>
</svg>`);
}
