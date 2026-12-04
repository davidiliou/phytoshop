import { describe, expect, it } from 'vitest';
import { allCatalogs, locales } from './index';
import type { Messages } from './types';

function paths(value: unknown, prefix = ''): string[] {
  if (typeof value === 'function' || typeof value === 'string') return [prefix];
  if (!value || typeof value !== 'object') return [prefix];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    paths(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe('traductions', () => {
  it('contient les quatre langues et les mêmes clés', () => {
    const catalogs = allCatalogs();
    expect(Object.keys(catalogs).sort()).toEqual([...locales].sort());
    const reference = paths(catalogs.fr).sort();
    for (const locale of locales) {
      expect(paths(catalogs[locale]).sort()).toEqual(reference);
      const bag = catalogs[locale] as Messages;
      expect(bag.nav.home.length).toBeGreaterThan(0);
      expect(bag.promo.badge.length).toBeGreaterThan(0);
      expect(bag.copy.phytoboomerShort.length).toBeGreaterThan(0);
      expect(bag.copy.phytoviteShort).toContain('Phytovite');
      expect(bag.copy.phytofreshShort.length).toBeGreaterThan(0);
      expect(bag.hero.lede('0,20 €', '79,99 €', '14,99 €', '899,99 €')).toContain('Phytogame');
    }
  });
});
