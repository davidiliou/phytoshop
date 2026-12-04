/**
 * Offre sur la quantité. Exemple : buy 4 et free 1 → 4 achetées, 1 offerte.
 * `null` dans le catalogue pour tout désactiver.
 */
export interface QuantityPromo {
  label: string;
  buy: number;
  free: number;
}

/** Réduction en pourcentage. Le cadeau est facultatif. */
export interface PercentPromo {
  label: string;
  /** 20 signifie −20 %. */
  percentOff: number;
  /** Nom du cadeau, par exemple « Slip de vieux ». Absent : pas de cadeau. */
  giftName?: string;
}

/** Cadeau sans changer le prix. Une unité offerte par article acheté. */
export interface GiftPromo {
  label: string;
  giftName: string;
}

export type ProductPromo = QuantityPromo | PercentPromo | GiftPromo;

/** Un produit du catalogue. Modifiez les fiches dans `src/data/products.ts`. */
export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  /** Prix en centimes d'euro. 20 signifie 0,20 €. */
  priceCents: number;
  /** Image de repli, par exemple `/images/phytopower.png`. */
  image: string;
  /**
   * Payment Link Stripe en mode test (https://buy.stripe.com/test_…).
   * Chaîne vide = commande simulée, le site fonctionne sans compte Stripe.
   */
  stripePaymentLink: string;
  /** `null` pour ne pas appliquer d’offre. */
  promo: ProductPromo | null;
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
  /** Montant réellement dû pour la ligne, après offre. */
  paidCents: number;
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
  | { name: 'codes' }
  | { name: 'bestsellers' }
  | { name: 'checkout' }
  | { name: 'confirmation' }
  | { name: 'not-found' };
