import type { Product } from '../types';

/**
 * Catalogue PhytoShop — le fichier à modifier en premier.
 *
 * Deux produits pour l’instant. Pour en ajouter un autre, copiez un bloc
 * dans le tableau et changez l’id, le nom, le prix et l’image.
 *
 * - `priceCents` : prix en centimes (20 = 0,20 €, 49999 = 499,99 €).
 * - `image` : fichier dans `public/` (ex. `/images/phytopower.png`).
 *   Chaque produit a aussi des WebP (`nom-320.webp`, `640` et `1024`) ;
 *   le PNG sert de repli.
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
  {
    id: 'phytoboomeur',
    name: 'Phytoboomeur',
    shortDescription: 'Un robot au boulot, des grands-parents au repos !',
    description:
      'Phytoboomeur a une allure humaine, un sourire large et aucune envie de râler. Il passe l’aspirateur, fait les courses et range la cuisine à la place des aînés. Son slogan : « Un robot au boulot, des grands-parents au repos ! ». Les grands-parents gardent le canapé, le thé et les histoires. Phytoboomeur s’occupe du reste.',
    priceCents: 49999,
    image: '/images/phytoboomeur.png',
    stripePaymentLink: '',
  },
];

export function findProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
