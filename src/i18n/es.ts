import type { Messages } from './types';

export const es: Messages = {
  nav: {
    skip: 'Ir al contenido',
    home: 'Inicio',
    cart: 'Cesta',
    bestsellers: 'Los más vendidos',
    codes: 'Códigos de descuento',
    language: 'Idioma',
  },
  footer: 'PhytoShop. Sin un Payment Link de Stripe, el pedido sigue siendo simulado.',
  hero: {
    title: 'El sabor de la fuerza',
    lede: (lollipop, shoes, briefs, tower) =>
      `Phytopower a ${lollipop}, Phytoboomer para los abuelos, las Phytovite a ${shoes}, Phytofresh a ${briefs}, y Phytogame a ${tower}: sin lag, solo frags.`,
    cta: 'Ver el catálogo',
  },
  catalog: {
    title: 'El catálogo',
    empty: 'El catálogo está vacío. Añada un producto en src/data/products.ts.',
  },
  filter: {
    title: 'Rango de precio',
    min: 'Mínimo (€)',
    max: 'Máximo (€)',
    reset: 'Restablecer',
    found: (count) => (count === 1 ? '1 producto' : `${count} productos`),
    empty: 'Ningún producto en este rango.',
  },
  card: { details: 'Ver la ficha', add: 'Añadir' },
  product: {
    back: '← Volver al catálogo',
    quantity: 'Cantidad',
    add: 'Añadir a la cesta',
    missingTitle: 'Producto no encontrado',
    missingBody: 'Esta ficha no está en el catálogo.',
    payStripe: (name) => `Pagar «${name}» en Stripe (modo prueba)`,
  },
  reviews: {
    title: 'Opiniones',
    summary: (score, count) => `${score} · ${count} ${count > 1 ? 'opiniones' : 'opinión'}`,
    stars: (rating) => `${rating} de 5`,
    more: 'Ver más opiniones',
    disclaimer: 'Opiniones ficticias de demostración',
  },
  copy: {
    phytopowerShort: 'Piruleta azul. El sabor de la fuerza: ayuda a recuperar la energía.',
    phytopowerLong:
      'Phytopower es una piruleta azul y redonda, con palo. Su lema: «El sabor de la fuerza». Se guarda para una pausa corta: el sabor dulce ayuda a recuperar la energía. Se vende por unidades.',
    phytoboomerShort: '¡Un robot a trabajar, los abuelos a descansar!',
    phytoboomerLong:
      'Phytoboomer tiene pinta humana, una sonrisa ancha y ninguna gana de quejarse. Pasa la aspiradora, hace la compra y ordena la cocina en lugar de las personas mayores. Su lema: «¡Un robot a trabajar, los abuelos a descansar!». Los abuelos se quedan el sofá, el té y las historias. Phytoboomer se ocupa del resto.',
    phytoviteShort: 'Phytovite corre más rápido que su sombra',
    phytoviteLong:
      'Las Phytovite son unas zapatillas ligeras, blancas y azules, con un rayo amarillo flúor en el lateral y grandes alas azules y blancas. Su lema: «Phytovite corre más rápido que su sombra». Se atan, se empuja, y el suelo ya no da abasto.',
    altPhytopower:
      'Piruleta azul Phytopower en su envoltorio, ante un lago de montaña y una cascada',
    altPhytoboomer:
      'Cartel de Phytoboomer: robot humanoide blanco y azul que ayuda a una señora mayor, con escenas de paseo, comida y aseo',
    altPhytovite:
      'Par de zapatillas Phytovite blancas y azules, con un rayo amarillo flúor en el lateral y grandes alas azules y blancas, sobre fondo gris claro',
    phytofreshShort: 'Guarda la frescura, incluso en el fragor de la acción',
    phytofreshLong:
      'Phytofresh es un bóxer antitranspirante, azul y amarillo flúor, con PHYTOFRESH escrito en la cintura. Su lema: «Guarda la frescura, incluso en el fragor de la acción». Sigue seco cuando el esfuerzo sube. Se vende por unidades.',
    altPhytofresh:
      'Bóxer Phytofresh azul y amarillo flúor, con PHYTOFRESH en amarillo flúor en la cintura, sobre fondo blanco',
    phytogameShort: 'Sin lag, solo frags',
    phytogameLong:
      'Phytogame es una torre de PC gamer blanca y azul, con el logo PhytoShop. Su lema: «Sin lag, solo frags». El Black Friday incluye un ratón gamer de regalo. El precio de la torre no cambia.',
    altPhytogame: 'Torre de PC gamer Phytogame blanca y azul, con el logo PhytoShop, en un escritorio',
  },
  promo: {
    badge: 'BLACK FRIDAY',
    buyGet: (buy, free) => `${buy} compradas, ${free} de regalo`,
    buyGetItem: (buy, free) => `${buy} comprados, ${free} de regalo`,
    percentGift: (percent) => `−${percent} % · unos calzoncillos de abuelo de regalo`,
    percentOnly: (percent) => `−${percent} %`,
    freeMouse: 'un ratón gamer de regalo',
    addOneFree: 'Añada 1 más, va de regalo.',
    addOneFreeItem: 'Añada 1 más, va de regalo.',
  },
  cart: {
    title: 'Su cesta',
    empty: 'Está vacía por ahora.',
    continue: 'Seguir',
    checkout: 'Ir a pagar',
    total: 'Total',
    remove: 'Quitar',
    decrease: 'Reducir la cantidad',
    increase: 'Aumentar la cantidad',
    perUnit: (price) => `${price} la unidad`,
    perUnitSale: (oldPrice, sale) => `${oldPrice} ${sale} la unidad`,
    percentDeal: (percent, amount) => `−${percent} % − ${amount}`,
    freeLollipop: (count, amount) =>
      count > 1 ? `${count} piruletas de regalo − ${amount}` : `1 piruleta de regalo − ${amount}`,
    freeProduct: (count, name, amount) =>
      count > 1 ? `${count} ${name} de regalo − ${amount}` : `1 ${name} de regalo − ${amount}`,
    gift: (count, amount) => `×${count} Calzoncillos de abuelo de regalo — ${amount}`,
    giftMouse: (count, amount) =>
      count > 1
        ? `×${count} ratones gamer de regalo — ${amount}`
        : `×${count} ratón gamer de regalo — ${amount}`,
    codeTitle: 'Código promocional',
    codeLabel: 'Código promocional',
    apply: 'Aplicar',
    removeCode: 'Quitar el código',
    codeApplied: (code, percent) => `Código ${code} aplicado (−${percent} %).`,
    codeDiscount: (code, percent, amount) => `Código ${code} −${percent} % − ${amount}`,
    invalidCode: 'Este código no es válido.',
  },
  codes: {
    kicker: 'Navidad',
    title: 'Códigos de descuento',
    help: 'Introdúzcalo en la cesta. El descuento se aplica al total, después de las ofertas de Black Friday.',
    copy: 'Copiar el código',
    toCart: 'Ir a la cesta',
  },
  checkout: {
    title: 'Pedido',
    empty: 'Su cesta está vacía.',
    summary: 'Resumen',
    name: 'Nombre',
    email: 'Correo electrónico',
    stripeEach:
      'Cada enlace de Stripe paga ese artículo. La cantidad ajustable se configura en el panel de Stripe. El pedido simulado usa las cantidades de la cesta.',
    missingLinks: (names) => `Payment Link no configurado para: ${names}. No se envía ningún pago.`,
    confirmSimulated: 'Confirmar el pedido simulado',
    saveSimulated: 'Registrar un pedido simulado',
    payOnStripe: (name) => `Pagar «${name}» en Stripe (modo prueba)`,
  },
  confirm: {
    kicker: 'Pedido simulado',
    missingTitle: 'Confirmación',
    missingBody: 'No hay ningún pedido simulado en esta pestaña.',
    thanks: (name) => `Gracias ${name}`,
    body: (id, email) =>
      `Referencia ${id}. No se ha cobrado nada: es una confirmación de demostración, solo en pantalla para ${email}.`,
    back: 'Volver al inicio',
  },
  notFound: {
    title: 'Página no encontrada',
    body: 'Esta dirección no corresponde a ninguna página de la tienda.',
  },
  errors: {
    name: 'Indique su nombre (2 caracteres como mínimo).',
    email: 'Indique un correo electrónico válido.',
  },
  flash: {
    copied: 'Código copiado.',
    copyFail: 'Seleccione el código para copiarlo.',
    codeRemoved: 'Código quitado.',
    codeApplied: (code) => `Código ${code} aplicado.`,
    added: (name) => `${name} está en la cesta.`,
    removed: (name) => `${name} ya no está en la cesta.`,
  },
  titles: {
    cart: 'Cesta — PhytoShop',
    codes: 'Códigos de descuento — PhytoShop',
    bestsellers: 'Los más vendidos — PhytoShop',
    checkout: 'Pedido — PhytoShop',
    confirmation: 'Pedido simulado — PhytoShop',
    notFound: 'Página no encontrada — PhytoShop',
    missingProduct: 'Producto no encontrado — PhytoShop',
  },
  image: { empty: 'Imagen por sustituir' },
};
