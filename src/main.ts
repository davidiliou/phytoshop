import './style.css';
import { seasonalTheme } from './config';
import { products } from './data/products';
import {
  addToCart,
  cartTotalCents,
  changeQuantity,
  giftLines,
  payableCents,
  removeFromCart,
} from './cart';
import { createOrderId, validateCustomer } from './checkout';
import { parseRoute } from './router';
import { formatPlainAmount, formatPrice } from './format';
import { isLocale, messages, setLocale } from './i18n';
import {
  loadCart,
  loadLocale,
  loadOrder,
  loadPromoCode,
  saveCart,
  saveLocale,
  saveOrder,
  savePromoCode,
} from './storage';
import { eurosToCents, priceCeilingCents } from './price-filter';
import { findPromoCode, promoCodes, totalAfterCode } from './promo-codes';
import { mountSeason } from './season';
import { catalogResultsHtml, formatGiftLine, pageTitle, renderPage } from './ui';
import type { CartLine, CheckoutDraft, Order } from './types';

const root = document.querySelector<HTMLElement>('#app');
if (!root) throw new Error('Élément #app introuvable');

mountSeason(seasonalTheme);
setLocale(loadLocale());

const ids = products.map((product) => product.id);
let cart: CartLine[] = loadCart(ids);
saveCart(cart);

let flash: string | null = null;
let draft: CheckoutDraft = { name: '', email: '', errors: {} };
let appliedCode = loadPromoCode(promoCodes);
let codeError: string | null = null;
let codeDraft = '';
let priceMinCents = 0;
let priceMaxCents = priceCeilingCents(products);
let filtersOpen = true;

function draw(scrollToTop: boolean): void {
  const route = parseRoute(window.location.pathname);
  document.title = pageTitle(route, products);
  root!.innerHTML = renderPage({
    route,
    catalog: products,
    cart,
    flash,
    draft,
    order: loadOrder(),
    appliedCode,
    codeError,
    codeDraft,
    priceMinCents,
    priceMaxCents,
    filtersOpen,
  });
  flash = null;
  if (scrollToTop) window.scrollTo(0, 0);
  placePriceFilter();
}

function placePriceFilter(): void {
  const filters = document.querySelector<HTMLElement>('.filters');
  const hero = document.querySelector<HTMLElement>('.hero');
  if (!filters) return;
  if (!hero || !window.matchMedia('(min-width: 1440px)').matches) {
    filters.style.top = '';
    return;
  }
  const header = document.querySelector('.site-header');
  const minTop = header ? header.getBoundingClientRect().bottom + 8 : 16;
  const heroTop = hero.getBoundingClientRect().top;
  filters.style.top = `${Math.max(minTop, heroTop)}px`;
}

window.addEventListener('scroll', placePriceFilter, { passive: true });
window.addEventListener('resize', placePriceFilter);

function go(pathname: string): void {
  window.history.pushState(null, '', pathname);
  draw(true);
}

function rememberCart(): void {
  saveCart(cart);
}

function refreshCatalogResults(): void {
  const slot = document.querySelector('#catalog-results');
  const count = document.querySelector('#filter-count');
  if (!slot) {
    draw(false);
    return;
  }
  slot.innerHTML = catalogResultsHtml(products, priceMinCents, priceMaxCents);
  if (count) {
    count.textContent = messages().filter.found(
      slot.querySelectorAll('.card').length,
    );
  }
  const ceiling = priceCeilingCents(products);
  const dual = document.querySelector<HTMLElement>('.range-dual');
  if (dual && ceiling > 0) {
    dual.style.setProperty('--min', `${(priceMinCents / ceiling) * 100}%`);
    dual.style.setProperty('--max', `${(priceMaxCents / ceiling) * 100}%`);
  }
}

function syncPriceControls(except?: HTMLInputElement): void {
  document.querySelectorAll<HTMLInputElement>('[data-price]').forEach((input) => {
    if (input === except) return;
    input.value = String(input.dataset.price === 'min' ? priceMinCents : priceMaxCents);
  });
  document.querySelectorAll<HTMLInputElement>('[data-price-field]').forEach((input) => {
    if (input === except) return;
    const cents = input.dataset.priceField === 'min' ? priceMinCents : priceMaxCents;
    input.value = formatPlainAmount(cents);
  });
}

document.addEventListener(
  'toggle',
  (event) => {
    const panel = event.target;
    if (panel instanceof HTMLDetailsElement && panel.classList.contains('filter-panel')) {
      filtersOpen = panel.open;
    }
  },
  true,
);

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const summary = target.closest('summary');
  if (
    summary?.parentElement?.classList.contains('filter-panel') &&
    window.matchMedia('(min-width: 1440px)').matches
  ) {
    event.preventDefault();
  }

  const link = target.closest('a[data-nav]');
  if (link instanceof HTMLAnchorElement) {
    const url = new URL(link.href);
    if (url.origin === window.location.origin) {
      event.preventDefault();
      go(url.pathname);
    }
    return;
  }

  const control = target.closest<HTMLElement>('[data-action]');
  if (!control) return;
  const action = control.dataset.action;

  if (action === 'set-lang') {
    const lang = control.dataset.lang ?? '';
    if (!isLocale(lang)) return;
    setLocale(lang);
    saveLocale(lang);
    draw(false);
    return;
  }

  if (action === 'copy-code') {
    const value = control.dataset.code ?? '';
    void navigator.clipboard.writeText(value).then(
      () => {
        flash = messages().flash.copied;
        draw(false);
      },
      () => {
        flash = messages().flash.copyFail;
        draw(false);
      },
    );
    return;
  }

  if (action === 'reset-price') {
    priceMinCents = 0;
    priceMaxCents = priceCeilingCents(products);
    syncPriceControls();
    refreshCatalogResults();
    return;
  }

  if (action === 'more-reviews') {
    const section = control.closest('.reviews');
    section?.querySelectorAll('.review[hidden]').forEach((item) => item.removeAttribute('hidden'));
    control.remove();
    return;
  }

  if (action === 'remove-code') {
    appliedCode = null;
    savePromoCode(null);
    codeError = null;
    flash = messages().flash.codeRemoved;
    draw(false);
    return;
  }

  const productId = control.dataset.productId ?? '';
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  if (action === 'add') {
    cart = addToCart(cart, productId, 1);
    flash = messages().flash.added(product.name);
  } else if (action === 'inc') {
    cart = changeQuantity(cart, productId, 1);
  } else if (action === 'dec') {
    cart = changeQuantity(cart, productId, -1);
  } else if (action === 'remove') {
    cart = removeFromCart(cart, productId);
    flash = messages().flash.removed(product.name);
  } else {
    return;
  }
  rememberCart();
  draw(false);
});

function applyPriceBound(which: 'min' | 'max', cents: number): void {
  const ceiling = priceCeilingCents(products);
  const bounded = Math.min(Math.max(0, cents), ceiling);
  if (which === 'min') priceMinCents = Math.min(bounded, priceMaxCents);
  else priceMaxCents = Math.max(bounded, priceMinCents);
}

document.addEventListener('input', (event) => {
  const field = event.target;
  if (!(field instanceof HTMLInputElement)) return;
  if (field.dataset.price === 'min' || field.dataset.price === 'max') {
    applyPriceBound(field.dataset.price, Number(field.value));
    field.value = String(field.dataset.price === 'min' ? priceMinCents : priceMaxCents);
    syncPriceControls(field);
    refreshCatalogResults();
    return;
  }
  if (field.dataset.priceField === 'min' || field.dataset.priceField === 'max') {
    const cents = eurosToCents(field.value);
    if (cents === null) return;
    applyPriceBound(field.dataset.priceField, cents);
    syncPriceControls(field);
    refreshCatalogResults();
  }
});

document.addEventListener('change', (event) => {
  const field = event.target;
  if (!(field instanceof HTMLInputElement)) return;
  if (field.dataset.priceField !== 'min' && field.dataset.priceField !== 'max') return;
  syncPriceControls();
});

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;

  if (form.dataset.form === 'add-to-cart') {
    event.preventDefault();
    const data = new FormData(form);
    const productId = String(data.get('productId') ?? '');
    const quantity = Number(data.get('quantity') ?? 1);
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    cart = addToCart(cart, productId, quantity);
    rememberCart();
    flash = messages().flash.added(product.name);
    go('/panier');
    return;
  }

  if (form.dataset.form === 'promo-code') {
    event.preventDefault();
    const value = String(new FormData(form).get('code') ?? '');
    codeDraft = value;
    const found = findPromoCode(promoCodes, value);
    if (!found) {
      codeError = 'invalid';
      draw(false);
      return;
    }
    appliedCode = found;
    savePromoCode(found.code);
    codeError = null;
    codeDraft = '';
    flash = messages().flash.codeApplied(found.code);
    draw(false);
    return;
  }

  if (form.dataset.form === 'checkout') {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') ?? '');
    const email = String(data.get('email') ?? '');
    const errors = validateCustomer(name, email);
    draft = { name, email, errors };
    if (errors.name || errors.email) {
      draw(false);
      return;
    }
    if (cart.length === 0) {
      go('/panier');
      return;
    }
    const merchandise = cartTotalCents(cart, products);
    const due = totalAfterCode(merchandise, appliedCode);
    const order: Order = {
      id: createOrderId(),
      createdAt: new Date().toISOString(),
      customerName: name.trim(),
      email: email.trim(),
      lines: [
        ...cart.flatMap((line) => {
          const product = products.find((item) => item.id === line.productId);
          if (!product) return [];
          return [
            {
              productId: product.id,
              name: product.name,
              quantity: line.quantity,
              unitPriceCents: product.priceCents,
              paidCents: payableCents(line.quantity, product.priceCents, product.promo),
            },
          ];
        }),
        ...giftLines(cart, products).map((gift) => ({
          productId: `cadeau-${gift.name}`,
          name: formatGiftLine(gift.productId, gift.quantity, formatPrice(0)),
          quantity: gift.quantity,
          unitPriceCents: 0,
          paidCents: 0,
        })),
        ...(appliedCode
          ? [
              {
                productId: `code-${appliedCode.code}`,
                name: `Code ${appliedCode.code}`,
                quantity: 1,
                unitPriceCents: due - merchandise,
                paidCents: due - merchandise,
              },
            ]
          : []),
      ],
      totalCents: due,
      mode: 'simulee',
    };
    saveOrder(order);
    cart = [];
    rememberCart();
    draft = { name: '', email: '', errors: {} };
    go('/commande/confirmation');
  }
});

window.addEventListener('popstate', () => draw(true));
draw(false);
