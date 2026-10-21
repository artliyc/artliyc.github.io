import type { ImageMetadata } from 'astro';
import thumbnail from '../../assets/images/projects/far-manor.png';
import before01 from '../../assets/images/projects/far-manor/01-before.webp';
import after01 from '../../assets/images/projects/far-manor/01-after.webp';
import before02 from '../../assets/images/projects/far-manor/02-before.webp';
import after02 from '../../assets/images/projects/far-manor/02-after.webp';
import before03 from '../../assets/images/projects/far-manor/03-before.webp';
import after03 from '../../assets/images/projects/far-manor/03-after.webp';
import { sectionTitles } from '../../i18n/ui';
import type { GalleryItemData, ProjectData } from './types';

const comparison = (before: ImageMetadata, after: ImageMetadata): GalleryItemData[] => [
  {
    caption: { ru: 'Предыдущий дизайн', en: 'Previous design' },
    layout: 'single',
    images: [{ src: before, width: 370, height: 206 }],
    desktop: { width: 780, height: 443 },
  },
  {
    caption: { ru: 'Скриншот нового реализованного интерфейса', en: 'Screenshot of the new UI, now live in the game' },
    layout: 'single',
    images: [{ src: after, width: 370, height: 209 }],
    desktop: { width: 780, height: 443 },
  },
];

export const farManor: ProjectData = {
  slug: 'far-manor',
  title: 'Far Manor',
  description: [
    {
      ru: 'Редизайн интерфейса игры инди-разработчика. Механики опережали интерфейс: сильные системы подавались без обратной связи, игрок не понимал, что происходит.',
      en: 'A UI redesign for an indie game. The game mechanics were ahead of the interface: strong systems gave no feedback, and players did not understand what was happening.',
    },
    {
      ru: 'Переработала ключевые экраны, собрала дизайн-систему. Собрала параметры в группы и развела их по вкладкам. Благодаря такой переработке в игре появились видимые состояния, счётчики прогресса и явные условия.',
      en: 'I redesigned key screens and built a design system. I grouped the parameters and organized them into tabs. As a result, the game now has visible states, progress counters, and clear conditions.',
    },
  ],
  tags: ['Web', 'Game Interface', 'B2C', 'UX/UI design'],
  thumbnail,
  crop: { top: 0, left: -0.12, width: 140.02, height: 100 },

  company: 'Indie developer',
  meta: {
    tags: 'game interface, web, ux/ui design, B2C',
    about: {
      ru: 'Игра инди-разработчика, находящаяся на https://itch.io/ в открытом доступе. Разработка игры продолжается.',
      en: 'An indie game, publicly available on https://itch.io/. Development is ongoing.',
    },
  },
  sections: [
    {
      title: sectionTitles.role,
      blocks: [
        {
          list: [
            {
              ru: 'Аудит интерфейса: разбор игровых механик и сбор списка проблем до отрисовки',
              en: 'UX/UI audit: analyzing game mechanics and listing usability issues before starting the design',
            },
            {
              ru: 'Информационная архитектура экранов и переработка навигации',
              en: 'Information architecture and navigation redesign',
            },
            {
              ru: 'UI-дизайн ключевых экранов: создание героя, профиль героя, бой, сборы участников свидания',
              en: 'UI design of key screens: character creation, hero profile, combat, date preparation',
            },
            {
              ru: 'Проектирование состояний: активные, выбранные, заблокированные, недоступные элементы',
              en: 'UI states: active, selected, locked, and disabled elements',
            },
            {
              ru: 'Дизайн-система: цвета, отступы, типографика, компоненты',
              en: 'Design system: colors, spacing, typography, components',
            },
            { ru: 'Разработка набора игровых иконок', en: 'Game icon set' },
            {
              ru: 'Инструменты: Figma (+ Figma Agents), Claude Design',
              en: 'Tools: Figma (+ Figma Agents), Claude Design',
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
              ru: 'Редизайн интерфейса игры, работа продолжается. Переработана структура некоторых ключевых экранов, выстроена визуальная иерархия, введена система индикаторов и состояний вместо числовых значений и формул.',
              en: 'Game UI redesign, still in progress. Reworked the structure of several key screens, built a clear visual hierarchy, and replaced numbers and formulas with a system of indicators and states.',
            },
            {
              ru: 'Создан набор игровых иконок. Собрана дизайн-система, на которой строятся новые экраны проекта.',
              en: 'Created a set of game icons. Built a design system that all new screens are based on.',
            },
          ],
        },
      ],
    },
  ],
  gallery: [comparison(before01, after01), comparison(before02, after02), comparison(before03, after03)],
};
