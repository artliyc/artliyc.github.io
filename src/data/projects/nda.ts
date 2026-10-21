import thumbnail from '../../assets/images/projects/nda.png';
import { sectionTitles } from '../../i18n/ui';
import type { ProjectData } from './types';

export const nda: ProjectData = {
  slug: 'nda',
  title: 'NDA',
  description: [
    {
      ru: 'Визуальная новелла инди-разработчика в жанре интерактивных историй, ориентированная на мобильные девайсы.',
      en: 'A visual novel with interactive stories by an indie developer, designed for mobile devices.',
    },
    {
      ru: 'Проект в стадии разработки, я отвечаю полностью за интерфейс: ключевые экраны игры, масштабируемая дизайн-система. На сегодняшний день спроектировала UI читалки, каталог и карточку истории. Выстраиваю единый визуальный язык в футуристическом стиле.',
      en: 'The project is in development. I am responsible for the whole interface: key game screens and a scalable design system. So far, I have designed the reader UI, the catalog, and the story card. I am building a consistent visual language in a futuristic style.',
    },
  ],
  tags: ['Web', 'Mobile', 'Game Interface', 'B2C', 'UX/UI design'],
  thumbnail,

  company: 'Indie studio',
  meta: {
    tags: 'game interface, web, mobile, ux/ui design, B2C',
    about: {
      ru: 'Визуальная новелла инди-разработчика в жанре интерактивных историй.',
      en: 'A visual novel with interactive stories by an indie developer.',
    },
  },
  sections: [
    {
      title: sectionTitles.role,
      blocks: [
        {
          list: [
            { ru: 'UX/UI дизайн ключевых экранов', en: 'UX/UI design of key screens' },
            {
              ru: 'Проектирование дизайн-системы: компоненты, состояния, токены, единый визуальный язык',
              en: 'Design system: components, states, design tokens, and a consistent visual language',
            },
            {
              ru: 'Дизайн игровых иконок, валют, HUD-элементов и pop-up окон',
              en: 'Design of game icons, currencies, HUD elements, and pop-ups',
            },
            {
              ru: 'Проработка футуристического визуального стиля от концепта до финальных макетов',
              en: 'Futuristic visual style: from concept to final mockups',
            },
            {
              ru: 'Подготовка макетов и спецификаций для передачи в разработку',
              en: 'Preparing mockups and specifications for developer handoff',
            },
            {
              ru: 'Инструменты: Figma, Claude Design, Ideogram, ChatGPT',
              en: 'Tools: Figma, Claude Design, Ideogram, ChatGPT',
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
              ru: 'Работа по проекту находится в активном процессе, но на сегодняшний день я уже сделала следующее:',
              en: 'The project is still in progress, but I have already done the following:',
            },
          ],
        },
        {
          list: [
            {
              ru: 'Разработала часть масштабируемой дизайн-системы с компонентами, вариантами и состояниями',
              en: 'Built part of a scalable design system with components, variants, and states',
            },
            {
              ru: 'Создала UI каталога, читалки и карточек в едином футуристическом стиле',
              en: 'Designed the UI for the catalog, reader, and cards in a consistent futuristic style',
            },
            {
              ru: 'Создала серию игровых иконок и HUD-элементов, выдержанных как единый набор',
              en: 'Created a series of game icons and HUD elements that work as one consistent set',
            },
            {
              ru: 'Сформировала цветовую систему ролей и правила именования компонентов для консистентности',
              en: 'Created a color system for roles and naming rules for components to keep the design consistent',
            },
          ],
        },
      ],
    },
  ],
  gallery: [],
};
