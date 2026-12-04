import { describe, expect, it } from 'vitest';
import { products } from './data/products';
import { clampPriceRange, eurosToCents, filterByPaidPrice, paidUnitCents, priceCeilingCents } from './price-filter';

describe('filtre de prix', () => {
  it('part de 0 € jusqu’au prix payé le plus haut', () => {
    expect(priceCeilingCents(products)).toBe(89999);
    expect(paidUnitCents(products.find((product) => product.id === 'phytoboomer')!)).toBe(39999);
    expect(paidUnitCents(products.find((product) => product.id === 'phytovite')!)).toBe(7999);
    expect(paidUnitCents(products.find((product) => product.id === 'phytopower')!)).toBe(20);
    expect(paidUnitCents(products.find((product) => product.id === 'phytogame')!)).toBe(89999);
  });

  it('garde Phytovite et Phytoboomer entre 50 € et 500 €', () => {
    expect(filterByPaidPrice(products, 5000, 50000).map((product) => product.id)).toEqual([
      'phytoboomer',
      'phytovite',
    ]);
  });

  it('ignore le prix barré : 450 € à 500 € ne prend pas le robot soldé à 399,99 €', () => {
    expect(filterByPaidPrice(products, 45000, 50000)).toEqual([]);
  });

  it('inclut un produit pile sur la borne', () => {
    expect(filterByPaidPrice(products, 7999, 7999).map((product) => product.id)).toEqual(['phytovite']);
  });

  it('lit les euros avec une virgule ou un point', () => {
    expect(eurosToCents('50')).toBe(5000);
    expect(eurosToCents('50,5')).toBe(5050);
    expect(eurosToCents('14.99')).toBe(1499);
    expect(eurosToCents('')).toBeNull();
    expect(eurosToCents('abc')).toBeNull();
  });

  it('ramène la fourchette dans les bornes', () => {
    expect(clampPriceRange(-100, 999999, 89999)).toEqual({ minCents: 0, maxCents: 89999 });
    expect(clampPriceRange(80000, 1000, 89999)).toEqual({ minCents: 1000, maxCents: 80000 });
  });
});
