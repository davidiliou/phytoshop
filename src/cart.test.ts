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

describe('panier', () => {
  it('additionne les prix des deux plantes', () => {
    let cart = emptyCart();
    cart = addToCart(cart, 'monstera', 1);
    cart = addToCart(cart, 'lavande', 2);
    expect(cartTotalCents(cart, products)).toBe(2800 + 1450 * 2);
    expect(cartCount(cart)).toBe(3);
  });

  it('regroupe la même plante et ignore une quantité nulle', () => {
    const start = emptyCart();
    const once = addToCart(start, 'monstera', 1);
    const twice = addToCart(once, 'monstera', 2);
    expect(start).toEqual([]);
    expect(twice).toEqual([{ productId: 'monstera', quantity: 3 }]);
    expect(addToCart(twice, 'monstera', 0)).toEqual(twice);
  });

  it('plafonne à 99 et retire avec une quantité à zéro', () => {
    const cart = setQuantity(emptyCart(), 'lavande', 200);
    expect(cart[0]?.quantity).toBe(99);
    expect(setQuantity(cart, 'lavande', 0)).toEqual([]);
  });

  it('diminue, sans descendre sous 1, puis retire', () => {
    const cart = addToCart(emptyCart(), 'monstera', 1);
    expect(changeQuantity(cart, 'monstera', -1)).toEqual(cart);
    expect(removeFromCart(cart, 'monstera')).toEqual([]);
  });

  it('ignore un produit inconnu dans le total', () => {
    const cart = addToCart(emptyCart(), 'inconnu', 4);
    expect(cartTotalCents(cart, products)).toBe(0);
  });

  it('relit un panier enregistré et écarte les données invalides', () => {
    const raw = JSON.stringify([
      { productId: 'monstera', quantity: 2 },
      { productId: '', quantity: 1 },
      { productId: 'lavande', quantity: 1.5 },
      { nope: true },
    ]);
    expect(parseCart(raw)).toEqual([{ productId: 'monstera', quantity: 2 }]);
    expect(parseCart('pas du json')).toEqual([]);
    expect(pruneCart(parseCart(raw), ['lavande'])).toEqual([]);
  });
});
