/* ============================================================================
   HERO SLIDER — 3 pièces phares
   Glissement horizontal à courbe douce, traînées « fantômes » derrière le
   titre et la pastille produit, lecture automatique (4,5 s) seulement quand le
   hero est visible, points, flèches du clavier, balayage tactile.
   Sous prefers-reduced-motion : bascule instantanée, aucune traînée, pas de
   lecture automatique.
   ========================================================================== */
import gsap from 'gsap';

const AUTOPLAY_MS = 4500;
const SWAP_D = 0.85;

export function initHeroSlider({ hero, root, onChange }) {
  const slides = Array.from(root.querySelectorAll('.hero-slide'));
  const ghostsWrap = root.querySelector('.hero-ghosts');
  const dots = Array.from(document.querySelectorAll('[data-hero-dot]'));
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  const indexEl = document.getElementById('heroIndex');
  const badge = document.getElementById('heroBadge');
  const badgeGhosts = document.getElementById('heroBadgeGhosts');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const total = slides.length;
  if (total < 2 || !ghostsWrap) return { go() {}, destroy() {} };

  let index = 0;
  let visible = true;
  let busy = false;
  let hovered = false;
  let timer = 0;

  const setBusy = (value) => {
    busy = value;
    root.dataset.busy = value ? '1' : '0';
  };
  root.dataset.index = '0';
  root.dataset.busy = '0';

  const pad = (n) => String(n).padStart(2, '0');

  function setDots(i) {
    dots.forEach((d, k) => {
      d.classList.toggle('is-active', k === i);
      if (k === i) d.setAttribute('aria-current', 'true');
      else d.removeAttribute('aria-current');
    });
    if (indexEl) indexEl.textContent = pad(i + 1);
  }

  /* Traînées derrière le titre qui entre */
  function makeGhosts(next, dir) {
    if (reduceMotion) return;
    [
      { mult: 1.35, peak: 0.17, delay: 0.04 },
      { mult: 1.8, peak: 0.08, delay: 0.09 },
    ].forEach((cfg, k) => {
      const g = document.createElement('div');
      g.className = 'hero-ghost';
      g.setAttribute('aria-hidden', 'true');
      ['.hero-kicker', '.hero-title', '.hero-product-row'].forEach((sel) => {
        const src = next.querySelector(sel);
        if (src) g.appendChild(src.cloneNode(true));
      });
      g.style.opacity = '0';
      ghostsWrap.appendChild(g);
      gsap.fromTo(
        g,
        { x: dir * 76 * cfg.mult, opacity: 0 },
        {
          x: dir * 14 * (k + 1),
          opacity: cfg.peak,
          duration: SWAP_D + 0.18 + k * 0.12,
          delay: cfg.delay,
          ease: 'power3.out',
          onComplete() {
            gsap.to(g, { opacity: 0, duration: 0.3, delay: 0.07 * k, onComplete: () => g.remove() });
          },
        }
      );
    });
  }

  /* Traînée derrière la pastille produit de la scène */
  function makeBadgeGhost(dir) {
    if (reduceMotion || !badge || !badgeGhosts) return;
    const g = badge.cloneNode(true);
    g.removeAttribute('id');
    g.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    g.classList.add('hero-badge-ghost');
    g.style.opacity = '0';
    g.style.pointerEvents = 'none';
    badgeGhosts.appendChild(g);
    gsap.fromTo(
      g,
      { x: dir * 46, opacity: 0 },
      {
        x: dir * -8,
        opacity: 0.28,
        duration: SWAP_D + 0.1,
        ease: 'power3.out',
        onComplete() {
          gsap.to(g, { opacity: 0, duration: 0.25, onComplete: () => g.remove() });
        },
      }
    );
  }

  function swap(nextIndex, dir, instant = false) {
    const prev = slides[index];
    const next = slides[nextIndex];
    index = nextIndex;
    root.dataset.index = String(nextIndex);

    setDots(nextIndex);
    if (onChange) onChange(nextIndex, { dir, instant: instant || reduceMotion });

    if (reduceMotion || instant) {
      prev.classList.remove('is-active');
      prev.setAttribute('aria-hidden', 'true');
      next.classList.add('is-active');
      next.setAttribute('aria-hidden', 'false');
      return;
    }

    busy = true;
    root.dataset.busy = '1';
    next.classList.add('is-active');
    next.setAttribute('aria-hidden', 'false');
    next.style.zIndex = '2';

    gsap.fromTo(
      next,
      { x: dir * 76, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: SWAP_D,
        ease: 'power3.out',
        onComplete() {
          next.style.zIndex = '';
          setBusy(false);
        },
      }
    );
    gsap.to(prev, {
      x: dir * -76,
      opacity: 0,
      duration: SWAP_D * 0.72,
      ease: 'power2.in',
      onComplete() {
        prev.classList.remove('is-active');
        prev.setAttribute('aria-hidden', 'true');
        gsap.set(prev, { clearProps: 'transform,opacity' });
      },
    });

    makeGhosts(next, dir);
    makeBadgeGhost(dir);
  }

  function go(target, dir) {
    if (busy) return;
    const next = ((target % total) + total) % total;
    if (next === index) return;
    swap(next, dir || (next > index ? 1 : -1));
    schedule();
  }

  /* Lecture automatique : uniquement quand le hero est visible et l'onglet actif */
  function stopTimer() {
    clearTimeout(timer);
    timer = 0;
  }

  function schedule() {
    stopTimer();
    if (reduceMotion || !visible || hovered) return;
    timer = setTimeout(tick, AUTOPLAY_MS);
  }

  function tick() {
    if (reduceMotion || !visible || hovered || document.hidden || document.body.style.overflow === 'hidden') {
      timer = setTimeout(tick, 1200);
      return;
    }
    if (busy) {
      timer = setTimeout(tick, 400);
      return;
    }
    swap((index + 1) % total, 1);
    timer = setTimeout(tick, AUTOPLAY_MS);
  }

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) schedule();
      else stopTimer();
    },
    { threshold: 0.25 }
  );
  io.observe(hero);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopTimer();
    else schedule();
  });

  hero.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    hovered = true;
    stopTimer();
  });
  hero.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    hovered = false;
    schedule();
  });

  dots.forEach((d) => {
    d.addEventListener('click', () => {
      const i = Number(d.dataset.heroDot);
      go(i, i > index ? 1 : -1);
    });
  });
  prevBtn?.addEventListener('click', () => go(index - 1, -1));
  nextBtn?.addEventListener('click', () => go(index + 1, 1));

  /* Flèches gauche / droite quand le hero est à l'écran */
  const onKey = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
    if (!visible || document.body.style.overflow === 'hidden') return;
    e.preventDefault();
    go(index + (e.key === 'ArrowRight' ? 1 : -1), e.key === 'ArrowRight' ? 1 : -1);
  };
  window.addEventListener('keydown', onKey);

  /* Balayage tactile / glissement souris */
  let startX = 0;
  let startY = 0;
  let startT = 0;
  let tracking = false;
  hero.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button, input, textarea, select')) return;
    tracking = true;
    startX = e.clientX;
    startY = e.clientY;
    startT = performance.now();
  });
  hero.addEventListener('pointerup', (e) => {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.4 || performance.now() - startT > 900) return;
    if (dx < 0) go(index + 1, 1);
    else go(index - 1, -1);
  });
  hero.addEventListener('pointercancel', () => {
    tracking = false;
  });

  setDots(0);
  if (onChange) onChange(0, { dir: 0, instant: true, first: true });

  return {
    go,
    next: () => go(index + 1, 1),
    prev: () => go(index - 1, -1),
    get index() {
      return index;
    },
    destroy() {
      stopTimer();
      io.disconnect();
      window.removeEventListener('keydown', onKey);
    },
  };
}
