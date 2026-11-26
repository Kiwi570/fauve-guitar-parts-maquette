/* Notre histoire : ouverture « 1956 » en très grands chiffres (compteur qui remonte de 2026), frise, la griffe, fabriquer français. */
import { html } from '../../outils/gabarit.mjs';
import { grok } from '../gabarits/images.mjs';

export const page = { cle: 'histoire', fichier: 'notre-histoire', imagePartage: 'equipe-1280.webp' };

export default (c) => {
  const etapes = [
    { n: 1, image: grok('tour-ancien', 'p-orba'), alt: grok('tour-ancien', '') ? c.s('histoire.frise.alt1') : c.s('catalogue.fiche.repliOrba') },
    { n: 2, image: grok('usinage', 'true-axis'), alt: grok('usinage', '') ? c.s('histoire.frise.alt2') : c.s('atelier.axe.alt') },
    { n: 3, image: 'reglage', alt: c.s('histoire.griffe.alt2') },
    { n: 4, image: 'collection', alt: c.s('histoire.frise.alt4') },
    { n: 5, image: 'tiroir', alt: c.s('histoire.frise.alt5') },
  ];
  return html`
<section class="ouv-histoire" id="debut">
  <div class="conteneur ouv-histoire-haut">
    <p class="millesime" data-effet="millesime" aria-hidden="true" data-audit-ignorer><span data-millesime>1956</span></p>
    <div class="ouv-histoire-texte">
      <p class="surtitre" data-anime="gsap" data-ouv>${c.t('histoire.ouverture.surtitre')}</p>
      <h1 class="titre-grand"><span class="ligne-masque"><span class="ouv-ligne" data-anime="gsap">${c.t('histoire.ouverture.titre')}</span></span></h1>
      <p class="masque-ecran-tres-bas" data-anime="gsap" data-ouv>${c.t('histoire.ouverture.texte')}</p>
      <p class="hero-actions" data-anime="gsap" data-ouv>${c.lien('catalogue', { ancre: 'collection', classe: 'bouton', texte: c.t('histoire.ouverture.action'), attrs: 'data-action-principale' })}</p>
      <p class="hero-info" data-info-cle data-anime="gsap" data-ouv>${c.t('histoire.ouverture.info')}</p>
    </div>
  </div>
  ${c.media({ nom: 'equipe', alt: c.s('histoire.frise.alt3'), cadrage: '50% 50%', priorite: true, classe: 'ouv-histoire-bandeau', sizes: '100vw', attrs: 'data-fx="parallaxe" data-iris-centre' })}
</section>

<section class="frise conteneur" id="frise">
  <h2 class="titre-grand" data-anime="lignes">${c.tb('histoire.frise.titre')}</h2>
  <div class="frise-piste">
  <svg class="frise-trait" viewBox="0 0 4 100" preserveAspectRatio="none" aria-hidden="true" data-fx="trace" data-visuel><path d="M2 0V100" pathLength="1"/></svg>
  <ol class="frise-liste">
    ${etapes.map((e) => html`<li class="frise-etape" data-anime>
      <p class="frise-annee">${c.t(`histoire.frise.e${e.n}a`)}</p>
      <div class="frise-corps">
        <h3>${c.t(`histoire.frise.e${e.n}`)}</h3>
        <p>${c.t(`histoire.frise.e${e.n}t`)}</p>
      </div>
      ${c.media({ nom: e.image, alt: e.alt, classe: 'frise-media', sizes: '(max-width: 760px) 90vw, 28vw' })}
    </li>`)}
  </ol>
  </div>
</section>

<section class="griffe clair" id="griffe">
  <div class="conteneur griffe-grille">
    <div class="griffe-images">
      ${c.media({ nom: 'gravure', alt: c.s('histoire.griffe.alt3'), cadrage: '52% 55%', classe: 'griffe-grande', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-anime="rideau"' })}
      ${c.media({ nom: 'griffe', alt: c.s('histoire.griffe.alt'), cadrage: '42% 50%', classe: 'griffe-petite', sizes: '(max-width: 760px) 40vw, 16vw', attrs: 'data-fx="vitesse"' })}
    </div>
    <div>
      <h2 class="titre-grand" data-anime="lignes">${c.tb('histoire.griffe.titre')}</h2>
      <p data-anime>${c.t('histoire.griffe.texte')}</p>
      <p data-anime>${c.lien('atelier', { classe: 'lien-fleche', texte: c.t('accueil.esprit.lien') })}</p>
    </div>
  </div>
</section>

<section class="france" id="fabriquer-francais">
  ${c.media({ nom: grok('alpes-soir', 'details'), alt: grok('alpes-soir', '') ? c.s('histoire.france.alt') : c.s('atelier.details.alt'), classe: 'france-media', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur france-contenu">
    <h2 class="titre-geant" data-anime="lignes">${c.tb('histoire.france.titre')}</h2>
    <p data-anime>${c.t('histoire.france.texte')}</p>
    <ul class="chiffres chiffres--deux" data-anime="cascade">
      <li><strong class="chiffre" data-compteur="4">4</strong><span>${c.t('histoire.france.c1')}</span></li>
      <li><strong class="chiffre" data-compteur="70">70</strong><span>${c.t('histoire.france.c2')}</span></li>
    </ul>
  </div>
</section>

<section class="fin fin--court" id="fin">
  ${c.media({ nom: 'astral-cuivre', alt: '', classe: 'fin-media', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur fin-contenu">
    <h2 class="titre-geant" data-anime="lignes">${c.tb('histoire.fin.titre')}</h2>
    <p data-anime>${c.t('histoire.fin.texte')}</p>
    <p class="fin-actions" data-anime>
      ${html`<a class="bouton" href="${c.url('showroom', '', 'sujet=devis')}" data-devis-ouvrir data-sans-transition>${c.t('histoire.fin.devis')}</a>`}
      ${c.lien('showroom', { ancre: 'rendez-vous', classe: 'bouton bouton--contour', texte: c.t('histoire.fin.showroom') })}
    </p>
  </div>
</section>
`;
};
