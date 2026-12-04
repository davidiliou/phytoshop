import type { Product } from '../types';

/**
 * Catalogue PhytoShop — le fichier à modifier en premier.
 *
 * Cinq produits pour l’instant. Pour en ajouter un autre, copiez un bloc
 * dans le tableau et changez l’id, le nom, le prix et l’image.
 *
 * - `priceCents` : prix en centimes (20 = 0,20 €, 49999 = 499,99 €).
 * - `image` : fichier dans `public/` (ex. `/images/phytopower.png`).
 *   Chaque produit a aussi des WebP (`nom-320.webp`, `640` et `1024`).
 *   Le PNG sert de repli, sauf Phytovite qui utilise un JPG.
 * - `stripePaymentLink` : laissez `''` pour la commande simulée,
 *   ou collez un Payment Link Stripe de test.
 * - `promo` : offre. `null` pour la couper.
 *   Sucette : `{ label, buy: 4, free: 1 }`. Robot : `{ label, percentOff: 20, giftName }`.
 *   Phytovite : `{ label, percentOff: 20 }` (sans cadeau).
 *   Phytofresh : `{ label, buy: 2, free: 1 }`.
 *   Phytogame : `{ label, giftName }` (prix inchangé, une souris par tour).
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
    promo: { label: 'BLACK FRIDAY', buy: 4, free: 1 },
  },
  {
    id: 'phytoboomer',
    name: 'Phytoboomer',
    shortDescription: 'Un robot au boulot, des grands-parents au repos !',
    description:
      'Phytoboomer a une allure humaine, un sourire large et aucune envie de râler. Il passe l’aspirateur, fait les courses et range la cuisine à la place des aînés. Son slogan : « Un robot au boulot, des grands-parents au repos ! ». Les grands-parents gardent le canapé, le thé et les histoires. Phytoboomer s’occupe du reste.',
    priceCents: 49999,
    image: '/images/phytoboomer.png',
    stripePaymentLink: '',
    promo: { label: 'BLACK FRIDAY', percentOff: 20, giftName: 'Slip de vieux' },
  },
  {
    id: 'phytovite',
    name: 'Phytovite',
    shortDescription: 'Phytovite va plus vite que l’ombre',
    description:
      'Les Phytovite sont des baskets blanches et bleues, légères, avec un éclair jaune fluo sur le côté et de grandes ailes bleues et blanches. Leur slogan : « Phytovite va plus vite que l’ombre ». On les lace, on pousse, et le sol n’a plus le temps de suivre.',
    priceCents: 9999,
    image: '/images/phytovite.jpg',
    stripePaymentLink: '',
    promo: { label: 'BLACK FRIDAY', percentOff: 20 },
  },
  {
    id: 'phytofresh',
    name: 'Phytofresh',
    shortDescription: 'Garde la fraîcheur, même dans le feu de l’action',
    description:
      'Phytofresh est un caleçon boxer anti-transpirant, bleu et jaune fluo, avec PHYTOFRESH écrit sur la ceinture. Son slogan : « Garde la fraîcheur, même dans le feu de l’action ». Il reste sec quand l’effort monte. Vendu à l’unité, 14,99 €.',
    priceCents: 1499,
    image: '/images/phytofresh.png',
    stripePaymentLink: '',
    promo: { label: 'BLACK FRIDAY', buy: 2, free: 1 },
  },
  {
    id: 'phytogame',
    name: 'Phytogame',
    shortDescription: 'Pas de lag, que des frags',
    description:
      'Phytogame est une tour PC gamer blanche et bleue, avec le logo PhytoShop. Son slogan : « Pas de lag, que des frags ». Le Black Friday offre une souris gamer : le prix de la tour ne change pas. 899,99 €.',
    priceCents: 89999,
    image: '/images/phytogame.jpg',
    stripePaymentLink: '',
    promo: { label: 'BLACK FRIDAY', giftName: 'Souris gamer' },
  },
];

export function findProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
