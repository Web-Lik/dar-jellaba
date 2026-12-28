/* ============================================================================
   DAR JELLABA — PRÉ-RENDU STATIQUE (arabe par défaut)
   Génère le texte et les produits dans index.html au moment du build.
   Sans JavaScript, la page reste lisible : produits, prix et photos.
   Avec JavaScript, main.js remplace ce contenu par l'application complète.
   ========================================================================== */
import {
  BRAND, PRODUCTS, MARQUEE_ITEMS, HERO_SLIDES, STEPS, INK_INTRO, SECTIONS,
  POLICY, PLATE, UI, SIZE_CHART, AGENCY_MESSAGE, formatPrice, buildWhatsAppUrl, productOrderMessage,
} from './data.js';
import { LANDSCAPE_SVG } from './inkArt.js';

const ar = (x) => (typeof x === 'string' ? x : (x && (x.ar ?? x.fr)) || '');

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const WA_ICON = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';

const defaultMsg = 'السلام عليكم دار الجلابة، أريد تقديم طلب.';

function productCard(product) {
  const variant = product.variants[0];
  const price = formatPrice(variant.price ?? product.price);
  const desc = ar(variant.shortDesc || product.shortDesc);
  const name = ar(product.name);
  const img = variant.image || product.image;
  const href = buildWhatsAppUrl(productOrderMessage(product, variant));
  return `
    <article class="product-card" data-id="${esc(product.id)}" data-category="${esc(product.category)}">
      <div class="product-media" data-product="${esc(product.id)}">
        <img src="./${esc(img)}" alt="${esc(name)}, ${esc(ar(variant.fabric || product.fabric))}" loading="lazy" decoding="async" />
      </div>
      <div class="product-body">
        <h3 class="product-name">${esc(name)}</h3>
        <p class="product-desc">${esc(desc)}</p>
        <p class="product-good"><span>${esc(ar(UI.goodFor))}</span> ${esc(ar(product.goodFor))}</p>
        <div class="product-variants" role="group" aria-label="${esc(ar(UI.colorsFor))} ${esc(name)}">
          ${product.variants.map((v, i) => `<span class="swatch${i === 0 ? ' is-active' : ''}" style="background-color: ${esc(v.hex)};" title="${esc(ar(v.name))}" aria-hidden="true"></span>`).join('')}
          <span class="variant-name">${esc(ar(variant.name))}</span>
        </div>
        <div class="product-footer">
          <span class="product-price"><strong>${esc(price)}</strong></span>
          <a class="product-order" href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(ar(UI.order))} ${esc(name)} ${esc(ar(UI.orderAria))}">
            ${WA_ICON}<span>${esc(ar(UI.order))}</span>
          </a>
          <p class="product-shipping">${esc(ar(UI.cardDelivery))}</p>
        </div>
      </div>
    </article>`;
}

function chartTable(chart) {
  return `
      <table class="size-chart">
        <thead><tr>${chart.head.map((h) => `<th scope="col">${esc(ar(h))}</th>`).join('')}</tr></thead>
        <tbody>${chart.rows.map((row) => `<tr>${row.map((cell) => `<td${/[0-9]/.test(cell) ? ' dir="ltr"' : ''}>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>`;
}

export function renderStaticApp() {
  const hero = HERO_SLIDES[0];
  const heroP = PRODUCTS.find((p) => p.id === hero.productId) || PRODUCTS[0];
  const waDefault = buildWhatsAppUrl(defaultMsg);
  const year = new Date().getFullYear();

  const stepsHTML = STEPS.map((step) => `
    <article class="step">
      <div class="container step-grid">
        <div class="step-copy">
          <span class="step-num">${esc(step.number)}</span>
          <h3 class="step-title">${esc(ar(step.title))}</h3>
          <p class="step-text">${esc(ar(step.text))}</p>
          <div class="step-facts">
            ${step.facts.map((f) => {
              const unit = typeof f.suffix === 'string' ? f.suffix : ar(f.suffix);
              return `<div class="fact"><span class="fact-value"${unit ? ' dir="rtl"' : ''}><span class="fact-num">${esc(f.numeric)}</span><span class="fact-unit">${esc(unit)}</span></span><span class="fact-label">${esc(ar(f.label))}</span></div>`;
            }).join('')}
          </div>
        </div>
        <figure class="step-media">
          <div class="step-photo">
            <img src="./${esc(step.image)}" alt="${esc(ar(step.alt))}" loading="lazy" decoding="async" />
          </div>
        </figure>
      </div>
    </article>`).join('');

  return `
    <header class="site-header">
      <div class="demo-bar" role="note">${esc(ar(UI.demoTop))}</div>
      <div class="nav-pill">
        <a href="#accueil" class="brand-link" aria-label="${esc(ar(BRAND.name))}">
          <img src="./logo.svg" alt="${esc(ar(BRAND.name))}" class="brand-logo" width="186" height="40" />
        </a>
        <nav aria-label="${esc(ar(UI.navCollection))}">
          <ul class="nav-links">
            <li><a href="#collection">${esc(ar(UI.navCollection))}</a></li>
            <li><a href="#atelier">${esc(ar(UI.navAtelier))}</a></li>
          </ul>
        </nav>

      </div>
    </header>

    <main>
      <section class="hero" id="accueil">
        <div class="hero-bgs" aria-hidden="true">
          <div class="hero-bg is-active"><img src="./${esc(heroP.image)}" alt="" fetchpriority="high" decoding="async" /></div>
          <span class="hero-veil"></span>
        </div>
        <div class="container hero-inner">
          <div class="hero-copy">
            <h1 class="hero-title">${esc(ar(BRAND.name))}</h1>
            <div class="hero-slide is-active">
              <span class="hero-kicker">${esc(ar(hero.kicker))}</span>
              <h2 class="hero-title">
                <span class="h-line"><span class="h-line-in">${esc(ar(hero.titleA))}</span></span>
                <span class="h-line"><span class="h-line-in">${ar(hero.titleB)}</span></span>
              </h2>
              <p class="hero-desc">${esc(ar(hero.text))}</p>
            </div>
            <div class="hero-actions">
              <a href="#collection" class="btn btn-gold btn-lg"><span>${esc(ar(UI.seeCollection))}</span></a>
              <a href="${esc(waDefault)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-lg">${WA_ICON}<span>${esc(ar(UI.orderWhatsApp))}</span></a>
            </div>
            <ul class="hero-chips">
              <li>${esc(ar(BRAND.tagline))}</li>
            </ul>
          </div>
          <div class="hero-foot">
            <div class="hero-badge-wrap">
              <div class="hero-stage-badge">
                <span class="hero-badge-thumb"><img src="./${esc(heroP.image)}" alt="" width="34" height="44" /></span>
                <span class="hero-badge-text">
                  <span class="badge-label">${esc(ar(heroP.name))}</span>
                  <span class="hero-badge-sub">${esc(ar(hero.kicker))}</span>
                </span>
                <span class="price-hint">${esc(formatPrice(heroP.price))}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="marquee" aria-label="${esc(ar(UI.navCollection))}">
        <div class="marquee-track">
          <div class="marquee-group">
            ${MARQUEE_ITEMS.map((item) => `<span class="marquee-item"><span>${esc(ar(item))}</span></span>`).join('')}
          </div>
        </div>
      </div>

      <section class="collection" id="collection">
        <div class="collection-pin">
          <div class="container section-header">
            <div class="section-head">
              <span class="eyebrow">${esc(ar(SECTIONS.collection.eyebrow))}</span>
              <h2 class="section-heading">${ar(SECTIONS.collection.heading)}</h2>
            </div>
            <div class="section-side">
              <p class="section-lead">${esc(ar(SECTIONS.collection.lead))}</p>
            </div>
          </div>
          <div class="container">
            <div class="product-grid">${PRODUCTS.map(productCard).join('')}</div>
          </div>
        </div>
      </section>

      <section class="plate" id="planche">
        <div class="container plate-grid">
          <div class="plate-copy">
            <span class="eyebrow">${esc(ar(PLATE.eyebrow))}</span>
            <h2 class="section-heading">${esc(ar(PLATE.titleA))}<br /><em>${esc(ar(PLATE.titleB))}</em></h2>
            <p class="plate-text">${esc(ar(PLATE.text))}</p>
            <dl class="plate-meta">
              ${PLATE.meta.map((m) => `<div class="plate-meta-row"><dt>${esc(ar(m.k))}</dt><dd>${esc(ar(m.v))}</dd></div>`).join('')}
            </dl>
          </div>
          <figure class="plate-fig">
            <div class="plate-frame is-static">
              <img class="plate-photo" src="./images/djellaba-majorelle.jpg" alt="${esc(ar(PLATE.alt))}" width="800" height="1067" loading="lazy" decoding="async" />
            </div>
            <figcaption class="plate-cap">
              <span class="plate-cap-a">${esc(ar(PLATE.captionA))}</span>
              <span class="plate-cap-b">${esc(ar(PLATE.captionB))}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section class="steps" id="atelier">
        <div class="ink-stage">
          <div class="ink-art">${LANDSCAPE_SVG}</div>
          <div class="ink-copy">
            <span class="eyebrow">${esc(ar(INK_INTRO.eyebrow))}</span>
            <h2 class="section-heading ink-heading">${esc(ar(INK_INTRO.titleA))}<br />${esc(ar(INK_INTRO.joiner))}<em>${esc(ar(INK_INTRO.titleB))}</em></h2>
          </div>
          <div class="ink-foot">
            <span class="ink-note">${esc(ar(INK_INTRO.note))}</span>
          </div>
        </div>
        ${stepsHTML}
      </section>

      <section class="order" id="commander">
        <div class="container order-grid">
          <div class="order-copy">
            <span class="eyebrow eyebrow-dark">${esc(ar(SECTIONS.order.eyebrow))}</span>
            <h2 class="order-title">${ar(SECTIONS.order.heading)}</h2>
            <p class="order-text">${esc(ar(SECTIONS.order.text))}</p>
          </div>
          <div class="order-cta">
            <a href="${esc(waDefault)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-lg">${WA_ICON}<span>${esc(ar(UI.orderWhatsApp))}</span></a>
            <div class="order-info">
              <p>${esc(ar(POLICY.deliveryFee))}</p>
              <p>${esc(ar(POLICY.readySizes))}</p>
              <p>${esc(ar(POLICY.exchange))}</p>
            </div>
            <div class="order-size-guide">
              <div class="option-label">${esc(ar(UI.sizeGuide))}</div>
              <div class="order-size-sub">${esc(ar(UI.guideDress))}</div>
              ${chartTable(SIZE_CHART.garment)}
              <div class="order-size-sub">${esc(ar(UI.guideShoe))}</div>
              ${chartTable(SIZE_CHART.shoe)}
              <p class="size-chart-note">${esc(ar(UI.sizeGuideNote))}</p>
            </div>
            <p class="order-phone">
              <span class="order-phone-num" dir="ltr">${esc(BRAND.whatsappDisplay)}</span>
              <span class="demo-line">${esc(ar(UI.demoPillNote))}</span>
            </p>
          </div>
        </div>
      </section>

      <section class="finale">
        <div class="container finale-inner">
          <figure class="finale-arch"><img src="./images/djellaba-nacre.jpg" alt="${esc(ar(SECTIONS.finale.alt))}" loading="lazy" decoding="async" /></figure>
          <div class="finale-copy">
            <h2 class="section-heading">${ar(SECTIONS.finale.heading)}</h2>
            <p class="finale-text">${esc(ar(SECTIONS.finale.text))}</p>
            <a href="${esc(waDefault)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-lg">${WA_ICON}<span>${esc(ar(UI.orderWhatsApp))}</span></a>
            <p class="finale-note">${esc(ar(SECTIONS.finale.note))}</p>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="./logo-light.svg" alt="${esc(ar(BRAND.name))}" class="footer-logo" />
            <span class="footer-motto" lang="ar">${esc(ar(BRAND.tagline))}</span>
            <p class="footer-desc">${esc(ar(SECTIONS.footer.desc))}</p>
          </div>
          <div class="footer-col">
            <h3>${esc(ar(SECTIONS.footer.boutique))}</h3>
            <ul class="footer-list">
              <li><a href="#collection">${esc(ar(UI.navCollection))}</a></li>
              <li><a href="#atelier">${esc(ar(UI.navAtelier))}</a></li>
              <li><a href="#commander">${esc(ar(UI.navOrder))}</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h3>${esc(ar(SECTIONS.footer.contact))}</h3>
            <ul class="footer-list">
              <li>${esc(ar(BRAND.address))}</li>
              <li><a href="mailto:${esc(BRAND.email)}">${esc(BRAND.email)}</a></li>
              <li class="footer-phone">
                <a href="${esc(waDefault)}" target="_blank" rel="noopener noreferrer">${esc(BRAND.whatsappDisplay)}</a>
                <span class="footer-demo">${esc(ar(UI.demoPillNote))}</span>
              </li>
              <li>${esc(ar(SECTIONS.footer.hours))}</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${year} ${esc(ar(BRAND.name))} · ${esc(ar(SECTIONS.footer.rights))}</span>
          <span class="footer-credit">${esc(ar(SECTIONS.footer.made))} <strong>Web Lik</strong> · ${esc(ar(SECTIONS.footer.agency))}</span>
        </div>
        <div class="footer-credit-weblik">
          <img src="./images/weblik-logo.png" alt="Web Lik" class="footer-weblik-logo" />
          <span class="footer-weblik-text">${esc(ar(SECTIONS.footer.demo))}</span>
        </div>
      </div>
    </footer>

    <a class="wa-float" href="${esc(waDefault)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(ar(UI.orderWhatsApp))}">
      ${WA_ICON}<span class="wa-float-label">${esc(ar(UI.order))}</span>
    </a>
    <a class="agency-pill" href="https://wa.me/${esc(BRAND.agencyWhatsappRaw)}?text=${encodeURIComponent(AGENCY_MESSAGE)}" target="_blank" rel="noopener noreferrer">
      <span class="agency-pill-dot" aria-hidden="true"></span>
      <span class="agency-pill-label">${esc(ar(UI.agencyLabel))}</span>
    </a>`;
}
