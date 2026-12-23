/* ============================================================================
   DAR JELLABA — MOMENTS À L'ENCRE (2D seulement : SVG, masque, GSAP)
   - initInkPlate()    : planche d'atelier révélée sous la photo produit dans
                         une zone au bord feutré qui suit le pointeur.
                         Tactile : toucher = basculer. Clavier : bouton.
                         Mouvement réduit : planche terminée au repos.
   - initInkLandscape(): le paysage de Fès se trace à l'encre à l'entrée de
                         l'atelier, puis le lavis de pigments se pose derrière
                         les traits. Bouton « Rejouer le dessin ».
                         Mouvement réduit : dessin terminé, pas d'animation.
   ========================================================================== */
import gsap from 'gsap';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ----------------------------------------------------- Planche sous la photo */
export function initInkPlate() {
  const frame = document.getElementById('plateFrame');
  const toggle = document.getElementById('plateToggle');
  if (!frame || !toggle) return;
  const art = frame.querySelector('.proof-art');
  const blob = frame.querySelector('.ink-blob');
  const label = toggle.querySelector('.plate-toggle-label');
  if (!art || !blob) return;

  let cleanup = () => {};

  const VB = { w: 800, h: 1067 };
  let on = false;

  const setLabel = () => {
    const txt = on ? toggle.dataset.labelOff : toggle.dataset.labelOn;
    if (txt) label.textContent = txt;
    toggle.setAttribute('aria-pressed', String(on));
  };

  // Mouvement réduit : la planche finie s'affiche au repos, sans masque.
  if (reduceMotion) {
    art.removeAttribute('mask');
    frame.classList.add('is-ink-on', 'is-static');
    toggle.hidden = true;
    frame.setAttribute('data-mode', 'rest');
    return () => {};
  }

  const R = 210;
  const s = { x: 400, y: 470, tx: 400, ty: 470, r: 0, tr: 0 };

  const paint = () => {
    blob.setAttribute('cx', s.x.toFixed(1));
    blob.setAttribute('cy', s.y.toFixed(1));
    blob.setAttribute('r', s.r.toFixed(1));
  };
  paint();

  // Position du pointeur convertie en unités du viewBox (même cadrage "cover"
  // que la photo et le SVG : preserveAspectRatio="xMidYMid slice").
  const toViewBox = (evt) => {
    const rect = frame.getBoundingClientRect();
    const scale = Math.max(rect.width / VB.w, rect.height / VB.h);
    const offX = (rect.width - VB.w * scale) / 2;
    const offY = (rect.height - VB.h * scale) / 2;
    return {
      x: (evt.clientX - rect.left - offX) / scale,
      y: (evt.clientY - rect.top - offY) / scale,
    };
  };

  const tickerFn = () => {
    if (on) return;
    s.x += (s.tx - s.x) * 0.18;
    s.y += (s.ty - s.y) * 0.18;
    s.r += (s.tr - s.r) * 0.14;
    paint();
  };
  gsap.ticker.add(tickerFn);

  const setOn = (v) => {
    if (on === v) return;
    on = v;
    frame.classList.toggle('is-ink-on', v);
    if (v) {
      art.removeAttribute('mask');
      frame.classList.remove('is-probing');
    } else {
      art.setAttribute('mask', 'url(#proofMask)');
      s.r = 0;
      s.tr = 0;
      paint();
    }
    setLabel();
  };

  /* Pointeur fin : la zone feutrée suit la souris. */
  frame.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || on) return;
    const p = toViewBox(e);
    if (s.tr === 0) {
      s.x = p.x;
      s.y = p.y;
      paint();
    }
    s.tx = p.x;
    s.ty = p.y;
    s.tr = R;
    frame.classList.add('is-probing');
  });

  frame.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'touch' || on) return;
    s.tr = 0;
    frame.classList.remove('is-probing');
  });

  frame.addEventListener('pointercancel', () => {
    s.tr = 0;
    frame.classList.remove('is-probing');
  });

  /* Tactile / stylet : un toucher bascule entre la photo et la planche. */
  frame.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    const p = toViewBox(e);
    s.x = p.x;
    s.y = p.y;
    paint();
    setOn(!on);
  });

  /* Clavier et souris : le bouton bascule la planche entière. */
  toggle.addEventListener('click', () => setOn(!on));
}

/* ----------------------------------------------------- Paysage de l'atelier */
export function initInkLandscape() {
  const stage = document.getElementById('inkStage');
  const artHost = document.getElementById('inkArt');
  if (!stage || !artHost) return;
  const lines = Array.from(artHost.querySelectorAll('.l'));
  const washes = Array.from(artHost.querySelectorAll('.w'));
  if (!lines.length) return;

  // Mouvement réduit : le SVG reste dans son état terminé (CSS non armé).
  if (reduceMotion) {
    stage.classList.add('is-static');
    return;
  }

  stage.classList.add('is-armed');

  const tl = gsap.timeline({
    paused: true,
    onComplete: () => stage.classList.add('is-drawn'),
  });

  tl.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 })
    .set(washes, { opacity: 0 })
    .to(
      lines,
      {
        strokeDashoffset: 0,
        duration: 1.05,
        ease: 'power1.inOut',
        stagger: { each: 0.011, from: 'start' },
      },
      0.05
    )
    .to(
      washes,
      {
        opacity: (i, el) => Number(el.dataset.o || 0.2),
        duration: 1.25,
        ease: 'power2.out',
        stagger: 0.055,
      },
      '-=0.4'
    );

  // Le tracé démarre quand le paysage entre vraiment à l'écran (une seule fois).
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
            io.disconnect();
            tl.play();
          }
        });
      },
      { threshold: [0, 0.3, 0.6] }
    );
    io.observe(stage);
  } else {
    tl.play();
  }
}
