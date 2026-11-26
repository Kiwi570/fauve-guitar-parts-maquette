/* Vue éclatée (module vue-eclatee de la bibliothèque, branché sur le GSAP et le défilement du projet) :
   la section s'épingle, le chevalet se décompose pièce par pièce, chaque pièce reçoit un trait qui se dessine et une étiquette,
   puis l'objet se recompose. Téléphone ou écran bas : pas d'épinglage, l'objet s'éclate pendant qu'il traverse l'écran. */
const NS = 'http://www.w3.org/2000/svg';

export function initEclatee(root, options = {}) {
  const gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
  if (!root || !gsap || !ScrollTrigger) return;
  const o = { ecart: 66, longueur: 2, lissage: .6, recomposer: true, leve: 10, largeurMin: 900, hauteurMin: 600, ...options };
  const svg = root.querySelector('.vec__svg');
  const plan = root.querySelector('.vec__plan');
  const boutons = [...root.querySelectorAll('.vec__legende[data-piece]')];
  if (!svg || !plan || !boutons.length) return;

  const vb = svg.viewBox.baseVal;
  const xE = svg.dataset.etiquettes != null ? +svg.dataset.etiquettes : vb.x + vb.width * .64;
  const milieu = (boutons.length - 1) / 2;
  const pieces = boutons.map((b, i) => {
    const id = b.dataset.piece;
    const g = svg.querySelector(`.vec__piece[data-piece="${id}"]`);
    if (!g) return null;
    const [ax, ay] = (g.dataset.ancre || '0 0').trim().split(/[\s,]+/).map(Number);
    const dy = (i - milieu) * o.ecart;
    const trait = document.createElementNS(NS, 'path');
    trait.setAttribute('class', 'vec__trait'); trait.setAttribute('d', `M${ax} ${ay}H${xE}`); trait.setAttribute('pathLength', '1');
    const point = document.createElementNS(NS, 'circle');
    point.setAttribute('class', 'vec__point'); point.setAttribute('cx', ax); point.setAttribute('cy', ay); point.setAttribute('r', '3.5');
    g.append(trait, point);
    const et = document.createElement('span');
    et.className = 'vec__etiquette'; et.dataset.piece = id; et.setAttribute('aria-hidden', 'true');
    const num = document.createElement('b'); num.textContent = b.querySelector('.vec__num')?.textContent.trim() || String(i + 1).padStart(2, '0');
    const nom = document.createElement('span'); nom.textContent = b.dataset.nom || b.querySelector('.vec__nom')?.firstChild?.textContent.trim() || b.textContent.trim();
    et.append(num, nom);
    et.style.setProperty('--x', ((xE - vb.x) / vb.width * 100).toFixed(3) + '%');
    plan.appendChild(et);
    return { id, b, g, trait, point, et, ay, dy, e: 0, t: 0, a: 0, l: 0 };
  }).filter(Boolean);

  const rendre = () => {
    for (const p of pieces) {
      const y = p.e * p.dy - p.l * o.leve;
      p.g.setAttribute('transform', `translate(0 ${y.toFixed(2)})`);
      p.trait.style.strokeDashoffset = String(1 - p.t);
      p.point.style.opacity = p.t > .01 ? '1' : '0';
      p.et.style.setProperty('--y', ((p.ay + y - vb.y) / vb.height * 100).toFixed(3) + '%');
      p.et.style.setProperty('--a', p.a.toFixed(3));
      p.et.style.visibility = p.a > .01 ? 'visible' : 'hidden';
      p.b.classList.toggle('est-vue', p.a > .5);
    }
  };

  let survol = null, fixe = null;
  const montrer = () => {
    const id = survol ?? fixe;
    root.classList.toggle('vec--focus', id != null);
    for (const p of pieces) {
      const on = p.id === id;
      p.g.classList.toggle('est-mise', on); p.et.classList.toggle('est-mise', on); p.b.classList.toggle('est-mise', on);
      p.b.setAttribute('aria-pressed', String(p.id === fixe));
      gsap.to(p, { l: on ? 1 : 0, duration: .35, ease: 'power2.out', overwrite: 'auto', onUpdate: rendre });
    }
  };
  for (const p of pieces) {
    p.b.addEventListener('pointerenter', () => { survol = p.id; montrer(); });
    p.b.addEventListener('pointerleave', () => { survol = null; montrer(); });
    p.b.addEventListener('focus', () => { survol = p.id; montrer(); });
    p.b.addEventListener('blur', () => { survol = null; montrer(); });
    p.b.addEventListener('click', () => { fixe = fixe === p.id ? null : p.id; montrer(); });
  }
  plan.addEventListener('pointerover', (e) => { const c = e.target.closest?.('[data-piece]'); const id = c && plan.contains(c) ? c.dataset.piece : null; if (id !== survol) { survol = id; montrer(); } });
  plan.addEventListener('pointerleave', () => { survol = null; montrer(); });
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && fixe != null) { fixe = null; montrer(); } });

  const construire = (recompose) => {
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' }, onUpdate: rendre });
    pieces.forEach((p, i) => tl.to(p, { e: 1, duration: 3 }, .25 * Math.abs(i - milieu)));
    pieces.forEach((p, i) => {
      tl.to(p, { t: 1, duration: 1, ease: 'power1.inOut' }, 2.4 + i * .45);
      tl.to(p, { a: 1, duration: .7, ease: 'power1.out' }, 2.9 + i * .45);
    });
    if (recompose) {
      const r = tl.duration() + 1.6;
      pieces.forEach((p, i) => {
        tl.to(p, { a: 0, duration: .5, ease: 'power1.in' }, r);
        tl.to(p, { t: 0, duration: .6, ease: 'power1.in' }, r + .1);
        tl.to(p, { e: 0, duration: 2.4 }, r + .6 + .2 * (milieu - Math.abs(i - milieu)));
      });
      tl.to({}, { duration: .4 });
    }
    return tl;
  };

  root.classList.add('vec--vivant');
  rendre();
  const mm = gsap.matchMedia();
  mm.add(`(min-width: ${o.largeurMin}px) and (min-height: ${o.hauteurMin}px)`, () => {
    root.classList.add('vec--epinglee');
    root.setAttribute('data-scene', '');
    const tl = construire(o.recomposer);
    const st = ScrollTrigger.create({
      trigger: root, start: 'top top', end: () => '+=' + Math.round(innerHeight * o.longueur), pin: true, scrub: o.lissage, animation: tl, invalidateOnRefresh: true,
    });
    return () => { st.kill(); tl.progress(0).kill(); root.classList.remove('vec--epinglee'); root.removeAttribute('data-scene'); };
  });
  mm.add(`(max-width: ${o.largeurMin - 1}px), (max-height: ${o.hauteurMin - 1}px)`, () => {
    const tl = construire(false);
    const st = ScrollTrigger.create({ trigger: plan, start: 'top 85%', end: 'bottom 45%', scrub: o.lissage, animation: tl });
    return () => { st.kill(); tl.progress(0).kill(); };
  });
}
