import ElementHtml from '../../utility/element-html';
import './about.css';

interface Developer {
  name: string;
  github: string;
  photo: string;
  favoriteMeme: string;
  bio: string[];
  contribution: string;
}

const developers: Developer[] = [
  {
    name: 'Кирилл',
    github: 'adamksX3',
    photo: `${import.meta.env.BASE_URL}images/developers/kirill.jpg`,
    favoriteMeme: 'Ёбаный рот этого казино',
    bio: [
      'Мне 23 года, живу в Минске. Сейчас активно изучаю программирование, потому что получаю моральное и физическое удовольствие от процесса: узнавать что-то новое и сразу видеть результат применения полученных навыков.',
      'Изучаю этот стек чуть больше полугода. Впервые попробовал писать код в 2024 году, начав с Python. После этого надолго откладывал попытки учиться, считая, что не смогу выдержать конкуренцию и в целом не найду мотивации довести обучение до конца.',
      'В итоге со временем у меня появилось ещё больше желания узнавать новые возможности, развиваться в этой сфере и совмещать программирование с основной работой. Сейчас это своего рода способ расслабиться после трудовых будней.',
      'В ближайшем будущем хочу дорасти до уровня, на котором смогу монетизировать свои навыки, а заодно получить ещё больше разноплановых впечатлений.',
    ],
    contribution: 'Базовые стили и темы, поиск и фильтрация, избранное, хеш-роутинг, страница избранного и деплой.',
  },
  {
    name: 'Оксана',
    github: 'Oksi2510',
    photo: `${import.meta.env.BASE_URL}images/developers/oksana.jpg`,
    favoriteMeme: 'Я в ахуе, давайте (мальчик с Баунти)',
    bio: [
      'Мне 26 лет, живу в Таиланде. Уже полтора года изучаю фронтенд-разработку: начинала самостоятельно, а потом нашла RS School.',
      'Мне нравится кодить, но не нравится читать скучную документацию. Мне ближе подход, при котором знания закрепляются на практике :)',
      'В ближайшем будущем планирую серьёзно подтянуть английский, чтобы активнее откликаться на зарубежные вакансии. В перспективе хочу получить оффер в Австралии с возможностью релокации))0)',
    ],
    contribution: 'Каркас проекта, типы и данные мемов, ElementHtml, шапка, карточка мема, каталог и контроллер.',
  },
];

function createDeveloperCard(developer: Developer): HTMLElement {
  const card = new ElementHtml('article', 'about-developer');

  const photoContainer = new ElementHtml('div', 'about-developer__photo-container');
  const photo = new ElementHtml('img', 'about-developer__photo');

  photo.getHtmlElement().src = developer.photo;
  photo.getHtmlElement().alt = `Фотография: ${developer.name}`;
  photo.getHtmlElement().loading = 'lazy';

  photoContainer.appendChildNode(photo);

  const info = new ElementHtml('div', 'about-developer__info');

  const name = new ElementHtml('h2', 'about-developer__name', developer.name);
  const github = new ElementHtml('a', 'about-developer__github', `@${developer.github}`);

  github.getHtmlElement().href = `https://github.com/${developer.github}`;
  github.getHtmlElement().target = '_blank';
  github.getHtmlElement().rel = 'noopener noreferrer';

  const bioTitle = new ElementHtml('h3', 'about-developer__subtitle', 'О себе');
  const bio = new ElementHtml('div', 'about-developer__bio');

  developer.bio.forEach((paragraph) => {
    bio.appendChildNode(new ElementHtml('p', 'about-developer__paragraph', paragraph));
  });

  const favoriteMeme = new ElementHtml('p', 'about-developer__favorite-meme', `Любимый мем: ${developer.favoriteMeme}`);

  bio.appendChildNode(favoriteMeme);

  const contributionTitle = new ElementHtml('h3', 'about-developer__subtitle', 'Вклад в проект');
  const contribution = new ElementHtml('p', 'about-developer__contribution', developer.contribution);

  info.appendChildNode(name);
  info.appendChildNode(github);
  info.appendChildNode(bioTitle);
  info.appendChildNode(bio);
  info.appendChildNode(contributionTitle);
  info.appendChildNode(contribution);

  card.appendChildNode(photoContainer);
  card.appendChildNode(info);

  return card.getHtmlElement();
}

function createProjectSection(): HTMLElement {
  const section = new ElementHtml('section', 'about-project');

  const title = new ElementHtml('h2', 'about-section__title', 'О проекте');
  const description = new ElementHtml(
    'p',
    'about-project__description',
    'Memopedia — каталог мемов, созданный в рамках командного проекта RS School. Здесь собраны популярные мемы с описаниями, годами появления и тегами. Проект помогает находить подходящий мем для любой жизненной ситуации.'
  );

  const featuresTitle = new ElementHtml('h3', 'about-project__subtitle', 'Возможности проекта');
  const features = [
    'Каталог из 87 мемов с изображениями, названиями, годами и тегами.',
    'Поиск по названию с задержкой ввода (debounce).',
    'Фильтрация мемов по тегам.',
    'Добавление мемов в избранное и сохранение выбора между перезагрузками.',
    'Светлая и тёмная темы с сохранением настроек.',
    'Навигация между страницами с помощью hash-роутинга.',
    'Отдельная страница избранного с пустым состоянием.',
  ];

  const featuresList = new ElementHtml('ul', 'about-project__features');

  features.forEach((feature) => {
    featuresList.appendChildNode(new ElementHtml('li', undefined, feature));
  });

  section.appendChildNode(title);
  section.appendChildNode(description);
  section.appendChildNode(featuresTitle);
  section.appendChildNode(featuresList);

  return section.getHtmlElement();
}

function createTechStackSection(): HTMLElement {
  const section = new ElementHtml('section', 'about-stack');

  const title = new ElementHtml('h2', 'about-section__title', 'Технологии');

  const technologies: [string, string][] = [
    ['Язык', 'TypeScript'],
    ['Сборка', 'Vite'],
    ['Тестирование', 'Vitest, jsdom'],
    ['Качество кода', 'ESLint, Prettier'],
    ['Автоматизация', 'Husky, commitlint'],
    ['CI/CD', 'GitHub Actions, GitHub Pages'],
  ];

  const list = new ElementHtml('div', 'about-stack__list');

  technologies.forEach(([category, value]) => {
    const item = new ElementHtml('div', 'about-stack__item');
    const itemTitle = new ElementHtml('h3', 'about-stack__category', category);
    const itemValue = new ElementHtml('p', 'about-stack__value', value);

    item.appendChildNode(itemTitle);
    item.appendChildNode(itemValue);
    list.appendChildNode(item);
  });

  section.appendChildNode(title);
  section.appendChildNode(list);

  return section.getHtmlElement();
}

function createProjectLinksSection(): HTMLElement {
  const section = new ElementHtml('section', 'about-links');

  const title = new ElementHtml('h2', 'about-section__title', 'Ссылки проекта');

  const links: [string, string][] = [
    ['GitHub', 'https://github.com/Oksi2510/team-store'],
    ['Демо проекта', 'https://oksi2510.github.io/team-store/'],
    ['Доска задач', 'https://github.com/users/Oksi2510/projects/2'],
  ];

  const list = new ElementHtml('div', 'about-links__list');

  links.forEach(([text, url]) => {
    const link = new ElementHtml('a', 'about-links__item', text);

    link.getHtmlElement().href = url;
    link.getHtmlElement().target = '_blank';
    link.getHtmlElement().rel = 'noopener noreferrer';

    list.appendChildNode(link);
  });

  section.appendChildNode(title);
  section.appendChildNode(list);

  return section.getHtmlElement();
}

export default function createAbout(): HTMLElement {
  const about = new ElementHtml('main', 'about');

  const header = new ElementHtml('header', 'about__header');
  const title = new ElementHtml('h1', 'about__title', 'О нас');
  const subtitle = new ElementHtml('p', 'about__subtitle', 'Познакомьтесь с командой, которая создала Memopedia');

  header.appendChildNode(title);
  header.appendChildNode(subtitle);

  const developersSection = new ElementHtml('section', 'about__developers');

  developers.forEach((developer) => {
    const developerCard = createDeveloperCard(developer);
    developersSection.getHtmlElement().append(developerCard);
  });

  const projectSection = createProjectSection();
  const techStackSection = createTechStackSection();
  const linksSection = createProjectLinksSection();

  const projectWrapper = new ElementHtml('div', 'about__project-wrapper');

  projectWrapper.getHtmlElement().append(projectSection, techStackSection, linksSection);

  about.appendChildNode(header);
  about.appendChildNode(developersSection);
  about.appendChildNode(projectWrapper);

  return about.getHtmlElement();
}
