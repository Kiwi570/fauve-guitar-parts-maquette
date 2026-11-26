/* Accueil FAUVE guitar parts : direction « Taillé dans la masse ».
   Ouverture usinée (intro du gabarit commun) → esprit → vue éclatée → technologies → collection (fond clair)
   → bouton à composer → depuis 1956 → luthiers → showroom → appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { svgEclatee } from '../gabarits/eclatee.mjs';
import { svgBouton } from '../gabarits/bouton.mjs';
import { grok } from '../gabarits/images.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ouverture-orba-1280.webp' };

const arc = brut(`<svg class="radius-svg" viewBox="0 0 320 150" aria-hidden="true" data-visuel>
  <path class="radius-touche" d="M20 118 Q160 58 300 118" pathLength="1"/>
  <g class="radius-pontets">
    <rect class="radius-p" data-paire="0" x="38" y="96" width="70" height="22" rx="6"/>
    <rect class="radius-p" data-paire="1" x="125" y="80" width="70" height="22" rx="6"/>
    <rect class="radius-p" data-paire="2" x="212" y="96" width="70" height="22" rx="6"/>
  </g>
  <g class="radius-noms"><text x="73" y="140">E/A</text><text x="160" y="140">D/G</text><text x="247" y="140">B/E</text></g>
</svg>`);

export default (c) => {
  const cat = c.donnees.catalogue;
  const chevalets = cat.produits.filter((p) => p.famille === 'chevalets');
  const nb = (f) => cat.produits.filter((p) => p.famille === f).length;
  return html`
<section class="hero" id="debut">
  <div class="hero-texte">
    <p class="surtitre" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre"><span class="ligne-masque"><span data-anime="gsap" class="hero-ligne">${c.t('accueil.hero.titre1')}</span></span><span class="ligne-masque"><span data-anime="gsap" class="hero-ligne">${c.t('accueil.hero.titre2')}</span></span><span class="ligne-masque"><span data-anime="gsap" class="hero-ligne"><em>${c.t('accueil.hero.titre3')}</em></span></span></h1>
    <p class="hero-intro masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions" data-anime="gsap">
      ${c.lien('showroom', { ancre: 'contact', params: 'sujet=devis', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('catalogue', { ancre: 'collection', classe: 'bouton bouton--contour masque-ecran-tres-bas', texte: c.t('accueil.hero.secondaire') })}
    </p>
    <p class="hero-info" data-info-cle data-anime="gsap">${c.t('accueil.hero.info')}</p>
  </div>
  <div class="hero-scene" data-effet="reflet" data-souris>
    ${c.media({ nom: 'ouverture-orba', alt: c.s('accueil.hero.alt'), cadrage: '47% 40%', cadrageMobile: '50% 45%', priorite: true, classe: 'hero-media', sizes: '(max-width: 760px) 100vw, 62vw', attrs: 'data-iris-centre' })}
    <span class="hero-reflet" aria-hidden="true"></span>
    <svg class="hero-cotes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" data-effet="usinage">
      <path pathLength="1" d="M30 82H66M30 79V85M66 79V85"/>
      <path pathLength="1" d="M74 22V70M71 22H77M71 70H77"/>
      <path pathLength="1" class="hero-cotes-fines" d="M28 18H72M28 18V76M72 18V76M28 76H72"/>
    </svg>
    <p class="hero-cote" aria-hidden="true">${c.t('accueil.hero.cote')}</p>
  </div>
</section>

<section class="esprit conteneur" id="esprit">
  <div class="esprit-texte">
    <p class="surtitre" data-anime>${c.t('accueil.esprit.surtitre')}</p>
    <h2 class="titre-grand" data-anime="mots">${c.t('accueil.esprit.titre')}</h2>
    <p data-anime>${c.t('accueil.esprit.texte')}</p>
    <p class="phrase" data-anime="lignes">${c.t('accueil.esprit.phrase')}</p>
    <p data-anime>${c.lien('atelier', { classe: 'lien-fleche', texte: c.t('accueil.esprit.lien') })}</p>
  </div>
  ${c.media({ nom: 'esprit', alt: c.s('accueil.esprit.alt'), cadrage: '48% 62%', classe: 'esprit-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="parallaxe"' })}
</section>

<section class="vec" id="eclatee" aria-labelledby="vec-titre">
  <div class="vec__cadre conteneur">
    <div class="vec__tete">
      <p class="surtitre">${c.t('accueil.eclatee.surtitre')}</p>
      <h2 class="vec__titre" id="vec-titre">${c.t('accueil.eclatee.titre')}</h2>
      <p class="vec__intro">${c.t('accueil.eclatee.intro')}</p>
    </div>
    <div class="vec__scene">
      <div class="vec__plan" data-effet="eclatee" data-visuel>
        ${svgEclatee(c)}
        <p class="vec__mention">${c.t('accueil.eclatee.mention')}</p>
      </div>
    </div>
    <div class="vec__pieces">
      <p class="vec__liste-titre surtitre" id="vec-liste">${c.t('accueil.eclatee.liste')}</p>
      <ol class="vec__liste" aria-labelledby="vec-liste">
        ${[1, 2, 3, 4, 5].map((i) => html`<li><button type="button" class="vec__legende" data-piece="${i}" aria-pressed="false"><span class="vec__num">0${i}</span><span class="vec__nom">${c.t('accueil.eclatee.p' + i)}</span></button></li>`)}
      </ol>
      <p>${c.lien('atelier', { ancre: 'details', classe: 'lien-fleche', texte: c.t('accueil.eclatee.lien') })}</p>
    </div>
  </div>
</section>

<section class="technos conteneur" id="technologies">
  <div class="technos-tete">
    <p class="surtitre" data-anime>${c.t('accueil.technos.surtitre')}</p>
    <h2 class="titre-moyen" data-anime="lignes">${c.t('accueil.technos.titre')}</h2>
  </div>
  <ol class="technos-liste" data-anime="cascade">
    <li class="techno">
      ${c.media({ nom: 'true-axis', alt: c.s('atelier.axe.alt'), cadrage: '45% 45%', classe: 'techno-media', sizes: '(max-width: 760px) 100vw, 30vw' })}
      <h3>True Axis™</h3>
      <p>${c.t('accueil.technos.axe')}</p>
    </li>
    <li class="techno techno--schema">
      <div class="techno-schema" data-effet="radius">${arc}<p class="techno-legende">${c.t('accueil.technos.legendeRadius')}</p></div>
      <h3>True Radius™</h3>
      <p>${c.t('accueil.technos.radius')}</p>
    </li>
    <li class="techno">
      ${c.media({ nom: 'rogue-finitions', alt: c.s('atelier.chemin.alt'), cadrage: '50% 55%', classe: 'techno-media', sizes: '(max-width: 760px) 100vw, 30vw' })}
      <h3>True Load Path™</h3>
      <p>${c.t('accueil.technos.chemin')}</p>
    </li>
  </ol>
  <p class="technos-lien" data-anime>${c.lien('atelier', { ancre: 'true-radius', classe: 'lien-fleche', texte: c.t('accueil.technos.lien') })}</p>
</section>

<section class="collection clair" id="collection">
  <div class="conteneur">
    <div class="collection-tete">
      <div>
        <p class="surtitre" data-anime>${c.t('accueil.collection.surtitre')}</p>
        <h2 class="titre-grand" data-anime="lignes">${c.t('accueil.collection.titre')}</h2>
      </div>
      <p data-anime>${c.t('accueil.collection.texte')}</p>
    </div>
    <ul class="familles" data-anime="cascade">
      ${cat.familles.map((f) => html`<li class="famille${f.image ? '' : ' famille--texte'}">
        <a href="${c.url('catalogue', 'collection', 'famille=' + f.id)}" data-libelle="${c.libelle('catalogue')}" class="famille-lien">
          ${f.image ? c.media({ nom: f.image, alt: '', classe: 'famille-media', sizes: '(max-width: 760px) 50vw, 24vw' }) : html`<span class="famille-motif" data-visuel aria-hidden="true"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="40"/><circle cx="60" cy="60" r="18"/><path d="M60 8V28M60 92V112M8 60H28M92 60H112"/></svg></span>`}
          <span class="famille-nom">${f.nom}</span>
          <span class="famille-info">${nb(f.id) ? c.t('accueil.collection.modeles', { n: nb(f.id) }) : c.t('accueil.collection.accessoires')}</span>
        </a>
      </li>`)}
    </ul>
    <div class="rail-tete">
      <h3 class="titre-moyen" data-anime="lignes">${c.t('accueil.collection.railTitre')}</h3>
      <p data-anime>${c.t('accueil.collection.railTexte')}</p>
      <p class="rail-boutons" data-anime><button type="button" class="rond" data-rail-prec aria-label="${c.s('commun.precedent')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="rond" data-rail-suiv aria-label="${c.s('commun.suivant')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></p>
    </div>
  </div>
  <div class="rail" data-rail tabindex="0" role="region" aria-label="${c.s('accueil.collection.region')}"><ul class="rail-liste" data-anime="cascade">
    ${chevalets.map((p) => html`<li class="rail-carte" data-fx="vitesse">
      <a href="${c.url('catalogue', '', 'modele=' + p.id)}" data-libelle="${c.libelle('catalogue')}">
        ${c.media({ nom: p.image, alt: p.nom, classe: 'rail-media', sizes: '(max-width: 760px) 72vw, 26vw' })}
        <span class="rail-nom">${p.nom}</span>
        <span class="rail-type">${cat.types.find((t) => t.id === p.type).nom}</span>
      </a>
    </li>`)}
  </ul></div>
  <p class="conteneur collection-lien" data-anime>${c.lien('catalogue', { ancre: 'collection', classe: 'bouton', texte: c.t('accueil.collection.lien') })}</p>
</section>

<section class="composeur" id="bouton">
  <div class="conteneur composeur-grille">
    <div class="composeur-texte">
      <p class="surtitre" data-anime>${c.t('accueil.bouton.surtitre')}</p>
      <h2 class="titre-grand" data-anime="lignes">${c.t('accueil.bouton.titre')}</h2>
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
      <div class="bouton-scene" data-effet="bouton" data-bouton role="slider" tabindex="0" aria-label="${c.s('accueil.bouton.rotation')}" aria-valuemin="0" aria-valuemax="10" aria-valuenow="5" aria-valuetext="5">
        ${svgBouton()}
      </div>
      <p class="bouton-valeur" aria-hidden="true"><span>${c.t('accueil.bouton.valeur')}</span> <output data-bouton-valeur>5,0</output></p>
      <p class="bouton-aide"><span class="aide-souris">${c.t('accueil.bouton.aide')}</span><span class="aide-tactile">${c.t('accueil.bouton.aideTactile')}</span></p>
      <p><button type="button" class="bouton bouton--contour" data-bouton-devis>${c.t('accueil.bouton.ajouter')}</button></p>
    </div>
  </div>
</section>

<section class="depuis" id="depuis-1956">
  ${c.media({ nom: grok('usinage', 'gravure'), alt: c.s('accueil.histoire.alt'), cadrage: '55% 50%', classe: 'depuis-media', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur depuis-contenu">
    <p class="surtitre" data-anime>${c.t('accueil.histoire.surtitre')}</p>
    <h2 class="titre-grand" data-anime="lignes">${c.t('accueil.histoire.titre')}</h2>
    <p class="depuis-texte" data-anime>${c.t('accueil.histoire.texte')}</p>
    <ul class="chiffres" data-anime="cascade">
      <li><strong class="chiffre" data-compteur="1956">1956</strong><span>${c.t('accueil.histoire.c1')}</span></li>
      <li><strong class="chiffre" data-compteur="4">4</strong><span>${c.t('accueil.histoire.c2')}</span></li>
      <li><strong class="chiffre" data-compteur="6">6</strong><span>${c.t('accueil.histoire.c3')}</span></li>
      <li><strong class="chiffre">0</strong><span>${c.t('accueil.histoire.c4')}</span></li>
    </ul>
    <p data-anime>${c.lien('histoire', { classe: 'lien-fleche', texte: c.t('accueil.histoire.lien') })}</p>
  </div>
</section>

<section class="luthiers" id="luthiers">
  <div class="conteneur luthiers-grille">
    ${c.media({ nom: 'griffe', alt: c.s('histoire.griffe.alt'), cadrage: '42% 50%', classe: 'luthiers-media', sizes: '(max-width: 760px) 100vw, 44vw', attrs: 'data-anime="rideau"' })}
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.luthiers.surtitre')}</p>
      <h2 class="titre-grand" data-anime="lignes">${c.t('accueil.luthiers.titre')}</h2>
      <p data-anime>${c.t('accueil.luthiers.texte')}</p>
      <p class="encart" data-anime>${c.t('accueil.luthiers.particulier')}</p>
      <p data-anime>${c.lien('showroom', { ancre: 'contact', params: 'sujet=luthier', classe: 'lien-fleche', texte: c.t('accueil.luthiers.lien') })}</p>
    </div>
  </div>
  <div class="ruban-section" role="region" aria-label="${c.s('accueil.luthiers.region')}">
    <div class="ruban" id="ruban-luthiers" data-boucle-css data-ruban>
      <ul class="ruban-logos">${[0, 1].map((k) => c.donnees.partenaires.map((p) => html`<li${k ? brut(' aria-hidden="true"') : ''}><img src="/assets/images/${p.image}-240.webp" alt="${k ? '' : p.nom}" width="240" height="180" loading="lazy"></li>`))}</ul>
    </div>
    <button type="button" class="ruban-pause" data-pause-pour="ruban-luthiers" data-libelle-pause="${c.s('commun.pause')}" data-libelle-lecture="${c.s('commun.lecture')}"><span data-libelle-bouton>${c.t('commun.pause')}</span></button>
  </div>
</section>

<section class="showroom-bloc conteneur" id="showroom">
  ${c.media({ nom: 'tiroir', alt: c.s('accueil.showroom.alt'), cadrage: '55% 55%', classe: 'showroom-media', sizes: '(max-width: 760px) 100vw, 56vw', attrs: 'data-fx="zoom"' })}
  <div class="showroom-texte">
    <p class="surtitre" data-anime>${c.t('accueil.showroom.surtitre')}</p>
    <h2 class="titre-grand" data-anime="lignes">${c.t('accueil.showroom.titre')}</h2>
    <p data-anime>${c.t('accueil.showroom.texte')}</p>
    <p class="horaires" data-anime>${c.t('commun.horaires')}</p>
    <p data-anime>${c.lien('showroom', { ancre: 'rendez-vous', classe: 'bouton', texte: c.t('accueil.showroom.action') })}</p>
  </div>
</section>

<section class="fin" id="fin">
  ${c.media({ nom: grok('copeaux', 'collection'), alt: '', cadrage: '50% 50%', classe: 'fin-media', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur fin-contenu">
    <h2 class="titre-geant" data-anime="lignes">${c.t('accueil.fin.titre')}</h2>
    <p data-anime>${c.t('accueil.fin.texte')}</p>
    <p class="fin-actions" data-anime>
      ${c.lien('showroom', { ancre: 'contact', params: 'sujet=devis', classe: 'bouton', texte: c.t('accueil.fin.devis'), attrs: 'data-survol="magnetique"' })}
      ${c.lien('catalogue', { ancre: 'collection', classe: 'bouton bouton--contour', texte: c.t('accueil.fin.catalogue') })}
    </p>
  </div>
</section>
`;
};
