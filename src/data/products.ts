import type { Product } from '../types';

/**
 * Catalogue PhytoShop — le fichier à modifier en premier.
 *
 * Il n’y a qu’un produit pour l’instant. Pour en ajouter un deuxième,
 * copiez le bloc ci-dessous dans le tableau et changez l’id, le nom,
 * le prix et l’image.
 *
 * - `priceCents` : prix en centimes (20 = 0,20 €).
 * - `image` : fichier dans `public/` (ex. `/images/phytopower.png`).
 *   Pour Phytopower, cette image sert aux vignettes, au panier et au repli
 *   si la 3D ne peut pas s’afficher. Le hero et la fiche chargent three.js.
 * - `stripePaymentLink` : laissez `''` pour la commande simulée,
 *   ou collez un Payment Link Stripe de test.
 */
export const products: Product[] = [
  {
    id: 'phytopower',
    name: 'Phytopower',
    shortDescription: 'Sucette bleue. Le goût de la force : permet de reprendre de l’énergie.',
    description:
      'Phytopower est une sucette bleue, ronde, montée sur un bâton. Son slogan : « Le goût de la force ». On la garde pour une pause courte : son goût sucré permet de reprendre de l’énergie. Vendue à l’unité, 0,20 €.',
    priceCents: 20,
    image: '/images/phytopower.png',
    stripePaymentLink: '',
  },
];

export function findProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
