import { describe, expect, it } from 'vitest';
import { isConfiguredStripeLink, planCheckout, validateCustomer } from './checkout';
import { formatPrice } from './format';
import { parseRoute } from './router';

describe('paiement et commande', () => {
  it('reconnaît un Payment Link Stripe et refuse un placeholder', () => {
    expect(isConfiguredStripeLink('https://buy.stripe.com/test_abc123')).toBe(true);
    expect(isConfiguredStripeLink('')).toBe(false);
    expect(isConfiguredStripeLink('https://buy.stripe.com/VOTRE_LIEN')).toBe(false);
    expect(isConfiguredStripeLink('https://exemple.fr/payer')).toBe(false);
  });

  it('passe en commande simulée tant qu’un lien manque', () => {
    const plan = planCheckout([
      { productId: 'monstera', name: 'Monstera', stripePaymentLink: '' },
      {
        productId: 'lavande',
        name: 'Lavande',
        stripePaymentLink: 'https://buy.stripe.com/test_lavande',
      },
    ]);
    expect(plan.mode).toBe('simulee');
    expect(plan.missingLinkNames).toEqual(['Monstera']);
    expect(plan.payable).toHaveLength(1);
  });

  it('propose Stripe quand chaque article a un lien', () => {
    const plan = planCheckout([
      {
        productId: 'monstera',
        name: 'Monstera',
        stripePaymentLink: 'https://buy.stripe.com/test_monstera',
      },
    ]);
    expect(plan.mode).toBe('stripe');
  });

  it('vérifie le nom et l’e-mail', () => {
    expect(validateCustomer('Léa', 'lea@exemple.fr')).toEqual({});
    expect(validateCustomer('A', 'lea')).toEqual({
      name: 'Indiquez votre nom (2 caractères minimum).',
      email: 'Indiquez une adresse e-mail valide.',
    });
  });

  it('affiche un prix en euros', () => {
    expect(formatPrice(2800).replace(/\s/g, ' ')).toBe('28,00 €');
    expect(formatPrice(1450).replace(/\s/g, ' ')).toBe('14,50 €');
  });

  it('reconnaît les pages du site', () => {
    expect(parseRoute('/')).toEqual({ name: 'home' });
    expect(parseRoute('/produit/monstera')).toEqual({ name: 'product', id: 'monstera' });
    expect(parseRoute('/panier/')).toEqual({ name: 'cart' });
    expect(parseRoute('/commande')).toEqual({ name: 'checkout' });
    expect(parseRoute('/commande/confirmation')).toEqual({ name: 'confirmation' });
    expect(parseRoute('/ailleurs')).toEqual({ name: 'not-found' });
  });
});
