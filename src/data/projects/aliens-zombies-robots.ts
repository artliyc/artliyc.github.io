import thumbnail from '../../assets/images/projects/aliens-zombies-robots.png';
import screen01 from '../../assets/images/projects/aliens-zombies-robots/01.webp';
import screen02 from '../../assets/images/projects/aliens-zombies-robots/02.webp';
import screen03 from '../../assets/images/projects/aliens-zombies-robots/03.webp';
import screen04 from '../../assets/images/projects/aliens-zombies-robots/04.png';
import screen05 from '../../assets/images/projects/aliens-zombies-robots/05.png';
import qr from '../../assets/images/projects/aliens-zombies-robots/qr-google-play.png';
import { sectionTitles } from '../../i18n/ui';
import type { ProjectData } from './types';

export const aliensZombiesRobots: ProjectData = {
  slug: 'aliens-zombies-robots',
  title: 'Aliens, Zombies, Robots',
  description: [
    {
      ru: 'Мобильная игра инди-разработчика, находящаяся на этапе открытого бета-тестирования.',
      en: 'A mobile game by an indie developer, currently in open beta.',
    },
    {
      ru: 'В проекте я работала над интерфейсами и элементами игры в составе небольшой команды в условиях строгих ограничений.',
      en: 'I worked on the game UI and in-game elements in a small team under strict constraints.',
    },
    {
      ru: 'Разработала ключевые экраны, поп-апы, а также создала нейроиллюстрации для промо.',
      en: 'I designed key screens and pop-ups and created AI-generated illustrations for promo materials.',
    },
  ],
  tags: ['Game Interface', 'Mobile', 'B2C', 'UX/UI design'],
  thumbnail,

  company: 'AKPublish ltd',
  meta: {
    tags: 'game interface, mobile, ux/ui design, B2C',
    about: {
      ru: 'Мобильная игра Idle Tower Defense, находящаяся на этапе открытого бета-тестирования.',
      en: 'Idle Tower Defense: Mobile Title in Open Beta',
    },
  },
  sections: [
    {
      title: sectionTitles.role,
      blocks: [
        {
          list: [
            { ru: 'Разработка и совершенствование цветовой палитры', en: 'Color Palette Development & Refinement' },
            { ru: 'Создание вайрфреймов', en: 'Wireframing' },
            {
              ru: 'UI дизайн основных экранов, pop-up окон и игровых иконок',
              en: 'UI Design: Core screens, pop-ups, and in-game icons',
            },
            {
              ru: 'Генерация и доработка иллюстраций с помощью нейросетей',
              en: 'AI-Generated Assets: Creation and post-processing of illustrations using AI tools',
            },
            {
              ru: 'Инструменты: Figma, Unity, Nano Banana, Flux, ChatGPT, Gemini, Photoshop',
              en: 'Tools: Figma, Unity, Nano Banana, Flux, ChatGPT, Gemini, Photoshop',
            },
          ],
        },
      ],
    },
    {
      title: sectionTitles.results,
      blocks: [
        {
          list: [
            { ru: 'Разработала UI для основных игровых экранов', en: 'Designed the UI for core game screens' },
            {
              ru: 'Создала дизайн pop-up окон для промо-предложений и специальных игровых режимов',
              en: 'Designed pop-ups for promo offers and special game modes',
            },
            {
              ru: 'Сгенерировала и доработала серию иллюстраций для использования в игре и маркетинговых кампаниях.',
              en: 'Created and polished a series of AI-generated illustrations for in-game assets and marketing campaigns.',
            },
          ],
        },
      ],
    },
  ],
  gallery: [
    [
      {
        caption: { ru: 'Скриншоты из игры', en: 'Game screenshots' },
        layout: 'list',
        images: [screen01, screen02, screen03, screen04, screen05].map((src) => ({ src, width: 259, height: 532 })),
        desktop: { width: 259, height: 532, gap: 25 },
      },
    ],
  ],
  link: {
    label: { ru: 'Игра на Google Play', en: 'View on Google Play' },
    href: 'https://play.google.com/store/apps/details?id=com.akpublish.survival.idle.td',
    qr,
  },
};
