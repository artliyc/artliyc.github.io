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
      ru: 'Проект в стадии разработки, я отвечала полностью за интерфейс: ключевые экраны игры, масштабируемая дизайн-система. Выстроила единый визуальный язык в футуристическом стиле. Передала все экраны и ассеты разработчикам.',
      en: 'The project is in development. I was fully responsible for the interface: key game screens and a scalable design system. I built a consistent visual language in a futuristic style. I handed off all screens and assets to the developers.',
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
              ru: 'Разработка игры продолжается, однако моя работа над дизайн-частью проекта уже завершена. Были разработаны следующие экраны:',
              en: 'Game development is still ongoing, but my design work on the project is complete. I designed the following screens:',
            },
          ],
        },
        {
          list: [
            {
              ru: 'Каталог (является главным экраном игры) с различными категориями и подборками новелл',
              en: 'Catalog (the main screen of the game) with different categories and novel collections',
            },
            {
              ru: 'Читалка с прямой речью нарратора, персонажей и вариантами ответов игрока',
              en: 'Reader with narrator and character dialogue and player response options',
            },
            {
              ru: 'Страницы с маркетинговыми предложениями (подписки и покупки паков)',
              en: 'Marketing offer pages (subscriptions and pack purchases)',
            },
            { ru: 'Загрузка историй и карточки с описаниями', en: 'Story loading screens and story cards with descriptions' },
            { ru: 'Галерея персонажей и их страницы', en: 'Character gallery and character pages' },
          ],
        },
      ],
    },
  ],
  gallery: [],
};
