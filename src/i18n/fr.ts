import type { Messages } from './types';

export const fr: Messages = {
  nav: {
    skip: 'Aller au contenu',
    home: 'Accueil',
    cart: 'Panier',
    bestsellers: 'Meilleures ventes',
    codes: 'Codes de réduction',
    language: 'Langue',
  },
  footer: 'PhytoShop. Sans Payment Link Stripe, la commande reste simulée.',
  hero: {
    title: 'Le goût de la force',
    lede: (lollipop, shoes, briefs, tower) =>
      `Phytopower à ${lollipop}, Phytoboomer pour les grands-parents, les Phytovite à ${shoes}, Phytofresh à ${briefs}, et Phytogame à ${tower} : pas de lag, que des frags.`,
    cta: 'Voir le catalogue',
  },
  catalog: {
    title: 'Le catalogue',
    empty: 'Le catalogue est vide. Ajoutez un produit dans src/data/products.ts.',
  },
  filter: {
    title: 'Tranche de prix',
    min: 'Minimum (€)',
    max: 'Maximum (€)',
    reset: 'Réinitialiser',
    found: (count) => (count > 1 ? `${count} produits` : `${count} produit`),
    empty: 'Aucun produit dans cette tranche.',
  },
  card: { details: 'Voir la fiche', add: 'Ajouter' },
  product: {
    back: '← Retour au catalogue',
    quantity: 'Quantité',
    add: 'Ajouter au panier',
    missingTitle: 'Produit introuvable',
    missingBody: 'Cette fiche n’existe pas dans le catalogue.',
    payStripe: (name) => `Payer « ${name} » sur Stripe (mode test)`,
  },
  reviews: {
    title: 'Avis',
    summary: (score, count) => `${score} · ${count} avis`,
    stars: (rating) => `${rating} sur 5`,
    more: 'Voir plus d’avis',
    disclaimer: 'Avis fictifs de démonstration',
  },
  copy: {
    phytopowerShort: 'Sucette bleue. Le goût de la force : permet de reprendre de l’énergie.',
    phytopowerLong:
      'Phytopower est une sucette bleue, ronde, montée sur un bâton. Son slogan : « Le goût de la force ». On la garde pour une pause courte : son goût sucré permet de reprendre de l’énergie. Vendue à l’unité, 0,20 €.',
    phytoboomerShort: 'Un robot au boulot, des grands-parents au repos !',
    phytoboomerLong:
      'Phytoboomer a une allure humaine, un sourire large et aucune envie de râler. Il passe l’aspirateur, fait les courses et range la cuisine à la place des aînés. Son slogan : « Un robot au boulot, des grands-parents au repos ! ». Les grands-parents gardent le canapé, le thé et les histoires. Phytoboomer s’occupe du reste.',
    phytoviteShort: 'Phytovite va plus vite que l’ombre',
    phytoviteLong:
      'Les Phytovite sont des baskets blanches et bleues, légères, avec un éclair jaune fluo sur le côté et de grandes ailes bleues et blanches. Leur slogan : « Phytovite va plus vite que l’ombre ». On les lace, on pousse, et le sol n’a plus le temps de suivre.',
    altPhytopower:
      'Sucette bleue Phytopower dans son emballage, devant un lac de montagne et une cascade',
    altPhytoboomer:
      'Affiche Phytoboomer : robot humanoïde blanc et bleu qui aide une dame âgée, avec des scènes de déplacement, de repas et d’aide à la toilette',
    altPhytovite:
      'Paire de baskets Phytovite blanches et bleues, éclair jaune fluo sur le côté et grandes ailes bleues et blanches, sur fond gris clair',
    phytofreshShort: 'Garde la fraîcheur, même dans le feu de l’action',
    phytofreshLong:
      'Phytofresh est un caleçon boxer anti-transpirant, bleu et jaune fluo, avec PHYTOFRESH écrit sur la ceinture. Son slogan : « Garde la fraîcheur, même dans le feu de l’action ». Il reste sec quand l’effort monte. Vendu à l’unité.',
    altPhytofresh:
      'Caleçon boxer Phytofresh bleu et jaune fluo, PHYTOFRESH en jaune fluo sur la ceinture, sur fond blanc',
    phytogameShort: 'Pas de lag, que des frags',
    phytogameLong:
      'Phytogame est une tour PC gamer blanche et bleue, avec le logo PhytoShop. Son slogan : « Pas de lag, que des frags ». Le Black Friday offre une souris gamer : le prix de la tour ne change pas.',
    altPhytogame: 'Tour PC gamer Phytogame blanche et bleue, avec le logo PhytoShop, dans un bureau',
  },
  promo: {
    badge: 'BLACK FRIDAY',
    buyGet: (buy, free) => `${buy} achetées, ${free} offerte${free > 1 ? 's' : ''}`,
    buyGetItem: (buy, free) => `${buy} achetés, ${free} offert${free > 1 ? 's' : ''}`,
    percentGift: (percent) => `−${percent} % · un slip de vieux offert`,
    percentOnly: (percent) => `−${percent} %`,
    freeMouse: 'une souris gamer offerte',
    addOneFree: 'Ajoutez-en 1, elle est offerte.',
    addOneFreeItem: 'Ajoutez-en 1, il est offert.',
  },
  cart: {
    title: 'Votre panier',
    empty: 'Il est vide pour le moment.',
    continue: 'Continuer',
    checkout: 'Passer à la commande',
    total: 'Total',
    remove: 'Retirer',
    decrease: 'Diminuer la quantité',
    increase: 'Augmenter la quantité',
    perUnit: (price) => `${price} l’unité`,
    perUnitSale: (oldPrice, sale) => `${oldPrice} ${sale} l’unité`,
    percentDeal: (percent, amount) => `−${percent} % − ${amount}`,
    freeLollipop: (count, amount) =>
      count > 1 ? `${count} sucettes offertes − ${amount}` : `1 sucette offerte − ${amount}`,
    freeProduct: (count, name, amount) =>
      count > 1 ? `${count} ${name} offerts − ${amount}` : `1 ${name} offert − ${amount}`,
    gift: (count, amount) => `×${count} Slip de vieux offert — ${amount}`,
    giftMouse: (count, amount) =>
      count > 1
        ? `×${count} souris gamer offertes — ${amount}`
        : `×${count} souris gamer offerte — ${amount}`,
    codeTitle: 'Code promo',
    codeLabel: 'Code promo',
    apply: 'Appliquer',
    removeCode: 'Retirer le code',
    codeApplied: (code, percent) => `Code ${code} appliqué (−${percent} %).`,
    codeDiscount: (code, percent, amount) => `Code ${code} −${percent} % − ${amount}`,
    invalidCode: 'Ce code n’est pas valable.',
  },
  codes: {
    kicker: 'Noël',
    title: 'Codes de réduction',
    help: 'À saisir dans le panier. La réduction s’applique sur le total, après les offres Black Friday.',
    copy: 'Copier le code',
    toCart: 'Aller au panier',
  },
  checkout: {
    title: 'Commande',
    empty: 'Votre panier est vide.',
    summary: 'Récapitulatif',
    name: 'Nom',
    email: 'E-mail',
    stripeEach:
      'Chaque lien Stripe ouvre le paiement de cet article. La quantité du lien se règle dans le tableau de bord Stripe. La commande simulée, elle, reprend les quantités du panier.',
    missingLinks: (names) =>
      `Payment Link non configuré pour : ${names}. Aucun paiement n’est envoyé.`,
    confirmSimulated: 'Confirmer la commande simulée',
    saveSimulated: 'Enregistrer une commande simulée',
    payOnStripe: (name) => `Payer « ${name} » sur Stripe (mode test)`,
  },
  confirm: {
    kicker: 'Commande simulée',
    missingTitle: 'Confirmation',
    missingBody: 'Aucune commande simulée à afficher dans cet onglet.',
    thanks: (name) => `Merci ${name}`,
    body: (id, email) =>
      `Référence ${id}. Aucun paiement n’a été effectué : ceci est une confirmation de démonstration, envoyée à ${email} uniquement à l’écran.`,
    back: 'Retour à l’accueil',
  },
  notFound: {
    title: 'Page introuvable',
    body: 'Cette adresse ne correspond à aucune page de la boutique.',
  },
  errors: {
    name: 'Indiquez votre nom (2 caractères minimum).',
    email: 'Indiquez une adresse e-mail valide.',
  },
  flash: {
    copied: 'Code copié.',
    copyFail: 'Sélectionnez le code pour le copier.',
    codeRemoved: 'Code retiré.',
    codeApplied: (code) => `Code ${code} appliqué.`,
    added: (name) => `${name} est dans le panier.`,
    removed: (name) => `${name} n’est plus dans le panier.`,
  },
  titles: {
    cart: 'Panier — PhytoShop',
    codes: 'Codes de réduction — PhytoShop',
    bestsellers: 'Meilleures ventes — PhytoShop',
    checkout: 'Commande — PhytoShop',
    confirmation: 'Commande simulée — PhytoShop',
    notFound: 'Page introuvable — PhytoShop',
    missingProduct: 'Produit introuvable — PhytoShop',
  },
  image: { empty: 'Image à remplacer' },
};
