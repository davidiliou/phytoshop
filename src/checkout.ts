export interface CheckoutPlan {
  mode: 'stripe' | 'simulee';
  payable: { productId: string; name: string; url: string }[];
  missingLinkNames: string[];
}

const PLACEHOLDER = /votre_lien|placeholder|remplacez|todo/i;

/** Un lien est utilisable seulement s'il pointe vers un Payment Link Stripe. */
export function isConfiguredStripeLink(value: string | undefined): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed || PLACEHOLDER.test(trimmed)) return false;
  try {
    const url = new URL(trimmed);
    return url.protocol === 'https:' && url.hostname === 'buy.stripe.com';
  } catch {
    return false;
  }
}

export function planCheckout(
  lines: { productId: string; name: string; stripePaymentLink: string }[],
): CheckoutPlan {
  const payable: CheckoutPlan['payable'] = [];
  const missingLinkNames: string[] = [];
  for (const line of lines) {
    if (isConfiguredStripeLink(line.stripePaymentLink)) {
      payable.push({
        productId: line.productId,
        name: line.name,
        url: line.stripePaymentLink.trim(),
      });
    } else {
      missingLinkNames.push(line.name);
    }
  }
  return {
    mode: lines.length > 0 && missingLinkNames.length === 0 ? 'stripe' : 'simulee',
    payable,
    missingLinkNames,
  };
}

export function validateCustomer(name: string, email: string): { name?: string; email?: string } {
  const errors: { name?: string; email?: string } = {};
  if (name.trim().length < 2) {
    errors.name = 'Indiquez votre nom (2 caractères minimum).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Indiquez une adresse e-mail valide.';
  }
  return errors;
}

export function createOrderId(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let id = 'PS-';
  for (const byte of bytes) id += alphabet[byte % alphabet.length];
  return id;
}
