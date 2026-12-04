import type { CartLine, Product } from './types';

export const MAX_QUANTITY = 99;

export function emptyCart(): CartLine[] {
  return [];
}

export function addToCart(cart: CartLine[], productId: string, quantity = 1): CartLine[] {
  const amount = Math.floor(quantity);
  if (!productId || amount < 1) return cart;
  const current = cart.find((line) => line.productId === productId)?.quantity ?? 0;
  return setQuantity(cart, productId, current + amount);
}

export function setQuantity(cart: CartLine[], productId: string, quantity: number): CartLine[] {
  if (!productId) return cart;
  if (quantity < 1) return cart.filter((line) => line.productId !== productId);
  const clamped = Math.min(MAX_QUANTITY, Math.floor(quantity));
  if (!cart.some((line) => line.productId === productId)) {
    return [...cart, { productId, quantity: clamped }];
  }
  return cart.map((line) => (line.productId === productId ? { ...line, quantity: clamped } : line));
}

export function changeQuantity(cart: CartLine[], productId: string, delta: number): CartLine[] {
  const line = cart.find((item) => item.productId === productId);
  if (!line) return cart;
  const next = line.quantity + delta;
  if (next < 1) return cart;
  return setQuantity(cart, productId, next);
}

export function removeFromCart(cart: CartLine[], productId: string): CartLine[] {
  return cart.filter((line) => line.productId !== productId);
}

export function cartCount(cart: CartLine[]): number {
  return cart.reduce((total, line) => total + line.quantity, 0);
}

export function cartTotalCents(
  cart: CartLine[],
  catalog: Pick<Product, 'id' | 'priceCents'>[],
): number {
  return cart.reduce((total, line) => {
    const product = catalog.find((item) => item.id === line.productId);
    if (!product) return total;
    return total + product.priceCents * line.quantity;
  }, 0);
}

export function parseCart(raw: string | null): CartLine[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.flatMap((item) => {
      if (!item || typeof item !== 'object') return [];
      const record = item as { productId?: unknown; quantity?: unknown };
      if (typeof record.productId !== 'string' || record.productId.length === 0) return [];
      if (
        typeof record.quantity !== 'number' ||
        !Number.isInteger(record.quantity) ||
        record.quantity < 1 ||
        record.quantity > MAX_QUANTITY
      ) {
        return [];
      }
      return [{ productId: record.productId, quantity: record.quantity }];
    });
  } catch {
    return [];
  }
}

export function pruneCart(cart: CartLine[], productIds: string[]): CartLine[] {
  return cart.filter((line) => productIds.includes(line.productId));
}
