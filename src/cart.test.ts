import { describe, expect, it } from 'vitest';
import {
  addToCart,
  cartCount,
  cartTotalCents,
  changeQuantity,
  emptyCart,
  freeQuantity,
  giftLines,
  missingForFreeGift,
  parseCart,
  payableCents,
  pruneCart,
  removeFromCart,
  saleUnitCents,
  setQuantity,
} from './cart';
import { products } from './data/products';
import { formatPrice } from './format';

const sucre = products[0];

describe('offre 4 achetées, 1 offerte', () => {
  const promo = { label: 'BLACK FRIDAY', buy: 4, free: 1 };

  it('offre 1 sucette par groupe de 5', () => {
    expect(freeQuantity(5, promo)).toBe(1);
    expect(payableCents(5, 20, promo)).toBe(80);
    expect(payableCents(10, 20, promo)).toBe(160);
    expect(payableCents(4, 20, promo)).toBe(80);
    expect(freeQuantity(4, promo)).toBe(0);
    expect(payableCents(6, 20, promo)).toBe(100);
    expect(freeQuantity(6, promo)).toBe(1);
    expect(freeQuantity(10, promo)).toBe(2);
    expect(formatPrice(80).replace(/\s/g, ' ')).toBe('0,80 €');
    expect(formatPrice(160).replace(/\s/g, ' ')).toBe('1,60 €');
    expect(formatPrice(100).replace(/\s/g, ' ')).toBe('1,00 €');
  });

  it('signale qu’il manque une sucette pour l’offre', () => {
    expect(missingForFreeGift(4, promo)).toBe(1);
    expect(missingForFreeGift(9, promo)).toBe(1);
    expect(missingForFreeGift(5, promo)).toBe(0);
    expect(missingForFreeGift(3, promo)).toBe(2);
  });

  it('se coupe si la promo est nulle', () => {
    expect(payableCents(5, 20, null)).toBe(100);
    expect(freeQuantity(10, null)).toBe(0);
  });
});

describe('offre −20 % et slip de vieux', () => {
  const promo = { label: 'BLACK FRIDAY', percentOff: 20, giftName: 'Slip de vieux' };

  it('arrondit 499,99 € à 399,99 €, et 2 robots à 799,98 €', () => {
    expect(saleUnitCents(49999, promo)).toBe(39999);
    expect(payableCents(1, 49999, promo)).toBe(39999);
    expect(payableCents(2, 49999, promo)).toBe(79998);
    expect(formatPrice(39999).replace(/\s/g, ' ')).toBe('399,99 €');
    expect(formatPrice(79998).replace(/\s/g, ' ')).toBe('799,98 €');
    expect(payableCents(1, 49999, null)).toBe(49999);
  });

  it('ajoute le robot soldé à 5 sucettes : 400,79 €, et un slip par robot', () => {
    const cart = addToCart(addToCart(emptyCart(), 'phytoboomer', 1), 'phytopower', 5);
    expect(cartTotalCents(cart, products)).toBe(39999 + 80);
    expect(formatPrice(40079).replace(/\s/g, ' ')).toBe('400,79 €');
    expect(giftLines(cart, products)).toEqual([
      { productId: 'phytoboomer', name: 'Slip de vieux', quantity: 1 },
    ]);
    const two = setQuantity(cart, 'phytoboomer', 2);
    expect(giftLines(two, products)).toEqual([
      { productId: 'phytoboomer', name: 'Slip de vieux', quantity: 2 },
    ]);
    expect(cartTotalCents(two, products)).toBe(79998 + 80);
  });
});

describe('panier', () => {
  it('totalise la sucette à 0,20 € sans erreur d’arrondi', () => {
    const une = addToCart(emptyCart(), sucre.id, 1);
    const trois = setQuantity(emptyCart(), sucre.id, 3);
    const sept = setQuantity(emptyCart(), sucre.id, 7);
    expect(sucre.priceCents).toBe(20);
    expect(cartTotalCents(une, products)).toBe(20);
    expect(cartTotalCents(trois, products)).toBe(60);
    expect(cartTotalCents(sept, products)).toBe(120);
    expect(formatPrice(20).replace(/\s/g, ' ')).toBe('0,20 €');
    expect(formatPrice(60).replace(/\s/g, ' ')).toBe('0,60 €');
    expect(formatPrice(140).replace(/\s/g, ' ')).toBe('1,40 €');
    expect(cartCount(trois)).toBe(3);
  });

  it('offre 1 Phytofresh toutes les 3, et le signale à 2', () => {
    const briefs = products.find((product) => product.id === 'phytofresh');
    expect(briefs?.priceCents).toBe(1499);
    expect(briefs?.promo).toEqual({ label: 'BLACK FRIDAY', buy: 2, free: 1 });
    expect(formatPrice(1499).replace(/\s/g, ' ')).toBe('14,99 €');
    expect(payableCents(3, 1499, briefs?.promo)).toBe(2998);
    expect(payableCents(6, 1499, briefs?.promo)).toBe(5996);
    expect(formatPrice(2998).replace(/\s/g, ' ')).toBe('29,98 €');
    expect(formatPrice(5996).replace(/\s/g, ' ')).toBe('59,96 €');
    expect(freeQuantity(3, briefs?.promo)).toBe(1);
    expect(freeQuantity(6, briefs?.promo)).toBe(2);
    expect(missingForFreeGift(2, briefs?.promo)).toBe(1);
    expect(missingForFreeGift(3, briefs?.promo)).toBe(0);
    const three = setQuantity(emptyCart(), 'phytofresh', 3);
    expect(cartTotalCents(three, products)).toBe(2998);
    const six = setQuantity(emptyCart(), 'phytofresh', 6);
    expect(cartTotalCents(six, products)).toBe(5996);
  });

  it('vend la Phytogame à 899,99 € et offre une souris par tour', () => {
    const tower = products.find((product) => product.id === 'phytogame');
    expect(tower?.priceCents).toBe(89999);
    expect(tower?.promo).toEqual({ label: 'BLACK FRIDAY', giftName: 'Souris gamer' });
    expect(formatPrice(89999).replace(/\s/g, ' ')).toBe('899,99 €');
    expect(payableCents(1, 89999, tower?.promo)).toBe(89999);
    expect(payableCents(2, 89999, tower?.promo)).toBe(179998);
    const one = addToCart(emptyCart(), 'phytogame', 1);
    expect(cartTotalCents(one, products)).toBe(89999);
    expect(giftLines(one, products)).toEqual([
      { productId: 'phytogame', name: 'Souris gamer', quantity: 1 },
    ]);
    const two = setQuantity(one, 'phytogame', 2);
    expect(cartTotalCents(two, products)).toBe(179998);
    expect(giftLines(two, products)).toEqual([
      { productId: 'phytogame', name: 'Souris gamer', quantity: 2 },
    ]);
  });

  it('solde les Phytovite de 99,99 € à 79,99 €, sans cadeau', () => {
    const shoes = products.find((product) => product.id === 'phytovite');
    expect(shoes?.priceCents).toBe(9999);
    expect(shoes?.promo).toEqual({ label: 'BLACK FRIDAY', percentOff: 20 });
    expect(saleUnitCents(9999, shoes?.promo)).toBe(7999);
    expect(formatPrice(7999).replace(/\s/g, ' ')).toBe('79,99 €');
    const cart = addToCart(emptyCart(), 'phytovite', 1);
    expect(cartTotalCents(cart, products)).toBe(7999);
    expect(giftLines(cart, products)).toEqual([]);
    expect(cartTotalCents(setQuantity(cart, 'phytovite', 2), products)).toBe(15998);
    expect(formatPrice(15998).replace(/\s/g, ' ')).toBe('159,98 €');
  });

  it('additionne 499,99 € et trois sucettes à 0,20 €', () => {
    const robot = products.find((product) => product.id === 'phytoboomer');
    expect(robot?.priceCents).toBe(49999);
    const cart = addToCart(addToCart(emptyCart(), 'phytoboomer', 1), 'phytopower', 3);
    expect(cartTotalCents(cart, products)).toBe(39999 + 60);
    expect(formatPrice(49999).replace(/\s/g, ' ')).toBe('499,99 €');
    expect(formatPrice(40059).replace(/\s/g, ' ')).toBe('400,59 €');
    expect(cartCount(cart)).toBe(4);
  });

  it('regroupe le même produit et ignore une quantité nulle', () => {
    const start = emptyCart();
    const once = addToCart(start, sucre.id, 1);
    const twice = addToCart(once, sucre.id, 2);
    expect(start).toEqual([]);
    expect(twice).toEqual([{ productId: sucre.id, quantity: 3 }]);
    expect(addToCart(twice, sucre.id, 0)).toEqual(twice);
    expect(cartTotalCents(twice, products)).toBe(60);
  });

  it('plafonne à 99 et retire avec une quantité à zéro', () => {
    const cart = setQuantity(emptyCart(), sucre.id, 200);
    expect(cart[0]?.quantity).toBe(99);
    expect(cartTotalCents(cart, products)).toBe(payableCents(99, 20, sucre.promo));
    expect(setQuantity(cart, sucre.id, 0)).toEqual([]);
  });

  it('diminue, sans descendre sous 1, puis retire', () => {
    const cart = addToCart(emptyCart(), sucre.id, 1);
    expect(changeQuantity(cart, sucre.id, -1)).toEqual(cart);
    expect(removeFromCart(cart, sucre.id)).toEqual([]);
  });

  it('ignore un produit inconnu dans le total', () => {
    const cart = addToCart(emptyCart(), 'inconnu', 4);
    expect(cartTotalCents(cart, products)).toBe(0);
  });

  it('relit un panier enregistré et écarte les données invalides', () => {
    const raw = JSON.stringify([
      { productId: sucre.id, quantity: 2 },
      { productId: '', quantity: 1 },
      { productId: 'autre', quantity: 1.5 },
      { nope: true },
    ]);
    expect(parseCart(raw)).toEqual([{ productId: sucre.id, quantity: 2 }]);
    expect(parseCart('pas du json')).toEqual([]);
    expect(pruneCart(parseCart(raw), ['autre'])).toEqual([]);
  });
});
