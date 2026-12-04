import type { Route } from './types';

function normalize(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1);
  return pathname || '/';
}

export function parseRoute(pathname: string): Route {
  const path = normalize(pathname);
  if (path === '/') return { name: 'home' };
  const product = path.match(/^\/produit\/([^/]+)$/);
  if (product) return { name: 'product', id: decodeURIComponent(product[1]) };
  if (path === '/panier') return { name: 'cart' };
  if (path === '/meilleures-ventes') return { name: 'bestsellers' };
  if (path === '/codes-reduction') return { name: 'codes' };
  if (path === '/commande') return { name: 'checkout' };
  if (path === '/commande/confirmation') return { name: 'confirmation' };
  return { name: 'not-found' };
}

export function productPath(id: string): string {
  return `/produit/${encodeURIComponent(id)}`;
}
