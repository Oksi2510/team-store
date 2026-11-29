import ElementHtml from '../utility/element-html';
import './favorites-page.css';
import memes from '../data/memes.json';
import createMemeCard from '../components/meme-card/meme-card';
import createEmptyState from '../components/empty-state/empty-state';
import { loadFavorites, toggleFavoriteInStorage } from '../services/favorites';

export default function createFavoritesPage(): HTMLElement {
  const page = new ElementHtml('section', 'favorites-page');

  const header = new ElementHtml('header', 'favorites-page__header');
  const title = new ElementHtml('h1', 'favorites-page__title', 'Избранное');
  const subtitle = new ElementHtml(
    'p',
    'favorites-page__subtitle',
    'Мемы, которые вы сохранили. Нажмите на сердечко, чтобы убрать мем из списка'
  );

  const content = new ElementHtml('div', 'favorites-page__content');

  const renderFavorites = (): void => {
    const favoriteIds = loadFavorites(localStorage);
    const favoriteMemes = memes.filter((meme) => favoriteIds.includes(meme.id));

    if (favoriteMemes.length === 0) {
      content.getHtmlElement().replaceChildren(
        createEmptyState({
          title: 'В избранном пока пусто',
          text: 'Нажмите на сердечко на карточке мема в каталоге — он появится здесь.',
        })
      );

      return;
    }

    const list = new ElementHtml('div', 'favorites-page__list');

    const cards = favoriteMemes.map((meme) =>
      createMemeCard(meme, {
        isFavorite: true,
        onToggleFavorite: (id) => {
          toggleFavoriteInStorage(localStorage, id);
          renderFavorites();
        },
      })
    );

    list.getHtmlElement().replaceChildren(...cards);
    content.getHtmlElement().replaceChildren(list.getHtmlElement());
  };

  header.appendChildNode(title);
  header.appendChildNode(subtitle);

  page.appendChildNode(header);
  page.appendChildNode(content);

  renderFavorites();

  return page.getHtmlElement();
}
