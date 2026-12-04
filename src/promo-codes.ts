/** Codes promo. Ajoutez une ligne ici pour en créer un autre. */
export interface PromoCode {
  code: string;
  /** 10 signifie −10 % sur le total, après les offres Black Friday. */
  percentOff: number;
}

export const promoCodes: PromoCode[] = [
  {
    code: 'Phytonoël10',
    percentOff: 10,
  },
];

/** Ignore la casse et les accents : Phytonoël10 et phytonoel10 sont le même code. */
export function normalizeCode(value: string): string {
  return value.trim().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

export function findPromoCode(codes: PromoCode[], value: string): PromoCode | null {
  const needle = normalizeCode(value);
  if (!needle) return null;
  return codes.find((code) => normalizeCode(code.code) === needle) ?? null;
}

/** Réduction en centimes, arrondie au centime le plus proche. */
export function codeDiscountCents(subtotalCents: number, percentOff: number): number {
  if (subtotalCents <= 0 || percentOff <= 0) return 0;
  return Math.round((subtotalCents * percentOff) / 100);
}

export function totalAfterCode(subtotalCents: number, code: PromoCode | null): number {
  if (!code) return subtotalCents;
  return subtotalCents - codeDiscountCents(subtotalCents, code.percentOff);
}
