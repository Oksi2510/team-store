import createMemeCard, { type MemeCardData, type MemeCardOptions } from '../meme-card/meme-card';

export type MemeCardOptionsFactory = (meme: MemeCardData) => MemeCardOptions;

export default function renderMemeList(
  container: HTMLElement,
  memes: MemeCardData[],
  getCardOptions?: MemeCardOptionsFactory
): void {
  container.replaceChildren(...memes.map((meme) => createMemeCard(meme, getCardOptions?.(meme))));
}
