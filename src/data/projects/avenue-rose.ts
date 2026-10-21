import thumbnail from '../../assets/images/projects/avenue-rose.png';
import screen01 from '../../assets/images/projects/avenue-rose/01.png';
import screen02 from '../../assets/images/projects/avenue-rose/02.png';
import screen03 from '../../assets/images/projects/avenue-rose/03.png';
import { sectionTitles } from '../../i18n/ui';
import type { ProjectData } from './types';

const about = {
  ru: 'Концептуальный проект, разработанный для компании, специализирующейся на сезонных игровых активациях для брендов.',
  en: 'A concept project for a company that creates seasonal game campaigns for brands.',
};

export const avenueRose: ProjectData = {
  slug: 'avenue-rose',
  title: { ru: 'Авеню Розе', en: 'Blush Avenue' },
  description: [
    about,
    {
      ru: 'Разработала концепцию геймифицированного опыта для ритейл-бренда с целью привлечения молодой аудитории и стимулирования покупок в офлайн-магазинах.',
      en: 'I created a gamification concept for a retail brand to attract a younger audience and increase sales in physical stores.',
    },
  ],
  tags: ['Mobile', 'Game Interface', 'B2C', 'UX/UI design'],
  thumbnail,
  crop: { top: -1.02, left: -3.76, width: 107.41, height: 102.49 },

  company: 'DL Games',
  meta: {
    tags: 'game interface, ux/ui design, B2C',
    about,
  },
  sections: [
    {
      title: sectionTitles.role,
      blocks: [
        {
          list: [
            {
              ru: 'Разработка концепции игры на основе механики Block Puzzle с системой, включающей комбо-награды, еженедельный рейтинг и нарративный слой с персонажем',
              en: 'Designed a Block Puzzle game concept with a combo reward system, weekly leaderboard, and a narrative character layer',
            },
            { ru: 'Проведение конкурентного анализа', en: 'Conducted competitive analysis' },
            { ru: 'Проработка информационной архитектуры', en: 'Defined information architecture' },
            { ru: 'Создание вайрфреймов', en: 'Created wireframes' },
            {
              ru: 'UI дизайн нескольких экранов и формирование компонентов дизайн-системы',
              en: 'Designed the UI for several screens and created design system components',
            },
            {
              ru: 'Генерация и доработка иллюстраций с помощью нейросетей',
              en: 'Generated and refined illustrations using AI tools',
            },
            {
              ru: 'Инструменты: Figma, Nano Banana, Gemini, Claude Design, Photoshop',
              en: 'Tools: Figma, Nano Banana, Gemini, Claude Design, Photoshop',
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
            {
              ru: 'Разработала игровую концепцию для бренда: механики вовлечения, прогрессию и систему наград, ориентированные на молодую аудиторию и стимулирование офлайн-покупок.',
              en: 'Developed a branded game concept encompassing engagement mechanics, progression system, and reward structure targeting a younger audience and driving in-store purchases.',
            },
            {
              ru: 'Проработала структуру приложения, пользовательские сценарии и engagement-механики, органично встраивающие знакомство с ассортиментом бренда в игровой процесс.',
              en: 'Defined the application structure, user flows, and engagement mechanics that organically introduce the brand’s product range within the game experience.',
            },
            {
              ru: 'Разработала UI и базовые компоненты дизайн-системы',
              en: 'Designed the UI and basic design system components',
            },
          ],
        },
      ],
    },
  ],
  gallery: [
    [
      {
        caption: { ru: 'Экраны', en: 'Screens' },
        layout: 'list',
        images: [screen01, screen02, screen03].map((src) => ({ src, width: 289, height: 628 })),
        desktop: { width: 289, height: 628, gap: 25 },
      },
    ],
  ],
};
