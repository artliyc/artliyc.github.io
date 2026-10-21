import thumbnail from '../../assets/images/projects/marketplace-mvp.png';
import userFlow from '../../assets/images/projects/marketplace-mvp/user-flow.png';
import variables from '../../assets/images/projects/marketplace-mvp/variables.webp';
import components from '../../assets/images/projects/marketplace-mvp/components.webp';
import wireframe01 from '../../assets/images/projects/marketplace-mvp/wireframe-01.png';
import wireframe02 from '../../assets/images/projects/marketplace-mvp/wireframe-02.png';
import wireframe03 from '../../assets/images/projects/marketplace-mvp/wireframe-03.png';
import wireframe04 from '../../assets/images/projects/marketplace-mvp/wireframe-04.png';
import concept01 from '../../assets/images/projects/marketplace-mvp/concept-01.webp';
import concept02 from '../../assets/images/projects/marketplace-mvp/concept-02.webp';
import concept03 from '../../assets/images/projects/marketplace-mvp/concept-03.webp';
import concept04 from '../../assets/images/projects/marketplace-mvp/concept-04.webp';
import concept05 from '../../assets/images/projects/marketplace-mvp/concept-05.webp';
import concept06 from '../../assets/images/projects/marketplace-mvp/concept-06.webp';
import concept07 from '../../assets/images/projects/marketplace-mvp/concept-07.webp';
import concept08 from '../../assets/images/projects/marketplace-mvp/concept-08.webp';
import { sectionTitles } from '../../i18n/ui';
import type { ProjectData } from './types';

export const marketplaceMvp: ProjectData = {
  slug: 'marketplace-mvp',
  title: { ru: 'MVP Маркетплейса', en: 'Marketplace MVP' },
  description: [
    {
      ru: 'Я спроектировала приложение с нуля в рамках учебного проекта. По итогу разработаны более 60+ экранов продукта в светлой и тёмной темах (всего 120+ экранов).',
      en: 'I designed this app from scratch as a student project. I created 60+ product screens in light and dark themes (120+ screens in total).',
    },
    {
      ru: 'Работа велась по полному циклу дизайн-процесса, близкому к реальной продуктовой разработке: от аналитики и постановки задач до финального UI.',
      en: 'Throughout the project, I followed a full-cycle design process closely modeled after real-world product development, encompassing everything from initial analytics and task definition to the final UI.',
    },
  ],
  tags: ['Mobile App', 'B2C', 'UX/UI design'],
  thumbnail,

  pageTitle: { ru: 'Маркетплейс MVP', en: 'Marketplace MVP' },
  meta: {
    tags: 'mobile app, ux/ui design, B2C',
    about: {
      ru: 'MVP мобильного приложения для маркетплейса одежды (учебный проект)',
      en: 'MVP of a mobile application for a clothing marketplace (student project)',
    },
  },
  sections: [
    {
      title: sectionTitles.role,
      blocks: [
        {
          list: [
            {
              ru: 'Спроектировала интерфейс маркетплейса одежды «с нуля» до финальных макетов.',
              en: 'Designed a clothing marketplace app from scratch to final mockups.',
            },
            {
              ru: 'Обосновывала решения данными исследований и бенчмаркингом конкурентов.',
              en: 'Based design decisions on research data and competitive benchmarking.',
            },
            {
              ru: 'Подготовила интерактивные прототипы и детализированный дизайн для iOS.',
              en: 'Created interactive prototypes and detailed UI designs for iOS.',
            },
            {
              ru: 'Собрала масштабируемый UI-кит, упрощающий дальнейшую разработку.',
              en: 'Built a scalable UI kit to make future development easier.',
            },
            {
              ru: 'Улучшала продукт на основе тестов и фидбека реальных пользователей.',
              en: 'Improved the product based on usability testing and feedback from real users.',
            },
            {
              ru: 'Инструменты: Figma, Midjourney, Photoshop, ChatGPT',
              en: 'Tools: Figma, Midjourney, Photoshop, ChatGPT',
            },
          ],
        },
      ],
    },
    {
      title: sectionTitles.results,
      blocks: [
        {
          paragraphs: [
            {
              ru: 'В результате работы было создано 120+ экранов: 60+ уникальных экранов в темной и светлой темах, а также разработана основная часть дизайн-системы.',
              en: 'Created 120+ screens: 60+ unique screens in dark and light themes. Also built most of the design system.',
            },
          ],
        },
      ],
    },
  ],
  gallery: [
    [
      {
        caption: 'User Flow',
        layout: 'single',
        images: [{ src: userFlow, width: 369, height: 204 }],
        desktop: { width: 866, height: 479 },
      },
      {
        caption: { ru: 'Дизайн-система | Variables', en: 'Design System | Variables' },
        layout: 'single',
        images: [{ src: variables, width: 370, height: 246 }],
        desktop: { width: 757, height: 402 },
      },
      {
        caption: { ru: 'Дизайн-система | Компоненты', en: 'Design System | Components' },
        layout: 'single',
        images: [{ src: components, width: 370, height: 175 }],
        desktop: { width: 757, height: 357 },
      },
      {
        caption: { ru: 'Вайрфреймы', en: 'Wireframes' },
        layout: 'grid',
        images: [wireframe01, wireframe02, wireframe03, wireframe04].map((src) => ({
          src,
          width: 179,
          height: 368,
          fit: 'contain' as const,
        })),
        desktop: { width: 176.5, height: 382, gap: 20 },
      },
      {
        caption: { ru: 'Визуальная концепция', en: 'Visual concept' },
        layout: 'grid',
        images: [
          concept01,
          concept02,
          concept03,
          concept04,
          concept05,
          concept06,
          concept07,
          concept08,
        ].map((src) => ({ src, width: 179, height: 368 })),
        desktop: { width: 187, height: 382, gap: 15 },
      },
    ],
  ],
  link: {
    label: { ru: 'Ссылка на проект в Figma', en: 'Figma link' },
    href: 'https://www.figma.com/design/sniHkreM9UmfTMdzRneWhA/Irina-Kniazeva-%7C-Mobile-App?node-id=2803-18183&t=FefLi5a3VfazrQBH-1',
  },
};
