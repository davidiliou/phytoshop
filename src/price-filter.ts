import { saleUnitCents } from './cart';
import type { Product } from './types';

type Priced = Pick<Product, 'priceCents' | 'promo'>;

/** Prix unitaire réellement payé, après une promo en pourcentage. */
export function paidUnitCents(product: Priced): number {
  return saleUnitCents(product.priceCents, product.promo);
}

/** Plus haut prix payé du catalogue. 0 si le catalogue est vide. */
export function priceCeilingCents(catalog: Priced[]): number {
  return catalog.reduce((max, product) => Math.max(max, paidUnitCents(product)), 0);
}

/** « 50 », « 50,5 » ou « 50.5 » → centimes. `null` si ce n’est pas un nombre. */
export function eurosToCents(value: string): number | null {
  const normalized = value.trim().replace(',', '.');
  if (!normalized) return null;
  const euros = Number(normalized);
  if (!Number.isFinite(euros)) return null;
  return Math.round(euros * 100);
}

export function clampPriceRange(
  minCents: number,
  maxCents: number,
  ceilingCents: number,
): { minCents: number; maxCents: number } {
  const ceiling = Math.max(0, ceilingCents);
  const low = Number.isFinite(minCents) ? Math.round(minCents) : 0;
  const high = Number.isFinite(maxCents) ? Math.round(maxCents) : ceiling;
  const min = Math.min(Math.max(0, low), ceiling);
  const max = Math.min(Math.max(0, high), ceiling);
  return min <= max ? { minCents: min, maxCents: max } : { minCents: max, maxCents: min };
}

/** Produits dont le prix payé est dans [min, max], bornes comprises, ordre du catalogue. */
export function filterByPaidPrice<T extends Priced>(catalog: T[], minCents: number, maxCents: number): T[] {
  return catalog.filter((product) => {
    const paid = paidUnitCents(product);
    return paid >= minCents && paid <= maxCents;
  });
}
