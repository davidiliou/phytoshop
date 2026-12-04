import {
  activePercent,
  cartCount,
  cartTotalCents,
  freeQuantity,
  missingForFreeGift,
  payableCents,
  saleUnitCents,
} from './cart';
import { isConfiguredStripeLink, planCheckout } from './checkout';
import { escapeHtml, formatPrice } from './format';
import { codeDiscountCents, promoCodes, type PromoCode } from './promo-codes';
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

const ALT: Record<string, string> = {
  phytopower:
    'Sucette bleue Phytopower dans son emballage, devant un lac de montagne et une cascade',
  phytoboomer:
    'Affiche Phytoboomer : robot humanoïde blanc et bleu qui aide une dame âgée, avec des scènes de déplacement, de repas et d’aide à la toilette',
};

function image(product: Product, sizes: string, priority = false): string {
  if (!product.image) {
    return `<div class="photo photo-empty">Image à remplacer</div>`;
  }
  const alt = escapeHtml(ALT[product.id] ?? product.name);
  const loading = priority ? 'eager' : 'lazy';
  const fetchPriority = priority ? ' fetchpriority="high"' : '';
  const poster = product.id === 'phytoboomer';
  if (product.id === 'phytopower' || poster) {
    const klass = poster ? 'photo photo-poster' : 'photo';
    const height = poster ? 682 : 1024;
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
  const home = options.route.name === 'home' ? ' aria-current="page"' : '';
  const cart = options.route.name === 'cart' ? ' aria-current="page"' : '';
  const codes = options.route.name === 'codes' ? ' aria-current="page"' : '';
  const badge = options.count > 0 ? `<span class="badge">${options.count}</span>` : '';
  const flash = options.flash
    ? `<p class="flash" role="status">${escapeHtml(options.flash)}</p>`
    : '';

  return `<a class="skip" href="#contenu">Aller au contenu</a>
<header class="site-header">
  <a class="brand" href="/" data-nav>
    <svg class="logo" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="12" r="8" fill="currentColor"/>
      <circle cx="13.5" cy="10" r="2" fill="#ffffff"/>
      <rect x="14.6" y="18" width="2.8" height="10" rx="1.4" fill="currentColor"/>
    </svg>
    <span>PhytoShop</span>
  </a>
  <nav class="nav" aria-label="Navigation principale">
    <a href="/" data-nav${home}>Accueil</a>
    <a class="cart-link" href="/panier" data-nav${cart}>Panier ${badge}</a>
    <a href="/codes-reduction" data-nav${codes}>Codes de réduction</a>
  </nav>
</header>
${flash}
<main id="contenu">${options.content}</main>
<footer class="site-footer">
  <p>PhytoShop. Sans Payment Link Stripe, la commande reste simulée.</p>
</footer>`;
}

function unitPriceHtml(line: DisplayLine): string {
  const sale = saleUnitCents(line.product.priceCents, line.product.promo);
  if (sale === line.product.priceCents) return `${formatPrice(line.product.priceCents)} l’unité`;
  return `<s class="old-price">${formatPrice(line.product.priceCents)}</s> ${formatPrice(sale)} l’unité`;
}

function percentDeal(line: DisplayLine): string {
  const offer = activePercent(line.product.promo);
  if (!offer) return '';
  const saved = line.product.priceCents * line.quantity - line.lineCents;
  return `<p class="deal">−${offer.percentOff} % − ${formatPrice(saved)}</p>`;
}

function giftMarkup(lines: DisplayLine[]): string {
  return lines
    .flatMap((line) => {
      const offer = activePercent(line.product.promo);
      if (!offer?.giftName.trim()) return [];
      return `<li class="gift-row">×${line.quantity} ${escapeHtml(offer.giftName.trim())} offert — 0,00 €</li>`;
    })
    .join('');
}

function offerLine(line: DisplayLine, asItem = false): string {
  if (line.freeQuantity < 1) return '';
  const noun = line.freeQuantity > 1 ? 'sucettes offertes' : 'sucette offerte';
  const text = `${line.freeQuantity} ${noun} − ${formatPrice(line.freeQuantity * line.product.priceCents)}`;
  if (asItem) return `<li class="deal"><span>${text}</span></li>`;
  return `<p class="deal">${text}</p>`;
}

function promoRibbon(product: Product): string {
  const promo = product.promo;
  if (!promo?.label.trim()) return '';
  if ('percentOff' in promo) {
    return promo.percentOff >= 1 ? `<p class="bf-badge">${escapeHtml(promo.label)}</p>` : '';
  }
  if (promo.buy < 1 || promo.free < 1) return '';
  return `<p class="bf-badge">${escapeHtml(promo.label)}</p>`;
}

function promoBanner(product: Product): string {
  const promo = product.promo;
  if (!promo?.label.trim()) return '';
  if ('percentOff' in promo) {
    if (promo.percentOff < 1) return '';
    const gift = promo.giftName.trim().toLocaleLowerCase('fr-FR');
    return `<p class="bf-banner">${escapeHtml(promo.label)} <span>−${promo.percentOff} % · un ${escapeHtml(gift)} offert</span></p>`;
  }
  if (promo.buy < 1 || promo.free < 1) return '';
  const offered = promo.free > 1 ? `${promo.free} offertes` : '1 offerte';
  return `<p class="bf-banner">${escapeHtml(promo.label)} <span>${promo.buy} achetées, ${offered}</span></p>`;
}

function priceHtml(product: Product, large = false): string {
  const klass = large ? 'price price-lg' : 'price';
  const percent = activePercent(product.promo);
  if (!percent) return `<p class="${klass}">${formatPrice(product.priceCents)}</p>`;
  const sale = saleUnitCents(product.priceCents, product.promo);
  return `<p class="${klass}"><s class="old-price">${formatPrice(product.priceCents)}</s> ${formatPrice(sale)}</p>`;
}

function homePage(catalog: Product[]): string {
  const cards = catalog
    .map(
      (product) => `<article class="card">
        <div class="media">
          <a href="${productPath(product.id)}" data-nav>${image(product, '(min-width: 760px) 420px, 92vw')}</a>
          ${promoRibbon(product)}
        </div>
        <div class="card-body">
          <h3><a href="${productPath(product.id)}" data-nav>${escapeHtml(product.name)}</a></h3>
          <p>${escapeHtml(product.shortDescription)}</p>
          ${priceHtml(product)}
          ${promoBanner(product)}
          <div class="card-actions">
            <a class="button button-ghost" href="${productPath(product.id)}" data-nav>Voir la fiche</a>
            <button type="button" class="button" data-action="add" data-product-id="${escapeHtml(product.id)}">Ajouter</button>
          </div>
        </div>
      </article>`,
    )
    .join('');

  const featured = catalog[0];
  const heroVisual = featured
    ? `<div class="hero-panel media">${image(featured, '(min-width: 760px) 420px, 92vw', true)}${promoRibbon(featured)}</div>`
    : '';
  const gridClass = catalog.length === 1 ? 'grid grid-single' : 'grid';

  return `<section class="hero">
    <div>
      ${featured ? promoBanner(featured) : ''}
      <p class="eyebrow">PhytoShop</p>
      <h1>Le goût de la force</h1>
      <p class="lede">Phytopower, la sucette à 0,20&nbsp;€, et Phytoboomer, le robot qui laisse les grands-parents au repos.</p>
      <a class="button" href="#catalogue">Voir le catalogue</a>
    </div>
    ${heroVisual}
  </section>
  <section id="catalogue" class="catalog">
    <h2>Le catalogue</h2>
    <div class="${gridClass}">${cards || '<p>Le catalogue est vide. Ajoutez un produit dans src/data/products.ts.</p>'}</div>
  </section>`;
}

function productPage(product: Product): string {
  const stripe = isConfiguredStripeLink(product.stripePaymentLink)
    ? `<a class="button button-ghost" href="${escapeHtml(product.stripePaymentLink.trim())}" target="_blank" rel="noopener noreferrer">Payer sur Stripe (test)</a>`
    : '';
  const visual = `<div class="media">${image(product, '(min-width: 760px) 480px, 92vw', true)}${promoRibbon(product)}</div>`;
  return `<article class="detail">
    <a class="back" href="/" data-nav>← Retour au catalogue</a>
    ${visual}
    <div>
      <h1>${escapeHtml(product.name)}</h1>
      ${priceHtml(product, true)}
      ${promoBanner(product)}
      <p class="description">${escapeHtml(product.description)}</p>
      <form class="buy" data-form="add-to-cart">
        <input type="hidden" name="productId" value="${escapeHtml(product.id)}" />
        <label>Quantité
          <input name="quantity" type="number" min="1" max="99" value="1" />
        </label>
        <button class="button" type="submit">Ajouter au panier</button>
        ${stripe}
      </form>
    </div>
  </article>`;
}

function codesPage(): string {
  const cards = promoCodes
    .map(
      (code) => `<article class="code-offer">
        <p class="code-value">${escapeHtml(code.code)}</p>
        <p class="bf-banner">−${code.percentOff} %</p>
        <p>À saisir dans le panier. La réduction s’applique sur le total, après les offres Black Friday.</p>
        <button type="button" class="button" data-action="copy-code" data-code="${escapeHtml(code.code)}">Copier le code</button>
      </article>`,
    )
    .join('');
  return `<section class="panel">
    <p class="eyebrow">Noël</p>
    <h1>Codes de réduction</h1>
    <div class="code-list">${cards}</div>
    <a class="button button-ghost" href="/panier" data-nav>Aller au panier</a>
  </section>`;
}

function promoCodeForm(code: PromoCode | null, error: string | null, draft: string): string {
  const applied = code
    ? `<p class="deal">Code ${escapeHtml(code.code)} appliqué (−${code.percentOff} %).</p>
       <button type="button" class="text-button" data-action="remove-code">Retirer le code</button>`
    : '';
  return `<form class="promo-form" data-form="promo-code">
    <label>Code promo
      <input name="code" type="text" value="${escapeHtml(draft)}" autocomplete="off" />
    </label>
    <button class="button" type="submit">Appliquer</button>
  </form>
  ${error ? `<p class="error">${escapeHtml(error)}</p>` : ''}
  ${applied}`;
}

function cartPage(
  lines: DisplayLine[],
  summary: { code: PromoCode | null; discountCents: number; totalCents: number },
  codeState: { error: string | null; draft: string },
): string {
  const codeBlock = `<div class="code-box">
    <h2>Code promo</h2>
    ${promoCodeForm(summary.code, codeState.error, codeState.draft)}
    ${summary.discountCents > 0 ? `<p class="deal">Code ${escapeHtml(summary.code?.code ?? '')} −${summary.code?.percentOff} % − ${formatPrice(summary.discountCents)}</p>` : ''}
  </div>`;
  if (lines.length === 0) {
    return `<section class="panel">
      <h1>Votre panier</h1>
      <p>Il est vide pour le moment.</p>
      <a class="button" href="/" data-nav>Voir le catalogue</a>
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
            <button type="button" data-action="dec" data-product-id="${escapeHtml(line.product.id)}" aria-label="Diminuer la quantité">−</button>
            <span>${line.quantity}</span>
            <button type="button" data-action="inc" data-product-id="${escapeHtml(line.product.id)}" aria-label="Augmenter la quantité">+</button>
          </div>
          ${offerLine(line)}
          ${line.missingForFree === 1 ? '<p class="nudge">Ajoutez-en 1, elle est offerte.</p>' : ''}
        </div>
        <div class="cart-side">
          <p class="price">${formatPrice(line.lineCents)}</p>
          <button type="button" class="text-button" data-action="remove" data-product-id="${escapeHtml(line.product.id)}">Retirer</button>
        </div>
      </li>`,
    )
    .join('');

  return `<section class="panel">
    <h1>Votre panier</h1>
    <ul class="cart-list">${rows}${giftMarkup(lines)}</ul>
    ${codeBlock}
    <p class="total"><span>Total</span> <strong>${formatPrice(summary.totalCents)}</strong></p>
    <div class="card-actions">
      <a class="button button-ghost" href="/" data-nav>Continuer</a>
      <a class="button" href="/commande" data-nav>Passer à la commande</a>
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
    return `<section class="panel">
      <h1>Commande</h1>
      <p>Votre panier est vide.</p>
      <a class="button" href="/" data-nav>Voir le catalogue</a>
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

  const stripeButtons = plan.payable
    .map(
      (item) =>
        `<a class="button" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Payer « ${escapeHtml(item.name)} » sur Stripe (mode test)</a>`,
    )
    .join('');

  const stripeNote =
    plan.payable.length > 0
      ? `<p class="note">Chaque lien Stripe ouvre le paiement de cet article. La quantité du lien se règle dans le tableau de bord Stripe. La commande simulée, elle, reprend les quantités du panier.</p>`
      : '';

  const simulated =
    plan.mode === 'simulee'
      ? `<p class="note">Payment Link non configuré pour : ${escapeHtml(plan.missingLinkNames.join(', '))}. Aucun paiement n’est envoyé.</p>
         <button class="button" type="submit">Confirmer la commande simulée</button>`
      : `<button class="button button-ghost" type="submit">Enregistrer une commande simulée</button>`;

  const field = (id: 'name' | 'email', label: string, type: string) => {
    const error = draft.errors[id];
    return `<label>${label}
      <input name="${id}" type="${type}" value="${escapeHtml(draft[id])}" ${error ? 'aria-invalid="true"' : ''} />
    </label>${error ? `<p class="error">${escapeHtml(error)}</p>` : ''}`;
  };

  return `<section class="checkout">
    <form class="panel" data-form="checkout">
      <h1>Commande</h1>
      ${field('name', 'Nom', 'text')}
      ${field('email', 'E-mail', 'email')}
      ${plan.mode === 'stripe' ? `${stripeButtons}${stripeNote}${simulated}` : `${simulated}${stripeButtons}${stripeNote}`}
    </form>
    <aside class="panel">
      <h2>Récapitulatif</h2>
      <ul class="summary">${summary}</ul>
      ${codeNote}
      <p class="total"><span>Total</span> <strong>${formatPrice(total)}</strong></p>
    </aside>
  </section>`;
}

function confirmationPage(order: Order | null): string {
  if (!order) {
    return `<section class="panel">
      <h1>Confirmation</h1>
      <p>Aucune commande simulée à afficher dans cet onglet.</p>
      <a class="button" href="/" data-nav>Retour à l’accueil</a>
    </section>`;
  }
  const rows = order.lines
    .map(
      (line) =>
        `<li><span>${escapeHtml(line.name)} × ${line.quantity}</span><span>${formatPrice(line.paidCents ?? line.unitPriceCents * line.quantity)}</span></li>`,
    )
    .join('');
  return `<section class="panel confirm">
    <p class="eyebrow">Commande simulée</p>
    <h1>Merci ${escapeHtml(order.customerName)}</h1>
    <p>Référence <strong>${escapeHtml(order.id)}</strong>. Aucun paiement n’a été effectué : ceci est une confirmation de démonstration, envoyée à ${escapeHtml(order.email)} uniquement à l’écran.</p>
    <ul class="summary">${rows}</ul>
    <p class="total"><span>Total</span> <strong>${formatPrice(order.totalCents)}</strong></p>
    <a class="button" href="/" data-nav>Retour à l’accueil</a>
  </section>`;
}

function notFoundPage(): string {
  return `<section class="panel">
    <h1>Page introuvable</h1>
    <p>Cette adresse ne correspond à aucune page de la boutique.</p>
    <a class="button" href="/" data-nav>Retour à l’accueil</a>
  </section>`;
}

export function pageTitle(route: Route, catalog: Product[]): string {
  if (route.name === 'product') {
    const product = catalog.find((item) => item.id === route.id);
    return product ? `${product.name} — PhytoShop` : 'Produit introuvable — PhytoShop';
  }
  const titles: Record<Exclude<Route['name'], 'product'>, string> = {
    home: 'PhytoShop',
    cart: 'Panier — PhytoShop',
    codes: 'Codes de réduction — PhytoShop',
    checkout: 'Commande — PhytoShop',
    confirmation: 'Commande simulée — PhytoShop',
    'not-found': 'Page introuvable — PhytoShop',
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

  if (route.name === 'home') content = homePage(options.catalog);
  if (route.name === 'product') {
    const product = options.catalog.find((item) => item.id === route.id);
    content = product
      ? productPage(product)
      : `<section class="panel"><h1>Produit introuvable</h1><p>Cette fiche n’existe pas dans le catalogue.</p><a class="button" href="/" data-nav>Retour à l’accueil</a></section>`;
  }
  if (route.name === 'codes') content = codesPage();
  if (route.name === 'cart')
    content = cartPage(lines, summary, { error: options.codeError, draft: options.codeDraft });
  const codeNote =
    summary.discountCents > 0 && summary.code
      ? `<p class="deal">Code ${escapeHtml(summary.code.code)} −${summary.code.percentOff} % − ${formatPrice(summary.discountCents)}</p>`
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
