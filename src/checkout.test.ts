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
      { productId: 'phytopower', name: 'Phytopower', stripePaymentLink: '' },
      {
        productId: 'autre',
        name: 'Autre article',
        stripePaymentLink: 'https://buy.stripe.com/test_autre',
      },
    ]);
    expect(plan.mode).toBe('simulee');
    expect(plan.missingLinkNames).toEqual(['Phytopower']);
    expect(plan.payable).toHaveLength(1);
  });

  it('propose Stripe quand chaque article a un lien', () => {
    const plan = planCheckout([
      {
        productId: 'phytopower',
        name: 'Phytopower',
        stripePaymentLink: 'https://buy.stripe.com/test_phytopower',
      },
    ]);
    expect(plan.mode).toBe('stripe');
  });

  it('vérifie le nom et l’e-mail', () => {
    expect(validateCustomer('Léa', 'lea@exemple.fr')).toEqual({});
    expect(validateCustomer('A', 'lea')).toEqual({
      name: 'short',
      email: 'invalid',
    });
  });

  it('affiche un prix en euros', () => {
    expect(formatPrice(20).replace(/\s/g, ' ')).toBe('0,20 €');
    expect(formatPrice(60).replace(/\s/g, ' ')).toBe('0,60 €');
  });

  it('reconnaît les pages du site', () => {
    expect(parseRoute('/')).toEqual({ name: 'home' });
    expect(parseRoute('/produit/phytopower')).toEqual({ name: 'product', id: 'phytopower' });
    expect(parseRoute('/panier/')).toEqual({ name: 'cart' });
    expect(parseRoute('/meilleures-ventes')).toEqual({ name: 'bestsellers' });
    expect(parseRoute('/codes-reduction')).toEqual({ name: 'codes' });
    expect(parseRoute('/commande')).toEqual({ name: 'checkout' });
    expect(parseRoute('/commande/confirmation')).toEqual({ name: 'confirmation' });
    expect(parseRoute('/ailleurs')).toEqual({ name: 'not-found' });
  });
});
