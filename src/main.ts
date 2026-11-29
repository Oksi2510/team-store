import './style.css';
import createHeader from './components/header/header';
import createCatalog from './components/catalog/catalog';
import createFavoritesPage from './pages/favorites-page';
import { parseRoute } from './router';

const header = document.querySelector<HTMLDivElement>('#head');
const app = document.querySelector<HTMLDivElement>('#app');
const footer = document.querySelector<HTMLDivElement>('#footer');

if (!header) {
  throw new Error('Header root not found');
}
if (!app) {
  throw new Error('App root not found');
}
if (!footer) {
  throw new Error('Footer root not found');
}

const renderRoute = (): void => {
  app.replaceChildren();

  if (parseRoute(window.location.hash) === 'favorites') {
    app.append(createFavoritesPage());

    return;
  }

  app.append(createCatalog().element);
};

window.addEventListener('hashchange', renderRoute);

header.append(createHeader());
renderRoute();
