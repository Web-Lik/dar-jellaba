/* ============================================================================
   DAR JELLABA — MOUVEMENT AU SCROLL
   GSAP ScrollTrigger (déjà présent dans le projet, aucun nouveau paquet).
   - Scène « Matière » épinglée (>= 768 px) : photo sticky, repères révélés à
     0.06 / 0.14 / 0.22 / 0.30, titre à deux tons dont les mots changent.
   - Rail « Collection » épinglé (>= 768 px) : la grille défile à l'horizontale.
   - Tagline : phrase révélée mot par mot au scroll (scrub).
   - Révélations : titres découpés en lignes montantes, wipes clip-path
     échelonnés de 70 ms.
   - Parallaxe douce (étapes de l'atelier), inclinaison des cartes au pointeur,
     aimant sur le CTA principal, compteurs de chiffres.
   Sous prefers-reduced-motion ou < 768 px : aucune épingle, tout reste dans le
   flux normal et visible.
   ========================================================================== */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let railTrigger = null;
let initialized = false;

/* ----------------------------------------------------- Titres cinétiques */
function splitHeading(el) {
  if (el.dataset.split) return [];
  el.dataset.split = '1';

  // 1. Décomposer en mots (on garde <em> et les espaces).
  const tokens = [];
  const walk = (parent, inEm) => {
    Array.from(parent.childNodes).forEach((child) => {
      if (child.nodeType === 3) {
        child.textContent
          .split(/\s+/)
          .filter(Boolean)
          .forEach((word) => {
            const node = document.createElement(inEm ? 'em' : 'span');
            node.className = inEm ? 'k-em' : 'k-word';
            node.textContent = word;
            tokens.push(node);
            tokens.push(document.createTextNode(' '));
          });
      } else if (child.nodeType === 1) {
        if (child.tagName === 'BR') tokens.push(document.createElement('br'));
        else walk(child, true);
      }
    });
  };
  walk(el, false);

  el.textContent = '';
  tokens.forEach((node) => el.appendChild(node));

  // 2. Mesurer les lignes visuelles SANS toucher au DOM.
  const kids = Array.from(el.childNodes);
  const groups = [];
  let current = null;
  let lineTop = null;
  kids.forEach((node) => {
    if (node.nodeName === 'BR') {
      current = null;
      lineTop = null;
      return;
    }
    if (node.nodeType === 3) return;
    const top = node.getBoundingClientRect().top;
    if (!current || lineTop === null || Math.abs(top - lineTop) > 5) {
      lineTop = top;
      current = [];
      groups.push(current);
    }
    current.push(node);
  });

  // 3. Reconstruire une ligne masquée par ligne visuelle.
  el.textContent = '';
  const lines = [];
  groups.forEach((words) => {
    const line = document.createElement('span');
    line.className = 'k-line';
    const lineInner = document.createElement('span');
    lineInner.className = 'k-line-inner';
    words.forEach((word, i) => {
      if (i > 0) lineInner.appendChild(document.createTextNode(' '));
      lineInner.appendChild(word);
    });
    line.appendChild(lineInner);
    el.appendChild(line);
    lines.push(lineInner);
  });

  return lines;
}

function setupHeadings() {
  if (reduceMotion) return;
  document.querySelectorAll('.section-heading, .order-title').forEach((el) => {
    const inners = splitHeading(el);
    if (!inners.length) return;
    gsap.set(inners, { yPercent: 112 });
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => gsap.to(inners, { yPercent: 0, duration: 1.05, ease: 'power4.out', stagger: 0.085 }),
    });
  });
}

/* ----------------------------------------------------- Révélations (wipe + stagger) */
function setupReveals() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        const el = entry.target;
        const delay = Math.min(i * 0.07, 0.28);
        if (el.classList.contains('reveal-wipe')) {
          gsap.fromTo(
            el,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            {
              opacity: 1,
              y: 0,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.95,
              delay,
              ease: 'power3.out',
            }
          );
        } else {
          gsap.to(el, { opacity: 1, y: 0, duration: 0.85, delay, ease: 'power3.out' });
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );
  document.querySelectorAll('.reveal-wipe, .reveal-up').forEach((el) => {
    if (el.closest('.reveal-group')) return;
    io.observe(el);
  });

  const gio = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        gio.unobserve(entry.target);
        revealChildren(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -5% 0px' }
  );
  document.querySelectorAll('.reveal-group').forEach((g) => gio.observe(g));
}

/* Rejoue l'entrée échelonnée des enfants d'un groupe (ex. après un filtre) */
export function revealChildren(group, delay = 0) {
  if (reduceMotion || !group) return;
  const kids = group.querySelectorAll('.reveal-wipe');
  if (!kids.length) return;
  gsap.fromTo(
    kids,
    { opacity: 0, y: 26, clipPath: 'inset(0% 0% 100% 0%)' },
    {
      opacity: 1,
      y: 0,
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 0.95,
      delay,
      stagger: 0.07,
      ease: 'power3.out',
    }
  );
}

/* ----------------------------------------------------- Parallaxe douce */
function setupParallax() {
  gsap.utils.toArray('[data-parallax]').forEach((frame) => {
    const img = frame.querySelector('img');
    if (!img) return;
    const factor = Number(frame.dataset.parallax) || 0.05;
    const shift = Math.min(7, Math.abs(factor) * 105);
    gsap.set(img, { scale: 1.14 });
    gsap.fromTo(
      img,
      { yPercent: -shift },
      {
        yPercent: shift,
        ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
      }
    );
  });
}

/* ----------------------------------------------------- Tagline révélée mot par mot */
function setupTagline() {
  const el = document.getElementById('taglineText');
  if (!el) return;

  // Découpage en mots en conservant <em> et la ponctuation collée.
  const words = [];
  const walk = (parent, inEm) => {
    Array.from(parent.childNodes).forEach((child) => {
      if (child.nodeType === 3) {
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            parent.insertBefore(document.createTextNode(' '), child);
            return;
          }
          const span = document.createElement('span');
          span.className = inEm ? 'tw tw--em' : 'tw';
          span.textContent = part;
          words.push(span);
          parent.insertBefore(span, child);
        });
        parent.removeChild(child);
      } else if (child.nodeType === 1) {
        walk(child, true);
      }
    });
  };
  walk(el, false);
  el.classList.add('is-split');
  if (!words.length) return;

  const total = words.length;
  const isRTL = () => document.documentElement.dir === 'rtl';
  const apply = (progress) => {
    words.forEach((w, i) => {
      const idx = isRTL() ? (total - 1 - i) : i;
      const local = Math.min(1, Math.max(0, progress * total * 1.3 - idx * 0.95));
      w.style.setProperty('--wp', local.toFixed(3));
    });
  };
  apply(0);
  ScrollTrigger.create({
    trigger: el,
    start: 'top 82%',
    end: 'bottom 42%',
    invalidateOnRefresh: true,
    onUpdate: (self) => apply(self.progress),
    onRefresh: (self) => apply(self.progress),
  });
}

/* ----------------------------------------------------- Compteurs de chiffres */
function setupCounters() {
  const els = document.querySelectorAll('[data-count]');
  ScrollTrigger.batch(els, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => {
      batch.forEach((el) => {
        const target = Number(el.dataset.count);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.35,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = String(Math.round(counter.val));
          },
        });
      });
    },
  });
}

/* ----------------------------------------------------- Inclinaison des cartes au pointeur */
export function bindTilt(root) {
  if (reduceMotion || !finePointer || !root) return;
  root.querySelectorAll('.product-card').forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.55, ease: 'power2.out' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.55, ease: 'power2.out' });
    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      gsap.to(card, { y: -6, duration: 0.4, ease: 'power2.out' });
    });
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      ry(px * 7);
      rx(-py * 6);
    });
    card.addEventListener('pointerleave', () => {
      rx(0);
      ry(0);
      gsap.to(card, { y: 0, duration: 0.55, ease: 'power3.out' });
    });
  });
}

/* ----------------------------------------------------- Aimant sur le CTA principal */
function setupMagnet() {
  if (!finePointer) return;
  document.querySelectorAll('[data-magnet]').forEach((el) => {
    const mx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const my = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      mx(((e.clientX - r.left) / r.width - 0.5) * 14);
      my(((e.clientY - r.top) / r.height - 0.5) * 8);
    });
    el.addEventListener('pointerleave', () => {
      mx(0);
      my(0);
    });
  });
}

/* ----------------------------------------------------- Scène « Matière » épinglée */
function setupMatiere() {
  const section = document.getElementById('matiere');
  const pin = document.getElementById('matierePin');
  if (!section || !pin) return () => {};
  const words = Array.from(section.querySelectorAll('.matiere-word'));
  const hotspots = Array.from(section.querySelectorAll('.hotspot'));
  const items = Array.from(section.querySelectorAll('.matiere-item'));
  let activeWord = 0;

  const apply = (p) => {
    section.style.setProperty('--mp', p.toFixed(4));
    let active = 0;
    words.forEach((w, i) => {
      if (p >= Number(w.dataset.at || 0)) active = i;
    });
    if (active !== activeWord) {
      activeWord = active;
      words.forEach((w, i) => w.classList.toggle('is-active', i === active));
    }
    hotspots.forEach((h) => h.classList.toggle('is-on', p >= Number(h.dataset.at || 0)));
    items.forEach((it) => it.classList.toggle('is-on', p >= Number(it.dataset.at || 0)));
  };

  section.classList.add('is-pinned');
  apply(0);

  const st = ScrollTrigger.create({
    trigger: pin,
    start: 'top top',
    end: () => '+=' + Math.round(window.innerHeight * 2),
    pin: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => apply(self.progress),
    onRefresh: (self) => apply(self.progress),
  });

  return () => {
    section.classList.remove('is-pinned');
    section.style.removeProperty('--mp');
    st.kill();
  };
}

/* ----------------------------------------------------- Rail « Collection » épinglé */
function setupRail() {
  const section = document.getElementById('collection');
  const pin = document.getElementById('collectionPin');
  const viewport = document.getElementById('railViewport');
  const rail = document.getElementById('productGrid');
  if (!section || !pin || !viewport || !rail) return () => {};

  section.classList.add('is-rail');
  const isRTL = () => document.documentElement.dir === 'rtl';
  const getTravel = () => Math.max(0, rail.scrollWidth - viewport.clientWidth);
  const apply = (p) => {
    const travel = getTravel();
    const x = isRTL() ? travel * p : -travel * p;
    gsap.set(rail, { x });
    pin.style.setProperty('--rp', p.toFixed(4));
  };
  apply(0);

  railTrigger = ScrollTrigger.create({
    trigger: pin,
    start: 'top top',
    end: () => '+=' + Math.max(1, Math.round(getTravel() * 1.15)),
    pin: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => apply(self.progress),
    onRefresh: (self) => apply(self.progress),
  });

  return () => {
    section.classList.remove('is-rail');
    pin.style.removeProperty('--rp');
    gsap.set(rail, { clearProps: 'transform' });
    railTrigger = null;
  };
}

/* Après un changement de filtre : recale le rail et ses mesures */
export function refreshAfterFilter() {
  if (!initialized) return;
  const wasInRail =
    railTrigger && window.scrollY >= railTrigger.start - 1 && window.scrollY <= railTrigger.end + 1;
  ScrollTrigger.refresh();
  if (wasInRail && railTrigger) {
    window.scrollTo({ top: Math.round(railTrigger.start) + 2, behavior: 'instant' });
  }
}

/* ----------------------------------------------------- Initialisation */
export function destroyMotion() {
  // Clean up GSAP tweens and intervals
  gsap.killTweensOf('.ink-stroke');
  gsap.killTweensOf('.ink-landscape');
}

export function initMotion() {
  if (initialized) return;
  initialized = true;

  setupHeadings();

  if (reduceMotion) {
    document.querySelectorAll('[data-count]').forEach((el) => {
      el.textContent = String(el.dataset.count);
    });
    return;
  }

  document.documentElement.classList.add('has-motion');
  setupReveals();
  setupParallax();
  setupCounters();
  setupMagnet();

  const mm = gsap.matchMedia();
  mm.add('(min-width: 768px)', () => {
    // Le rail d'abord : son espacement de pin décale la scène Matière en dessous.
    const cleanRail = setupRail();
    const cleanMatiere = setupMatiere();
    ScrollTrigger.refresh();
    return () => {
      cleanMatiere();
      cleanRail();
    };
  });

  // Après les épingles : la tagline est mesurée à sa vraie position.
  setupTagline();
  ScrollTrigger.refresh();
}
