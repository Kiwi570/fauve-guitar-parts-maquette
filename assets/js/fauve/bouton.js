/* Bouton à composer : on l'attrape et on le tourne (souris ou doigt, flèches au clavier), de 0 à 10 sur 300°.
   Tant qu'on n'y a pas touché, il tourne doucement avec le défilement. Modèle, matières et finition changent le dessin. */
export function initBouton(devis) {
  const scene = document.querySelector('[data-bouton]');
  if (!scene) return;
  const gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
  const svg = scene.querySelector('.btn-svg');
  const rotor = scene.querySelector('[data-rotor]');
  const sortie = document.querySelector('[data-bouton-valeur]');
  const form = document.querySelector('[data-composeur-choix]');
  let angle = 0, cible = 0, touche = false, saisi = false, depart = 0, angle0 = 0;
  const borne = (a) => Math.max(-150, Math.min(150, a));
  const valeur = (a) => (a + 150) / 30;
  const fmt = (n) => n.toFixed(1).replace('.', ',');
  function poser(a) {
    angle = a;
    rotor.setAttribute('transform', `rotate(${a.toFixed(2)} 200 200)`);
    const v = valeur(a);
    if (sortie) sortie.textContent = fmt(v);
    scene.setAttribute('aria-valuenow', v.toFixed(1));
    scene.setAttribute('aria-valuetext', fmt(v));
  }
  poser(0);

  /* Rotation au défilement tant que le visiteur n'a pas pris la main. */
  if (gsap && ScrollTrigger) {
    ScrollTrigger.create({
      trigger: scene, start: 'top 90%', end: 'bottom 20%', scrub: .5,
      onUpdate: (st) => { if (!touche && !saisi) poser(-150 + st.progress * 255); },
    });
  }

  const centre = () => { const r = scene.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const angleDe = (e) => { const [cx, cy] = centre(); return Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI; };
  let anime = null;
  scene.addEventListener('pointerdown', (e) => {
    touche = true; saisi = true; scene.classList.add('saisi');
    scene.setPointerCapture(e.pointerId);
    depart = angleDe(e); angle0 = angle;
    if (anime) anime.kill();
  });
  scene.addEventListener('pointermove', (e) => {
    if (!saisi) return;
    let d = angleDe(e) - depart;
    if (d > 180) d -= 360; if (d < -180) d += 360;
    cible = borne(angle0 + d);
    poser(cible);
  });
  const lacher = () => { saisi = false; scene.classList.remove('saisi'); };
  scene.addEventListener('pointerup', lacher);
  scene.addEventListener('pointercancel', lacher);
  scene.addEventListener('keydown', (e) => {
    const pas = { ArrowRight: 15, ArrowUp: 15, ArrowLeft: -15, ArrowDown: -15, PageUp: 45, PageDown: -45, Home: -300, End: 300 }[e.key];
    if (pas == null) return;
    e.preventDefault(); touche = true;
    const fin = borne(angle + pas);
    if (gsap) { if (anime) anime.kill(); const o = { a: angle }; anime = gsap.to(o, { a: fin, duration: .3, ease: 'power2.out', onUpdate: () => poser(o.a) }); } else poser(fin);
  });

  /* Composition : modèle, matières, finition. */
  const choix = () => Object.fromEntries(new FormData(form));
  function composer(anim) {
    const c = choix();
    const suffixe = c.finition === 'vieillie' ? '-vieilli' : '';
    svg.dataset.modele = c.modele;
    svg.querySelectorAll('.btn-corps').forEach((el) => el.style.fill = `url(#m-${c.corps}${suffixe})`);
    svg.querySelectorAll('.btn-coeur').forEach((el) => el.style.fill = `url(#m-${c.coeur}${suffixe})`);
    if (anim && gsap) gsap.fromTo(svg.querySelector(`[data-silhouette="${c.modele}"]`), { opacity: .35 }, { opacity: 1, duration: .45, ease: 'power2.out' });
  }
  form?.addEventListener('change', () => composer(true));
  composer(false);

  const ajout = document.querySelector('[data-bouton-devis]');
  ajout?.addEventListener('click', () => {
    const c = choix();
    const nom = form.querySelector(`[name="modele"][value="${c.modele}"] + span`)?.textContent.trim() || c.modele;
    const mat = (n) => form.querySelector(`[name="${n}"]:checked + span`)?.textContent.trim().toLowerCase();
    devis.ajouter({ id: `bouton-${c.modele}-${c.corps}-${c.coeur}-${c.finition}`, nom: `${nom} · corps ${mat('corps')}, cœur ${mat('coeur')}, ${mat('finition')}`, image: `p-${c.modele === 'sentinel' ? 'sentinel-small' : c.modele}` }, ajout);
  });
}
