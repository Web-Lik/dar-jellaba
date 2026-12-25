/* ============================================================================
   DAR JELLABA (دار الجلابة) — APPLICATION PRINCIPALE
   Vite + Vanilla JS + GSAP (aucun WebGL)
   ========================================================================== */

import '@fontsource/amiri/arabic-400.css';
import '@fontsource/amiri/arabic-700.css';
import '@fontsource/alexandria/arabic-400.css';
import '@fontsource/alexandria/arabic-500.css';
import '@fontsource/alexandria/arabic-600.css';
import '@fontsource/alexandria/arabic-700.css';
import '@fontsource/bodoni-moda/latin-400.css';
import '@fontsource/bodoni-moda/latin-500.css';
import '@fontsource/bodoni-moda/latin-600.css';
import '@fontsource/bodoni-moda/latin-400-italic.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';

import './tokens.css';
import './style.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initHeroSlider } from './heroSlider.js';
import { initMotion, revealChildren, refreshAfterFilter, destroyMotion } from './scroll.js';
import { PROOF_SVG, LANDSCAPE_SVG } from './inkArt.js';
import { initInkPlate, initInkLandscape } from './ink.js';
import { initLang, getLang, setLang, applyDir, t, tAlt } from './lang.js';
import * as D from './data.js';
const { BRAND, CATEGORIES, SIZES, MARQUEE_ITEMS, HERO_SLIDES, MATIERE, PLATE, INK_INTRO, STEPS, TAGLINE, ORDER_STEPS, PRODUCTS, REVIEWS, formatPrice, buildWhatsAppUrl, UI, SECTIONS } = D;

/* lang.js re-exports from data.js; use D for raw data */
const {
  BRAND: B, CATEGORIES: CATS, SIZES: SZ, MARQUEE_ITEMS: MI, HERO_SLIDES: HS,
  MATIERE: M, PLATE: PL, INK_INTRO: II, STEPS: ST, TAGLINE: TG, ORDER_STEPS: OS,
  PRODUCTS: PR, REVIEWS: RV, formatPrice: fp, buildWhatsAppUrl: bwu, UI: U, SECTIONS: SEC,
} = D;

/* ----------------------------------------------------- Icônes SVG */const ICON_ATTR = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
const ICONS = {
  bag: `<svg width="17" height="17" ${ICON_ATTR}><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>`,
  whatsapp: `<svg width="17" height="17" ${ICON_ATTR}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  arrow: `<svg width="16" height="16" ${ICON_ATTR}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  prev: `<svg width="16" height="16" ${ICON_ATTR}><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 5 5 12 12 19"/></svg>`,
  menu: `<svg width="20" height="20" ${ICON_ATTR}><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`,
  close: `<svg width="18" height="18" ${ICON_ATTR}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  star: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3L22 9.2l-5 4.8 1.2 7L12 17.6 5.8 21l1.2-7-5-4.8 7.1-.9z"/></svg>`,
  plus: `<svg width="14" height="14" ${ICON_ATTR}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  instagram: `<svg width="17" height="17" ${ICON_ATTR}><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  tiktok: `<svg width="16" height="16" ${ICON_ATTR}><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>`,
  facebook: `<svg width="17" height="17" ${ICON_ATTR}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
};

/* ----------------------------------------------------- État applicatif */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
initLang();
applyDir();

const defaultWaMsg = t({ fr: `Bonjour ${t(B.name)}, je veux passer une commande.`, ar: `السلام عليكم ${t(B.name)}، أريد تقديم طلب.` });
const state = {
  activeCategory: 'all',
  selectedVariant: Object.fromEntries(PR.map((p) => [p.id, 0])),
  cart: loadCart(),
  modalProductId: null,
  modalSize: 'M',
};
function loadCart() { try { const raw = localStorage.getItem('dar-jellaba-cart'); return raw ? JSON.parse(raw) : []; } catch { return []; } }
function saveCart() { try { localStorage.setItem('dar-jellaba-cart', JSON.stringify(state.cart)); } catch {} }

function addToCart(product, variant, size) {
  const name = t(product.name);
  const variantName = t(variant.name);
  const price = variant.price ?? product.price;
  const image = variant.image || product.image;
  const existing = state.cart.find((i) => i.id === product.id && i.variant === variantName && i.size === size);
  if (existing) existing.qty += 1;
  else state.cart.push({ id: product.id, name, image, price, variant: variantName, size, qty: 1 });
  saveCart();
  renderCart();
  showToast(`${name} · ${variantName} · ${t(U.addedToast)}`);
}

function escapeHtml(str) {
  return String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}

const HERO_CHIPS = [
  { fr: 'Livraison partout au Maroc', ar: 'التوصيل لكل المغرب' },
  { fr: 'Paiement à la livraison', ar: 'الدفع عند التوصيل' },
  { fr: 'Tailles S à XL et sur-mesure', ar: 'المقاسات من S إلى XL وعلى القياس' },
];

/* ----------------------------------------------------- Rendu HTML global */
function renderMarqueeGroup() {
  return MI.map((item) => {
    const primary = getLang() === 'ar' ? t(item.ar) : t(item.fr);
    return `
      <span class="marquee-item">
        <span>${escapeHtml(primary)}</span>
      </span>`;
  }).join('');
}

function renderProductCard(product) {
  const vIdx = state.selectedVariant[product.id] ?? 0;
  const activeVar = product.variants[vIdx] || product.variants[0];
  const name = t(product.name);
  const fab = t(activeVar.fabric || product.fabric);
  const desc = t(activeVar.shortDesc || product.shortDesc);
  const good = t(product.goodFor);
  const activePrice = activeVar.price ?? product.price;
  const cardImg = activeVar.image || activeVar.fullImage || product.image;
  return `
    <article class="product-card reveal-wipe" data-id="${escapeHtml(product.id)}" data-category="${escapeHtml(product.category)}">
      <div class="product-media" role="button" tabindex="0" aria-label="${escapeHtml(t(U.quickView))} ${escapeHtml(name)} · ${escapeHtml(t(activeVar.name))}" data-open-modal="${escapeHtml(product.id)}" data-product="${escapeHtml(product.id)}">
        <img src="./${escapeHtml(cardImg)}" alt="${escapeHtml(name)}, ${escapeHtml(fab)}" loading="lazy" decoding="async" />
      </div>
      <div class="product-body">
        <div class="product-top">
          <h3 class="product-name">${escapeHtml(name)}</h3>
        </div>
        <p class="product-desc">${escapeHtml(desc)}</p>
        <p class="product-good"><span>${escapeHtml(t(U.goodFor))}</span> ${escapeHtml(good)}</p>
        <div class="product-variants" role="group" aria-label="${escapeHtml(t(U.colorsFor))} ${escapeHtml(name)}">
          ${product.variants.map((v, idx) => `
            <button type="button" class="swatch ${idx === vIdx ? 'is-active' : ''}"
              style="background-color: ${escapeHtml(v.hex)};"
              title="${escapeHtml(t(v.name))}" aria-label="${escapeHtml(t(v.name))}"
              aria-pressed="${idx === vIdx}" data-swatch="${escapeHtml(product.id)}" data-index="${idx}"></button>`).join('')}
          <span class="variant-name">${escapeHtml(t(activeVar.name))}</span>
        </div>
        <div class="product-footer">
          <span class="product-price"><strong>${fp(activePrice)}</strong></span>
          <div class="product-actions">
            <button type="button" class="product-add" data-add="${escapeHtml(product.id)}" aria-label="${escapeHtml(t(U.addLabel))} ${escapeHtml(name)}" title="${escapeHtml(t(U.addLabel))}">${ICONS.plus}</button>
            <button type="button" class="product-quick" data-quick-order="${escapeHtml(product.id)}" aria-label="${escapeHtml(t(U.order))} ${escapeHtml(name)} ${escapeHtml(t(U.orderAria))}">${ICONS.whatsapp}<span>${escapeHtml(t(U.order))}</span></button>
          </div>
        </div>
      </div>
    </article>`;
}

const heroProduct = (slide) => PR.find((p) => p.id === slide.productId) || PR[0];

function renderHeroSlides() {
  return HS.map((s, i) => {
    const p = heroProduct(s);
    return `
      <div class="hero-slide${i === 0 ? ' is-active' : ''}" data-slide="${i}" role="group" aria-roledescription="diapositive" aria-label="${escapeHtml(p.name && t(p.name))} ${escapeHtml(t(U.slideOf))} ${HS.length}" aria-hidden="${i !== 0}">
        <span class="hero-kicker">${escapeHtml(t(s.kicker))}</span>
        <h2 class="hero-title">
          <span class="h-line"><span class="h-line-in">${escapeHtml(t(s.titleA))}</span></span>
          <span class="h-line"><span class="h-line-in">${t(s.titleB)}</span></span>
        </h2>
        <p class="hero-desc">${escapeHtml(t(s.text))}</p>
      </div>`;
  }).join('');
}

function renderHeroBgs() {
  return HS.map((s, i) => {
    const p = heroProduct(s);
    return `<div class="hero-bg${i === 0 ? ' is-active' : ''}" data-hero-bg="${i}">
      <img src="./${escapeHtml(p.image)}" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" /></div>`;
  }).join('');
}

/* ----------------------------------------------------- Build App */
function buildApp() {
  const heroP0 = heroProduct(HS[0]);
  const langBtn = getLang() === 'ar' ? 'FR' : 'ع';
  return `
    <header class="site-header" id="siteHeader">
      <div class="nav-pill">
        <a href="#accueil" class="brand-link" aria-label="${escapeHtml(t(B.name))} · ${escapeHtml(t(U.seeCollection))}">
          <img src="./logo.svg" alt="${escapeHtml(t(B.name))}" class="brand-logo" width="186" height="40" />
        </a>
        <nav aria-label="${escapeHtml(t(U.navCollection))}">
          <ul class="nav-links">
            <li><a href="#collection">${escapeHtml(t(U.navCollection))}</a></li>
            <li><a href="#atelier">${escapeHtml(t(U.navAtelier))}</a></li>
            <li><a href="#avis">${escapeHtml(t(U.navReviews))}</a></li>
          </ul>
        </nav>
        <div class="header-actions">
          <button type="button" class="lang-switch" data-lang-switch aria-label="${escapeHtml(t(U.langSwitchLabel))}">${langBtn}</button>
          <button type="button" class="bag-btn" id="openDrawerBtn" aria-label="${escapeHtml(t(U.bagAria))}">
            ${ICONS.bag}
            <span class="bag-label">${escapeHtml(t(U.selection))}</span>
            <span class="bag-count" id="bagCount">0</span>
          </button>
          <button type="button" class="menu-toggle" id="menuToggle" aria-label="${escapeHtml(t(U.menu))}" aria-expanded="false">${ICONS.menu}</button>
        </div>
      </div>
    </header>

    <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
      <a href="#collection" data-nav-close>${escapeHtml(t(U.navCollection))}</a>
      <a href="#atelier" data-nav-close>${escapeHtml(t(U.navAtelier))}</a>
      <a href="#avis" data-nav-close>${escapeHtml(t(U.navReviews))}</a>
      <a href="#commander" data-nav-close>${escapeHtml(t(U.navOrder))}</a>
      <button type="button" class="mobile-menu-lang" data-lang-switch aria-label="${escapeHtml(t(U.langSwitchLabel))}">${getLang() === 'ar' ? 'Français' : 'العربية'}</button>
    </div>

    <main>
      <section class="hero" id="accueil">
        <div class="hero-bgs" id="heroBgs" aria-hidden="true">
          ${renderHeroBgs()}
          <span class="hero-veil"></span>
        </div>
        <div class="container hero-inner">
          <div class="hero-copy">
            <h1 class="sr-only">${escapeHtml(t(B.name))} · ${escapeHtml(t(B.tagline))}</h1>
            <div class="hero-rotator" id="heroRotator" role="group" aria-roledescription="carrousel" aria-label="${escapeHtml(t(U.heroGroup))}">
              <div class="hero-slides" id="heroSlides">${renderHeroSlides()}</div>
            </div>
            <div class="hero-actions">
              <a href="#collection" class="btn btn-gold btn-lg"><span>${escapeHtml(t(U.seeCollection))}</span>${ICONS.arrow}</a>
              <a href="${bwu(defaultWaMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-lg">${ICONS.whatsapp}<span>${escapeHtml(t(U.orderWhatsApp))}</span></a>
            </div>
            <ul class="hero-chips">
              ${HERO_CHIPS.map((c) => `<li>${escapeHtml(t(c))}</li>`).join('')}
            </ul>
          </div>
          <div class="hero-foot">
            <div class="hero-controls">
              <button type="button" class="hero-nav-btn" id="heroPrev" aria-label="${escapeHtml(t(U.prevPiece))}">${ICONS.prev}</button>
              <div class="hero-dots" role="group" aria-label="${escapeHtml(t(U.choosePiece))}">
                ${HS.map((s, i) => {
                  const p = heroProduct(s);
                  return `<button type="button" class="hero-dot${i === 0 ? ' is-active' : ''}" data-hero-dot="${i}"${i === 0 ? ' aria-current="true"' : ''} aria-label="${escapeHtml(t(U.slideOf))} ${i + 1} : ${escapeHtml(t(p.name))}"></button>`;
                }).join('')}
              </div>
              <button type="button" class="hero-nav-btn" id="heroNext" aria-label="${escapeHtml(t(U.nextPiece))}">${ICONS.arrow}</button>
              <span class="hero-count"><span id="heroIndex">01</span> / ${String(HS.length).padStart(2, '0')}</span>
            </div>
            <div class="hero-badge-wrap">
              <div class="hero-stage-badge" id="heroBadge">
                <span class="hero-badge-thumb"><img id="heroBadgeImg" src="./${escapeHtml(heroP0.image)}" alt="" width="34" height="44" /></span>
                <span class="hero-badge-text">
                  <span class="badge-label" id="heroBadgeLabel">${escapeHtml(t(heroP0.name))}</span>
                  <span class="hero-badge-sub" id="heroBadgeSub">${escapeHtml(t(HS[0].kicker))}</span>
                </span>
                <span class="price-hint" id="heroBadgePrice">${fp(heroP0.price)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="marquee" aria-label="${escapeHtml(t(U.navCollection))}">
        <div class="marquee-track">
          <div class="marquee-group">${renderMarqueeGroup()}</div>
          <div class="marquee-group" aria-hidden="true">${renderMarqueeGroup()}</div>
        </div>
      </div>

      <section class="collection" id="collection">
        <div class="collection-pin" id="collectionPin">
          <div class="container section-header">
            <div class="section-head">
              <span class="eyebrow">${escapeHtml(t(SEC.collection.eyebrow))}</span>
              <h2 class="section-heading">${t(SEC.collection.heading)}</h2>
            </div>
            <div class="section-side">
              <p class="section-lead">${escapeHtml(t(SEC.collection.lead))}</p>
              <div class="filter-bar" role="tablist" aria-label="${escapeHtml(t(U.filterBy))}">
                ${CATS.map((c) => `
                  <button type="button" role="tab" class="filter-btn ${c.id === state.activeCategory ? 'is-active' : ''}"
                    aria-selected="${c.id === state.activeCategory}" data-filter="${c.id}">${escapeHtml(t(c.label))}</button>`).join('')}
              </div>
            </div>
          </div>
          <div class="rail-viewport" id="railViewport">
            <div class="product-grid reveal-group" id="productGrid">${PR.map(renderProductCard).join('')}</div>
          </div>
          <div class="rail-hint" aria-hidden="true">
            <span class="rail-hint-line"><span></span></span>
            <span>${escapeHtml(t(U.railHint))}</span>
          </div>
        </div>
      </section>

      <section class="matiere" id="matiere">
        <div class="matiere-pin" id="matierePin">
          <div class="container matiere-grid">
            <div class="matiere-copy">
              <span class="eyebrow eyebrow-dark">${escapeHtml(t(SEC.matiere.eyebrow))}</span>
              <div class="matiere-words" id="matiereWords">
                ${M.words.map((w, i) => `
                  <h2 class="matiere-word${i === 0 ? ' is-active' : ''}" data-at="${M.wordAt[i]}">
                    <span class="mw-a">${escapeHtml(t(w.a))}</span>
                  </h2>`).join('')}
              </div>
              <ol class="matiere-list">
                ${M.callouts.map((c, i) => `
                  <li class="matiere-item" data-at="${c.at}">
                    <span class="matiere-item-num">0${i + 1}</span>
                    <div>
                      <h3 class="matiere-item-title">${escapeHtml(t(c.title))}</h3>
                      <p class="matiere-item-text">${escapeHtml(t(c.text))}</p>
                    </div>
                  </li>`).join('')}
              </ol>
              <div class="matiere-progress" aria-hidden="true"><span></span></div>
            </div>
            <div class="matiere-visual">
              <figure class="matiere-photo">
                <img src="./${escapeHtml(M.image)}" alt="${escapeHtml(t(M.alt))}" loading="lazy" decoding="async" />
              </figure>
              ${M.callouts.map((c) => `
                <div class="hotspot${c.side === 'left' ? ' hotspot--left' : ''}" data-at="${c.at}" style="--hx:${c.x}%; --hy:${c.y}%;">
                  <span class="hotspot-dot" aria-hidden="true"></span>
                  <span class="hotspot-label">${escapeHtml(t(c.label))}</span>
                </div>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="plate" id="planche" aria-labelledby="plateTitle">
        <div class="container plate-grid">
          <div class="plate-copy">
            <span class="eyebrow">${escapeHtml(t(PL.eyebrow))}</span>
            <h2 class="section-heading" id="plateTitle">${escapeHtml(t(PL.titleA))}<br /><em>${escapeHtml(t(PL.titleB))}</em></h2>
            <p class="plate-text">${escapeHtml(t(PL.text))}</p>
            <button type="button" class="plate-toggle" id="plateToggle" aria-pressed="false"
              data-label-on="${escapeHtml(t(PL.toggleOn))}" data-label-off="${escapeHtml(t(PL.toggleOff))}">
              <span class="plate-toggle-mark" aria-hidden="true"></span>
              <span class="plate-toggle-label">${escapeHtml(t(PL.toggleOn))}</span>
            </button>
            <dl class="plate-meta">
              ${PL.meta.map((m) => `
                <div class="plate-meta-row">
                  <dt>${escapeHtml(t(m.k))}</dt>
                  <dd>${escapeHtml(t(m.v))}</dd>
                </div>`).join('')}
            </dl>
          </div>
          <figure class="plate-fig">
            <div class="plate-frame" id="plateFrame" data-mode="probe">
              <img class="plate-photo" src="./images/djellaba-majorelle.jpg" alt="${escapeHtml(t(PL.alt))}" width="800" height="1067" loading="lazy" decoding="async" />
              <svg class="proof-svg" viewBox="0 0 800 1067" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
                <defs>
                  <radialGradient id="proofBlobGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0" stop-color="#ffffff" />
                    <stop offset="0.58" stop-color="#ffffff" />
                    <stop offset="1" stop-color="#000000" />
                  </radialGradient>
                  <filter id="proofRough" x="-25%" y="-25%" width="150%" height="150%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.016 0.02" numOctaves="2" seed="7" result="n" />
                    <feDisplacementMap in="SourceGraphic" in2="n" scale="52" xChannelSelector="R" yChannelSelector="G" />
                  </filter>
                  <mask id="proofMask" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="1067">
                    <rect x="0" y="0" width="800" height="1067" fill="#000000" />
                    <g filter="url(#proofRough)">
                      <circle class="ink-blob" cx="400" cy="470" r="0" fill="url(#proofBlobGrad)" />
                    </g>
                  </mask>
                </defs>
                <g class="proof-art" mask="url(#proofMask)">${PROOF_SVG}</g>
              </svg>
            </div>
            <figcaption class="plate-cap">
              <span class="plate-cap-a">${escapeHtml(t(PL.captionA))}</span>
              <span class="plate-cap-b">${escapeHtml(t(PL.captionB))}</span>
            </figcaption>
            <p class="plate-hint">
              <span class="plate-hint-fine">${escapeHtml(t(PL.hintFine))}</span>
              <span class="plate-hint-touch">${escapeHtml(t(PL.hintTouch))}</span>
            </p>
          </figure>
        </div>
      </section>

      <section class="steps" id="atelier">
        <div class="ink-stage" id="inkStage">
          <div class="ink-art" id="inkArt">${LANDSCAPE_SVG}</div>
          <div class="ink-copy">
            <span class="eyebrow">${escapeHtml(t(II.eyebrow))}</span>
            <h2 class="section-heading ink-heading">${escapeHtml(t(II.titleA))}<br />${escapeHtml(t(II.joiner))}<em>${escapeHtml(t(II.titleB))}</em></h2>
          </div>
          <div class="ink-foot">
            <span class="ink-note">${escapeHtml(t(II.note))}</span>
          </div>
        </div>
        ${ST.map((step, i) => `
          <article class="step${i % 2 === 1 ? ' step--rev' : ''}">
            <div class="container step-grid">
              <div class="step-copy">
                <span class="step-num">${escapeHtml(step.number)}</span>
                <h3 class="step-title">${escapeHtml(t(step.title))}</h3>
                <p class="step-text">${escapeHtml(t(step.text))}</p>
                <div class="step-facts">
                  ${step.facts.map((f) => {
                    const unit = typeof f.suffix === 'string' ? f.suffix : t(f.suffix);
                    const dirAttr = getLang() === 'ar' && unit ? ' dir="rtl"' : '';
                    return `
                    <div class="fact">
                      <span class="fact-value"${dirAttr}><span class="fact-num" data-count="${f.numeric}">0</span><span class="fact-unit">${escapeHtml(unit)}</span></span>
                      <span class="fact-label">${escapeHtml(t(f.label))}</span>
                    </div>`;
                  }).join('')}
                </div>
              </div>
              <figure class="step-media reveal-wipe">
                <div class="step-photo" data-parallax="0.04">
                  <img src="./${escapeHtml(step.image)}" alt="${escapeHtml(t(step.alt))}" loading="lazy" decoding="async" />
                </div>
              </figure>
            </div>
          </article>`).join('')}
      </section>

      <section class="tagline" id="tagline">
        <div class="container">
          <span class="eyebrow tagline-eyebrow">${escapeHtml(t(TG.eyebrow))}</span>
          <p class="tagline-text" id="taglineText">${t(TG.html)}</p>
          <div class="uses reveal-group">
            ${TG.uses.map((u) => `
              <article class="use reveal-wipe">
                <h3 class="use-title">${escapeHtml(t(u.title))}</h3>
                <p class="use-text">${escapeHtml(t(u.text))}</p>
              </article>`).join('')}
          </div>
        </div>
      </section>

      <section class="reviews" id="avis">
        <div class="container">
          <div class="reviews-head">
            <h2 class="section-heading">${t(SEC.reviews.heading)}</h2>
          </div>
          <div class="reviews-grid reveal-group">
            ${RV.map((r) => `
              <article class="review-card reveal-wipe">
                <p class="review-quote">« ${escapeHtml(t(r.quote))} »</p>
                <div class="review-meta">
                  <div>
                    <div class="review-author">${escapeHtml(t(r.name))}</div>
                    <div class="review-city">${escapeHtml(t(r.city))}</div>
                  </div>
                  <span class="review-product">${escapeHtml(t(r.product))}</span>
                </div>
              </article>`).join('')}
          </div>
        </div>
      </section>

      <section class="order" id="commander">
        <div class="container order-grid">
          <div class="order-copy">
            <span class="eyebrow eyebrow-dark">${escapeHtml(t(SEC.order.eyebrow))}</span>
            <h2 class="order-title">${t(SEC.order.heading)}</h2>
            <p class="order-text">${escapeHtml(t(SEC.order.text))}</p>
          </div>
          <ol class="order-steps">
            ${OS.map((s, i) => `
              <li class="order-row reveal-up">
                <span class="order-num">${i + 1}</span>
                <p>${escapeHtml(t(s.text))}</p>
              </li>`).join('')}
          </ol>
          <div class="order-cta">
            <a href="${bwu(defaultWaMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-lg">
              ${ICONS.whatsapp}<span>${escapeHtml(t(U.orderWhatsApp))}</span>
            </a>
            <span class="order-phone">
              <span>${escapeHtml(B.whatsappDisplay)}</span>
              ${B.isDemoNumber ? `<span class="demo-pill">${escapeHtml(t(U.demoPill))}</span>` : ''}
            </span>
          </div>
        </div>
      </section>

      <section class="finale">
        <div class="container finale-inner">
          <figure class="finale-arch reveal-wipe">
            <img src="./images/djellaba-nacre.jpg" alt="${escapeHtml(t(SEC.finale.alt))}" loading="lazy" decoding="async" />
          </figure>
          <div class="finale-copy">
            <h2 class="section-heading">${t(SEC.finale.heading)}</h2>
            <p class="finale-text">${escapeHtml(t(SEC.finale.text))}</p>
            <a href="${bwu(defaultWaMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-lg">
              ${ICONS.whatsapp}<span>${escapeHtml(t(U.orderWhatsApp))}</span>
            </a>
            <p class="finale-note">${escapeHtml(t(SEC.finale.note))}</p>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="./logo-light.svg" alt="${escapeHtml(t(B.name))}" class="footer-logo" />
            <span class="footer-motto" lang="ar">${escapeHtml(t(B.tagline))}</span>
            <p class="footer-desc">${escapeHtml(t(SEC.footer.desc))}</p>
            <div class="social-row">
              <a href="${escapeHtml(B.socials.instagram)}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Instagram">${ICONS.instagram}</a>
              <a href="${escapeHtml(B.socials.tiktok)}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="TikTok">${ICONS.tiktok}</a>
              <a href="${escapeHtml(B.socials.facebook)}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Facebook">${ICONS.facebook}</a>
            </div>
          </div>
          <div class="footer-col">
            <h3>${escapeHtml(t(SEC.footer.boutique))}</h3>
            <ul class="footer-list">
              <li><a href="#collection">${escapeHtml(t(U.navCollection))}</a></li>
              <li><a href="#atelier">${escapeHtml(t(U.navAtelier))}</a></li>
              <li><a href="#avis">${escapeHtml(t(U.navReviews))}</a></li>
              <li><a href="#commander">${escapeHtml(t(U.navOrder))}</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h3>${escapeHtml(t(SEC.footer.contact))}</h3>
            <ul class="footer-list">
              <li>${escapeHtml(t(B.address))}</li>
              <li><a href="mailto:${escapeHtml(B.email)}">${escapeHtml(B.email)}</a></li>
              <li><a href="${bwu(defaultWaMsg)}" target="_blank" rel="noopener noreferrer">WhatsApp : ${escapeHtml(B.whatsappDisplay)}</a></li>
              <li>${escapeHtml(t(SEC.footer.hours))}</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${escapeHtml(t(B.name))} · ${escapeHtml(t(SEC.footer.rights))}</span>
          <span class="footer-credit">${escapeHtml(t(SEC.footer.made))} <strong>Web Lik</strong> · ${escapeHtml(t(SEC.footer.agency))}</span>
        </div>
        <div class="footer-credit-weblik">
          <img src="./images/weblik-logo.png" alt="Web Lik" class="footer-weblik-logo" />
          <span class="footer-weblik-text">${escapeHtml(t(SEC.footer.demo))}</span>
        </div>
      </div>
    </footer>

    <div class="backdrop" id="backdrop"></div>

    <div class="modal" id="productModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" aria-hidden="true">
      <button type="button" class="modal-close" id="closeModalBtn" aria-label="${escapeHtml(t(U.close))}">${ICONS.close}</button>
      <div class="modal-grid" id="modalContent"></div>
    </div>

    <aside class="drawer" id="cartDrawer" role="dialog" aria-modal="true" aria-label="${escapeHtml(t(U.drawerTitle))}" aria-hidden="true">
      <div class="drawer-header">
        <h2 class="drawer-title">${escapeHtml(t(U.drawerTitle))}</h2>
        <button type="button" class="icon-close" id="closeDrawerBtn" aria-label="${escapeHtml(t(U.close))} ${escapeHtml(t(U.selection))}">${ICONS.close}</button>
      </div>
      <div class="drawer-items" id="drawerItems"></div>
      <div class="drawer-footer">
        <div class="drawer-fields">
          <input type="text" class="field" id="clientName" placeholder="${escapeHtml(t(U.nameField))}" autocomplete="name" />
          <input type="text" class="field" id="clientCity" placeholder="${escapeHtml(t(U.cityField))}" autocomplete="address-level2" />
        </div>
        <div class="drawer-total">
          <span>${escapeHtml(t(U.total))}</span>
          <strong id="drawerTotal">0 DH</strong>
        </div>
        <button type="button" class="btn btn-gold" id="checkoutWhatsApp" style="width: 100%;">
          ${ICONS.whatsapp}<span>${escapeHtml(t(U.sendOrder))}</span>
        </button>
      </div>
    </aside>

    <a class="wa-float" id="waFloat" href="${bwu(defaultWaMsg)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(t(U.orderWhatsApp))}">
      ${ICONS.whatsapp}
      <span class="wa-float-label">${escapeHtml(t(U.order))}</span>
      <span class="wa-float-count" id="waFloatCount" hidden>0</span>
    </a>

    <div class="toast" id="toast" role="status" aria-live="polite"></div>
  `;
}

document.querySelector('#app').innerHTML = buildApp();

/* ----------------------------------------------------- Références DOM */
let header = document.getElementById('siteHeader');
let menuToggle = document.getElementById('menuToggle');
let mobileMenu = document.getElementById('mobileMenu');
let productGrid = document.getElementById('productGrid');
let bagCount = document.getElementById('bagCount');
let backdrop = document.getElementById('backdrop');
let modal = document.getElementById('productModal');
let modalContent = document.getElementById('modalContent');
let drawer = document.getElementById('cartDrawer');
let drawerItems = document.getElementById('drawerItems');
let drawerTotal = document.getElementById('drawerTotal');
let toast = document.getElementById('toast');
let waFloat = document.getElementById('waFloat');
let waFloatCount = document.getElementById('waFloatCount');

let heroSlider = null;
let footerIO = null;
let toastTimer = 0;
function showToast(msg) { toast.textContent = msg; toast.classList.add('is-show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('is-show'), 2400); }

/* ----------------------------------------------------- Navigation & menu mobile */
const onScrollHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 28);
onScrollHeader();
window.addEventListener('scroll', onScrollHeader, { passive: true });

function closeAllOverlays() {
  modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true');
  drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
  backdrop.classList.remove('is-open'); document.body.style.overflow = '';
}
function syncBackdrop() {
  const anyOpen = modal.classList.contains('is-open') || drawer.classList.contains('is-open');
  backdrop.classList.toggle('is-open', anyOpen);
  document.body.style.overflow = anyOpen ? 'hidden' : '';
}

menuToggle.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileMenu.setAttribute('aria-hidden', String(!open));
});
mobileMenu.querySelectorAll('[data-nav-close]').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  });
});

/* ----------------------------------------------------- Lang switch */
document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = getLang() === 'ar' ? 'fr' : 'ar';
    setLang(next);
    applyDir();
    // rebuild page
    location.reload();
  });
});

/* ----------------------------------------------------- Diaporama du hero */
const heroBgs = Array.from(document.querySelectorAll('[data-hero-bg]'));
function updateHeroSlide(index) {
  const slide = HS[index];
  if (!slide) return;
  const product = heroProduct(slide);
  heroBgs.forEach((bg, i) => bg.classList.toggle('is-active', i === index));
  const img = document.getElementById('heroBadgeImg'); if (img) img.src = `./${product.image}`;
  const label = document.getElementById('heroBadgeLabel'); if (label) label.textContent = t(product.name);
  const sub = document.getElementById('heroBadgeSub'); if (sub) sub.textContent = t(slide.kicker);
  const price = document.getElementById('heroBadgePrice'); if (price) price.textContent = fp(product.price);
}

heroSlider = initHeroSlider({ hero: document.querySelector('.hero'), root: document.getElementById('heroRotator'), onChange: updateHeroSlide });

/* Le bouton WhatsApp flottant s'efface quand le pied de page entre à l'écran */
const siteFooter = document.querySelector('.site-footer');
if (siteFooter && waFloat) {
  footerIO = new IntersectionObserver((entries) => waFloat.classList.toggle('is-hidden', entries.some((e) => e.isIntersecting)), { threshold: 0.04 });
  footerIO.observe(siteFooter);
}

function applyVariantToCard(card, product, index) {
  const variant = product.variants[index];
  if (!card || !variant) return;
  card.querySelectorAll('.swatch').forEach((s, i) => {
    s.classList.toggle('is-active', i === index);
    s.setAttribute('aria-pressed', String(i === index));
  });
  const label = card.querySelector('.variant-name');
  if (label) label.textContent = t(variant.name);
  const img = card.querySelector('.product-media img');
  if (img && variant.image) img.src = './' + variant.image;
  const priceEl = card.querySelector('.product-price strong');
  if (priceEl) priceEl.textContent = fp(variant.price ?? product.price);
  const descEl = card.querySelector('.product-desc');
  if (descEl) descEl.textContent = t(variant.shortDesc || product.shortDesc);
  const media = card.querySelector('.product-media');
  if (media) media.setAttribute('aria-label', `${t(U.quickView)} ${t(product.name)} · ${t(variant.name)}`);
  const fab = t(variant.fabric || product.fabric);
  if (img) img.alt = `${t(product.name)}, ${fab}`;
}

/* ----------------------------------------------------- Filtres & Grille produits */
function renderFilteredProducts() {
  const list = state.activeCategory === 'all' ? PR : PR.filter((p) => p.category === state.activeCategory);
  productGrid.innerHTML = list.map(renderProductCard).join('');
  revealChildren(productGrid);
  refreshAfterFilter();
}

document.querySelectorAll('[data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = btn.dataset.filter;
    if (next === state.activeCategory) return;
    state.activeCategory = next;
    document.querySelectorAll('[data-filter]').forEach((b) => {
      const active = b.dataset.filter === next;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderFilteredProducts();
  });
});

productGrid.addEventListener('click', (e) => {
  const swatchBtn = e.target.closest('[data-swatch]');
  if (swatchBtn) {
    const productId = swatchBtn.dataset.swatch;
    const index = Number(swatchBtn.dataset.index);
    const product = PR.find((p) => p.id === productId);
    if (!product) return;
    state.selectedVariant[productId] = index;
    const card = swatchBtn.closest('.product-card');
    card.querySelectorAll('.swatch').forEach((s, i) => {
      s.classList.toggle('is-active', i === index);
      s.setAttribute('aria-pressed', String(i === index));
    });
    const label = card.querySelector('.variant-name');
    if (label) label.textContent = t(product.variants[index].name);
    applyVariantToCard(card, product, index);
    return;
  }
  const quickBtn = e.target.closest('[data-quick-order]');
  if (quickBtn) {
    const productId = quickBtn.dataset.quickOrder;
    const product = PR.find((p) => p.id === productId);
    if (!product) return;
    const variant = product.variants[state.selectedVariant[productId] ?? 0] || product.variants[0];
    addToCart(product, variant, 'M');
  }
  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    const productId = addBtn.dataset.add;
    const product = PR.find((p) => p.id === productId);
    if (!product) return;
    const variant = product.variants[state.selectedVariant[productId] ?? 0] || product.variants[0];
    addToCart(product, variant, 'M');
    return;
  }
  const modalTrigger = e.target.closest('[data-open-modal]');
  if (modalTrigger) openProductModal(modalTrigger.dataset.openModal);
});

productGrid.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const trigger = e.target.closest('[data-open-modal]');
  if (trigger) { e.preventDefault(); openProductModal(trigger.dataset.openModal); }
});

function buildSelectionMessage(clientName = '', clientCity = '') {
  const total = state.cart.reduce((sum, i) => sum + i.qty * i.price, 0);
  const comma = getLang() === 'ar' ? '، ' : ', ';
  const colon = getLang() === 'ar' ? ': ' : ' : ';
  const lines = [
    `${t({ fr: 'Bonjour', ar: 'السلام عليكم' })} ${t(B.name)}${comma}${t({ fr: 'je veux passer cette commande :', ar: 'أريد تقديم هذا الطلب:' })}`,
    '',
    ...state.cart.map((i) => `• ${i.qty}× ${i.name}${colon}${i.variant} (${t(U.sizeLabel)} ${i.size})${comma}${fp(i.price * i.qty)}`),
    '',
    `${t({ fr: 'Total estimé', ar: 'المجموع التقريبي' })}${colon}${fp(total)}`,
  ];
  if (clientName) lines.push(`${t({ fr: 'Nom', ar: 'الاسم' })}${colon}${clientName}`);
  if (clientCity) lines.push(`${t({ fr: 'Ville', ar: 'المدينة' })}${colon}${clientCity}`);
  lines.push(t({ fr: 'Paiement à la livraison.', ar: 'الدفع عند التوصيل.' }));
  return lines.join('\n');
}

function renderCart() {
  const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const total = state.cart.reduce((sum, i) => sum + i.qty * i.price, 0);
  bagCount.textContent = String(count);
  drawerTotal.textContent = fp(total);
  if (waFloat) {
    if (count > 0) {
      waFloat.href = bwu(buildSelectionMessage());
      if (waFloatCount) { waFloatCount.hidden = false; waFloatCount.textContent = String(count); }
    } else {
      waFloat.href = bwu(defaultWaMsg);
      if (waFloatCount) waFloatCount.hidden = true;
    }
  }
  if (state.cart.length === 0) {
    drawerItems.innerHTML = `<div class="drawer-empty"><p>${escapeHtml(t(U.drawerEmpty))}</p><a href="#collection" class="btn btn-outline" id="emptyGoCollection">${escapeHtml(t(U.goCollection))}</a></div>`;
    drawerItems.querySelector('#emptyGoCollection')?.addEventListener('click', closeAllOverlays);
    return;
  }
  drawerItems.innerHTML = state.cart.map((item, idx) => `
    <div class="cart-item">
      <img src="./${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
      <div class="cart-item-info">
        <span class="cart-item-name">${escapeHtml(item.name)}</span>
        <span class="cart-item-meta">${escapeHtml(item.variant)} · ${escapeHtml(t(U.sizeLabel))} ${escapeHtml(item.size)}</span>
        <span class="cart-item-price">${fp(item.price * item.qty)}</span>
        <div class="qty-ctrl">
          <button type="button" class="qty-btn" data-qty-dec="${idx}" aria-label="${escapeHtml(t(U.decrease))}">−</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-inc="${idx}" aria-label="${escapeHtml(t(U.increase))}">+</button>
        </div>
      </div>
      <button type="button" class="cart-remove" data-remove="${idx}" aria-label="${escapeHtml(t(U.remove))}">${escapeHtml(t(U.remove))}</button>
    </div>`).join('');

  drawerItems.querySelectorAll('[data-qty-dec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.qtyDec);
      if (state.cart[i].qty > 1) state.cart[i].qty -= 1; else state.cart.splice(i, 1);
      saveCart(); renderCart();
    });
  });
  drawerItems.querySelectorAll('[data-qty-inc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.qtyInc);
      state.cart[i].qty += 1;
      saveCart(); renderCart();
    });
  });
  drawerItems.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cart.splice(Number(btn.dataset.remove), 1);
      saveCart(); renderCart();
    });
  });
}

function openDrawer() { drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); syncBackdrop(); }
document.getElementById('openDrawerBtn').addEventListener('click', openDrawer);
document.getElementById('closeDrawerBtn').addEventListener('click', closeAllOverlays);
backdrop.addEventListener('click', closeAllOverlays);
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllOverlays(); });

document.getElementById('checkoutWhatsApp').addEventListener('click', () => {
  if (state.cart.length === 0) { showToast(t(U.emptyToast)); return; }
  const clientName = document.getElementById('clientName').value.trim();
  const clientCity = document.getElementById('clientCity').value.trim();
  window.open(bwu(buildSelectionMessage(clientName, clientCity)), '_blank', 'noopener,noreferrer');
});

renderCart();

/* ----------------------------------------------------- Entrée du hero + motion global */
function playHeroIntro() {
  if (reduceMotion) return;
  const active = '.hero-slide.is-active';
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('.hero-kicker', { opacity: 0, y: 12, duration: 0.7 }, 0.1)
    .from(`${active} .h-line-in`, { yPercent: 112, duration: 1.1, stagger: 0.1, ease: 'power4.out' }, 0.16)
    .from('.hero-desc', { opacity: 0, y: 16, duration: 0.8 }, 0.46)
    .from('.hero-actions', { opacity: 0, y: 16, duration: 0.8 }, 0.56)
    .from('.hero-chips', { opacity: 0, y: 12, duration: 0.7 }, 0.68)
    .from('.hero-foot', { opacity: 0, y: 14, duration: 0.8 }, 0.74);
}

playHeroIntro();
initMotion();
if (!document.documentElement.classList.contains("has-motion") && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("has-motion");
}

/* ------------------------------------------ Panneau produit (une seule implémentation) */
const SIZES_FR = ['S', 'M', 'L', 'XL'];

function productModalHTML(product) {
  const vIdx = state.selectedVariant[product.id] ?? 0;
  const activeVar = product.variants[vIdx] || product.variants[0];
  const img = product.fullImage || activeVar.image || product.image;
  const price = activeVar.price ?? product.price;
  const desc = activeVar.shortDesc || product.shortDesc;
  const size = state.modalSize || 'M';
  const sizes = (product.sizes && product.sizes.fr) || SIZES_FR;
  return `
    <div class="modal-media">
      <img src="./${escapeHtml(img)}" alt="${escapeHtml(t(product.name))} · ${escapeHtml(t(activeVar.name))}" />
    </div>
    <div class="modal-body">
      <h2 class="modal-title" id="modalTitle">${escapeHtml(t(product.name))}</h2>
      <p class="modal-price"><strong>${fp(price)}</strong></p>
      <p class="modal-desc">${escapeHtml(t(desc))}</p>
      <div>
        <div class="option-label">${escapeHtml(t(U.colorLabel))} : ${escapeHtml(t(activeVar.name))}</div>
        <div class="product-variants">
          ${product.variants.map((v, i) => `
            <button type="button" class="swatch ${i === vIdx ? 'is-active' : ''}"
              style="background-color: ${escapeHtml(v.hex)}"
              aria-pressed="${i === vIdx}"
              data-modal-swatch="${i}"
              title="${escapeHtml(t(v.name))}"
              aria-label="${escapeHtml(t(v.name))}"></button>`).join('')}
        </div>
      </div>
      <div>
        <div class="option-label">${escapeHtml(t(U.sizeLabel))}</div>
        <div class="size-grid">
          ${sizes.map((s) => `<button type="button" class="size-btn ${s === size ? 'is-active' : ''}" data-modal-size="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join('')}
        </div>
      </div>
      <button type="button" class="btn btn-solid" data-modal-add>${escapeHtml(t(U.addLabel))}</button>
    </div>`;
}

function openProductModal(productId) {
  const product = PR.find((p) => p.id === productId);
  const modal = document.getElementById('productModal');
  const content = document.getElementById('modalContent');
  if (!product || !modal || !content) return;
  state.modalProductId = productId;
  if (!state.modalSize) state.modalSize = 'M';
  content.innerHTML = productModalHTML(product);
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  const bd = document.getElementById('backdrop');
  if (bd) bd.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const modal = document.getElementById('productModal');
  if (modal) {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }
  const bd = document.getElementById('backdrop');
  if (bd) bd.classList.remove('is-open');
  document.body.style.overflow = '';
}

/* Un seul écouteur délégué : ouverture, couleur, taille, ajout, fermeture */
document.addEventListener('click', (e) => {
  const opener = e.target.closest('[data-open-modal]');
  if (opener) {
    e.preventDefault();
    openProductModal(opener.dataset.openModal);
    return;
  }
  if (e.target.closest('#closeModalBtn')) {
    closeProductModal();
    return;
  }
  const swatch = e.target.closest('[data-modal-swatch]');
  if (swatch && state.modalProductId) {
    const vi = Number(swatch.dataset.modalSwatch);
    state.selectedVariant[state.modalProductId] = vi;
    const card = productGrid.querySelector(`.product-card[data-id="${state.modalProductId}"]`);
    const prod = PR.find((p) => p.id === state.modalProductId);
    if (card && prod) applyVariantToCard(card, prod, vi);
    openProductModal(state.modalProductId);
    return;
  }
  const sizeBtn = e.target.closest('[data-modal-size]');
  if (sizeBtn && state.modalProductId) {
    state.modalSize = sizeBtn.dataset.modalSize;
    openProductModal(state.modalProductId);
    return;
  }
  const addBtn = e.target.closest('[data-modal-add]');
  if (addBtn && state.modalProductId) {
    const product = PR.find((p) => p.id === state.modalProductId);
    if (product) {
      const vi = state.selectedVariant[product.id] ?? 0;
      const variant = product.variants[vi] || product.variants[0];
      addToCart(product, variant, state.modalSize || 'M');
      closeProductModal();
    }
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProductModal();
    if (mobileMenu.classList.contains('is-open')) {
      mobileMenu.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    }
  }
});
