/* Accueil FAUVE guitar parts v1.1 : direction « Taillé dans la masse ».
   Premier écran (lampe d'établi) → collection (fond clair) → vue éclatée et technologies → bouton à composer
   → l'esprit et 1956 (fond clair) → toucher avant de choisir (showroom et luthiers) → appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { svgEclatee } from '../gabarits/eclatee.mjs';
import { svgBouton } from '../gabarits/bouton.mjs';
import { grok } from '../gabarits/images.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ouverture-orba-1280.webp' };

export default (c) => {
  const cat = c.donnees.catalogue;
  const chevalets = cat.produits.filter((p) => p.famille === 'chevalets');
  const nb = (f) => cat.produits.filter((p) => p.famille === f).length;
  const devis = (texte, attrs = '') => html`<a class="bouton" href="${c.url('showroom', '', 'sujet=devis')}" data-devis-ouvrir data-sans-transition${brut(attrs ? ' ' + attrs : '')}>${texte}</a>`;
  return html`
<section class="hero" id="debut">
  <div class="hero-texte">
    <p class="surtitre" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre"><span class="ligne-masque"><span data-anime="gsap" class="hero-ligne">${c.t('accueil.hero.titre1')}</span></span><span class="ligne-masque"><span data-anime="gsap" class="hero-ligne">${c.t('accueil.hero.titre2')}</span></span><span class="ligne-masque"><span data-anime="gsap" class="hero-ligne"><em>${c.t('accueil.hero.titre3')}</em></span></span></h1>
    <p class="hero-intro masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions" data-anime="gsap">
      ${devis(c.t('accueil.hero.action'), 'data-action-principale data-survol="magnetique"')}
      ${c.lien('catalogue', { ancre: 'collection', classe: 'bouton bouton--contour masque-ecran-tres-bas', texte: c.t('accueil.hero.secondaire') })}
    </p>
    <p class="hero-info" data-info-cle data-anime="gsap">${c.t('accueil.hero.info')}</p>
  </div>
  <div class="hero-scene" data-effet="lampe" data-souris data-grille="manipuler">
    ${c.media({ nom: 'ouverture-orba', alt: c.s('accueil.hero.alt'), cadrage: '47% 40%', cadrageMobile: '50% 45%', priorite: true, classe: 'hero-media', sizes: '(max-width: 760px) 100vw, 62vw', attrs: 'data-iris-centre' })}
    <span class="hero-ombre" aria-hidden="true"></span>
    <span class="hero-lueur" aria-hidden="true"></span>
    <svg class="hero-cotes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" data-effet="usinage">
      <path pathLength="1" d="M30 82H66M30 79V85M66 79V85"/>
      <path pathLength="1" d="M74 22V70M71 22H77M71 70H77"/>
      <path pathLength="1" class="hero-cotes-fines" d="M28 18H72M28 18V76M72 18V76M28 76H72"/>
    </svg>
    <p class="hero-cote" aria-hidden="true">${c.t('accueil.hero.cote')}</p>
    <p class="hero-aide" aria-hidden="true"><span class="aide-souris">${c.t('accueil.hero.aide')}</span><span class="aide-tactile">${c.t('accueil.hero.aideTactile')}</span></p>
  </div>
</section>

<section class="collection clair" id="collection">
  <div class="conteneur">
    <div class="collection-tete">
      <div>
        <p class="surtitre" data-anime>${c.t('accueil.collection.surtitre')}</p>
        <h2 class="titre-grand" data-anime="lignes">${c.tb('accueil.collection.titre')}</h2>
      </div>
      <p data-anime>${c.t('accueil.collection.texte')}</p>
    </div>
    <ul class="familles" data-anime="cascade">
      ${cat.familles.map((f) => html`<li class="famille">
        <a href="${c.url('catalogue', 'collection', 'famille=' + f.id)}" data-libelle="${c.libelle('catalogue')}" class="famille-lien">
          ${c.media({ nom: f.image, alt: '', classe: 'famille-media', sizes: '(max-width: 760px) 90vw, 30vw' })}
          <span class="famille-nom">${f.nom}</span>
          <span class="famille-info">${nb(f.id) ? c.t('accueil.collection.modeles', { n: nb(f.id) }) : f.texte}</span>
        </a>
      </li>`)}
    </ul>
    <div class="rail-tete">
      <h3 class="titre-moyen" data-anime="lignes">${c.tb('accueil.collection.railTitre')}</h3>
      <p data-anime>${c.t('accueil.collection.railTexte')}</p>
      <p class="rail-boutons" data-anime><button type="button" class="rond" data-rail-prec aria-label="${c.s('commun.precedent')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="rond" data-rail-suiv aria-label="${c.s('commun.suivant')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></p>
    </div>
  </div>
  <div class="rail" data-rail tabindex="0" role="region" aria-label="${c.s('accueil.collection.region')}"><ul class="rail-liste" data-anime="cascade">
    ${chevalets.map((p, i) => html`<li class="rail-carte" data-fx="vitesse">
      <a href="${c.url('catalogue', '', 'modele=' + p.id)}" data-libelle="${c.libelle('catalogue')}">
        ${c.media({ nom: p.image, alt: p.nom, classe: 'rail-media', sizes: '(max-width: 760px) 72vw, 26vw', priorite: i < 4 })}
        <span class="rail-nom">${p.nom}</span>
        <span class="rail-type">${cat.types.find((t) => t.id === p.type).nom}</span>
      </a>
    </li>`)}
  </ul></div>
  <p class="conteneur collection-lien" data-anime>${c.lien('catalogue', { ancre: 'collection', classe: 'bouton bouton--sombre', texte: c.t('accueil.collection.lien') })}</p>
</section>

<section class="vec" id="eclatee" aria-labelledby="vec-titre">
  <div class="vec__cadre conteneur">
    <div class="vec__tete">
      <p class="surtitre">${c.t('accueil.eclatee.surtitre')}</p>
      <h2 class="vec__titre" id="vec-titre">${c.tb('accueil.eclatee.titre')}</h2>
      <p class="vec__intro">${c.t('accueil.eclatee.intro')}</p>
    </div>
    <div class="vec__scene">
      <div class="vec__plan" data-effet="eclatee" data-visuel>
        ${svgEclatee()}
        <p class="vec__mention">${c.t('accueil.eclatee.mention')}</p>
      </div>
    </div>
    <div class="vec__pieces">
      <p class="vec__liste-titre surtitre" id="vec-liste">${c.t('accueil.eclatee.liste')}</p>
      <ol class="vec__liste" aria-labelledby="vec-liste">
        ${[1, 2, 3, 4, 5].map((i) => html`<li><button type="button" class="vec__legende" data-piece="${i}" data-nom="${c.s('accueil.eclatee.p' + i)}" aria-pressed="false"><span class="vec__num">0${i}</span><span class="vec__nom">${c.t('accueil.eclatee.p' + i)}<small>${c.t('accueil.eclatee.t' + i)}</small></span></button></li>`)}
      </ol>
      <ul class="technos-puces">
        <li>${c.lien('atelier', { ancre: 'true-axis', texte: 'True Axis™' })}</li>
        <li>${c.lien('atelier', { ancre: 'true-radius', texte: 'True Radius™' })}</li>
        <li>${c.lien('atelier', { ancre: 'true-load-path', texte: 'True Load Path™' })}</li>
      </ul>
    </div>
  </div>
</section>

<section class="composeur" id="bouton">
  <div class="conteneur composeur-grille">
    <div class="composeur-texte">
      <p class="surtitre" data-anime>${c.t('accueil.bouton.surtitre')}</p>
      <h2 class="titre-grand" data-anime="lignes">${c.tb('accueil.bouton.titre')}</h2>
      <p data-anime>${c.t('accueil.bouton.texte')}</p>
      <form class="composeur-choix" data-composeur-choix data-anime>
        <fieldset><legend>${c.t('accueil.bouton.modele')}</legend>
          ${['sentinel', 'legacy', 'crown', 'classic'].map((m, i) => html`<label class="pastille"><input type="radio" name="modele" value="${m}"${i === 0 ? brut(' checked') : ''}><span>${m.toUpperCase()}</span></label>`)}
        </fieldset>
        <fieldset><legend>${c.t('accueil.bouton.corps')}</legend>
          ${['aluminium', 'laiton', 'acier'].map((m, i) => html`<label class="pastille pastille--matiere"><input type="radio" name="corps" value="${m}"${i === 0 ? brut(' checked') : ''}><span><i class="m-${m}" aria-hidden="true"></i>${c.t('accueil.bouton.' + m)}</span></label>`)}
        </fieldset>
        <fieldset><legend>${c.t('accueil.bouton.coeur')}</legend>
          ${['laiton', 'acier', 'aluminium'].map((m, i) => html`<label class="pastille pastille--matiere"><input type="radio" name="coeur" value="${m}"${i === 0 ? brut(' checked') : ''}><span><i class="m-${m}" aria-hidden="true"></i>${c.t('accueil.bouton.' + m)}</span></label>`)}
        </fieldset>
        <fieldset><legend>${c.t('accueil.bouton.finition')}</legend>
          ${['brute', 'vieillie'].map((m, i) => html`<label class="pastille"><input type="radio" name="finition" value="${m}"${i === 0 ? brut(' checked') : ''}><span>${c.t('accueil.bouton.' + m)}</span></label>`)}
        </fieldset>
      </form>
      <p class="composeur-mention" data-anime>${c.t('accueil.bouton.mention')}</p>
    </div>
    <div class="composeur-objet">
      <div class="bouton-scene" data-effet="bouton" data-bouton data-grille="manipuler" role="slider" tabindex="0" aria-label="${c.s('accueil.bouton.rotation')}" aria-valuemin="0" aria-valuemax="10" aria-valuenow="5" aria-valuetext="5">
        ${svgBouton()}
      </div>
      <p class="bouton-valeur" aria-hidden="true"><span>${c.t('accueil.bouton.valeur')}</span> <output data-bouton-valeur>5,0</output></p>
      <p class="bouton-aide"><span class="aide-souris">${c.t('accueil.bouton.aide')}</span><span class="aide-tactile">${c.t('accueil.bouton.aideTactile')}</span></p>
      <p><button type="button" class="bouton bouton--contour" data-bouton-devis>${c.t('accueil.bouton.ajouter')}</button></p>
    </div>
  </div>
</section>

<section class="esprit clair" id="esprit">
  <div class="conteneur esprit-grille">
    <div class="esprit-texte">
      <p class="surtitre" data-anime>${c.t('accueil.esprit.surtitre')}</p>
      <h2 class="titre-grand" data-anime="mots">${c.tb('accueil.esprit.titre')}</h2>
      <p data-anime>${c.t('accueil.esprit.texte')}</p>
      <p class="phrase" data-anime="lignes">${c.t('accueil.esprit.phrase')}</p>
    </div>
    ${c.media({ nom: 'esprit', alt: c.s('accueil.esprit.alt'), cadrage: '48% 62%', classe: 'esprit-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="parallaxe"' })}
  </div>
  <div class="conteneur esprit-histoire">
    <div class="esprit-histoire-texte">
      <p class="surtitre" data-anime>${c.t('accueil.histoire.surtitre')}</p>
      <p data-anime>${c.t('accueil.histoire.texte')}</p>
      <p data-anime>${c.lien('histoire', { classe: 'lien-fleche', texte: c.t('accueil.histoire.lien') })}</p>
    </div>
    <ul class="chiffres" data-anime="cascade">
      <li><strong class="chiffre" data-compteur="1956">1956</strong><span>${c.t('accueil.histoire.c1')}</span></li>
      <li><strong class="chiffre" data-compteur="4">4</strong><span>${c.t('accueil.histoire.c2')}</span></li>
      <li><strong class="chiffre" data-compteur="6">6</strong><span>${c.t('accueil.histoire.c3')}</span></li>
      <li><strong class="chiffre chiffre--mot">${c.t('accueil.histoire.c4n')}</strong><span>${c.t('accueil.histoire.c4')}</span></li>
    </ul>
  </div>
</section>

<section class="toucher" id="showroom">
  <div class="conteneur">
    <div class="toucher-tete">
      <p class="surtitre" data-anime>${c.t('accueil.toucher.surtitre')}</p>
      <h2 class="titre-grand" data-anime="lignes">${c.tb('accueil.toucher.titre')}</h2>
    </div>
    <div class="toucher-grille">
      <article class="toucher-carte">
        ${c.media({ nom: 'tiroir', alt: c.s('accueil.showroom.alt'), cadrage: '55% 55%', classe: 'toucher-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="zoom"' })}
        <h3>${c.t('accueil.showroom.titre')}</h3>
        <p>${c.t('accueil.showroom.texte')}</p>
        <p class="horaires">${c.t('commun.horaires')}</p>
        <p>${c.lien('showroom', { ancre: 'rendez-vous', classe: 'bouton', texte: c.t('accueil.showroom.action') })}</p>
      </article>
      <article class="toucher-carte" id="luthiers">
        <ul class="logos" data-anime="cascade" aria-label="${c.s('accueil.luthiers.region')}">${c.donnees.partenaires.map((p) => html`<li><img src="/assets/images/${p.image}-240.webp" alt="${p.nom}" width="240" height="180" loading="lazy"></li>`)}</ul>
        <h3>${c.t('accueil.luthiers.titre')}</h3>
        <p>${c.t('accueil.luthiers.texte')}</p>
        <p class="encart">${c.t('accueil.luthiers.particulier')}</p>
        <p>${c.lien('showroom', { ancre: 'contact', params: 'sujet=luthier', classe: 'lien-fleche', texte: c.t('accueil.luthiers.lien') })}</p>
      </article>
    </div>
  </div>
</section>

<section class="fin" id="fin">
  ${c.media({ nom: grok('copeaux', 'pontets-cordes'), alt: '', cadrage: '50% 50%', classe: 'fin-media', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur fin-contenu">
    <h2 class="titre-geant" data-anime="lignes">${c.tb('accueil.fin.titre')}</h2>
    <p data-anime>${c.t('accueil.fin.texte')}</p>
    <p class="fin-actions" data-anime>
      ${devis(c.t('accueil.fin.devis'), 'data-survol="magnetique"')}
      ${c.lien('catalogue', { ancre: 'collection', classe: 'bouton bouton--contour', texte: c.t('accueil.fin.catalogue') })}
    </p>
  </div>
</section>
`;
};
