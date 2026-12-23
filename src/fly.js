/* ============================================================================
   VOL VERS LE BOUTON WHATSAPP
   Une copie de la photo produit quitte la carte, suit une courbe de Bézier
   (quadratique), tourne légèrement, rétrécit et disparaît dans les 10 %
   derniers pour cent. À l'arrivée, le bouton WhatsApp fait un rebond
   « squash & stretch » et son compteur éclate.
   ========================================================================== */
import gsap from 'gsap';

export function flyToButton({ image, fromRect, target, reduced }) {
  if (reduced || !target || !fromRect) return;
  const to = target.getBoundingClientRect();
  if (!to.width) return;

  const w = Math.min(148, Math.max(76, fromRect.width * 0.4));
  const h = w * 1.32;
  const sx = fromRect.left + fromRect.width / 2;
  const sy = fromRect.top + fromRect.height * 0.42;
  const ex = to.left + to.width / 2;
  const ey = to.top + to.height / 2;

  const dx = ex - sx;
  const dy = ey - sy;
  const dist = Math.hypot(dx, dy) || 1;
  // Point de contrôle : la trajectoire monte et s'incurve sur le côté.
  const side = sx > ex ? 1 : -1;
  const cx = sx + dx * 0.42 + side * Math.min(160, dist * 0.22);
  const cy = Math.min(sy, ey) - Math.min(240, dist * 0.34) - 36;

  const el = document.createElement('div');
  el.className = 'fly-item';
  el.setAttribute('aria-hidden', 'true');
  const img = document.createElement('img');
  img.src = image.startsWith('./') || image.startsWith('/') ? image : `./${image}`;
  img.alt = '';
  el.appendChild(img);
  el.style.width = `${w}px`;
  el.style.height = `${h}px`;
  el.style.left = `${sx - w / 2}px`;
  el.style.top = `${sy - h / 2}px`;
  document.body.appendChild(el);

  const angle = side * 12;
  const state = { t: 0 };

  gsap.to(state, {
    t: 1,
    duration: 0.95,
    ease: 'power2.inOut',
    onUpdate() {
      const t = state.t;
      const u = 1 - t;
      const x = u * u * sx + 2 * u * t * cx + t * t * ex;
      const y = u * u * sy + 2 * u * t * cy + t * t * ey;
      const scale = 1 - 0.82 * t;
      const rot = angle * Math.sin(t * Math.PI);
      el.style.transform = `translate3d(${(x - sx).toFixed(2)}px, ${(y - sy).toFixed(2)}px, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      el.style.opacity = t > 0.9 ? String(Math.max(0, (1 - t) / 0.1)) : '1';
    },
    onComplete() {
      el.remove();
      target.classList.remove('is-bump');
      void target.offsetWidth;
      target.classList.add('is-bump');
      const badge = target.querySelector('.wa-float-count');
      if (badge) {
        badge.classList.remove('is-pop');
        void badge.offsetWidth;
        badge.classList.add('is-pop');
      }
    },
  });
}
