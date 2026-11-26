/* Collection : grand titre puis bandeau et onglets des familles, pros et particuliers, filtres dans l'adresse,
   cartes avec « Ajouter au devis », une fiche par modèle (lien ?modele=…), mécaniques et accessoires, FAQ pro. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'catalogue', fichier: 'collection', imagePartage: 'p-aeon-x-1600.webp' };

export default (c) => {
  const cat = c.donnees.catalogue;
  const type = (id) => cat.types.find((t) => t.id === id)?.nom || '';
  const techno = (id) => cat.technos.find((t) => t.id === id)?.nom || '';
  const nb = (f) => cat.produits.filter((p) => p.famille === f).length;
  return html`
<section class="ouv-catalogue" id="debut">
  <div class="conteneur ouv-catalogue-tete">
    <div>
      <p class="surtitre" data-anime="gsap" data-ouv>${c.t('catalogue.ouverture.surtitre')}</p>
      <h1 class="titre-geant"><span class="ligne-masque"><span class="ouv-ligne" data-anime="gsap">${c.t('catalogue.ouverture.titre')}</span></span></h1>
    </div>
    <div class="ouv-catalogue-cote">
      <p class="masque-ecran-tres-bas" data-anime="gsap" data-ouv>${c.t('catalogue.ouverture.texte')}</p>
      <p class="hero-actions" data-anime="gsap" data-ouv><a class="bouton" href="?famille=chevalets#collection" data-action-principale data-sans-transition>${c.t('catalogue.ouverture.action')}</a></p>
      <p class="hero-info" data-info-cle data-anime="gsap" data-ouv>${c.t('catalogue.ouverture.info')}</p>
    </div>
  </div>
  <div class="ouv-catalogue-bandeau">
    ${c.media({ nom: 'p-aeon-x', alt: c.s('catalogue.ouverture.alt'), cadrage: '45% 52%', priorite: true, classe: 'bandeau-media', sizes: '100vw', attrs: 'data-iris-centre data-fx="parallaxe"' })}
    <ul class="onglets" data-masque-barre data-effet="tiroirs">
      ${cat.familles.map((f) => html`<li data-anime="gsap"><a href="?famille=${f.id}#collection" data-sans-transition data-onglet="${f.id}"><span class="onglet-nom">${f.court}</span><span class="onglet-n">${nb(f.id) ? String(nb(f.id)).padStart(2, '0') : '—'}</span></a></li>`)}
    </ul>
  </div>
</section>

<section class="pro conteneur" id="pro" data-anime="cascade">
  <h2 class="visuellement-cache">${c.t('catalogue.pro.titre')}</h2>
  <div class="pro-carte">
    <svg class="pro-icone" viewBox="0 0 48 48" aria-hidden="true" data-visuel><rect x="6" y="14" width="36" height="26" rx="3"/><path d="M17 14V9h14v5M6 24h36"/></svg>
    <h3>${c.t('catalogue.pro.proTitre')}</h3>
    <p>${c.t('catalogue.pro.proTexte')}</p>
    <p>${c.lien('showroom', { ancre: 'contact', params: 'sujet=compte', classe: 'bouton', texte: c.t('catalogue.pro.proAction') })}</p>
  </div>
  <div class="pro-carte pro-carte--part">
    <svg class="pro-icone" viewBox="0 0 48 48" aria-hidden="true" data-visuel><circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="5"/><path d="M24 8v6M24 34v6"/></svg>
    <h3>${c.t('catalogue.pro.partTitre')}</h3>
    <p>${c.t('catalogue.pro.partTexte')}</p>
    <p>${c.lien('showroom', { ancre: 'contact', params: 'sujet=luthier', classe: 'bouton bouton--contour', texte: c.t('catalogue.pro.partAction') })}</p>
  </div>
</section>

<section class="catalogue clair" id="collection">
  <div class="conteneur">
    <div class="catalogue-tete">
      <h2 class="titre-grand" data-anime="lignes">${c.tb('catalogue.filtres.titre')}</h2>
    </div>
    <form class="filtres" data-filtres role="search">
      <fieldset class="filtres-groupe filtres-familles"><legend class="visuellement-cache">${c.t('catalogue.filtres.famille')}</legend>
        <label class="puce"><input type="radio" name="famille" value="" checked><span>${c.t('catalogue.filtres.toutes')}</span></label>
        ${cat.familles.map((f) => html`<label class="puce${nb(f.id) ? '' : ' puce--vide'}"><input type="radio" name="famille" value="${f.id}"><span>${f.court}</span></label>`)}
      </fieldset>
      <div class="champ champ--compact"><label for="f-type">${c.t('catalogue.filtres.type')}</label><select id="f-type" name="type"><option value="">${c.t('catalogue.filtres.tous')}</option>${cat.types.map((t) => html`<option value="${t.id}">${t.nom}</option>`)}</select></div>
      <div class="champ champ--compact"><label for="f-techno">${c.t('catalogue.filtres.techno')}</label><select id="f-techno" name="techno"><option value="">${c.t('catalogue.filtres.toutes')}</option>${cat.technos.map((t) => html`<option value="${t.id}">${t.nom}</option>`)}</select></div>
      <div class="champ champ--compact filtres-recherche"><label for="recherche">${c.t('catalogue.filtres.recherche')}</label><input id="recherche" name="q" type="search" placeholder="${c.s('catalogue.filtres.placeholder')}" autocomplete="off"></div>
      <p class="filtres-compte" data-compte data-sur-demande="${c.s('catalogue.filtres.surDemande')}" aria-live="polite">${c.t('catalogue.filtres.resultats', { n: cat.produits.length })}</p>
    </form>
    <ul class="produits" data-produits data-anime="cascade">
      ${cat.produits.map((p) => html`<li class="produit" id="modele-${p.id}" data-produit="${p.id}" data-famille="${p.famille}" data-type="${p.type}" data-techno="${p.techno.join(' ')}" data-cherche="${[p.nom, type(p.type), p.resume, p.compat, ...p.techno.map(techno)].join(' ')}">
        <a class="produit-lien" href="?modele=${p.id}" data-fiche="${p.id}" data-sans-transition>
          ${c.media({ nom: p.image, alt: p.nom, classe: 'produit-media', sizes: '(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 30vw' })}
          <span class="produit-type">${type(p.type)}</span>
          <span class="produit-nom">${p.nom.split(' ').map((m, i) => html`${i ? ' ' : ''}<span class="insecable">${m}</span>`)}</span>
          <span class="produit-resume">${p.resume}</span>
          ${p.techno.length ? html`<span class="produit-technos">${p.techno.map((t) => html`<span>${techno(t)}</span>`)}</span>` : ''}
        </a>
        <p class="produit-actions">
          <a class="lien-fleche" href="?modele=${p.id}" data-fiche="${p.id}" data-sans-transition>${c.t('catalogue.carte.fiche')}<span class="visuellement-cache"> ${p.nom}</span></a>
          <button type="button" class="bouton bouton--petit" data-devis-ajouter="${p.id}" data-devis-nom="${p.nom}" data-devis-image="${p.image}"><span class="ajout-texte">${c.t('catalogue.carte.ajouter')}</span><span class="ajout-court" aria-hidden="true">+ ${c.t('commun.devis')}</span><span class="ajout-fait">${c.t('catalogue.carte.ajoute')}</span><span class="visuellement-cache"> : ${p.nom}</span></button>
        </p>
      </li>`)}
    </ul>
    <p class="produits-aucun" data-aucun hidden>${c.t('catalogue.filtres.aucun')} <button type="button" class="lien-fleche" data-effacer>${c.t('catalogue.filtres.effacer')}</button></p>
    <div class="autres" id="mecaniques" data-autres>
      ${c.media({ nom: 'famille-mecaniques', alt: c.s('catalogue.autres.alt'), classe: 'autres-media', sizes: '(max-width: 760px) 100vw, 32vw', attrs: 'data-anime="rideau"' })}
      <div>
        <h3 class="titre-moyen" data-anime="lignes">${c.tb('catalogue.autres.titre')}</h3>
        <p data-anime>${c.t('catalogue.autres.texte')}</p>
        <p data-anime>${html`<a class="bouton" href="${c.url('showroom', '', 'sujet=devis')}" data-devis-ouvrir data-sans-transition>${c.t('catalogue.autres.action')}</a>`}</p>
      </div>
    </div>
  </div>
</section>

<section class="fiches conteneur" id="fiches" data-fiches>
  ${cat.produits.map((p) => html`<article class="fiche" id="fiche-${p.id}" data-fiche-contenu="${p.id}" aria-labelledby="fiche-titre-${p.id}">
    ${c.media({ nom: p.image, alt: p.nom, classe: 'fiche-media', sizes: '(max-width: 760px) 100vw, 46vw' })}
    <div class="fiche-texte">
      <p class="surtitre">${type(p.type)}</p>
      <h2 class="titre-moyen" id="fiche-titre-${p.id}">${p.nom}</h2>
      <p class="fiche-resume">${p.resume}</p>
      <h3>${c.t('catalogue.fiche.caracteristiques')}</h3>
      <ul class="fiche-points">${p.points.map((x) => html`<li>${x}</li>`)}</ul>
      <h3>${c.t('catalogue.fiche.compat')}</h3>
      <p>${p.compat}</p>
      <h3>${c.t('catalogue.fiche.options')}</h3>
      <p class="fiche-doux">${c.t('catalogue.fiche.optionsTexte')}</p>
      ${p.famille === 'chevalets' ? html`<p class="fiche-doux">${c.t('catalogue.fiche.gaucher')}</p>` : ''}
      ${p.plan ? html`<div><a class="plan-lien" href="/assets/images/${p.plan}-800.webp" data-visionneuse aria-label="${c.s('catalogue.fiche.plan') + ' ' + p.nom}">${c.media({ nom: p.plan, alt: c.s('catalogue.fiche.plan') + ' ' + p.nom, classe: 'plan-mini', sizes: '160px' })}<span>${c.t('catalogue.fiche.plan')}</span></a></div>` : ''}
      <p class="fiche-actions"><button type="button" class="bouton" data-devis-ajouter="${p.id}" data-devis-nom="${p.nom}" data-devis-image="${p.image}"><span class="ajout-texte">${c.t('catalogue.carte.ajouter')}</span><span class="ajout-fait">${c.t('catalogue.carte.ajoute')}</span></button></p>
      <p class="fiche-mention">${c.t('catalogue.fiche.photo')}</p>
    </div>
  </article>`)}
</section>

<div class="fenetre-fiche" data-fenetre-fiche data-recouvrement hidden>
  <div class="fenetre-fond" data-fiche-fermer></div>
  <div class="fenetre-panneau" role="dialog" aria-modal="true" aria-label="${c.s('catalogue.fiche.caracteristiques')}" tabindex="-1">
    <div class="fenetre-barre">
      <button type="button" class="rond" data-fiche-prec aria-label="${c.s('catalogue.fiche.precedente')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button type="button" class="rond" data-fiche-suiv aria-label="${c.s('catalogue.fiche.suivante')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
      <button type="button" class="rond" data-fiche-fermer aria-label="${c.s('catalogue.fiche.fermer')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <div class="fenetre-contenu" data-fiche-place></div>
  </div>
</div>

<section class="faq conteneur" id="faq">
  <div class="faq-tete">
    <h2 class="titre-moyen faq-titre" data-anime="lignes">${c.tb('catalogue.faq.titre')}</h2>
    ${c.media({ nom: 'pontets-cordes', alt: c.s('atelier.axe.alt'), classe: 'faq-media', sizes: '(max-width: 760px) 100vw, 34vw', attrs: 'data-fx="parallaxe"' })}
  </div>
  <div class="faq-liste" data-anime="cascade">
    ${c.donnees.faq.map((f) => html`<details class="faq-item"><summary>${f.q}</summary><p>${f.r}</p></details>`)}
  </div>
</section>

<section class="fin fin--court" id="fin">
  ${c.media({ nom: 'tiroir', alt: '', classe: 'fin-media', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur fin-contenu">
    <h2 class="titre-geant" data-anime="lignes">${c.tb('catalogue.fin.titre')}</h2>
    <p data-anime>${c.t('catalogue.fin.texte')}</p>
    <p class="fin-actions" data-anime>
      <button type="button" class="bouton" data-devis-ouvrir>${c.t('catalogue.fin.devis')}</button>
      ${c.lien('showroom', { ancre: 'contact', params: 'sujet=mesure', classe: 'bouton bouton--contour', texte: c.t('catalogue.fin.contact') })}
    </p>
  </div>
</section>
`;
};
