/* Page 404 : « Pièce introuvable », une vis à côté de son tracé (Grok), ou la plaque gravée du client en repli. */
import { html } from '../../outils/gabarit.mjs';
import { grok } from '../gabarits/images.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  ${c.media({ nom: grok('page-404', 'gravure'), alt: c.s('introuvable.alt'), cadrage: '60% 50%', priorite: true, classe: 'introuvable-media', sizes: '100vw', attrs: 'data-iris-centre data-fx="zoom"' })}
  <div class="conteneur introuvable-texte">
    <p class="surtitre">404</p>
    <h1 class="titre-geant" data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-anime>${c.t('introuvable.texte')}</p>
    <p class="hero-actions" data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('catalogue', { ancre: 'collection', classe: 'bouton bouton--contour', texte: c.t('introuvable.collection') })}</p>
    <p class="hero-info" data-info-cle>${c.t('commun.horaires')}</p>
  </div>
</section>
`;
