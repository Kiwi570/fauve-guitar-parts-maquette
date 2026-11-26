/* Effets propres à FAUVE guitar parts. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et la bibliothèque d'effets (posés par attributs dans les pages).
   Effets du plan (data-effet) : usinage, reflet, eclatee, radius, bouton, echantillons, axe, trajet, millesime, tiroirs, rendez-vous. */
import { demarrer, boucle, versObjet, quand } from './socle/index.js?v=1';
import { initEclatee } from './fauve/eclatee.js?v=1';
import { initDevis } from './fauve/devis.js?v=1';
import { initBouton } from './fauve/bouton.js?v=1';
import { initPages, jouerPage, finalPage, arriveePage } from './fauve/pages.js?v=1';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sourisFine = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Reflet : une lumière chaude glisse sur le métal sous la souris (lissage selon le temps écoulé, se stabilise à l'arrêt) ;
   sur écran tactile, elle balaie lentement la pièce. */
function reflet() {
  const scene = $('.hero-scene');
  if (!scene) return;
  let x = .58, y = .42, cx = x, cy = y, bouge = false;
  if (sourisFine) {
    scene.addEventListener('pointermove', (e) => {
      bouge = true;
      const r = scene.getBoundingClientRect();
      cx = (e.clientX - r.left) / r.width; cy = (e.clientY - r.top) / r.height;
    });
  }
  boucle(scene, (dt, t) => {
    if (!bouge) { cx = .5 + Math.sin(t * .35) * .22; cy = .42 + Math.cos(t * .27) * .1; }
    const k = 1 - Math.exp(-dt * 6);
    x += (cx - x) * k; y += (cy - y) * k;
    if (Math.abs(cx - x) < .0005 && Math.abs(cy - y) < .0005) { x = cx; y = cy; }
    scene.style.setProperty('--rx', x.toFixed(4));
    scene.style.setProperty('--ry', y.toFixed(4));
  });
}

/* Cotes du chevalet : tracées à l'ouverture, elles s'écartent et s'effacent au défilement. */
function cotes() {
  const svg = $('.hero-cotes');
  if (!svg || !window.ScrollTrigger) return;
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .4 } })
    .fromTo(svg, { scale: 1, opacity: 1 }, { scale: 1.08, opacity: 0, ease: 'none', transformOrigin: '50% 50%' }, 0);
}
function tracerCotes(delai = 0) {
  if (!gsap) return;
  gsap.fromTo('.hero-cotes path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: .18, ease: 'power2.inOut', delay: delai });
}

/* True Radius : l'arc de la touche se trace, puis chaque paire de pontets se pose dessus. */
function radius() {
  const schema = $('.techno-schema');
  if (!schema || !window.ScrollTrigger) return;
  const p = $$('.radius-p', schema);
  const tl = gsap.timeline({ scrollTrigger: { trigger: schema, start: 'top 85%', end: 'center 45%', scrub: .5 } });
  tl.fromTo($('.radius-touche', schema), { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
    .fromTo(p, { y: (i) => [26, 40, 26][i], opacity: .4 }, { y: (i) => [0, 0, 0][i], opacity: 1, stagger: .15, duration: .7, ease: 'power2.out' }, .3);
}

/* Rail des chevalets : boutons précédent et suivant. */
function rail() {
  const r = $('[data-rail]');
  if (!r) return;
  const pas = () => (r.querySelector('li')?.getBoundingClientRect().width || 300) + 20;
  $('[data-rail-prec]')?.addEventListener('click', () => r.scrollBy({ left: -pas(), behavior: 'smooth' }));
  $('[data-rail-suiv]')?.addEventListener('click', () => r.scrollBy({ left: pas(), behavior: 'smooth' }));
  r.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); r.scrollBy({ left: pas(), behavior: 'smooth' }); } if (e.key === 'ArrowLeft') { e.preventDefault(); r.scrollBy({ left: -pas(), behavior: 'smooth' }); } });
}

function heroDepart() {
  if (!gsap || !$('.hero-ligne')) return;
  gsap.set('.hero-ligne', { yPercent: 105, opacity: 1 });
  gsap.set('.hero .surtitre, .hero-intro, .hero-actions, .hero-info', { y: 18, opacity: 0 });
}
function heroArrivee(t0, tl) {
  const cible = tl || gsap;
  const pos = (d) => (tl ? t0 + d : undefined);
  if (tl) {
    tl.fromTo('.hero-ligne', { yPercent: 105, opacity: 1 }, { yPercent: 0, opacity: 1, duration: .8, stagger: .1, ease: 'power3.out' }, t0)
      .fromTo('.hero .surtitre, .hero-intro, .hero-actions, .hero-info', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .55, stagger: .07, ease: 'power3.out' }, t0 + .15);
  } else {
    gsap.fromTo('.hero-ligne', { yPercent: 105, opacity: 1 }, { yPercent: 0, opacity: 1, duration: .8, stagger: .1, ease: 'power3.out', delay: .15 });
    gsap.fromTo('.hero .surtitre, .hero-intro, .hero-actions, .hero-info', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .55, stagger: .07, ease: 'power3.out', delay: .3 });
  }
  return cible && pos;
}

let devis = null;
demarrer({
  preparer() {
    devis = initDevis();
    reflet();
    cotes();
    radius();
    rail();
    initEclatee($('#eclatee'));
    initBouton(devis);
    initPages(devis);
    heroDepart();
  },
  /* Intro (2,4 s) : le bloc de laiton se trace, l'outil le parcourt, le logo apparaît puis glisse jusqu'au chevalet,
     le panneau s'ouvre en cercle depuis lui, le titre monte. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    tl.fromTo('.ouv-bloc', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .5 }, 0)
      .fromTo('.ouv-outil', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .6, ease: 'none' }, .25)
      .fromTo('.ouv-cote', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .4 }, .5)
      .fromTo('.ouverture-logo', { opacity: 0 }, { opacity: 1, duration: .35, ease: 'power1.out' }, .45)
      .fromTo('.ouverture-ligne', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .35 }, .55)
      .to('.ouverture-svg, .ouverture-ligne', { opacity: 0, duration: .25 }, 1.0);
    versObjet(tl, { a: 1.05, duree: .45, ouverture: .75 });
    if ($('.hero-ligne')) { heroArrivee(1.55, tl); tl.call(() => tracerCotes(0), null, 1.7); }
    jouerPage(tl);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    $$('.hero [data-anime="gsap"]').forEach((el) => el.classList.add('vu'));
    if ($('.hero')) {
      gsap.set('.hero-ligne, .hero .surtitre, .hero-intro, .hero-actions, .hero-info', { clearProps: 'transform,opacity' });
      gsap.set('.hero-cotes path', { strokeDashoffset: 0 });
    }
    finalPage();
  },
  arrivee() {
    if (!gsap) return;
    if ($('.hero-ligne')) { heroArrivee(0); tracerCotes(.4); }
    arriveePage();
  },
});
