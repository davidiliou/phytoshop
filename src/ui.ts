import {
  activePercent,
  cartCount,
  cartTotalCents,
  freeQuantity,
  missingForFreeGift,
  payableCents,
  promoGiftName,
  saleUnitCents,
} from './cart';
import { isConfiguredStripeLink, planCheckout } from './checkout';
import { averageRating, reviewsFor } from './data/reviews';
import { escapeHtml, formatDate, formatPlainAmount, formatPrice, formatScore } from './format';
import { filterByPaidPrice, priceCeilingCents } from './price-filter';
import { codeDiscountCents, promoCodes, type PromoCode } from './promo-codes';
import { getLocale, messages } from './i18n';
import { productPath } from './router';
import type { CartLine, CheckoutDraft, Order, Product, Route } from './types';

export interface DisplayLine {
  product: Product;
  quantity: number;
  /** Montant dû pour la ligne, après offre. */
  lineCents: number;
  freeQuantity: number;
  missingForFree: number;
}

export function displayLines(cart: CartLine[], catalog: Product[]): DisplayLine[] {
  return cart.flatMap((line) => {
    const product = catalog.find((item) => item.id === line.productId);
    if (!product) return [];
    const offered = freeQuantity(line.quantity, product.promo);
    return [
      {
        product,
        quantity: line.quantity,
        lineCents: payableCents(line.quantity, product.priceCents, product.promo),
        freeQuantity: offered,
        missingForFree: missingForFreeGift(line.quantity, product.promo),
      },
    ];
  });
}

function productAlt(id: string, name: string): string {
  const text = messages();
  if (id === 'phytopower') return text.copy.altPhytopower;
  if (id === 'phytoboomer') return text.copy.altPhytoboomer;
  if (id === 'phytovite') return text.copy.altPhytovite;
  if (id === 'phytofresh') return text.copy.altPhytofresh;
  if (id === 'phytogame') return text.copy.altPhytogame;
  return name;
}

function productShort(product: Product): string {
  const text = messages();
  if (product.id === 'phytopower') return text.copy.phytopowerShort;
  if (product.id === 'phytoboomer') return text.copy.phytoboomerShort;
  if (product.id === 'phytovite') return text.copy.phytoviteShort;
  if (product.id === 'phytofresh') return text.copy.phytofreshShort;
  if (product.id === 'phytogame') return text.copy.phytogameShort;
  return product.shortDescription;
}

function productLong(product: Product): string {
  const text = messages();
  if (product.id === 'phytopower') return text.copy.phytopowerLong;
  if (product.id === 'phytoboomer') return text.copy.phytoboomerLong;
  if (product.id === 'phytovite') return text.copy.phytoviteLong;
  if (product.id === 'phytofresh') return text.copy.phytofreshLong;
  if (product.id === 'phytogame') return text.copy.phytogameLong;
  return product.description;
}

function image(product: Product, sizes: string, priority = false): string {
  const text = messages();
  if (!product.image) {
    return `<div class="photo photo-empty">${escapeHtml(text.image.empty)}</div>`;
  }
  const alt = escapeHtml(productAlt(product.id, product.name));
  const loading = priority ? 'eager' : 'lazy';
  const fetchPriority = priority ? ' fetchpriority="high"' : '';
  const poster = product.id === 'phytoboomer';
  const shoes = product.id === 'phytovite';
  const briefs = product.id === 'phytofresh';
  const tower = product.id === 'phytogame';
  if (product.id === 'phytopower' || briefs || shoes || poster || tower) {
    const klass = poster
      ? 'photo photo-poster'
      : shoes
        ? 'photo photo-shoes'
        : briefs
          ? 'photo photo-briefs'
          : tower
            ? 'photo photo-tower'
            : 'photo';
    const height = poster ? 682 : shoes ? 775 : tower ? 572 : 1024;
    return `<picture>
      <source type="image/webp" srcset="/images/${product.id}-320.webp 320w, /images/${product.id}-640.webp 640w, /images/${product.id}-1024.webp 1024w" sizes="${sizes}" />
      <img class="${klass}" src="${escapeHtml(product.image)}" alt="${alt}" width="1024" height="${height}" decoding="async" loading="${loading}"${fetchPriority} />
    </picture>`;
  }
  return `<img class="photo" src="${escapeHtml(product.image)}" alt="${alt}" decoding="async" loading="${loading}"${fetchPriority} />`;
}

function layout(options: {
  route: Route;
  count: number;
  flash: string | null;
  content: string;
}): string {
  const text = messages();
  const home = options.route.name === 'home' ? ' aria-current="page"' : '';
  const cart = options.route.name === 'cart' ? ' aria-current="page"' : '';
  const bestsellers = options.route.name === 'bestsellers' ? ' aria-current="page"' : '';
  const codes = options.route.name === 'codes' ? ' aria-current="page"' : '';
  const badge = options.count > 0 ? `<span class="badge">${options.count}</span>` : '';
  const flash = options.flash
    ? `<p class="flash" role="status">${escapeHtml(options.flash)}</p>`
    : '';
  const lang = (code: string, label: string) =>
    `<button type="button" data-action="set-lang" data-lang="${code}" aria-pressed="${document.documentElement.lang === code ? 'true' : 'false'}">${label}</button>`;

  return `<a class="skip" href="#contenu">${escapeHtml(text.nav.skip)}</a>
<header class="site-header">
  <a class="brand" href="/" data-nav>
    <picture>
      <source type="image/webp" srcset="/images/logo-phytoshop.webp" />
      <img class="brand-logo" src="/images/logo-phytoshop.png" alt="PhytoShop" width="1301" height="326" />
    </picture>
  </a>
  <nav class="nav" aria-label="${escapeHtml(text.nav.language)}">
    <a href="/" data-nav${home}>${escapeHtml(text.nav.home)}</a>
    <a class="cart-link" href="/panier" data-nav${cart}>${escapeHtml(text.nav.cart)} ${badge}</a>
    <a href="/meilleures-ventes" data-nav${bestsellers}>${escapeHtml(text.nav.bestsellers)}</a>
    <a href="/codes-reduction" data-nav${codes}>${escapeHtml(text.nav.codes)}</a>
    <div class="lang" role="group" aria-label="${escapeHtml(text.nav.language)}">
      ${lang('fr', 'FR')}${lang('en', 'EN')}${lang('es', 'ES')}${lang('zh', '中文')}
    </div>
  </nav>
</header>
${flash}
<main id="contenu">${options.content}</main>
<footer class="site-footer">
  <p>${escapeHtml(text.footer)}</p>
</footer>`;
}

function unitPriceHtml(line: DisplayLine): string {
  const text = messages();
  const sale = saleUnitCents(line.product.priceCents, line.product.promo);
  if (sale === line.product.priceCents)
    return text.cart.perUnit(formatPrice(line.product.priceCents));
  return text.cart.perUnitSale(
    `<s class="old-price">${formatPrice(line.product.priceCents)}</s>`,
    formatPrice(sale),
  );
}

function percentDeal(line: DisplayLine): string {
  const offer = activePercent(line.product.promo);
  if (!offer) return '';
  const saved = line.product.priceCents * line.quantity - line.lineCents;
  return `<p class="deal">${messages().cart.percentDeal(offer.percentOff, formatPrice(saved))}</p>`;
}

export function formatGiftLine(productId: string, quantity: number, amount: string): string {
  if (productId === 'phytogame') return messages().cart.giftMouse(quantity, amount);
  return messages().cart.gift(quantity, amount);
}

function giftMarkup(lines: DisplayLine[]): string {
  return lines
    .flatMap((line) => {
      if (!promoGiftName(line.product.promo)) return [];
      return `<li class="gift-row">${escapeHtml(formatGiftLine(line.product.id, line.quantity, formatPrice(0)))}</li>`;
    })
    .join('');
}

function offerLine(line: DisplayLine, asItem = false): string {
  if (line.freeQuantity < 1) return '';
  const amount = formatPrice(line.freeQuantity * line.product.priceCents);
  const text =
    line.product.id === 'phytopower'
      ? messages().cart.freeLollipop(line.freeQuantity, amount)
      : messages().cart.freeProduct(line.freeQuantity, line.product.name, amount);
  if (asItem) return `<li class="deal"><span>${text}</span></li>`;
  return `<p class="deal">${text}</p>`;
}

function promoRibbon(product: Product): string {
  const promo = product.promo;
  if (!promo) return '';
  if ('percentOff' in promo && promo.percentOff < 1) return '';
  if ('buy' in promo && (promo.buy < 1 || promo.free < 1)) return '';
  return `<p class="bf-badge">${escapeHtml(messages().promo.badge)}</p>`;
}

function promoBanner(product: Product): string {
  const promo = product.promo;
  const text = messages();
  if (!promo) return '';
  if ('percentOff' in promo) {
    if (promo.percentOff < 1) return '';
    const detail = promo.giftName?.trim()
      ? text.promo.percentGift(promo.percentOff)
      : text.promo.percentOnly(promo.percentOff);
    return `<p class="bf-banner">${escapeHtml(text.promo.badge)} <span>${escapeHtml(detail)}</span></p>`;
  }
  if ('buy' in promo) {
    if (promo.buy < 1 || promo.free < 1) return '';
    const deal =
      product.id === 'phytopower'
        ? text.promo.buyGet(promo.buy, promo.free)
        : text.promo.buyGetItem(promo.buy, promo.free);
    return `<p class="bf-banner">${escapeHtml(text.promo.badge)} <span>${escapeHtml(deal)}</span></p>`;
  }
  if (!promo.giftName.trim()) return '';
  const detail = product.id === 'phytogame' ? text.promo.freeMouse : promo.giftName;
  return `<p class="bf-banner">${escapeHtml(text.promo.badge)} <span>${escapeHtml(detail)}</span></p>`;
}

function starGlyphs(filled: number): string {
  const count = Math.max(0, Math.min(5, Math.round(filled)));
  return `${'★'.repeat(count)}${'☆'.repeat(5 - count)}`;
}

function ratingSummary(productId: string): string {
  const list = reviewsFor(productId);
  const average = averageRating(productId);
  if (list.length === 0 || average === null) return '';
  const text = messages().reviews;
  return `<p class="rating"><span class="stars" role="img" aria-label="${escapeHtml(text.stars(Math.round(average)))}">${starGlyphs(average)}</span> <span>${escapeHtml(text.summary(formatScore(average), list.length))}</span></p>`;
}

function reviewsBlock(productId: string): string {
  const list = reviewsFor(productId);
  if (list.length === 0) return '';
  const text = messages();
  const locale = getLocale();
  const sorted = [...list].sort((a, b) => (a.date < b.date ? 1 : -1));
  const items = sorted
    .map((review, index) => {
      const hidden = index >= 5 ? ' hidden' : '';
      return `<li class="review"${hidden}>
        <div class="review-meta">
          <strong>${escapeHtml(review.author)}</strong>
          <span class="stars" role="img" aria-label="${escapeHtml(text.reviews.stars(review.rating))}">${starGlyphs(review.rating)}</span>
          <time datetime="${escapeHtml(review.date)}">${escapeHtml(formatDate(review.date))}</time>
        </div>
        <p>${escapeHtml(review.text[locale])}</p>
      </li>`;
    })
    .join('');
  const more =
    sorted.length > 5
      ? `<button type="button" class="button button-ghost" data-action="more-reviews">${escapeHtml(text.reviews.more)}</button>`
      : '';
  return `<section class="reviews">
    <h2>${escapeHtml(text.reviews.title)}</h2>
    ${ratingSummary(productId)}
    <ul class="review-list">${items}</ul>
    ${more}
    <p class="reviews-note">${escapeHtml(text.reviews.disclaimer)}</p>
  </section>`;
}

function priceHtml(product: Product, large = false): string {
  const klass = large ? 'price price-lg' : 'price';
  const percent = activePercent(product.promo);
  if (!percent) return `<p class="${klass}">${formatPrice(product.priceCents)}</p>`;
  const sale = saleUnitCents(product.priceCents, product.promo);
  return `<p class="${klass}"><s class="old-price">${formatPrice(product.priceCents)}</s> ${formatPrice(sale)}</p>`;
}

function productCard(product: Product): string {
  return `<article class="card">
        <div class="media">
          <a href="${productPath(product.id)}" data-nav>${image(product, '(min-width: 760px) 420px, 92vw')}</a>
          ${promoRibbon(product)}
        </div>
        <div class="card-body">
          <h3><a href="${productPath(product.id)}" data-nav>${escapeHtml(product.name)}</a></h3>
          <p>${escapeHtml(productShort(product))}</p>
          ${ratingSummary(product.id)}
          ${priceHtml(product)}
          ${promoBanner(product)}
          <div class="card-actions">
            <a class="button button-ghost" href="${productPath(product.id)}" data-nav>${escapeHtml(messages().card.details)}</a>
            <button type="button" class="button" data-action="add" data-product-id="${escapeHtml(product.id)}">${escapeHtml(messages().card.add)}</button>
          </div>
        </div>
      </article>`;
}

export function catalogResultsHtml(catalog: Product[], minCents: number, maxCents: number): string {
  if (catalog.length === 0) return `<p>${escapeHtml(messages().catalog.empty)}</p>`;
  const matched = filterByPaidPrice(catalog, minCents, maxCents);
  if (matched.length === 0) {
    return `<p class="filter-empty">${escapeHtml(messages().filter.empty)}</p>`;
  }
  return `<div class="grid">${matched.map((product) => productCard(product)).join('')}</div>`;
}

function homePage(catalog: Product[], minCents: number, maxCents: number, filtersOpen: boolean): string {
  const ceiling = priceCeilingCents(catalog);
  const matchedCount = filterByPaidPrice(catalog, minCents, maxCents).length;
  const text = messages().filter;
  const minPercent = ceiling === 0 ? 0 : (minCents / ceiling) * 100;
  const maxPercent = ceiling === 0 ? 100 : (maxCents / ceiling) * 100;
  const open = filtersOpen ? ' open' : '';
  const filters = `<aside class="filters">
      <details class="filter-panel"${open}>
        <summary>${escapeHtml(text.title)}</summary>
        <div class="range-dual" style="--min:${minPercent}%;--max:${maxPercent}%">
          <input type="range" data-price="min" min="0" max="${ceiling}" step="1" value="${minCents}" aria-label="${escapeHtml(text.min)}" />
          <input type="range" data-price="max" min="0" max="${ceiling}" step="1" value="${maxCents}" aria-label="${escapeHtml(text.max)}" />
        </div>
        <div class="price-fields">
          <label>${escapeHtml(text.min)}
            <input data-price-field="min" inputmode="decimal" autocomplete="off" value="${escapeHtml(formatPlainAmount(minCents))}" />
          </label>
          <label>${escapeHtml(text.max)}
            <input data-price-field="max" inputmode="decimal" autocomplete="off" value="${escapeHtml(formatPlainAmount(maxCents))}" />
          </label>
        </div>
        <p id="filter-count" class="filter-count" aria-live="polite">${escapeHtml(text.found(matchedCount))}</p>
        <button type="button" class="button button-ghost" data-action="reset-price">${escapeHtml(text.reset)}</button>
      </details>
    </aside>`;

  const featured = catalog[0];
  const shoes = catalog.find((product) => product.id === 'phytovite');
  const briefs = catalog.find((product) => product.id === 'phytofresh');
  const heroVisual = featured
    ? `<div class="hero-panel media">${image(featured, '(min-width: 760px) 420px, 92vw', true)}${promoRibbon(featured)}</div>`
    : '';
  return `<section class="hero">
    <div>
      ${featured ? promoBanner(featured) : ''}
      <p class="eyebrow">PhytoShop</p>
      <h1>${escapeHtml(messages().hero.title)}</h1>
      <p class="lede">${escapeHtml(
        messages().hero.lede(
          formatPrice(featured?.priceCents ?? 0),
          formatPrice(saleUnitCents(shoes?.priceCents ?? 0, shoes?.promo)),
          formatPrice(briefs?.priceCents ?? 0),
          formatPrice(catalog.find((product) => product.id === 'phytogame')?.priceCents ?? 0),
        ),
      )}</p>
      <a class="button" href="#catalogue">${escapeHtml(messages().hero.cta)}</a>
    </div>
    ${heroVisual}
  </section>
  <section id="catalogue" class="catalog">
    <h2>${escapeHtml(messages().catalog.title)}</h2>
    <div class="catalog-layout">
      ${filters}
      <div id="catalog-results">${catalogResultsHtml(catalog, minCents, maxCents)}</div>
    </div>
  </section>`;
}

function productPage(product: Product): string {
  const stripe = isConfiguredStripeLink(product.stripePaymentLink)
    ? `<a class="button button-ghost" href="${escapeHtml(product.stripePaymentLink.trim())}" target="_blank" rel="noopener noreferrer">${escapeHtml(messages().product.payStripe(product.name))}</a>`
    : '';
  const visual = `<div class="media">${image(product, '(min-width: 760px) 480px, 92vw', true)}${promoRibbon(product)}</div>`;
  return `<article class="detail">
    <a class="back" href="/" data-nav>${escapeHtml(messages().product.back)}</a>
    ${visual}
    <div>
      <h1>${escapeHtml(product.name)}</h1>
      ${priceHtml(product, true)}
      ${promoBanner(product)}
      <p class="description">${escapeHtml(productLong(product))}</p>
      <form class="buy" data-form="add-to-cart">
        <input type="hidden" name="productId" value="${escapeHtml(product.id)}" />
        <label>${escapeHtml(messages().product.quantity)}
          <input name="quantity" type="number" min="1" max="99" value="1" />
        </label>
        <button class="button" type="submit">${escapeHtml(messages().product.add)}</button>
        ${stripe}
      </form>
    </div>
    ${reviewsBlock(product.id)}
  </article>`;
}

function bestsellersPage(catalog: Product[]): string {
  const picks = ['phytopower', 'phytoboomer']
    .map((id) => catalog.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product));
  const cards = picks.map((product) => productCard(product)).join('');
  return `<section class="catalog">
    <h1>${escapeHtml(messages().nav.bestsellers)}</h1>
    <div class="grid">${cards}</div>
  </section>`;
}

function codesPage(): string {
  const cards = promoCodes
    .map(
      (code) => `<article class="code-offer">
        <p class="code-value">${escapeHtml(code.code)}</p>
        <p class="bf-banner">−${code.percentOff} %</p>
        <p>${escapeHtml(messages().codes.help)}</p>
        <button type="button" class="button" data-action="copy-code" data-code="${escapeHtml(code.code)}">${escapeHtml(messages().codes.copy)}</button>
      </article>`,
    )
    .join('');
  return `<section class="panel">
    <p class="eyebrow">${escapeHtml(messages().codes.kicker)}</p>
    <h1>${escapeHtml(messages().codes.title)}</h1>
    <div class="code-list">${cards}</div>
    <a class="button button-ghost" href="/panier" data-nav>${escapeHtml(messages().codes.toCart)}</a>
  </section>`;
}

function promoCodeForm(code: PromoCode | null, error: string | null, draft: string): string {
  const text = messages();
  const applied = code
    ? `<p class="deal">${escapeHtml(text.cart.codeApplied(code.code, code.percentOff))}</p>
       <button type="button" class="text-button" data-action="remove-code">${escapeHtml(text.cart.removeCode)}</button>`
    : '';
  return `<form class="promo-form" data-form="promo-code">
    <label>${escapeHtml(text.cart.codeLabel)}
      <input name="code" type="text" value="${escapeHtml(draft)}" autocomplete="off" />
    </label>
    <button class="button" type="submit">${escapeHtml(text.cart.apply)}</button>
  </form>
  ${error ? `<p class="error">${escapeHtml(text.cart.invalidCode)}</p>` : ''}
  ${applied}`;
}

function cartPage(
  lines: DisplayLine[],
  summary: { code: PromoCode | null; discountCents: number; totalCents: number },
  codeState: { error: string | null; draft: string },
): string {
  const text = messages();
  const codeBlock = `<div class="code-box">
    <h2>${escapeHtml(text.cart.codeTitle)}</h2>
    ${promoCodeForm(summary.code, codeState.error, codeState.draft)}
    ${summary.discountCents > 0 && summary.code ? `<p class="deal">${escapeHtml(text.cart.codeDiscount(summary.code.code, summary.code.percentOff, formatPrice(summary.discountCents)))}</p>` : ''}
  </div>`;
  if (lines.length === 0) {
    return `<section class="panel">
      <h1>${escapeHtml(text.cart.title)}</h1>
      <p>${escapeHtml(text.cart.empty)}</p>
      <a class="button" href="/" data-nav>${escapeHtml(text.hero.cta)}</a>
      ${codeBlock}
    </section>`;
  }
  const rows = lines
    .map(
      (line) => `<li class="cart-row">
        ${image(line.product, '120px')}
        <div>
          <h2><a href="${productPath(line.product.id)}" data-nav>${escapeHtml(line.product.name)}</a></h2>
          <p>${unitPriceHtml(line)}</p>
          ${percentDeal(line)}
          <div class="qty">
            <button type="button" data-action="dec" data-product-id="${escapeHtml(line.product.id)}" aria-label="${escapeHtml(text.cart.decrease)}">−</button>
            <span>${line.quantity}</span>
            <button type="button" data-action="inc" data-product-id="${escapeHtml(line.product.id)}" aria-label="${escapeHtml(text.cart.increase)}">+</button>
          </div>
          ${offerLine(line)}
          ${line.missingForFree === 1 ? `<p class="nudge">${escapeHtml(line.product.id === 'phytopower' ? text.promo.addOneFree : text.promo.addOneFreeItem)}</p>` : ''}
        </div>
        <div class="cart-side">
          <p class="price">${formatPrice(line.lineCents)}</p>
          <button type="button" class="text-button" data-action="remove" data-product-id="${escapeHtml(line.product.id)}">${escapeHtml(text.cart.remove)}</button>
        </div>
      </li>`,
    )
    .join('');

  return `<section class="panel">
    <h1>${escapeHtml(text.cart.title)}</h1>
    <ul class="cart-list">${rows}${giftMarkup(lines)}</ul>
    ${codeBlock}
    <p class="total"><span>${escapeHtml(text.cart.total)}</span> <strong>${formatPrice(summary.totalCents)}</strong></p>
    <div class="card-actions">
      <a class="button button-ghost" href="/" data-nav>${escapeHtml(text.cart.continue)}</a>
      <a class="button" href="/commande" data-nav>${escapeHtml(text.cart.checkout)}</a>
    </div>
  </section>`;
}

function checkoutPage(
  lines: DisplayLine[],
  total: number,
  draft: CheckoutDraft,
  codeNote = '',
): string {
  if (lines.length === 0) {
    const text = messages();
    return `<section class="panel">
      <h1>${escapeHtml(text.checkout.title)}</h1>
      <p>${escapeHtml(text.checkout.empty)}</p>
      <a class="button" href="/" data-nav>${escapeHtml(text.hero.cta)}</a>
    </section>`;
  }

  const plan = planCheckout(
    lines.map((line) => ({
      productId: line.product.id,
      name: line.product.name,
      stripePaymentLink: line.product.stripePaymentLink,
    })),
  );

  const summary = lines
    .map((line) => {
      const row = `<li><span>${escapeHtml(line.product.name)} × ${line.quantity}</span><span>${formatPrice(line.lineCents)}</span></li>`;
      return line.freeQuantity > 0 ? `${row}${offerLine(line, true)}` : row;
    })
    .join('');
  const gifts = lines
    .flatMap((line) => {
      if (!promoGiftName(line.product.promo)) return [];
      return `<li class="gift-row"><span>${escapeHtml(formatGiftLine(line.product.id, line.quantity, formatPrice(0)))}</span><span>${formatPrice(0)}</span></li>`;
    })
    .join('');

  const stripeButtons = plan.payable
    .map(
      (item) =>
        `<a class="button" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(messages().checkout.payOnStripe(item.name))}</a>`,
    )
    .join('');

  const stripeNote =
    plan.payable.length > 0
      ? `<p class="note">${escapeHtml(messages().checkout.stripeEach)}</p>`
      : '';

  const simulated =
    plan.mode === 'simulee'
      ? `<p class="note">${escapeHtml(messages().checkout.missingLinks(plan.missingLinkNames.join(', ')))}</p>
         <button class="button" type="submit">${escapeHtml(messages().checkout.confirmSimulated)}</button>`
      : `<button class="button button-ghost" type="submit">${escapeHtml(messages().checkout.saveSimulated)}</button>`;

  const field = (id: 'name' | 'email', label: string, type: string) => {
    const error = draft.errors[id];
    const message =
      error === 'short'
        ? messages().errors.name
        : error === 'invalid'
          ? messages().errors.email
          : '';
    return `<label>${label}
      <input name="${id}" type="${type}" value="${escapeHtml(draft[id])}" ${error ? 'aria-invalid="true"' : ''} />
    </label>${message ? `<p class="error">${escapeHtml(message)}</p>` : ''}`;
  };

  return `<section class="checkout">
    <form class="panel" data-form="checkout">
      <h1>${escapeHtml(messages().checkout.title)}</h1>
      ${field('name', messages().checkout.name, 'text')}
      ${field('email', messages().checkout.email, 'email')}
      ${plan.mode === 'stripe' ? `${stripeButtons}${stripeNote}${simulated}` : `${simulated}${stripeButtons}${stripeNote}`}
    </form>
    <aside class="panel">
      <h2>${escapeHtml(messages().checkout.summary)}</h2>
      <ul class="summary">${summary}${gifts}</ul>
      ${codeNote}
      <p class="total"><span>${escapeHtml(messages().cart.total)}</span> <strong>${formatPrice(total)}</strong></p>
    </aside>
  </section>`;
}

function confirmationPage(order: Order | null): string {
  if (!order) {
    const text = messages();
    return `<section class="panel">
      <h1>${escapeHtml(text.confirm.missingTitle)}</h1>
      <p>${escapeHtml(text.confirm.missingBody)}</p>
      <a class="button" href="/" data-nav>${escapeHtml(text.confirm.back)}</a>
    </section>`;
  }
  const rows = order.lines
    .map(
      (line) =>
        `<li><span>${escapeHtml(line.name)} × ${line.quantity}</span><span>${formatPrice(line.paidCents ?? line.unitPriceCents * line.quantity)}</span></li>`,
    )
    .join('');
  const text = messages();
  return `<section class="panel confirm">
    <p class="eyebrow">${escapeHtml(text.confirm.kicker)}</p>
    <h1>${escapeHtml(text.confirm.thanks(order.customerName))}</h1>
    <p>${escapeHtml(text.confirm.body(order.id, order.email))}</p>
    <ul class="summary">${rows}</ul>
    <p class="total"><span>${escapeHtml(text.cart.total)}</span> <strong>${formatPrice(order.totalCents)}</strong></p>
    <a class="button" href="/" data-nav>${escapeHtml(text.confirm.back)}</a>
  </section>`;
}

function notFoundPage(): string {
  const text = messages();
  return `<section class="panel">
    <h1>${escapeHtml(text.notFound.title)}</h1>
    <p>${escapeHtml(text.notFound.body)}</p>
    <a class="button" href="/" data-nav>${escapeHtml(text.confirm.back)}</a>
  </section>`;
}

export function pageTitle(route: Route, catalog: Product[]): string {
  if (route.name === 'product') {
    const product = catalog.find((item) => item.id === route.id);
    return product ? `${product.name} — PhytoShop` : messages().titles.missingProduct;
  }
  const text = messages();
  const titles: Record<Exclude<Route['name'], 'product'>, string> = {
    home: 'PhytoShop',
    cart: text.titles.cart,
    bestsellers: text.titles.bestsellers,
    codes: text.titles.codes,
    checkout: text.titles.checkout,
    confirmation: text.titles.confirmation,
    'not-found': text.titles.notFound,
  };
  return titles[route.name];
}

export function renderPage(options: {
  route: Route;
  catalog: Product[];
  cart: CartLine[];
  flash: string | null;
  draft: CheckoutDraft;
  order: Order | null;
  appliedCode: PromoCode | null;
  codeError: string | null;
  codeDraft: string;
  priceMinCents: number;
  priceMaxCents: number;
  filtersOpen: boolean;
}): string {
  const route = options.route;
  const lines = displayLines(options.cart, options.catalog);
  const merchandise = cartTotalCents(options.cart, options.catalog);
  const discountCents = options.appliedCode
    ? codeDiscountCents(merchandise, options.appliedCode.percentOff)
    : 0;
  const total = merchandise - discountCents;
  const summary = { code: options.appliedCode, discountCents, totalCents: total };
  let content = notFoundPage();

  if (route.name === 'home') {
    content = homePage(options.catalog, options.priceMinCents, options.priceMaxCents, options.filtersOpen);
  }
  if (route.name === 'product') {
    const product = options.catalog.find((item) => item.id === route.id);
    content = product
      ? productPage(product)
      : `<section class="panel"><h1>${escapeHtml(messages().product.missingTitle)}</h1><p>${escapeHtml(messages().product.missingBody)}</p><a class="button" href="/" data-nav>${escapeHtml(messages().confirm.back)}</a></section>`;
  }
  if (route.name === 'bestsellers') content = bestsellersPage(options.catalog);
  if (route.name === 'codes') content = codesPage();
  if (route.name === 'cart')
    content = cartPage(lines, summary, { error: options.codeError, draft: options.codeDraft });
  const codeNote =
    summary.discountCents > 0 && summary.code
      ? `<p class="deal">${escapeHtml(messages().cart.codeDiscount(summary.code.code, summary.code.percentOff, formatPrice(summary.discountCents)))}</p>`
      : '';
  if (route.name === 'checkout') content = checkoutPage(lines, total, options.draft, codeNote);
  if (route.name === 'confirmation') content = confirmationPage(options.order);

  return layout({
    route,
    count: cartCount(options.cart),
    flash: options.flash,
    content,
  });
}
