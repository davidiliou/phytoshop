import { describe, expect, it } from 'vitest';
import { products } from './products';
import { averageRating, reviews, reviewsFor } from './reviews';

const locales = ['fr', 'en', 'es', 'zh'] as const;

const expectedCounts: Record<string, number> = {
  phytopower: 12,
  phytoboomer: 9,
  phytovite: 15,
  phytofresh: 11,
  phytogame: 8,
};

describe('avis', () => {
  it('donne à chaque produit un nombre d’avis différent, entre 4,5 et 4,9', () => {
    const averages: number[] = [];
    for (const product of products) {
      const list = reviewsFor(product.id);
      expect(list.length).toBe(expectedCounts[product.id]);
      for (const review of list) {
        expect(review.rating === 4 || review.rating === 5).toBe(true);
        expect(review.author).toMatch(/^[A-Za-zÀ-ÿ]+ [A-Z]\.$/);
        expect(review.date >= '2026-10-01' && review.date <= '2026-12-04').toBe(true);
        for (const locale of locales) {
          expect(review.text[locale].length).toBeGreaterThan(8);
        }
      }
      const average = averageRating(product.id);
      const expected = Math.round((list.reduce((sum, review) => sum + review.rating, 0) / list.length) * 10) / 10;
      expect(average).toBe(expected);
      expect(average).toBeGreaterThanOrEqual(4.5);
      expect(average).toBeLessThanOrEqual(4.9);
      expect(new Set(list.map((review) => review.author)).size).toBe(list.length);
      if (average !== null) averages.push(average);
    }
    expect(new Set(averages).size).toBe(averages.length);
  });

  it('n’attache pas un avis à un produit inconnu', () => {
    const ids = new Set(products.map((product) => product.id));
    expect(reviews.every((review) => ids.has(review.productId))).toBe(true);
    expect(reviewsFor('inconnu')).toEqual([]);
    expect(averageRating('inconnu')).toBeNull();
  });
});
