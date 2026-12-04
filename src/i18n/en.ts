import type { Messages } from './types';

export const en: Messages = {
  nav: {
    skip: 'Skip to content',
    home: 'Home',
    cart: 'Cart',
    codes: 'Discount codes',
    language: 'Language',
  },
  footer: 'PhytoShop. Without a Stripe Payment Link, checkout stays simulated.',
  hero: {
    title: 'The taste of strength',
    lede: (lollipop, shoes) =>
      `Phytopower at ${lollipop}, Phytoboomer for grandparents, and Phytovite at ${shoes}: they run faster than their shadow.`,
    cta: 'See the catalogue',
  },
  catalog: {
    title: 'The catalogue',
    empty: 'The catalogue is empty. Add a product in src/data/products.ts.',
  },
  card: { details: 'View details', add: 'Add' },
  product: {
    back: '← Back to the catalogue',
    quantity: 'Quantity',
    add: 'Add to cart',
    missingTitle: 'Product not found',
    missingBody: 'This product is not in the catalogue.',
    payStripe: (name) => `Pay for “${name}” on Stripe (test mode)`,
  },
  copy: {
    phytopowerShort: 'Blue lollipop. The taste of strength: it helps you get your energy back.',
    phytopowerLong:
      'Phytopower is a round blue lollipop on a stick. Its slogan: “The taste of strength.” Keep it for a short break: the sweet taste helps you get your energy back. Sold individually.',
    phytoboomerShort: 'A robot at work, grandparents at rest!',
    phytoboomerLong:
      'Phytoboomer looks human, smiles wide, and never feels like complaining. It vacuums, does the shopping, and tidies the kitchen instead of older people. Its slogan: “A robot at work, grandparents at rest!” Grandparents keep the sofa, the tea, and the stories. Phytoboomer handles the rest.',
    phytoviteShort: 'Phytovite runs faster than its shadow',
    phytoviteLong:
      'Phytovite are light white and blue sneakers, with a neon yellow lightning bolt on the side and large blue and white wings. Their slogan: “Phytovite runs faster than its shadow.” Lace them up, push off, and the ground cannot keep up.',
    altPhytopower:
      'Blue Phytopower lollipop in its wrapper, in front of a mountain lake and a waterfall',
    altPhytoboomer:
      'Phytoboomer poster: a white and blue humanoid robot helping an elderly woman, with scenes of walking, cooking, and bathroom help',
    altPhytovite:
      'Pair of white and blue Phytovite sneakers with a neon yellow lightning bolt on the side and large blue and white wings, on a light gray background',
  },
  promo: {
    badge: 'BLACK FRIDAY',
    buyGet: (buy, free) => `Buy ${buy}, get ${free} free`,
    percentGift: (percent) => `−${percent}% · a pair of grandpa underwear free`,
    percentOnly: (percent) => `−${percent}%`,
    addOneFree: 'Add 1 more, it’s free.',
  },
  cart: {
    title: 'Your cart',
    empty: 'It is empty for now.',
    continue: 'Continue',
    checkout: 'Go to checkout',
    total: 'Total',
    remove: 'Remove',
    decrease: 'Decrease quantity',
    increase: 'Increase quantity',
    perUnit: (price) => `${price} each`,
    perUnitSale: (oldPrice, sale) => `${oldPrice} ${sale} each`,
    percentDeal: (percent, amount) => `−${percent}% − ${amount}`,
    freeLollipop: (count, amount) =>
      count > 1 ? `${count} free lollipops − ${amount}` : `1 free lollipop − ${amount}`,
    gift: (count, amount) => `×${count} Grandpa underwear free — ${amount}`,
    codeTitle: 'Promo code',
    codeLabel: 'Promo code',
    apply: 'Apply',
    removeCode: 'Remove code',
    codeApplied: (code, percent) => `Code ${code} applied (−${percent}%).`,
    codeDiscount: (code, percent, amount) => `Code ${code} −${percent}% − ${amount}`,
    invalidCode: 'This code is not valid.',
  },
  codes: {
    kicker: 'Christmas',
    title: 'Discount codes',
    help: 'Enter it in the cart. The discount applies to the total, after the Black Friday offers.',
    copy: 'Copy the code',
    toCart: 'Go to cart',
  },
  checkout: {
    title: 'Checkout',
    empty: 'Your cart is empty.',
    summary: 'Summary',
    name: 'Name',
    email: 'Email',
    stripeEach:
      'Each Stripe link pays for that item. Adjustable quantity is set in the Stripe dashboard. The simulated order uses the quantities in the cart.',
    missingLinks: (names) => `No Payment Link set for: ${names}. No payment is sent.`,
    confirmSimulated: 'Confirm the simulated order',
    saveSimulated: 'Save a simulated order',
    payOnStripe: (name) => `Pay for “${name}” on Stripe (test mode)`,
  },
  confirm: {
    kicker: 'Simulated order',
    missingTitle: 'Confirmation',
    missingBody: 'No simulated order to show in this tab.',
    thanks: (name) => `Thank you ${name}`,
    body: (id, email) =>
      `Reference ${id}. No payment was taken: this is a demo confirmation, shown on screen for ${email} only.`,
    back: 'Back to home',
  },
  notFound: { title: 'Page not found', body: 'This address does not match any page in the shop.' },
  errors: {
    name: 'Enter your name (at least 2 characters).',
    email: 'Enter a valid email address.',
  },
  flash: {
    copied: 'Code copied.',
    copyFail: 'Select the code to copy it.',
    codeRemoved: 'Code removed.',
    codeApplied: (code) => `Code ${code} applied.`,
    added: (name) => `${name} is in the cart.`,
    removed: (name) => `${name} is no longer in the cart.`,
  },
  titles: {
    cart: 'Cart — PhytoShop',
    codes: 'Discount codes — PhytoShop',
    checkout: 'Checkout — PhytoShop',
    confirmation: 'Simulated order — PhytoShop',
    notFound: 'Page not found — PhytoShop',
    missingProduct: 'Product not found — PhytoShop',
  },
  image: { empty: 'Image to replace' },
};
