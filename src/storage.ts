import { parseCart, pruneCart } from './cart';
import { isLocale, type Locale } from './i18n';
import { findPromoCode, type PromoCode } from './promo-codes';
import type { CartLine, Order } from './types';

const CART_KEY = 'phytoshop.cart';
const ORDER_KEY = 'phytoshop.lastOrder';
const CODE_KEY = 'phytoshop.promoCode';
const LANG_KEY = 'phytoshop.lang';

export function loadCart(productIds: string[]): CartLine[] {
  const stored = parseCart(localStorage.getItem(CART_KEY));
  return pruneCart(stored, productIds);
}

export function saveCart(cart: CartLine[]): void {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function loadOrder(): Order | null {
  const raw = sessionStorage.getItem(ORDER_KEY);
  if (!raw) return null;
  try {
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== 'object') return null;
    const order = data as Partial<Order>;
    if (order.mode !== 'simulee' || typeof order.id !== 'string' || !Array.isArray(order.lines)) {
      return null;
    }
    return order as Order;
  } catch {
    return null;
  }
}

export function saveOrder(order: Order): void {
  sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
}

export function loadPromoCode(codes: PromoCode[]): PromoCode | null {
  const raw = localStorage.getItem(CODE_KEY);
  if (!raw) return null;
  return findPromoCode(codes, raw);
}

export function savePromoCode(code: string | null): void {
  if (!code) localStorage.removeItem(CODE_KEY);
  else localStorage.setItem(CODE_KEY, code);
}

export function loadLocale(): Locale {
  const raw = localStorage.getItem(LANG_KEY);
  return raw && isLocale(raw) ? raw : 'fr';
}

export function saveLocale(locale: Locale): void {
  localStorage.setItem(LANG_KEY, locale);
}
