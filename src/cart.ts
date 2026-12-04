import type { CartLine, PercentPromo, Product, ProductPromo, QuantityPromo } from './types';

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

export function activePromo(promo: ProductPromo | null | undefined): QuantityPromo | null {
  if (!promo || !('buy' in promo) || !promo.label.trim() || promo.buy < 1 || promo.free < 1) {
    return null;
  }
  return promo;
}

export function activePercent(promo: ProductPromo | null | undefined): PercentPromo | null {
  if (!promo || !('percentOff' in promo) || !promo.label.trim()) return null;
  if (promo.percentOff < 1 || promo.percentOff > 100) return null;
  return promo;
}

/** Prix unitaire après −N %, arrondi au centime le plus proche. */
export function saleUnitCents(unitCents: number, promo: ProductPromo | null | undefined): number {
  const offer = activePercent(promo);
  if (!offer) return unitCents;
  const discount = Math.round((unitCents * offer.percentOff) / 100);
  return unitCents - discount;
}

/** Nombre d’unités offertes. Pour 4 + 1, une unité est offerte toutes les 5. */
export function freeQuantity(quantity: number, promo: ProductPromo | null | undefined): number {
  const offer = activePromo(promo);
  if (!offer || quantity < 1) return 0;
  const group = offer.buy + offer.free;
  return Math.floor(quantity / group) * offer.free;
}

export function payableCents(
  quantity: number,
  unitCents: number,
  promo: ProductPromo | null | undefined,
): number {
  if (activePercent(promo)) return saleUnitCents(unitCents, promo) * quantity;
  const free = freeQuantity(quantity, promo);
  return Math.max(0, quantity - free) * unitCents;
}

export interface GiftLine {
  productId: string;
  name: string;
  quantity: number;
}

export function promoGiftName(promo: ProductPromo | null | undefined): string | null {
  if (!promo || !('giftName' in promo) || !promo.label.trim()) return null;
  const name = promo.giftName?.trim();
  if (!name) return null;
  if ('percentOff' in promo && (promo.percentOff < 1 || promo.percentOff > 100)) return null;
  return name;
}

export function giftLines(cart: CartLine[], catalog: Pick<Product, 'id' | 'promo'>[]): GiftLine[] {
  return cart.flatMap((line) => {
    const product = catalog.find((item) => item.id === line.productId);
    const giftName = product ? promoGiftName(product.promo) : null;
    if (!giftName || line.quantity < 1) return [];
    return [{ productId: line.productId, name: giftName, quantity: line.quantity }];
  });
}

/** Unités encore à ajouter pour obtenir la prochaine offre. 0 si rien à proposer. */
export function missingForFreeGift(
  quantity: number,
  promo: ProductPromo | null | undefined,
): number {
  const offer = activePromo(promo);
  if (!offer || quantity < 1) return 0;
  const group = offer.buy + offer.free;
  const remainder = quantity % group;
  if (remainder === 0) return 0;
  return group - remainder;
}

export function cartTotalCents(
  cart: CartLine[],
  catalog: Pick<Product, 'id' | 'priceCents' | 'promo'>[],
): number {
  return cart.reduce((total, line) => {
    const product = catalog.find((item) => item.id === line.productId);
    if (!product) return total;
    return total + payableCents(line.quantity, product.priceCents, product.promo);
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
