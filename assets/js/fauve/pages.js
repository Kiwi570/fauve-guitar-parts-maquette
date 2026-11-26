/* Effets des pages intérieures : ouvertures (échantillons, millésime, onglets, showroom), schémas des technologies,
   visionneuse des plans, collection (filtres dans l'adresse, fiches), rendez-vous du showroom. */
import { suivre, lacher, bloquerDefilement, debloquerDefilement } from '../socle/index.js?v=1';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ST = () => window.ScrollTrigger;

/* ---------- Ouvertures ---------- */
function departOuverture() {
  if (!gsap) return;
  if ($('.ouv-ligne')) gsap.set('.ouv-ligne', { yPercent: 105, opacity: 1 });
  if ($('[data-ouv]')) gsap.set('[data-ouv]', { y: 16, opacity: 0 });
  if ($('.echantillon')) gsap.set('.echantillon', { y: 80, rotation: (i) => [-6, 0, 6][i] || 0, opacity: 0 });
  if ($('.onglets li')) gsap.set('.onglets li', { yPercent: 100, opacity: 0 });
}
function animerOuverture(tl, t0) {
  const p = (d) => (tl ? t0 + d : undefined);
  const f = tl ? (s, a, b, d) => tl.fromTo(s, a, b, p(d)) : (s, a, b, d) => gsap.fromTo(s, a, { ...b, delay: d });
  if ($('.ouv-ligne')) f('.ouv-ligne', { yPercent: 105, opacity: 1 }, { yPercent: 0, opacity: 1, duration: .8, stagger: .1, ease: 'power3.out' }, .05);
  if ($('[data-ouv]')) f('[data-ouv]', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .55, stagger: .07, ease: 'power3.out' }, .2);
  if ($('.echantillon')) f('.echantillon', { y: 80, rotation: (i) => [-6, 0, 6][i] || 0, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: .8, stagger: .1, ease: 'power3.out' }, 0);
  if ($('.onglets li')) f('.onglets li', { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .55, stagger: .07, ease: 'power3.out' }, .25);
  const m = $('[data-millesime]');
  if (m) {
    const compter = () => { const o = { v: 2026 }; gsap.to(o, { v: 1956, duration: 1.2, ease: 'power3.out', onUpdate: () => { m.textContent = String(Math.round(o.v)); } }); };
    if (tl) tl.call(compter, null, p(.1)); else gsap.delayedCall(.15, compter);
  }
}
export function jouerPage(tl) { if (gsap && !$('.hero-ligne')) animerOuverture(tl, 1.5); }
export function arriveePage() { if (gsap && !$('.hero-ligne')) animerOuverture(null, 0); }
export function finalPage() {
  if (!gsap) return;
  $$('.ouv-ligne, [data-ouv], .echantillon, .onglets li').forEach((el) => el.classList.add('vu'));
  const l = $$('.ouv-ligne, [data-ouv], .echantillon, .onglets li');
  if (l.length) gsap.set(l, { clearProps: 'transform,opacity' });
  const m = $('[data-millesime]'); if (m) m.textContent = '1956';
}

/* Suite des ouvertures au défilement. */
function ouverturesAuDefilement() {
  if (!ST()) return;
  if ($('.echantillons')) gsap.timeline({ scrollTrigger: { trigger: '.ouv-atelier', start: 'top top', end: 'bottom top', scrub: .5 } })
    .to('.echantillon', { y: (i) => [-40, -90, -20][i], ease: 'none' }, 0);
  if ($('.millesime')) gsap.timeline({ scrollTrigger: { trigger: '.ouv-histoire', start: 'top top', end: 'bottom top', scrub: .5 } })
    .fromTo('.millesime', { xPercent: 0, opacity: 1 }, { xPercent: -12, opacity: .25, ease: 'none' }, 0);
  if ($('.onglets')) gsap.timeline({ scrollTrigger: { trigger: '.ouv-catalogue', start: 'top top', end: 'bottom top', scrub: .5 } })
    .fromTo('.onglets', { y: 0 }, { y: -30, ease: 'none' }, 0);
  const sr = $('.ouv-showroom-media');
  if (sr) gsap.fromTo(sr.querySelector('img'), { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.ouv-showroom', start: 'top top', end: 'bottom top', scrub: .5 } });
}

/* ---------- Schémas des technologies ---------- */
function schemas() {
  if (!ST()) return;
  const pontet = $('[data-axe-pontet]');
  if (pontet) {
    const avant = $('[data-axe-avant]'), apres = $('[data-axe-apres]');
    gsap.fromTo(pontet, { rotation: -8, svgOrigin: '180 100' }, { rotation: 10, svgOrigin: '180 100', ease: 'none',
      scrollTrigger: { trigger: '#true-axis', start: 'top 75%', end: 'center 40%', scrub: .5,
        onUpdate: (s) => { const fin = s.progress > .6; avant?.classList.toggle('actif', !fin); apres?.classList.toggle('actif', fin); } } });
  }
  const paires = $$('[data-radius-paire]');
  if (paires.length) {
    const vis = (i) => $$('.sch-vis', paires[i]);
    const etat = (mode, duree) => {
      const t = mode === 'true';
      const o = { duration: duree, ease: 'power2.inOut', overwrite: 'auto' };
      gsap.to(paires[0].querySelector('.sch-p'), { rotation: t ? -7 : 0, y: t ? -4 : 0, svgOrigin: '80 109', ...o });
      gsap.to(paires[2].querySelector('.sch-p'), { rotation: t ? 7 : 0, y: t ? -4 : 0, svgOrigin: '280 109', ...o });
      gsap.to(paires[1].querySelector('.sch-p'), { y: t ? -14 : -30, ...o });
      gsap.to(vis(1), { scaleY: t ? 1 : 1.4, svgOrigin: '180 162', ...o });
      $$('[data-radius-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.radiusMode === mode)));
    };
    let choisi = false;
    etat('classique', 0);
    ST().create({ trigger: '#true-radius', start: 'top 70%', end: 'center 45%', onUpdate: (s) => { if (!choisi) etat(s.progress > .5 ? 'true' : 'classique', .6); } });
    $$('[data-radius-mode]').forEach((b) => b.addEventListener('click', () => { choisi = true; etat(b.dataset.radiusMode, .6); }));
  }
  const trajet = $$('[data-trajet]');
  if (trajet.length) gsap.fromTo(trajet, { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: .3, ease: 'none', scrollTrigger: { trigger: '#true-load-path', start: 'top 75%', end: 'center 40%', scrub: .5 } });
}

/* ---------- Visionneuse des plans cotés ---------- */
function visionneuse() {
  let ouverte = null, retour = null;
  const fermer = () => {
    if (!ouverte) return;
    lacher(ouverte); ouverte.remove(); ouverte = null; debloquerDefilement();
    retour?.focus();
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-visionneuse]');
    if (!a) return;
    e.preventDefault(); retour = a;
    const v = document.createElement('div');
    v.className = 'visionneuse'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', a.getAttribute('aria-label') || a.textContent.trim());
    v.setAttribute('data-recouvrement', '');
    const img = document.createElement('img'); img.src = a.getAttribute('href'); img.alt = a.querySelector('img')?.alt || '';
    const b = document.createElement('button'); b.type = 'button'; b.className = 'rond'; b.setAttribute('aria-label', 'Fermer');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    b.addEventListener('click', fermer);
    v.addEventListener('click', (ev) => { if (ev.target === v) fermer(); });
    v.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') fermer(); if (ev.key === 'Tab') { ev.preventDefault(); b.focus(); } });
    v.append(img, b); document.body.appendChild(v);
    ouverte = v; suivre(v); bloquerDefilement(); b.focus();
    if (gsap) gsap.fromTo(img, { scale: .92, opacity: 0 }, { scale: 1, opacity: 1, duration: .35, ease: 'power2.out' });
  });
}

/* ---------- Collection : filtres dans l'adresse, fiches en fenêtre ---------- */
function collection(devis) {
  const form = $('[data-filtres]');
  if (!form) return;
  const produits = $$('[data-produit]');
  const compte = $('[data-compte]'), aucun = $('[data-aucun]');
  const sans = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/″/g, '').replace(/,/g, '.');
  const params = new URLSearchParams(location.search);
  ['famille', 'type', 'techno'].forEach((n) => { const v = params.get(n); if (v) { const r = form.querySelector(`[name="${n}"][value="${CSS.escape(v)}"]`); if (r) r.checked = true; } });
  if (params.get('q')) form.q.value = params.get('q');
  let premier = true;
  function appliquer() {
    const d = Object.fromEntries(new FormData(form));
    const mots = sans(d.q || '').split(/\s+/).filter(Boolean).map((m) => m.replace(/s$/, ''));
    let n = 0;
    produits.forEach((p) => {
      const ok = (!d.famille || p.dataset.famille === d.famille) && (!d.type || p.dataset.type === d.type)
        && (!d.techno || p.dataset.techno.split(' ').includes(d.techno)) && mots.every((m) => sans(p.dataset.cherche).includes(m));
      if (ok) n++;
      if (premier || !gsap) { p.classList.toggle('cache', !ok); return; }
      if (ok && p.classList.contains('cache')) { p.classList.remove('cache'); p.classList.add('sort'); requestAnimationFrame(() => requestAnimationFrame(() => p.classList.remove('sort'))); }
      else if (!ok && !p.classList.contains('cache')) { p.classList.add('cache'); }
    });
    const autre = d.famille === 'mecaniques' || d.famille === 'accessoires';
    compte.textContent = n === 1 ? '1 pièce' : `${n} pièces`;
    aucun.hidden = n > 0 || autre;
    const u = new URL(location.href);
    ['famille', 'type', 'techno', 'q'].forEach((k) => { if (d[k]) u.searchParams.set(k, d[k]); else u.searchParams.delete(k); });
    history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    if (!premier) {
      ST()?.refresh();
      if (autre) $('#mecaniques')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    premier = false;
  }
  form.addEventListener('change', appliquer);
  form.q.addEventListener('input', appliquer);
  form.addEventListener('submit', (e) => e.preventDefault());
  $('[data-effacer]')?.addEventListener('click', () => { form.reset(); appliquer(); });
  /* Onglets et bouton de l'ouverture : filtre sans recharger la page. */
  $$('[data-onglet], .ouv-catalogue [data-action-principale]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const f = a.dataset.onglet || 'chevalets';
    const r = form.querySelector(`[name="famille"][value="${f}"]`); if (r) r.checked = true;
    appliquer();
    const cible = (f === 'mecaniques' || f === 'accessoires') ? $('#mecaniques') : $('#collection');
    cible?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  appliquer();

  /* Fiches : chaque modèle a son lien (?modele=…), précédent et suivant parmi les pièces affichées. */
  const fen = $('[data-fenetre-fiche]'), place = $('[data-fiche-place]'), panneau = fen?.querySelector('.fenetre-panneau');
  if (!fen) return;
  let courante = null, retour = null;
  const parent = $('[data-fiches]');
  function montrer(id, pousser = true) {
    const fiche = $(`[data-fiche-contenu="${CSS.escape(id)}"]`);
    if (!fiche) return;
    if (courante) parent.appendChild(courante);
    place.appendChild(fiche); courante = fiche;
    const u = new URL(location.href); u.searchParams.set('modele', id);
    history[pousser ? 'replaceState' : 'replaceState'](history.state, '', u.pathname + u.search + u.hash);
    panneau.scrollTop = 0;
  }
  function ouvrir(id, declencheur) {
    retour = declencheur || null;
    montrer(id);
    fen.hidden = false; suivre(fen); bloquerDefilement();
    requestAnimationFrame(() => { fen.classList.add('ouvert'); panneau.focus(); });
  }
  function fermer() {
    fen.classList.remove('ouvert'); lacher(fen); debloquerDefilement();
    setTimeout(() => { fen.hidden = true; if (courante) { parent.appendChild(courante); courante = null; } }, 380);
    const u = new URL(location.href); u.searchParams.delete('modele'); history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    retour?.focus();
  }
  const visibles = () => produits.filter((p) => !p.classList.contains('cache')).map((p) => p.dataset.produit);
  const voisin = (pas) => { const l = visibles(); if (!courante || !l.length) return; const i = l.indexOf(courante.dataset.ficheContenu); montrer(l[(i + pas + l.length) % l.length]); };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-fiche]');
    if (a) { e.preventDefault(); ouvrir(a.dataset.fiche, a); }
  });
  $$('[data-fiche-fermer]', fen).forEach((b) => b.addEventListener('click', fermer));
  $('[data-fiche-prec]', fen).addEventListener('click', () => voisin(-1));
  $('[data-fiche-suiv]', fen).addEventListener('click', () => voisin(1));
  fen.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
    if (e.key === 'Tab') {
      const f = $$('a[href], button, input, select, textarea', panneau).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === panneau)) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  const m = params.get('modele');
  if (m) ouvrir(m, null);
}

/* ---------- Rendez-vous du showroom (lundi au vendredi, 10 h à 18 h, heure de Paris) ---------- */
function rendezVous() {
  const form = $('[data-rdv]');
  if (!form) return;
  const jours = $('[data-rdv-jours]'), mois = $('[data-rdv-mois]'), recap = $('[data-rdv-recap-texte]');
  const msg = form.querySelector('[data-message-envoi]');
  const NOMS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  /* Date et heure à Gières, quel que soit le fuseau du visiteur. */
  const paris = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date()).map((x) => [x.type, x.value])); return { a: +p.year, m: +p.month - 1, j: +p.day, h: +p.hour % 24, min: +p.minute }; };
  const auj = paris();
  const base = new Date(Date.UTC(auj.a, auj.m, auj.j));
  const lundi = new Date(base); lundi.setUTCDate(base.getUTCDate() - ((base.getUTCDay() + 6) % 7));
  if (base.getUTCDay() === 6 || base.getUTCDay() === 0) lundi.setUTCDate(lundi.getUTCDate() + 7);
  let semaine = 0;
  const iso = (d) => d.toISOString().slice(0, 10);
  const etiquette = (d) => `${NOMS[d.getUTCDay()]} ${d.getUTCDate()} ${MOIS[d.getUTCMonth()]}`;
  function dessiner() {
    const choisi = form.querySelector('[name="jour"]:checked')?.value;
    jours.replaceChildren();
    const d0 = new Date(lundi); d0.setUTCDate(lundi.getUTCDate() + semaine * 7);
    mois.textContent = `${MOIS[d0.getUTCMonth()]} ${d0.getUTCFullYear()}`;
    for (let i = 0; i < 5; i++) {
      const d = new Date(d0); d.setUTCDate(d0.getUTCDate() + i);
      const passe = d < base || (iso(d) === iso(base) && auj.h >= 17);
      const lab = document.createElement('label'); lab.className = 'rdv-jour' + (iso(d) === iso(base) ? ' aujourdhui' : '');
      const inp = document.createElement('input'); inp.type = 'radio'; inp.name = 'jour'; inp.value = iso(d); inp.disabled = passe; inp.checked = choisi === iso(d);
      inp.dataset.etiquette = etiquette(d);
      const s = document.createElement('span');
      s.innerHTML = `<small>${NOMS[d.getUTCDay()]}</small><b>${d.getUTCDate()}</b><small>${passe ? 'passé' : iso(d) === iso(base) ? 'aujourd’hui' : MOIS[d.getUTCMonth()].slice(0, 4) + '.'}</small>`;
      lab.append(inp, s); jours.appendChild(lab);
    }
    $('[data-rdv-prec]').disabled = semaine === 0;
    $('[data-rdv-suiv]').disabled = semaine >= 5;
    heures();
  }
  function heures() {
    const j = form.querySelector('[name="jour"]:checked')?.value;
    $$('[name="heure"]', form).forEach((h) => {
      const hh = parseInt(h.value, 10);
      h.disabled = j === iso(base) && hh <= auj.h;
      if (h.disabled) h.checked = false;
    });
    maj();
  }
  function maj() {
    const j = form.querySelector('[name="jour"]:checked'), h = form.querySelector('[name="heure"]:checked');
    recap.textContent = j && h ? `${j.dataset.etiquette} à ${h.value.replace(':', ' h ')} · ${form.objet.value}` : j ? `${j.dataset.etiquette} : choisissez une heure.` : 'Choisissez un jour puis une heure.';
    if (msg) msg.dataset.texte = j && h ? `Demande de rendez-vous simulée : ${j.dataset.etiquette} à ${h.value.replace(':', ' h ')}. Dans la maquette, rien n’est envoyé.` : '';
  }
  $('[data-rdv-prec]').addEventListener('click', () => { semaine = Math.max(0, semaine - 1); dessiner(); });
  $('[data-rdv-suiv]').addEventListener('click', () => { semaine = Math.min(5, semaine + 1); dessiner(); });
  form.addEventListener('change', (e) => { if (e.target.name === 'jour') heures(); else maj(); });
  form.addEventListener('submit', (e) => {
    const j = form.querySelector('[name="jour"]:checked'), h = form.querySelector('[name="heure"]:checked');
    let err = $('#erreur-creneau');
    if (!j || !h) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (!err) { err = document.createElement('p'); err.id = 'erreur-creneau'; err.className = 'champ-erreur erreur'; err.setAttribute('aria-live', 'polite'); $('.rdv-heures').appendChild(err); }
      err.textContent = !j ? 'Choisissez un jour.' : 'Choisissez une heure.';
      (form.querySelector(!j ? '[name="jour"]:not(:disabled)' : '[name="heure"]:not(:disabled)'))?.focus();
    } else if (err) err.textContent = '';
  }, true);
  dessiner();
}

export function initPages(devis) {
  departOuverture();
  ouverturesAuDefilement();
  schemas();
  visionneuse();
  collection(devis);
  rendezVous();
}
