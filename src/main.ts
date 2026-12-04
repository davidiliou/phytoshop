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
import { formatPrice } from './format';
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
import { findPromoCode, promoCodes, totalAfterCode } from './promo-codes';
import { mountSeason } from './season';
import { formatGiftLine, pageTitle, renderPage } from './ui';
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
  });
  flash = null;
  if (scrollToTop) window.scrollTo(0, 0);
}

function go(pathname: string): void {
  window.history.pushState(null, '', pathname);
  draw(true);
}

function rememberCart(): void {
  saveCart(cart);
}

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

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
