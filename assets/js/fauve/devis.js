/* Demande de devis en tiroir : une seule source (localStorage), la même dans tous les onglets (événement storage),
   donnée abîmée nettoyée au chargement, boutons « Ajouter au devis » déclarés en HTML (data-devis-ajouter),
   coordonnées puis envoi simulé avec référence, tiroir vidé après l'envoi. Aucun prix : FAUVE chiffre chaque demande. */
import { suivre, lacher, bloquerDefilement, debloquerDefilement } from '../socle/index.js?v=2';

const CLE = 'fauve:devis';
const lire = () => {
  try {
    const v = JSON.parse(localStorage.getItem(CLE) || '[]');
    if (!Array.isArray(v)) throw new Error('forme');
    return v.filter((l) => l && typeof l.id === 'string' && typeof l.nom === 'string').map((l) => ({ id: l.id, nom: l.nom, image: typeof l.image === 'string' ? l.image : '', qte: Math.min(99, Math.max(1, parseInt(l.qte, 10) || 1)) }));
  } catch { try { localStorage.removeItem(CLE); } catch {} return []; }
};
const ecrire = (v) => { try { localStorage.setItem(CLE, JSON.stringify(v)); } catch {} };

export function initDevis() {
  const racine = document.querySelector('[data-devis]');
  if (!racine) return { ajouter() {} };
  const T = JSON.parse(document.querySelector('[data-devis-textes]')?.textContent || '{}');
  const panneau = racine.querySelector('.devis-panneau');
  const lignes = racine.querySelector('[data-devis-lignes]');
  const modele = document.querySelector('[data-devis-modele]');
  const vide = racine.querySelector('[data-devis-vide]');
  const total = racine.querySelector('[data-devis-total]');
  const suite = racine.querySelector('[data-devis-suite]');
  const form = racine.querySelector('[data-devis-form]');
  const liste = racine.querySelector('[data-devis-etape="liste"]');
  const merci = racine.querySelector('[data-devis-merci]');
  const annonce = racine.querySelector('[data-devis-annonce]');
  const compteurs = document.querySelectorAll('[data-devis-compte]');
  const pastille = document.querySelector('[data-devis-pastille]');
  let v = lire(), retour = null, dernier = null;

  const nombre = () => v.reduce((s, l) => s + l.qte, 0);
  const libelle = (n) => (n === 1 ? T.piece : (T.pieces || '{n}').replace('{n}', n));
  const dire = (t) => { if (annonce) { annonce.textContent = ''; requestAnimationFrame(() => { annonce.textContent = t; }); } };

  function rendre() {
    lignes.replaceChildren();
    for (const l of v) {
      const li = modele.content.firstElementChild.cloneNode(true);
      li.querySelector('.devis-nom').textContent = l.nom;
      if (l.image) li.querySelector('.devis-vignette').style.backgroundImage = `url('/assets/images/${l.image}-800.webp')`;
      li.querySelector('output').textContent = l.qte;
      li.querySelector('[data-moins]').addEventListener('click', () => { l.qte = Math.max(1, l.qte - 1); maj(); });
      li.querySelector('[data-plus]').addEventListener('click', () => { l.qte = Math.min(99, l.qte + 1); maj(); });
      li.querySelector('[data-retirer]').addEventListener('click', () => {
        dernier = { ...l, index: v.indexOf(l) };
        v = v.filter((x) => x !== l); maj();
        dire((T.retiree || '').replace('{nom}', l.nom));
        (lignes.querySelector('[data-retirer]') || panneau).focus();
      });
      lignes.appendChild(li);
    }
    const n = nombre();
    vide.hidden = n > 0;
    suite.textContent = n ? suite.dataset.textePlein : suite.dataset.texteVide;
    if (pastille) pastille.hidden = n === 0;
    total.textContent = n ? libelle(n) : '';
    compteurs.forEach((c) => { c.textContent = n; c.hidden = n === 0 && !c.closest('[data-devis-pastille]'); });
    document.querySelectorAll('[data-devis-ajouter]').forEach((b) => b.classList.toggle('dans-devis', v.some((l) => l.id === b.dataset.devisAjouter)));
  }
  function maj() { ecrire(v); rendre(); }
  window.addEventListener('storage', (e) => { if (e.key === CLE) { v = lire(); rendre(); } });

  const focusables = () => [...panneau.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, output[tabindex]')].filter((el) => !el.closest('[hidden]'));
  function ouvrir(declencheur) {
    retour = declencheur || document.activeElement;
    racine.hidden = false;
    form.hidden = true; liste.hidden = false; merci.hidden = true;
    rendre();
    suivre(racine); bloquerDefilement && bloquerDefilement();
    requestAnimationFrame(() => { racine.classList.add('ouvert'); panneau.focus(); });
  }
  function fermer() {
    racine.classList.remove('ouvert');
    debloquerDefilement && debloquerDefilement(); lacher(racine);
    setTimeout(() => { racine.hidden = true; }, 420);
    if (retour && retour.focus) retour.focus();
  }
  racine.querySelectorAll('[data-devis-fermer]').forEach((b) => b.addEventListener('click', fermer));
  racine.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); fermer(); }
    if (e.key === 'Tab') {
      const f = focusables(); if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === a || document.activeElement === panneau)) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  document.querySelectorAll('[data-devis-ouvrir]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); ouvrir(a); }));
  suite.addEventListener('click', () => { liste.hidden = true; form.hidden = false; form.querySelector('input')?.focus(); });
  racine.querySelector('[data-devis-retour]')?.addEventListener('click', () => { form.hidden = true; liste.hidden = false; suite.focus(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const envoyer = form.querySelector('[type="submit"]');
    if (envoyer.disabled) return;
    let ok = true;
    form.querySelectorAll('[required]').forEach((ch) => {
      const err = ch.parentElement.querySelector('.erreur');
      const valide = ch.checkValidity() && ch.value.trim() !== '';
      ch.setAttribute('aria-invalid', String(!valide));
      if (!valide) {
        ok = false;
        if (!err) { const p = document.createElement('p'); p.className = 'erreur'; p.id = ch.id + '-erreur'; p.textContent = ch.type === 'email' ? 'Adresse e-mail à vérifier.' : 'Champ à remplir.'; ch.after(p); ch.setAttribute('aria-describedby', p.id); }
      } else if (err) { err.remove(); ch.removeAttribute('aria-describedby'); }
    });
    if (!ok) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }
    envoyer.disabled = true;
    const ref = 'FGP-' + Date.now().toString(36).slice(-5).toUpperCase();
    setTimeout(() => {
      v = []; maj(); form.reset(); envoyer.disabled = false;
      form.hidden = true; liste.hidden = true;
      merci.textContent = (T.merci || '').replace('{ref}', ref); merci.hidden = false; merci.focus();
    }, 500);
  });

  /* Envol : la photo de la pièce part vers la demande de devis visible (pastille, barre du téléphone ou en-tête). */
  function cibleVisible() {
    const l = [pastille, document.querySelector('[data-barre-fixe] [data-devis-ouvrir]'), document.querySelector('.entete-devis')];
    for (const el of l) { if (!el || el.hidden) continue; const r = el.getBoundingClientRect(); if (r.width && r.bottom > 0 && r.top < innerHeight && getComputedStyle(el).display !== 'none' && getComputedStyle(el.closest('[data-barre-fixe]') || el).visibility !== 'hidden') return el; }
    return null;
  }
  function envol(bouton) {
    const gsap = window.gsap;
    const img = bouton?.closest('.produit, .fiche, .composeur-objet, .rail-carte')?.querySelector('img');
    const cible = cibleVisible();
    if (!gsap || !img || !cible) return;
    const a = img.getBoundingClientRect(), b = cible.getBoundingClientRect();
    if (!a.width) return;
    const v = document.createElement('div');
    v.className = 'devis-envol'; v.setAttribute('aria-hidden', 'true');
    v.style.backgroundImage = `url('${img.currentSrc || img.src}')`;
    Object.assign(v.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
    document.body.appendChild(v);
    gsap.to(v, { x: b.left + b.width / 2 - (a.left + a.width / 2), y: b.top + b.height / 2 - (a.top + a.height / 2), scale: 40 / Math.max(a.width, 40), borderRadius: '50%', opacity: .2, duration: .75, ease: 'power3.in', onComplete: () => { v.remove(); cible.classList.remove('sursaut'); void cible.offsetWidth; cible.classList.add('sursaut'); } });
  }
  function ajouter(item, bouton) {
    const l = v.find((x) => x.id === item.id);
    if (l) l.qte = Math.min(99, l.qte + 1); else v.push({ id: item.id, nom: item.nom, image: item.image || '', qte: 1 });
    maj();
    dire((T.ajoute || '').replace('{nom}', item.nom));
    envol(bouton);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-devis-ajouter]');
    if (!b) return;
    ajouter({ id: b.dataset.devisAjouter, nom: b.dataset.devisNom, image: b.dataset.devisImage }, b);
  });
  rendre();
  if (new URLSearchParams(location.search).get('devis') === '1') ouvrir(null);
  return { ajouter, ouvrir };
}
