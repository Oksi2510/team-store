export type Route = 'catalog' | 'favorites' | 'about';

const DEFAULT_ROUTE: Route = 'about';

export function parseRoute(hash: string): Route {
  const [path] = hash.replace(/^#\/?/, '').split('?');
  if (path === 'catalog') {
    return 'catalog';
  }

  if (path === 'favorites') {
    return 'favorites';
  }

  return DEFAULT_ROUTE;
}
