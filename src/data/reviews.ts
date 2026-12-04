import type { Locale } from '../i18n';

/** Un avis. Les prénoms restent tels quels. Les textes existent en quatre langues. */
export interface Review {
  productId: string;
  author: string;
  /** 4 ou 5. */
  rating: 4 | 5;
  /** AAAA-MM-JJ */
  date: string;
  text: Record<Locale, string>;
}

/**
 * Avis de démonstration. Pour en ajouter un, copiez un bloc
 * et changez le produit, l’auteur, la note, la date et les quatre textes.
 */
export const reviews: Review[] = [
  {
    productId: 'phytopower',
    author: 'Léa M.',
    rating: 5,
    date: '2026-12-02',
    text: {
      fr: 'Une sucette, et me voilà repartie. Le goût de la force, sans le discours.',
      en: 'One lollipop and I was off again. The taste of strength, without the speech.',
      es: 'Una piruleta y ya estaba en marcha. El sabor de la fuerza, sin el discurso.',
      zh: '一支棒棒糖，我又出发了。力量的味道，不用演讲。',
    },
  },
  {
    productId: 'phytopower',
    author: 'Hugo P.',
    rating: 5,
    date: '2026-11-22',
    text: {
      fr: 'J’en garde une dans le tiroir. Trente secondes, et l’énergie revient. Presque suspect.',
      en: 'I keep one in the drawer. Thirty seconds, and the energy is back. Almost suspicious.',
      es: 'Guardo una en el cajón. Treinta segundos, y vuelve la energía. Casi sospechoso.',
      zh: '抽屉里留着一支。三十秒，精力就回来了。几乎可疑。',
    },
  },
  {
    productId: 'phytopower',
    author: 'Inès R.',
    rating: 4,
    date: '2026-11-12',
    text: {
      fr: 'Bleue, ronde, efficace. J’ai repris l’escalier. L’ascenseur est vexé.',
      en: 'Blue, round, effective. I took the stairs again. The lift is offended.',
      es: 'Azul, redonda, eficaz. Volví a la escalera. El ascensor está ofendido.',
      zh: '蓝色，圆圆的，管用。我又去爬楼梯了。电梯有点不高兴。',
    },
  },
  {
    productId: 'phytopower',
    author: 'Marc T.',
    rating: 5,
    date: '2026-11-03',
    text: {
      fr: 'Le goût de la force à 0,20 €. Mon café à 4 € a demandé un rendez-vous.',
      en: 'The taste of strength for €0.20. My €4 coffee asked for a meeting.',
      es: 'El sabor de la fuerza a 0,20 €. Mi café de 4 € pidió una reunión.',
      zh: '0,20 欧元的力量味道。我那杯 4 欧元的咖啡要求先开会。',
    },
  },
  {
    productId: 'phytoboomer',
    author: 'Chantal B.',
    rating: 5,
    date: '2026-12-01',
    text: {
      fr: 'Il passe l’aspirateur, je garde le canapé. Le slogan ne ment pas.',
      en: 'It vacuums, I keep the sofa. The slogan is not lying.',
      es: 'Pasa la aspiradora, yo me quedo el sofá. El lema no miente.',
      zh: '它吸尘，我留着沙发。口号没有骗人。',
    },
  },
  {
    productId: 'phytoboomer',
    author: 'André V.',
    rating: 5,
    date: '2026-11-20',
    text: {
      fr: 'Je lui ai confié les courses. Il est revenu avec le thé, sans râler. Mes genoux applaudissent.',
      en: 'I sent it shopping. It came back with the tea, and no complaints. My knees applaud.',
      es: 'Le encargué la compra. Volvió con el té, sin quejarse. Mis rodillas aplauden.',
      zh: '我让它去买菜。它带着茶回来，一句抱怨都没有。我的膝盖在鼓掌。',
    },
  },
  {
    productId: 'phytoboomer',
    author: 'Simone L.',
    rating: 4,
    date: '2026-11-09',
    text: {
      fr: 'Un robot au boulot, moi au repos. J’ai même fini mon histoire.',
      en: 'A robot at work, me at rest. I even finished my story.',
      es: 'Un robot a trabajar, yo a descansar. Hasta terminé mi historia.',
      zh: '机器人干活，我休息。故事我也讲完了。',
    },
  },
  {
    productId: 'phytoboomer',
    author: 'Paul K.',
    rating: 5,
    date: '2026-11-27',
    text: {
      fr: 'Il range la cuisine plus vite que moi, et il sourit encore. Insolent, mais utile.',
      en: 'It tidies the kitchen faster than I do, and it is still smiling. Rude, but useful.',
      es: 'Ordena la cocina más rápido que yo, y sigue sonriendo. Insolente, pero útil.',
      zh: '它收拾厨房比我快，还一直笑。有点放肆，但很有用。',
    },
  },
  {
    productId: 'phytovite',
    author: 'Nina S.',
    rating: 5,
    date: '2026-12-03',
    text: {
      fr: 'Je suis partie. Mon ombre a rendu les armes au deuxième virage.',
      en: 'I set off. My shadow gave up at the second bend.',
      es: 'Salí. Mi sombra se rindió en la segunda curva.',
      zh: '我出发了。影子在第二个弯道就投降了。',
    },
  },
  {
    productId: 'phytovite',
    author: 'Karim A.',
    rating: 5,
    date: '2026-11-25',
    text: {
      fr: 'On lace, on pousse, le sol n’a plus le temps. L’ombre non plus.',
      en: 'Lace them, push off, and the ground cannot keep up. Neither can the shadow.',
      es: 'Se atan, se empuja, y el suelo ya no da abasto. La sombra tampoco.',
      zh: '系上鞋带，一蹬，地面追不上。影子也追不上。',
    },
  },
  {
    productId: 'phytovite',
    author: 'Elsa G.',
    rating: 4,
    date: '2026-11-14',
    text: {
      fr: 'Les ailes sont sérieuses. J’ai raté mon bus, puis je l’ai rattrapé.',
      en: 'The wings mean business. I missed my bus, then I caught it.',
      es: 'Las alas van en serio. Perdí el autobús y luego lo alcancé.',
      zh: '翅膀是认真的。我错过了公交，然后又追上了。',
    },
  },
  {
    productId: 'phytovite',
    author: 'Jonas F.',
    rating: 5,
    date: '2026-11-06',
    text: {
      fr: 'Plus vite que l’ombre, comme promis. L’ombre n’a pas demandé de remboursement.',
      en: 'Faster than its shadow, as promised. The shadow did not ask for a refund.',
      es: 'Más rápido que su sombra, como prometido. La sombra no pidió reembolso.',
      zh: '跑得比影子还快，说到做到。影子没有要求退款。',
    },
  },
  {
    productId: 'phytofresh',
    author: 'Tom C.',
    rating: 5,
    date: '2026-12-02',
    text: {
      fr: 'Match serré, caleçon sec. La fraîcheur est restée dans le feu de l’action.',
      en: 'A tight match, a dry brief. The freshness stayed in the heat of the action.',
      es: 'Partido reñido, bóxer seco. La frescura aguantó en el fragor de la acción.',
      zh: '比赛很激烈，内裤是干的。清爽留在了最激烈的时刻。',
    },
  },
  {
    productId: 'phytofresh',
    author: 'Sarah N.',
    rating: 4,
    date: '2026-11-21',
    text: {
      fr: 'J’ai couru, dansé, recommencé. Phytofresh n’a pas négocié.',
      en: 'I ran, I danced, I did it again. Phytofresh did not negotiate.',
      es: 'Corrí, bailé, repetí. Phytofresh no negoció.',
      zh: '我跑了，跳了，又来了一遍。Phytofresh 没有讨价还价。',
    },
  },
  {
    productId: 'phytofresh',
    author: 'Yanis H.',
    rating: 5,
    date: '2026-11-11',
    text: {
      fr: 'Deux achetés, un offert, et aucun drame. La fraîcheur tient jusqu’au troisième set.',
      en: 'Two bought, one free, and no drama. The freshness lasts to the third set.',
      es: 'Dos comprados, uno de regalo, y ningún drama. La frescura llega al tercer set.',
      zh: '买二赠一，毫无戏剧性。清爽一直撑到第三盘。',
    },
  },
  {
    productId: 'phytofresh',
    author: 'Lina O.',
    rating: 5,
    date: '2026-11-29',
    text: {
      fr: 'Le jaune fluo se voit. La fraîcheur aussi. Le slogan tient parole.',
      en: 'The neon yellow shows. So does the freshness. The slogan keeps its word.',
      es: 'El amarillo flúor se ve. La frescura también. El lema cumple.',
      zh: '荧光黄看得见。清爽也看得见。口号说到做到。',
    },
  },
  {
    productId: 'phytogame',
    author: 'Malik D.',
    rating: 5,
    date: '2026-12-03',
    text: {
      fr: 'Pas de lag, que des frags. La souris offerte a signé le dernier.',
      en: 'No lag, only frags. The free mouse signed the last one.',
      es: 'Sin lag, solo frags. El ratón de regalo firmó el último.',
      zh: '没有延迟，只有击杀。赠送的鼠标拿下了最后一个人头。',
    },
  },
  {
    productId: 'phytogame',
    author: 'Clara J.',
    rating: 5,
    date: '2026-11-26',
    text: {
      fr: 'Tour blanche et bleue, logo bien en vue. Le jeu n’a pas eu le temps de ramer.',
      en: 'White and blue tower, logo in plain sight. The game never had time to stutter.',
      es: 'Torre blanca y azul, logo bien visible. El juego no tuvo tiempo de ir a tirones.',
      zh: '白蓝机箱，标志很显眼。游戏根本来不及卡顿。',
    },
  },
  {
    productId: 'phytogame',
    author: 'Enzo V.',
    rating: 4,
    date: '2026-11-16',
    text: {
      fr: '899,99 €, et la souris gamer est dans le carton. Le prix n’a pas bougé. Moi, si.',
      en: '€899.99, and the gaming mouse is in the box. The price did not move. I did.',
      es: '899,99 €, y el ratón gamer va en la caja. El precio no se movió. Yo sí.',
      zh: '899,99 欧元，游戏鼠标就在箱子里。价格没变。我变了。',
    },
  },
  {
    productId: 'phytogame',
    author: 'Amina K.',
    rating: 5,
    date: '2026-11-08',
    text: {
      fr: 'J’ai lancé une partie. Le lag est resté dehors. Les frags, non.',
      en: 'I started a match. The lag stayed outside. The frags did not.',
      es: 'Empecé una partida. El lag se quedó fuera. Los frags, no.',
      zh: '我开了一局。延迟留在门外。击杀没有。',
    },
  },
];

export function reviewsFor(productId: string): Review[] {
  return reviews.filter((review) => review.productId === productId);
}

/** Note moyenne arrondie au dixième. `null` s’il n’y a pas d’avis. */
export function averageRating(productId: string): number | null {
  const list = reviewsFor(productId);
  if (list.length === 0) return null;
  const sum = list.reduce((total, review) => total + review.rating, 0);
  return Math.round((sum / list.length) * 10) / 10;
}
