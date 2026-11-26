/* L'atelier : ouverture scindée (trois échantillons de matière), critères, détails, les trois technologies, usinage. */
import { html, brut } from '../../outils/gabarit.mjs';
import { grok } from '../gabarits/images.mjs';

export const page = { cle: 'atelier', fichier: 'atelier', imagePartage: 'true-axis-1168.webp' };

const radar = brut(`<svg class="radar" viewBox="0 0 220 220" aria-hidden="true" data-visuel>
  <polygon points="110,20 196,82 163,183 57,183 24,82" fill="none"/>
  <polygon points="110,56 162,94 142,154 78,154 58,94" fill="none"/>
  <path d="M110 110L110 20M110 110L196 82M110 110L163 183M110 110L57 183M110 110L24 82"/>
</svg>`);

const schemaAxe = brut(`<svg class="schema schema-axe" viewBox="0 0 360 200" aria-hidden="true" data-visuel>
  <path class="sch-corde" d="M10 70 L350 130"/>
  <g class="sch-pontet" data-axe-pontet><rect x="140" y="78" width="80" height="44" rx="10"/><path class="sch-axe" d="M120 100H240"/></g>
</svg>`);

const schemaRadius = brut(`<svg class="schema schema-radius" viewBox="0 0 360 220" aria-hidden="true" data-visuel>
  <path class="sch-touche" d="M20 70 Q180 10 340 70" pathLength="1"/>
  <text class="sch-txt" x="180" y="20" text-anchor="middle">R 9,5″</text>
  <g data-radius-paire="0"><rect class="sch-p" x="38" y="96" width="84" height="26" rx="7"/><rect class="sch-vis" x="56" y="122" width="8" height="40"/><rect class="sch-vis" x="96" y="122" width="8" height="40"/></g>
  <g data-radius-paire="1"><rect class="sch-p" x="138" y="96" width="84" height="26" rx="7"/><rect class="sch-vis" x="156" y="122" width="8" height="40"/><rect class="sch-vis" x="196" y="122" width="8" height="40"/></g>
  <g data-radius-paire="2"><rect class="sch-p" x="238" y="96" width="84" height="26" rx="7"/><rect class="sch-vis" x="256" y="122" width="8" height="40"/><rect class="sch-vis" x="296" y="122" width="8" height="40"/></g>
  <path class="sch-plaque" d="M20 166H340"/>
  <g class="sch-noms"><text x="80" y="200">E/A</text><text x="180" y="200">D/G</text><text x="280" y="200">B/E</text></g>
</svg>`);

const schemaTrajet = (c) => brut(`<svg class="schema schema-trajet" viewBox="0 0 360 220" aria-hidden="true" data-visuel>
  <path class="sch-rampe" d="M150 170 Q150 110 210 110 L330 110 L330 190 L150 190 Z"/>
  <path class="sch-corde" data-trajet pathLength="1" d="M10 60 L200 108 Q232 116 238 140 Q244 166 214 170 L176 170"/>
  <path class="sch-torsade" data-trajet pathLength="1" d="M214 170 L176 170"/>
  <circle class="sch-appui" cx="200" cy="108" r="5"/>
  <text class="sch-txt" x="206" y="96">${c.s('atelier.chemin.appui')}</text>
  <text class="sch-txt" x="168" y="208">${c.s('atelier.chemin.torsade')}</text>
</svg>`);

export default (c) => {
  const ech = [
    { cle: 'laiton', nom: grok('matiere-laiton', 'gravure'), cadrage: '50% 50%' },
    { cle: 'acier', nom: grok('matiere-acier', 'p-ferox'), cadrage: '50% 50%' },
    { cle: 'aluminium', nom: grok('matiere-aluminium', 'details'), cadrage: '50% 50%' },
  ];
  return html`
<section class="ouv-atelier" id="debut">
  <div class="conteneur ouv-atelier-grille">
    <div class="ouv-atelier-texte">
      <p class="surtitre" data-anime="gsap" data-ouv>${c.t('atelier.ouverture.surtitre')}</p>
      <h1 class="titre-geant"><span class="ligne-masque"><span class="ouv-ligne" data-anime="gsap">${c.t('atelier.ouverture.titre1')}</span></span><span class="ligne-masque"><span class="ouv-ligne" data-anime="gsap"><em>${c.t('atelier.ouverture.titre2')}</em></span></span></h1>
      <p class="ouv-intro masque-ecran-tres-bas" data-anime="gsap" data-ouv>${c.t('atelier.ouverture.texte')}</p>
      <p class="hero-actions" data-anime="gsap" data-ouv>${c.lien('showroom', { ancre: 'contact', params: 'sujet=devis', classe: 'bouton', texte: c.t('atelier.ouverture.action'), attrs: 'data-action-principale' })}</p>
      <p class="hero-info" data-info-cle data-anime="gsap" data-ouv>${c.t('atelier.ouverture.info')}</p>
    </div>
    <ul class="echantillons">
      ${ech.map((e, i) => html`<li class="echantillon" data-anime="gsap" data-effet="echantillons"${i === 1 ? brut(' data-iris-centre') : ''}>
        ${c.media({ nom: e.nom, alt: c.s('atelier.ouverture.' + e.cle), cadrage: e.cadrage, priorite: i === 1, classe: 'echantillon-media', sizes: '(max-width: 760px) 30vw, 16vw' })}
        <span class="echantillon-nom">${c.t('atelier.ouverture.' + e.cle)}</span>
      </li>`)}
    </ul>
  </div>
</section>

<section class="criteres conteneur" id="criteres">
  <div class="criteres-tete">
    <h2 class="titre-grand" data-anime="lignes">${c.t('atelier.criteres.titre')}</h2>
    <p data-anime>${c.t('atelier.criteres.texte')}</p>
    ${radar}
  </div>
  <ol class="criteres-liste" data-anime="cascade">
    ${[1, 2, 3, 4, 5].map((i) => html`<li><span class="critere-num">0${i}</span><h3>${c.t('atelier.criteres.c' + i)}</h3><p>${c.t('atelier.criteres.c' + i + 't')}</p></li>`)}
  </ol>
  <p class="phrase criteres-phrase" data-anime="lignes">${c.t('atelier.criteres.phrase')}</p>
</section>

<section class="details-sec clair" id="details">
  <div class="conteneur details-grille">
    <div class="details-colle">${c.media({ nom: 'details', alt: c.s('atelier.details.alt'), classe: 'details-media', sizes: '(max-width: 760px) 100vw, 44vw', attrs: 'data-fx="zoom"' })}</div>
    <div>
      <h2 class="titre-grand" data-anime="lignes">${c.t('atelier.details.titre')}</h2>
      <p class="details-intro" data-anime>${c.t('atelier.details.texte')}</p>
      <ol class="details-liste" data-anime="cascade">
        ${[1, 2, 3, 4, 5].map((i) => html`<li><span class="critere-num">0${i}</span><div><h3>${c.t('atelier.details.d' + i)}</h3><p>${c.t('atelier.details.d' + i + 't')}</p></div></li>`)}
      </ol>
      <p class="phrase" data-anime="lignes">${c.t('atelier.details.phrase')}</p>
    </div>
  </div>
</section>

<section class="techno-sec conteneur" id="true-axis">
  <div class="techno-sec-texte">
    <p class="surtitre" data-anime>${c.t('atelier.axe.surtitre')}</p>
    <h2 class="titre-grand" data-anime="lignes">${c.t('atelier.axe.titre')}</h2>
    <p data-anime>${c.t('atelier.axe.texte')}</p>
    <p class="schema-etat" aria-hidden="true"><span class="actif" data-axe-avant>${c.t('atelier.axe.avant')}</span> → <span data-axe-apres>${c.t('atelier.axe.apres')}</span></p>
  </div>
  <div class="techno-sec-visuel">
    <div class="schema-cadre" data-effet="axe">${schemaAxe}</div>
    ${c.media({ nom: 'true-axis', alt: c.s('atelier.axe.alt'), classe: 'techno-sec-photo', sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-fx="parallaxe"' })}
  </div>
</section>

<section class="techno-sec techno-sec--inverse conteneur" id="true-radius">
  <div class="techno-sec-texte">
    <p class="surtitre" data-anime>${c.t('atelier.radius.surtitre')}</p>
    <h2 class="titre-grand" data-anime="lignes">${c.t('atelier.radius.titre')}</h2>
    <p data-anime>${c.t('atelier.radius.texte')}</p>
    <ul class="avantages" data-anime="cascade"><li>${c.t('atelier.radius.b1')}</li><li>${c.t('atelier.radius.b2')}</li><li>${c.t('atelier.radius.b3')}</li></ul>
  </div>
  <div class="techno-sec-visuel">
    <div class="schema-cadre" data-effet="radius-comparateur">${schemaRadius}</div>
    <div class="comparer" role="group" aria-label="${c.s('atelier.radius.choix')}">
      <button type="button" class="pastille-bouton" data-radius-mode="classique" aria-pressed="false">${c.t('atelier.radius.classique')}</button>
      <button type="button" class="pastille-bouton" data-radius-mode="true" aria-pressed="true">${c.t('atelier.radius.true')}</button>
    </div>
    <p class="phrase" data-anime="lignes">${c.t('atelier.radius.phrase')}</p>
  </div>
</section>

<section class="techno-sec conteneur" id="true-load-path">
  <div class="techno-sec-texte">
    <p class="surtitre" data-anime>${c.t('atelier.chemin.surtitre')}</p>
    <h2 class="titre-grand" data-anime="lignes">${c.t('atelier.chemin.titre')}</h2>
    <p data-anime>${c.t('atelier.chemin.texte')}</p>
  </div>
  <div class="techno-sec-visuel">
    <div class="schema-cadre" data-effet="trajet">${schemaTrajet(c)}</div>
    ${c.media({ nom: 'rogue-finitions', alt: c.s('atelier.chemin.alt'), classe: 'techno-sec-photo', sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-fx="parallaxe"' })}
  </div>
</section>

<section class="usinage" id="usinage">
  ${c.media({ nom: grok('usinage', 'collection'), alt: c.s('atelier.usinage.alt'), classe: 'usinage-media', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur usinage-contenu">
    <h2 class="titre-geant" data-anime="lignes">${c.t('atelier.usinage.titre')}</h2>
    <p data-anime>${c.t('atelier.usinage.texte')}</p>
  </div>
</section>

<section class="plans conteneur" id="plans">
  <div class="plans-tete">
    <h2 class="titre-moyen" data-anime="lignes">${c.t('atelier.usinage.plans')}</h2>
    <p data-anime>${c.t('atelier.usinage.plansTexte')}</p>
  </div>
  <ul class="plans-liste" data-anime="cascade">
    ${[['plan-ferox', 'FEROX'], ['plan-astral', 'ASTRAL'], ['plan-orba', 'ORBA']].map(([n, nom]) => html`<li><a class="plan-vignette" id="${n}" href="/assets/images/${n}-800.webp" data-visionneuse aria-label="${c.s('atelier.usinage.ouvrir')} ${nom}">${c.media({ nom: n, alt: `${c.s('atelier.usinage.planAlt')} ${nom}`, classe: 'plan-media', sizes: '(max-width: 760px) 90vw, 30vw' })}<span>${nom}</span></a></li>`)}
  </ul>
</section>

<section class="fin fin--court" id="fin">
  ${c.media({ nom: 'pontets-cordes', alt: '', classe: 'fin-media', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur fin-contenu">
    <h2 class="titre-geant" data-anime="lignes">${c.t('atelier.fin.titre')}</h2>
    <p data-anime>${c.t('atelier.fin.texte')}</p>
    <p class="fin-actions" data-anime>
      ${c.lien('showroom', { ancre: 'contact', params: 'sujet=devis', classe: 'bouton', texte: c.t('atelier.fin.devis') })}
      ${c.lien('showroom', { ancre: 'rendez-vous', classe: 'bouton bouton--contour', texte: c.t('atelier.fin.showroom') })}
    </p>
  </div>
</section>
`;
};
