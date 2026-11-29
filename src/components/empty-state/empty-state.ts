import ElementHtml from '../../utility/element-html';
import './empty-state.css';

export interface EmptyStateOptions {
  title: string;
  text?: string;
}

export default function createEmptyState({ title, text }: EmptyStateOptions): HTMLElement {
  const emptyState = new ElementHtml('div', 'empty-state');
  emptyState.getHtmlElement().setAttribute('role', 'status');

  const titleElement = new ElementHtml('p', 'empty-state__title', title);

  emptyState.appendChildNode(titleElement);

  if (text) {
    const textElement = new ElementHtml('p', 'empty-state__text', text);
    emptyState.appendChildNode(textElement);
  }

  return emptyState.getHtmlElement();
}
