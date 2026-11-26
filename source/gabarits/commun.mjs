/* Gabarit commun : head, en-tête, menu, pied de page, barre fixe du téléphone, voile.
   Les conventions data-* sont celles que lisent le socle JavaScript et l'audit (voir le README). */
import { html, brut } from '../../outils/gabarit.mjs';

const navigation = (c) => c.site.navigation.filter((cle) => c.pages[cle] && (c.pages[cle].langues || c.langues).includes(c.l));

function tete(c) {
  const p = c.page, cle = p.cle;
  const titre = c.s(`pages.${cle}.titre`), description = c.s(`pages.${cle}.description`);
  const ici = c.abs(c.url(cle));
  const imagePartage = c.abs(`/assets/partage/${p.partage === false ? 'accueil' : cle}-${c.l}.jpg`);
  const autres = c.alternatives(cle);
  const structure = c.donnees.structure ? JSON.stringify(c.donnees.structure).replace(/</g, '\\u003c') : '';
  return html`<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titre}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${ici}">
${autres.length > 1 ? autres.map((a) => html`<link rel="alternate" hreflang="${a.l}" href="${c.abs(a.url)}">\n`) : ''}${autres.length > 1 ? html`<link rel="alternate" hreflang="x-default" href="${c.abs(c.alternatives(cle)[0].url)}">` : ''}
<style>${brut(c.critique.css)}</style>
<script>${brut(c.critique.js)}</script>
${(c.site.polices || []).map((f) => html`<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>\n`)}<link rel="stylesheet" href="${c.asset('css/socle.css')}">
<link rel="stylesheet" href="${c.asset('css/site.css')}">
<link rel="modulepreload" href="${c.asset('js/site.js')}">
<link rel="modulepreload" href="${c.asset('js/socle/index.js')}">
<script src="/assets/vendor/gsap.min.js" defer></script>
<script src="/assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="/assets/vendor/SplitText.min.js" defer></script>
<script type="module" src="${c.asset('js/site.js')}"></script>
<meta name="theme-color" content="${c.site.couleurs.theme || c.site.couleurs.fond}">
<link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${c.site.nom}">
<meta property="og:locale" content="${c.l === 'fr' ? 'fr_FR' : c.l === 'en' ? 'en_GB' : c.l}">
<meta property="og:title" content="${titre}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${ici}">
<meta property="og:image" content="${imagePartage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${c.s(`pages.${p.partage === false ? 'accueil' : cle}.partageAlt`)}">
<meta name="twitter:card" content="summary_large_image">
${structure ? html`<script type="application/ld+json">${brut(structure)}</script>` : ''}
</head>`;
}

function entete(c) {
  const autreLangue = c.alternatives(c.page.cle).filter((a) => a.l !== c.l);
  return html`<header data-entete>
  <div class="entete-rangee">
    <a class="entete-logo" href="${c.url('accueil')}" data-libelle="${c.libelle('accueil')}" aria-label="${c.s('commun.logo')}"${c.page.cle === 'accueil' ? brut(' aria-current="page"') : ''}>
      <img src="/assets/images/logo-fauve.png" alt="" width="913" height="380">
    </a>
    <nav data-nav aria-label="${c.s('commun.navigation')}">
      <ul>${navigation(c).filter((k) => k !== 'accueil').map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    <div class="entete-actions">
      ${autreLangue.map((a) => html`<a class="entete-langue" href="${a.url}" hreflang="${a.l}" lang="${a.l}" data-langue="${a.l}" aria-label="${c.s('commun.langueAutre')}">${a.l}</a>`)}
      <button type="button" class="entete-devis" data-devis-ouvrir aria-label="${c.s('commun.devisAria')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z M15 3v4h4 M9 12h7 M9 16h7"/></svg><span class="entete-devis-texte">${c.t('commun.devis')}</span><span class="entete-devis-compte" data-devis-compte hidden>0</span></button>
      ${c.site.actionEntete ? html`<a class="bouton" href="${c.url(c.site.actionEntete.page, c.site.actionEntete.ancre || '', c.site.actionEntete.params || '')}" data-devis-ouvrir data-sans-transition>${c.t('commun.actionEntete')}</a>` : ''}
      <button type="button" data-menu-bouton aria-controls="menu" aria-expanded="false" data-libelle-ouvrir="${c.s('commun.menu')}" data-libelle-fermer="${c.s('commun.fermer')}"><span data-libelle-bouton>${c.t('commun.menu')}</span></button>
      <a class="menu-sansjs" href="#menu" data-menu-lien>${c.t('commun.menu')}</a>
    </div>
  </div>
</header>
<script>/* Avant le premier affichage : rangées de la navigation (même règle que ajusterNav dans assets/js/socle/entete.js)
   et hauteur réelle de l'en-tête, pour que rien ne saute quand le JavaScript du site prend la main. */
(function () {
  var h = document.documentElement, u = document.querySelector('[data-nav] ul'), e = document.querySelector('[data-entete]');
  if (u) {
    var deborde = function () { return u.scrollWidth > u.clientWidth + 1; }, c = deborde();
    if (c && window.matchMedia('(min-width: 900px)').matches) {
      h.classList.add('nav-deux-rangees'); c = deborde();
      if (c) { h.classList.add('nav-deux-lignes'); var a = u.querySelector('a'); c = !a || u.getBoundingClientRect().height > a.getBoundingClientRect().height * 2.5; }
      if (c) h.classList.remove('nav-deux-rangees', 'nav-deux-lignes');
    }
    if (c) h.classList.add('nav-compacte');
  }
  if (e) h.style.setProperty('--entete-h', Math.round(e.getBoundingClientRect().height) + 'px');
})();</script>
<span id="menu-ferme" aria-hidden="true"></span>
<div id="menu" data-menu role="dialog" aria-modal="true" aria-label="${c.s('commun.menu')}">
  <p class="menu-sansjs-fermer"><a href="#menu-ferme">${c.t('commun.fermer')}</a></p>
  <ul>${navigation(c).map((k, i) => html`<li style="--i:${i}">${c.lien(k, { classe: 'menu-lien' })}</li>`)}</ul>
  <p class="menu-actions"><a class="bouton" href="${c.url('showroom', '', 'sujet=devis')}" data-devis-ouvrir data-sans-transition>${c.t('commun.actionEntete')}</a> <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a></p>
  <p class="menu-horaires">${c.t('commun.horaires')}</p>
  ${autreLangue.map((a) => html`<p><a class="entete-langue" href="${a.url}" hreflang="${a.l}" lang="${a.l}" data-langue="${a.l}">${c.s('commun.langueAutre')}</a></p>`)}
</div>`;
}

function pied(c) {
  const k = c.site.contact;
  return html`<footer class="pied" id="pied">
  <div class="conteneur pied-haut">
    <img class="pied-logo" src="/assets/images/logo-fauve.png" alt="${c.site.nom}" width="913" height="380" loading="lazy">
    <p class="pied-accroche">${c.t('pages.accueil.accroche')}</p>
  </div>
  <div class="conteneur pied-grille">
    <div>
      <p class="pied-titre">${c.t('commun.coordonnees')}</p>
      <p>${k.adresse}<br><a href="tel:${k.telephoneLien}">${k.telephone}</a><br><span class="selectionnable" aria-label="${c.s('commun.emailCopier')}">${k.email}</span></p>
      <p class="pied-doux">${c.t('commun.horaires')}</p>
    </div>
    <nav aria-label="${c.s('commun.sommaire')}">
      <p class="pied-titre">${c.t('commun.sommaire')}</p>
      <ul>${navigation(c).map((k2) => html`<li>${c.lien(k2)}</li>`)}</ul>
    </nav>
    <div>
      <p class="pied-titre">${c.t('commun.confort')}</p>
      <ul>
        <li><a href="${k.instagram}" target="_blank" rel="noopener">Instagram <span class="visuellement-cache">${c.t('commun.nouvelOnglet')}</span></a></li>
        <li><a href="${k.facebook}" target="_blank" rel="noopener">Facebook <span class="visuellement-cache">${c.t('commun.nouvelOnglet')}</span></a></li>
        <li><a href="#haut" data-sans-transition>${c.t('commun.retourHaut')}</a></li>
      </ul>
    </div>
  </div>
  <div class="conteneur pied-bas">
    <p id="confidentialite">${c.t('commun.legaux')}</p>
    <p>${c.t('commun.maquette')}</p>
    <p>© ${c.site.nom} · ${c.t('commun.fabrique')}</p>
  </div>
</footer>`;
}

function barre(c) {
  const a = c.site.actionEntete;
  return html`<div data-barre-fixe>
  <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')}</a>
  ${a ? html`<a class="bouton barre-devis" href="${c.url(a.page, a.ancre || '', a.params || '')}" data-devis-ouvrir data-sans-transition>${c.t('commun.devisBarre')} <span class="entete-devis-compte" data-devis-compte hidden>0</span></a>` : ''}
</div>`;
}

/* Voile : sa forme (glisse, iris, vague, rideau) vient de donnees/site.json (formeVoile) ; voir assets/js/socle/voile.js. */
const FORMES_VOILE = ['glisse', 'iris', 'vague', 'rideau'];
function voile(c) {
  const forme = FORMES_VOILE.includes(c.site.formeVoile) ? c.site.formeVoile : 'glisse';
  const vagues = forme === 'vague'
    ? html`<svg class="voile-vague voile-vague--haut" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C 240 20 480 20 720 70 S 1200 130 1440 40 V 120 H 0 Z"/></svg><svg class="voile-vague voile-vague--bas" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 C 240 100 480 100 720 50 S 1200 -10 1440 80 V 0 H 0 Z"/></svg>`
    : '';
  return html`<div data-voile data-forme="${forme}" aria-hidden="true">${vagues}<div class="voile-contenu"><span class="voile-logo"></span><span data-voile-libelle>${c.libelle(c.page.cle)}</span></div></div>`;
}

function devis(c) {
  return html`<button type="button" class="devis-pastille" data-devis-ouvrir data-devis-pastille data-grille="retour" aria-label="${c.s('commun.devisAria')}" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z M15 3v4h4 M9 12h7 M9 16h7"/></svg><span>${c.t('commun.devis')}</span><span class="entete-devis-compte" data-devis-compte>0</span></button>
<div class="devis" data-devis data-recouvrement hidden>
  <div class="devis-fond" data-devis-fermer></div>
  <section class="devis-panneau" role="dialog" aria-modal="true" aria-labelledby="devis-titre" tabindex="-1">
    <header class="devis-tete">
      <h2 id="devis-titre">${c.t('devis.titre')}</h2>
      <button type="button" class="devis-x" data-devis-fermer aria-label="${c.s('devis.fermer')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
    </header>
    <div class="devis-etape" data-devis-etape="liste">
      <p class="devis-vide" data-devis-vide>${c.t('devis.vide')} ${c.lien('catalogue', { ancre: 'collection', texte: c.t('devis.parcourir'), classe: 'lien-fleche' })}</p>
      <ul class="devis-lignes" data-devis-lignes></ul>
      <p class="devis-note">${c.t('devis.sansPrix')}</p>
      <p class="devis-pied"><span data-devis-total aria-live="polite"></span><button type="button" class="bouton" data-devis-suite data-texte-plein="${c.s('devis.suite')}" data-texte-vide="${c.s('devis.projet')}">${c.t('devis.projet')}</button></p>
    </div>
    <form class="devis-etape formulaire" data-devis-etape="coordonnees" data-devis-form novalidate hidden>
      <div class="champ"><label for="d-societe">${c.t('devis.societe')}</label><input id="d-societe" name="societe" autocomplete="organization"></div>
      <div class="champ"><label for="d-nom">${c.t('devis.nom')}</label><input id="d-nom" name="nom" autocomplete="name" required></div>
      <div class="champ"><label for="d-email">${c.t('devis.email')}</label><input id="d-email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="d-tel">${c.t('devis.tel')}</label><input id="d-tel" name="tel" type="tel" autocomplete="tel"></div>
      <div class="champ"><label for="d-profil">${c.t('devis.profil')}</label><select id="d-profil" name="profil"><option>${c.t('devis.profilLuthier')}</option><option>${c.t('devis.profilDistributeur')}</option><option>${c.t('devis.profilParticulier')}</option></select></div>
      <div class="champ"><label for="d-message">${c.t('devis.message')}</label><textarea id="d-message" name="message" rows="3"></textarea></div>
      <p class="mention-donnees">${c.tb('showroom.contact.donnees')}</p>
      <p class="devis-pied"><button type="button" class="bouton bouton--contour" data-devis-retour>${c.t('devis.retour')}</button><button type="submit" class="bouton">${c.t('devis.envoyer')}</button></p>
    </form>
    <p class="devis-merci" data-devis-merci role="status" tabindex="-1" hidden></p>
  </section>
  <p class="visuellement-cache" data-devis-annonce role="status" aria-live="polite"></p>
</div>
<template data-devis-modele><li class="devis-ligne"><span class="devis-vignette"></span><span class="devis-nom"></span><span class="devis-qte"><button type="button" data-moins aria-label="${c.s('devis.moins')}">−</button><output aria-live="polite"></output><button type="button" data-plus aria-label="${c.s('devis.plus')}">+</button></span><button type="button" class="devis-retirer" data-retirer>${c.t('devis.retirer')}</button></li></template>
<script type="application/json" data-devis-textes>${brut(JSON.stringify({ retiree: c.s('devis.retiree'), ajoute: c.s('devis.ajoute'), pieces: c.s('devis.pieces'), piece: c.s('devis.piece'), annuler: c.s('devis.annuler'), merci: c.s('devis.merci') }).replace(/</g, '\\u003c'))}</script>`;
}

export function page(c, contenu) {
  return html`<!doctype html>
<html lang="${c.l}" data-v="${c.v}"${c.site.curseur ? brut(' data-curseur') : ''}>
${tete(c)}
<body id="haut">
${voile(c)}
<div class="ouverture-panneau" data-ouverture aria-hidden="true">
  <div class="ouverture-bloc">
    <svg class="ouverture-svg" viewBox="0 0 400 240" aria-hidden="true">
      <rect class="ouv-bloc" x="20" y="20" width="360" height="200" rx="6" pathLength="1"/>
      <path class="ouv-outil" pathLength="1" d="M40 44H360V68H40V92H360V116H40V140H360V164H40V188H360"/>
      <path class="ouv-cote" pathLength="1" d="M20 232H380M20 226V238M380 226V238"/>
    </svg>
    <span class="ouverture-logo" data-ouverture-objet></span>
  </div>
  <p class="ouverture-ligne">${c.t('commun.introLigne')}</p>
</div>
<a class="evitement" href="#contenu">${c.t('commun.evitement')}</a>
${entete(c)}
<main id="contenu" tabindex="-1"${c.page.sansAction ? brut(' data-sans-action') : ''}${c.page.sansEffet ? brut(' data-sans-effet') : ''}>
${contenu}
</main>
${pied(c)}
${barre(c)}
${devis(c)}
</body>
</html>`;
}
