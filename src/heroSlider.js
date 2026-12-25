/* ============================================================================
   HERO SLIDER — 3 pièces phares, changement manuel seulement
   Fondu doux entre les diapositives. Aucune lecture automatique, aucune
   traînée. Points, flèches, clavier et balayage tactile.
   ========================================================================== */
import gsap from 'gsap';

const SWAP_D = 0.65;

export function initHeroSlider({ hero, root, onChange }) {
  const slides = Array.from(root.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('[data-hero-dot]'));
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  const indexEl = document.getElementById('heroIndex');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const total = slides.length;
  if (total < 2) return { go() {}, next() {}, prev() {}, index: 0, destroy() {} };

  let index = 0;
  let busy = false;
  let visible = true;

  const pad = (n) => String(n).padStart(2, '0');

  function setDots(i) {
    dots.forEach((d, k) => {
      d.classList.toggle('is-active', k === i);
      if (k === i) d.setAttribute('aria-current', 'true');
      else d.removeAttribute('aria-current');
    });
    if (indexEl) indexEl.textContent = pad(i + 1);
  }

  function swap(nextIndex, dir, instant = false) {
    const prev = slides[index];
    const next = slides[nextIndex];
    index = nextIndex;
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
    next.classList.add('is-active');
    next.setAttribute('aria-hidden', 'false');
    gsap.fromTo(next, { opacity: 0, y: 12 }, {
      opacity: 1, y: 0, duration: SWAP_D, ease: 'power2.out',
      onComplete() { busy = false; gsap.set(next, { clearProps: 'opacity,transform' }); },
    });
    gsap.to(prev, {
      opacity: 0, y: -8, duration: SWAP_D * 0.6, ease: 'power2.in',
      onComplete() {
        prev.classList.remove('is-active');
        prev.setAttribute('aria-hidden', 'true');
        gsap.set(prev, { clearProps: 'opacity,transform' });
      },
    });
  }

  function go(target, dir) {
    if (busy) return;
    const next = ((target % total) + total) % total;
    if (next === index) return;
    swap(next, dir || (next > index ? 1 : -1));
  }

  dots.forEach((d) => {
    d.addEventListener('click', () => {
      const i = Number(d.dataset.heroDot);
      go(i, i > index ? 1 : -1);
    });
  });
  prevBtn?.addEventListener('click', () => go(index - 1, -1));
  nextBtn?.addEventListener('click', () => go(index + 1, 1));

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

  let startX = 0, startY = 0, startT = 0, tracking = false;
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
  hero.addEventListener('pointercancel', () => { tracking = false; });

  const io = new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
  }, { threshold: 0.2 });
  io.observe(hero);

  setDots(0);
  if (onChange) onChange(0, { dir: 0, instant: true, first: true });

  return {
    go,
    next: () => go(index + 1, 1),
    prev: () => go(index - 1, -1),
    get index() { return index; },
    destroy() {
      io.disconnect();
      window.removeEventListener('keydown', onKey);
    },
  };
}
