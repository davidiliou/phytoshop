import { describe, expect, it } from 'vitest';
import {
  addToCart,
  cartCount,
  cartTotalCents,
  changeQuantity,
  emptyCart,
  parseCart,
  pruneCart,
  removeFromCart,
  setQuantity,
} from './cart';
import { products } from './data/products';
import { formatPrice } from './format';

const sucre = products[0];

describe('panier', () => {
  it('totalise la sucette à 0,20 € sans erreur d’arrondi', () => {
    const une = addToCart(emptyCart(), sucre.id, 1);
    const trois = setQuantity(emptyCart(), sucre.id, 3);
    const sept = setQuantity(emptyCart(), sucre.id, 7);
    expect(sucre.priceCents).toBe(20);
    expect(cartTotalCents(une, products)).toBe(20);
    expect(cartTotalCents(trois, products)).toBe(60);
    expect(cartTotalCents(sept, products)).toBe(140);
    expect(formatPrice(20).replace(/\s/g, ' ')).toBe('0,20 €');
    expect(formatPrice(60).replace(/\s/g, ' ')).toBe('0,60 €');
    expect(formatPrice(140).replace(/\s/g, ' ')).toBe('1,40 €');
    expect(cartCount(trois)).toBe(3);
  });

  it('additionne 499,99 € et trois sucettes à 0,20 €', () => {
    const robot = products.find((product) => product.id === 'phytoboomeur');
    expect(robot?.priceCents).toBe(49999);
    const cart = addToCart(addToCart(emptyCart(), 'phytoboomeur', 1), 'phytopower', 3);
    expect(cartTotalCents(cart, products)).toBe(49999 + 60);
    expect(formatPrice(49999).replace(/\s/g, ' ')).toBe('499,99 €');
    expect(formatPrice(50059).replace(/\s/g, ' ')).toBe('500,59 €');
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
    expect(cartTotalCents(cart, products)).toBe(20 * 99);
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
