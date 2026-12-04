import { describe, expect, it } from 'vitest';
import { addToCart, cartTotalCents, emptyCart } from './cart';
import { products } from './data/products';
import { formatPrice } from './format';
import { codeDiscountCents, findPromoCode, promoCodes, totalAfterCode } from './promo-codes';

const code = promoCodes[0];

describe('code Phytonoël10', () => {
  it('accepte le code sans casse ni accent', () => {
    expect(findPromoCode(promoCodes, 'Phytonoël10')?.code).toBe('Phytonoël10');
    expect(findPromoCode(promoCodes, 'phytonoel10')?.code).toBe('Phytonoël10');
    expect(findPromoCode(promoCodes, ' PHYTONOEL10 ')?.code).toBe('Phytonoël10');
    expect(findPromoCode(promoCodes, 'noel')).toBeNull();
  });

  it('retire 10 % après le Black Friday, au centime près', () => {
    const robot = addToCart(emptyCart(), 'phytoboomer', 1);
    const five = addToCart(emptyCart(), 'phytopower', 5);
    const both = addToCart(robot, 'phytopower', 5);
    const two = addToCart(emptyCart(), 'phytoboomer', 2);

    expect(cartTotalCents(robot, products)).toBe(39999);
    expect(totalAfterCode(39999, code)).toBe(35999);
    expect(formatPrice(35999).replace(/\s/g, ' ')).toBe('359,99 €');

    expect(cartTotalCents(two, products)).toBe(79998);
    expect(totalAfterCode(79998, code)).toBe(71998);
    expect(formatPrice(71998).replace(/\s/g, ' ')).toBe('719,98 €');

    expect(cartTotalCents(five, products)).toBe(80);
    expect(codeDiscountCents(80, 10)).toBe(8);
    expect(totalAfterCode(80, code)).toBe(72);

    expect(cartTotalCents(both, products)).toBe(40079);
    expect(totalAfterCode(40079, code)).toBe(36071);
    expect(formatPrice(36071).replace(/\s/g, ' ')).toBe('360,71 €');
    expect(totalAfterCode(40079, null)).toBe(40079);

    const shoes = addToCart(emptyCart(), 'phytovite', 1);
    expect(cartTotalCents(shoes, products)).toBe(9999);
    expect(totalAfterCode(9999, code)).toBe(8999);
    expect(formatPrice(8999).replace(/\s/g, ' ')).toBe('89,99 €');

    const three = addToCart(both, 'phytovite', 1);
    expect(cartTotalCents(three, products)).toBe(50078);
    expect(totalAfterCode(50078, code)).toBe(45070);
  });
});
