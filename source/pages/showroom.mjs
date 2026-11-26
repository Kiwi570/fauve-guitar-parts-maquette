/* Showroom et contact : ouverture plein cadre du showroom, rendez-vous simulé (lundi au vendredi, 10 h à 18 h),
   formulaire prérempli par l'adresse (?sujet=…), accès et coordonnées, orientation vers un luthier. */
import { html, brut } from '../../outils/gabarit.mjs';
import { grok } from '../gabarits/images.mjs';

export const page = { cle: 'showroom', fichier: 'showroom-contact', imagePartage: 'showroom-1280.webp' };

const plan = (c) => brut(`<svg class="plan-acces" viewBox="0 0 400 260" role="img" aria-label="${c.s('showroom.acces.carte')}" data-visuel>
  <rect width="400" height="260" rx="6" class="pa-fond"/>
  <path class="pa-riviere" d="M-10 200 C 80 190 120 150 200 160 S 330 210 410 190"/>
  <path class="pa-route" d="M-10 120 C 90 128 180 112 260 118 S 360 130 410 126"/>
  <path class="pa-mont" d="M220 60 L260 20 L300 55 L330 28 L380 70" />
  <circle class="pa-ville" cx="70" cy="132" r="7"/>
  <text class="pa-txt" x="70" y="108" text-anchor="middle">Grenoble</text>
  <circle class="pa-point" cx="252" cy="126" r="9"/>
  <circle class="pa-halo" cx="252" cy="126" r="9"/>
  <text class="pa-txt pa-txt--fort" x="252" y="160" text-anchor="middle">Gières</text>
  <text class="pa-txt pa-txt--petit" x="300" y="245" text-anchor="middle">Isère</text>
</svg>`);

export default (c) => {
  const k = c.site.contact;
  const sujet = (v, cle, sel = false) => html`<option value="${v}"${sel ? brut(' selected') : ''}>${c.t('showroom.contact.' + cle)}</option>`;
  return html`
<section class="ouv-showroom" id="debut">
  ${c.media({ nom: 'showroom', alt: c.s('showroom.ouverture.alt'), cadrage: '48% 60%', priorite: true, classe: 'ouv-showroom-media', sizes: '100vw', attrs: 'data-iris-centre data-effet="rendez-vous"' })}
  <div class="conteneur ouv-showroom-contenu">
    <div class="ouv-showroom-panneau">
      <p class="surtitre" data-anime="gsap" data-ouv>${c.t('showroom.ouverture.surtitre')}</p>
      <h1 class="titre-geant"><span class="ligne-masque"><span class="ouv-ligne" data-anime="gsap">${c.t('showroom.ouverture.titre')}</span></span></h1>
      <p class="masque-ecran-tres-bas" data-anime="gsap" data-ouv>${c.t('showroom.ouverture.texte')}</p>
      <p class="hero-actions" data-anime="gsap" data-ouv><a class="bouton" href="#rendez-vous" data-action-principale>${c.t('showroom.ouverture.action')}</a> <a class="bouton bouton--contour masque-ecran-tres-bas" href="tel:${k.telephoneLien}">${k.telephone}</a></p>
      <p class="hero-info" data-info-cle data-anime="gsap" data-ouv>${c.t('showroom.ouverture.info')}</p>
    </div>
  </div>
</section>

<section class="rdv clair" id="rendez-vous">
  <div class="conteneur rdv-grille">
    <div class="rdv-tete">
      <h2 class="titre-grand" data-anime="lignes">${c.tb('showroom.rdv.titre')}</h2>
      <p data-anime>${c.t('showroom.rdv.texte')}</p>
      ${c.media({ nom: 'tiroir', alt: c.s('showroom.rdv.alt'), classe: 'rdv-media', sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-fx="zoom"' })}
    </div>
    <form class="rdv-form formulaire" data-formulaire data-rdv data-agenda="${c.s('showroom.rdv.agenda')}" novalidate data-anime>
      <fieldset class="rdv-jours">
        <legend>${c.t('showroom.rdv.jour')}</legend>
        <div class="rdv-semaine-nav"><button type="button" class="rond" data-rdv-prec aria-label="${c.s('showroom.rdv.precedent')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><span data-rdv-mois aria-live="polite"></span><button type="button" class="rond" data-rdv-suiv aria-label="${c.s('showroom.rdv.suivant')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
        <div class="rdv-cases" data-rdv-jours><p class="rdv-sansjs">${c.t('showroom.ouverture.info')}</p></div>
      </fieldset>
      <fieldset class="rdv-heures">
        <legend>${c.t('showroom.rdv.heure')}</legend>
        <div class="rdv-cases rdv-cases--heures" data-rdv-heures>
          ${['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map((h) => html`<label class="puce"><input type="radio" name="heure" value="${h}"><span>${h.replace(':', ' h ')}</span></label>`)}
        </div>
      </fieldset>
      <div class="champ"><label for="r-objet">${c.t('showroom.rdv.objet')}</label><select id="r-objet" name="objet"><option>${c.t('showroom.rdv.o1')}</option><option>${c.t('showroom.rdv.o2')}</option><option>${c.t('showroom.rdv.o3')}</option><option>${c.t('showroom.rdv.o4')}</option></select></div>
      <div class="rdv-ligne">
        <div class="champ"><label for="r-nom">${c.t('showroom.rdv.nom')}</label><input id="r-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="r-email">${c.t('showroom.rdv.email')}</label><input id="r-email" name="email" type="email" autocomplete="email" required></div>
      </div>
      <div class="champ"><label for="r-tel">${c.t('showroom.rdv.tel')}</label><input id="r-tel" name="tel" type="tel" autocomplete="tel"></div>
      <p class="rdv-recap" data-rdv-recap aria-live="polite"><strong>${c.t('showroom.rdv.recap')}</strong> <span data-rdv-recap-texte>${c.t('showroom.rdv.aucun')}</span></p>
      <p class="mention-donnees">${c.tb('showroom.contact.donnees')}</p>
      <button type="submit" class="bouton">${c.t('showroom.rdv.valider')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="contact-sec clair" id="contact">
  <div class="conteneur contact-grille">
    <div class="contact-infos">
      <h2 class="titre-grand" data-anime="lignes">${c.tb('showroom.acces.titre')}</h2>
      ${plan(c)}
      <dl class="coordonnees" data-anime>
        <div><dt>${c.t('showroom.acces.adresse')}</dt><dd>${k.adresse}</dd></div>
        <div><dt>${c.t('showroom.acces.tel')}</dt><dd><a href="tel:${k.telephoneLien}">${k.telephone}</a></dd></div>
        <div><dt>${c.t('showroom.acces.email')}</dt><dd class="selectionnable">${k.email}</dd></div>
        <div><dt>${c.t('showroom.acces.horaires')}</dt><dd>${c.t('showroom.ouverture.info')}</dd></div>
        <div><dt>${c.t('showroom.acces.reseaux')}</dt><dd><a href="${k.instagram}" target="_blank" rel="noopener">Instagram<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a> · <a href="${k.facebook}" target="_blank" rel="noopener">Facebook<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></dd></div>
      </dl>
      <p data-anime><a class="lien-fleche" href="https://www.google.com/maps/dir/?api=1&amp;destination=52+rue+de+la+Lib%C3%A9ration+38610+Gi%C3%A8res" target="_blank" rel="noopener">${c.t('showroom.acces.itineraire')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></p>
    </div>
    <form data-formulaire class="formulaire contact-form" novalidate data-anime>
      <h2 class="titre-moyen">${c.tb('showroom.contact.titre')}</h2>
      <p>${c.t('showroom.contact.texte')}</p>
      <div class="rdv-ligne">
        <div class="champ"><label for="f-prenom">${c.t('showroom.contact.prenom')}</label><input id="f-prenom" name="prenom" autocomplete="given-name" required></div>
        <div class="champ"><label for="f-nom">${c.t('showroom.contact.nom')}</label><input id="f-nom" name="nom" autocomplete="family-name" required></div>
      </div>
      <div class="champ"><label for="f-email">${c.t('showroom.contact.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="f-profil">${c.t('showroom.contact.profil')}</label><select id="f-profil" name="profil"><option>${c.t('devis.profilLuthier')}</option><option>${c.t('devis.profilDistributeur')}</option><option>${c.t('devis.profilParticulier')}</option></select></div>
      <div class="champ"><label for="f-sujet">${c.t('showroom.contact.sujet')}</label>
        <select id="f-sujet" name="sujet">${sujet('devis', 'sDevis')}${sujet('compat', 'sCompat')}${sujet('mesure', 'sMesure')}${sujet('luthier', 'sLuthier')}${sujet('compte', 'sCompte')}${sujet('autre', 'sAutre', true)}</select></div>
      <div class="champ"><label for="f-message">${c.t('showroom.contact.message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
      <p class="mention-donnees">${c.tb('showroom.contact.donnees')}</p>
      <button type="submit" class="bouton">${c.t('showroom.contact.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="luthier conteneur" id="luthier">
  ${(() => { const n = grok('etabli-luthier', 'equipe'); return c.media({ nom: n, alt: n === 'equipe' ? c.s('histoire.frise.alt3') : c.s('showroom.luthier.alt'), classe: 'luthier-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe"' }); })()}
  <div>
    <h2 class="titre-grand" data-anime="lignes">${c.tb('showroom.luthier.titre')}</h2>
    <p data-anime>${c.t('showroom.luthier.texte')}</p>
    <ul class="luthier-logos" data-anime="cascade">${c.donnees.partenaires.map((p) => html`<li><img src="/assets/images/${p.image}-240.webp" alt="${p.nom}" width="240" height="180" loading="lazy"></li>`)}</ul>
    <p data-anime><a class="bouton" href="?sujet=luthier#contact">${c.t('showroom.luthier.action')}</a></p>
  </div>
</section>
`;
};
