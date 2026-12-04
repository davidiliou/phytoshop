import { parseCart, pruneCart } from './cart';
import type { CartLine, Order } from './types';

const CART_KEY = 'phytoshop.cart';
const ORDER_KEY = 'phytoshop.lastOrder';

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
