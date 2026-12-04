import type { Product } from '../types';

/**
 * Catalogue PhytoShop — le fichier à modifier en premier.
 *
 * - `priceCents` : prix en centimes (1450 = 14,50 €).
 * - `image` : fichier dans `public/` (ex. `/images/monstera.svg`).
 * - `stripePaymentLink` : laissez `''` pour la commande simulée,
 *   ou collez un Payment Link Stripe de test.
 */
export const products: Product[] = [
  {
    id: 'monstera',
    name: 'Monstera deliciosa',
    shortDescription: 'Grandes feuilles découpées, pour un coin lumineux sans soleil direct.',
    description:
      'La Monstera deliciosa est une plante d’intérieur généreuse. Ses feuilles se découpent avec le temps, quand elle reçoit assez de lumière. Arrosez lorsque le terreau sèche en surface, et tournez le pot de temps en temps pour garder une forme équilibrée. Hauteur livrée : environ 40 cm, pot de 17 cm.',
    priceCents: 2800,
    image: '/images/monstera.svg',
    stripePaymentLink: '',
  },
  {
    id: 'lavande',
    name: 'Lavande vraie',
    shortDescription: 'Touffe parfumée, heureuse au soleil sur un balcon.',
    description:
      'La lavande vraie (Lavandula angustifolia) aime le plein soleil et un sol qui draine bien. Laissez sécher entre deux arrosages. Une taille légère après la floraison garde la touffe compacte. Pot de 12 cm, idéale en rebord de fenêtre ou en jardinière.',
    priceCents: 1450,
    image: '/images/lavande.svg',
    stripePaymentLink: '',
  },
];

export function findProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
