/** Une plante du catalogue. Modifiez les fiches dans `src/data/products.ts`. */
export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  /** Prix en centimes d'euro. 2800 signifie 28,00 €. */
  priceCents: number;
  /** Chemin de l'image, par exemple `/images/monstera.svg`. */
  image: string;
  /**
   * Payment Link Stripe en mode test (https://buy.stripe.com/test_…).
   * Chaîne vide = commande simulée, le site fonctionne sans compte Stripe.
   */
  stripePaymentLink: string;
}

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface OrderLine {
  productId: string;
  name: string;
  quantity: number;
  unitPriceCents: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  lines: OrderLine[];
  totalCents: number;
  mode: 'simulee';
}

export interface CheckoutDraft {
  name: string;
  email: string;
  errors: {
    name?: string;
    email?: string;
  };
}

export type Route =
  | { name: 'home' }
  | { name: 'product'; id: string }
  | { name: 'cart' }
  | { name: 'checkout' }
  | { name: 'confirmation' }
  | { name: 'not-found' };
