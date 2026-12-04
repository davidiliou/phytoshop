export type Locale = 'fr' | 'en' | 'es' | 'zh';

export interface Messages {
  nav: {
    skip: string;
    home: string;
    cart: string;
    bestsellers: string;
    codes: string;
    language: string;
  };
  footer: string;
  hero: {
    title: string;
    lede: (lollipopPrice: string, shoePrice: string, briefsPrice: string, towerPrice: string) => string;
    cta: string;
  };
  catalog: { title: string; empty: string };
  filter: {
    title: string;
    min: string;
    max: string;
    reset: string;
    found: (count: number) => string;
    empty: string;
  };
  card: { details: string; add: string };
  product: {
    back: string;
    quantity: string;
    add: string;
    missingTitle: string;
    missingBody: string;
    payStripe: (name: string) => string;
  };
  reviews: {
    title: string;
    summary: (score: string, count: number) => string;
    stars: (rating: number) => string;
    more: string;
    disclaimer: string;
  };
  copy: {
    phytopowerShort: string;
    phytopowerLong: string;
    phytoboomerShort: string;
    phytoboomerLong: string;
    phytoviteShort: string;
    phytoviteLong: string;
    phytofreshShort: string;
    phytofreshLong: string;
    phytogameShort: string;
    phytogameLong: string;
    altPhytopower: string;
    altPhytoboomer: string;
    altPhytovite: string;
    altPhytofresh: string;
    altPhytogame: string;
  };
  promo: {
    badge: string;
    buyGet: (buy: number, free: number) => string;
    buyGetItem: (buy: number, free: number) => string;
    percentGift: (percent: number) => string;
    percentOnly: (percent: number) => string;
    freeMouse: string;
    addOneFree: string;
    addOneFreeItem: string;
  };
  cart: {
    title: string;
    empty: string;
    continue: string;
    checkout: string;
    total: string;
    remove: string;
    decrease: string;
    increase: string;
    perUnit: (price: string) => string;
    perUnitSale: (oldPrice: string, sale: string) => string;
    percentDeal: (percent: number, amount: string) => string;
    freeLollipop: (count: number, amount: string) => string;
    freeProduct: (count: number, name: string, amount: string) => string;
    gift: (count: number, amount: string) => string;
    giftMouse: (count: number, amount: string) => string;
    codeTitle: string;
    codeLabel: string;
    apply: string;
    removeCode: string;
    codeApplied: (code: string, percent: number) => string;
    codeDiscount: (code: string, percent: number, amount: string) => string;
    invalidCode: string;
  };
  codes: {
    kicker: string;
    title: string;
    help: string;
    copy: string;
    toCart: string;
  };
  checkout: {
    title: string;
    empty: string;
    summary: string;
    name: string;
    email: string;
    stripeEach: string;
    missingLinks: (names: string) => string;
    confirmSimulated: string;
    saveSimulated: string;
    payOnStripe: (name: string) => string;
  };
  confirm: {
    kicker: string;
    missingTitle: string;
    missingBody: string;
    thanks: (name: string) => string;
    body: (id: string, email: string) => string;
    back: string;
  };
  notFound: { title: string; body: string };
  errors: { name: string; email: string };
  flash: {
    copied: string;
    copyFail: string;
    codeRemoved: string;
    codeApplied: (code: string) => string;
    added: (name: string) => string;
    removed: (name: string) => string;
  };
  titles: {
    cart: string;
    codes: string;
    bestsellers: string;
    checkout: string;
    confirmation: string;
    notFound: string;
    missingProduct: string;
  };
  image: { empty: string };
}
