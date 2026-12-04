import './style.css';
import { products } from './data/products';
import { addToCart, changeQuantity, removeFromCart } from './cart';
import { createOrderId, validateCustomer } from './checkout';
import { parseRoute } from './router';
import { loadCart, loadOrder, saveCart, saveOrder } from './storage';
import { pageTitle, renderPage } from './ui';
import type { CartLine, CheckoutDraft, Order } from './types';

const root = document.querySelector<HTMLElement>('#app');
if (!root) throw new Error('Élément #app introuvable');

const ids = products.map((product) => product.id);
let cart: CartLine[] = loadCart(ids);
saveCart(cart);

let flash: string | null = null;
let draft: CheckoutDraft = { name: '', email: '', errors: {} };
let viewGeneration = 0;
let lollipopView: { dispose: () => void } | null = null;

function draw(scrollToTop: boolean): void {
  viewGeneration += 1;
  const generation = viewGeneration;
  lollipopView?.dispose();
  lollipopView = null;

  const route = parseRoute(window.location.pathname);
  document.title = pageTitle(route, products);
  root!.innerHTML = renderPage({
    route,
    catalog: products,
    cart,
    flash,
    draft,
    order: loadOrder(),
  });
  flash = null;
  if (scrollToTop) window.scrollTo(0, 0);
  if (!root!.querySelector('[data-lollipop]')) return;

  void import('./lollipop').then(({ mountLollipops, webglAvailable }) => {
    if (generation !== viewGeneration || !webglAvailable()) return;
    return mountLollipops(root!).then((view) => {
      if (generation !== viewGeneration) {
        view.dispose();
        return;
      }
      lollipopView = view;
    });
  });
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
  const productId = control.dataset.productId ?? '';
  const action = control.dataset.action;
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  if (action === 'add') {
    cart = addToCart(cart, productId, 1);
    flash = `${product.name} est dans le panier.`;
  } else if (action === 'inc') {
    cart = changeQuantity(cart, productId, 1);
  } else if (action === 'dec') {
    cart = changeQuantity(cart, productId, -1);
  } else if (action === 'remove') {
    cart = removeFromCart(cart, productId);
    flash = `${product.name} n’est plus dans le panier.`;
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
    flash = `${product.name} est dans le panier.`;
    go('/panier');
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
    const order: Order = {
      id: createOrderId(),
      createdAt: new Date().toISOString(),
      customerName: name.trim(),
      email: email.trim(),
      lines: cart.flatMap((line) => {
        const product = products.find((item) => item.id === line.productId);
        if (!product) return [];
        return [
          {
            productId: product.id,
            name: product.name,
            quantity: line.quantity,
            unitPriceCents: product.priceCents,
          },
        ];
      }),
      totalCents: cart.reduce((total, line) => {
        const product = products.find((item) => item.id === line.productId);
        return product ? total + product.priceCents * line.quantity : total;
      }, 0),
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
