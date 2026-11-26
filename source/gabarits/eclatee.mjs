/* Schéma isométrique d'un chevalet de type Telecaster® (illustratif), dessiné pour la vue éclatée de l'accueil.
   Pièces peintes du bas vers le haut ; data-ancre = départ du trait de légende (repère du viewBox 640 × 560). */
import { brut } from '../../outils/gabarit.mjs';

const CX = 255, CY = 205, C = 0.866;
const P = (x, y, z) => [CX + (x - y) * C, CY + (x + y) * 0.5 - z];
const pts = (...l) => l.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join(' ');
const poly = (cls, ...l) => `<polygon class="${cls}" points="${pts(...l)}"/>`;

/* Boîte de x0..x1, y0..y1, z0..z1 : dessus, face +Y (flanc gauche), face +X (flanc droit). */
function boite(x0, x1, y0, y1, z0, z1) {
  return poly('vec__flanc vec__flanc--g', P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1))
    + poly('vec__flanc vec__flanc--d', P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1))
    + poly('vec__dessus', P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1));
}
const trou = (x, y, z, r = 5) => {
  const [a, b] = P(x, y, z);
  return `<ellipse class="vec__creux" cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" rx="${(r * 1.22).toFixed(1)}" ry="${(r * 0.7).toFixed(1)}"/>`;
};
const ligne = (cls, a, b) => `<path class="${cls}" d="M${pts(a)}L${pts(b)}"/>`;

const SADDLES = [4, 53, 102];          // début de chaque pontet en X (largeur 44)
const HAUTEUR = [0, 2.5, 0];           // True Radius : la paire D/G un peu plus haute
const YS = 64, YE = 82;                // position des pontets le long des cordes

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
  return boite(0, 150, 0, 230, 0, 8)
    + boite(0, 150, 0, 8, 8, 36)
    + poly('vec__creux', P(34, 148, 8), P(116, 148, 8), P(116, 206, 8), P(34, 206, 8))
    + [[16, 30], [134, 30], [16, 218], [134, 218]].map(([x, y]) => trou(x, y, 8)).join('')
    + SADDLES.map((a) => trou(a + 22, 4, 22, 3)).join('');
}
function fixation() {
  return [[16, 30], [134, 30], [16, 218], [134, 218]].map(([x, y]) => {
    const [a, b] = P(x, y, -6), [c, d] = P(x, y, -40);
    return `<path class="vec__tige" d="M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${d.toFixed(1)}"/>`
      + `<ellipse class="vec__dessus" cx="${a.toFixed(1)}" cy="${(b).toFixed(1)}" rx="9" ry="5"/>`;
  }).join('');
}

const ancre = (x, y, z) => P(x, y, z).map((n) => n.toFixed(0)).join(' ');

export function svgEclatee(c) {
  return brut(`<svg class="vec__svg" viewBox="0 0 640 560" data-etiquettes="432" aria-hidden="true" focusable="false">
  <g class="vec__piece" data-piece="5" data-ancre="${ancre(134, 30, -10)}">${fixation()}</g>
  <g class="vec__piece" data-piece="4" data-ancre="${ancre(150, 120, 8)}">${plaque()}</g>
  <g class="vec__piece" data-piece="3" data-ancre="${ancre(124, 30, 18)}">${intonation()}</g>
  <g class="vec__piece" data-piece="2" data-ancre="${ancre(146, YE - 8, 22)}">${pontets()}</g>
  <g class="vec__piece" data-piece="1" data-ancre="${ancre(138, YS + 9, 33)}">${vis()}</g>
</svg>`);
}
