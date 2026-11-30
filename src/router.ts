export type Route = 'catalog' | 'favorites' | 'about';

const DEFAULT_ROUTE: Route = 'catalog';

export function parseRoute(hash: string): Route {
  const [path] = hash.replace(/^#\/?/, '').split('?');
  if (path === 'about') {
    return 'about';
  }

  if (path === 'favorites') {
    return 'favorites';
  }

  return DEFAULT_ROUTE;
}
