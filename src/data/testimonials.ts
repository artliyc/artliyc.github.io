import type { L, Resolved } from '../i18n';

export interface TestimonialData {
  name: string | L;
  role: string;
  company: string;
  text: L[];
}

export type Testimonial = Resolved<TestimonialData>;

export const testimonials: TestimonialData[] = [
  {
    name: { ru: 'Максим Бодриков', en: 'Maxim Bodrikov' },
    role: 'CEO',
    company: 'AKPublish ltd',
    text: [
      {
        ru: '«Ирина присоединилась к команде для работы над интерфейсом игры Aliens, Zombies, Robots и реализовала именно то, что нам было нужно.',
        en: '“Irina joined the team to work on the interface for Aliens, Zombies, Robots and delivered exactly what we needed.',
      },
      {
        ru: 'Вайрфреймы, ключевые экраны, поп-апы и иконки под её авторством сложились в единую систему с мощным визуальным стилем, идеально передающим атмосферу проекта.',
        en: 'The wireframes, key screens, pop-ups, and icons she created came together as a cohesive system with a strong visual identity that perfectly captures the atmosphere of the project.',
      },
      {
        ru: 'Созданные и доработанные ею AI-арты уже интегрированы в игру, и мы с нетерпением ждем возможности задействовать их в промо-кампаниях по завершении бета-теста.»',
        en: 'The AI-generated artwork she developed and refined has already been integrated into the game, and we look forward to featuring it in upcoming promotional campaigns following the completion of beta testing.”',
      },
    ],
  },
  {
    name: { ru: 'Андрей Петров', en: 'Andrei Petrov' },
    role: 'Product Owner',
    company: 'Integrix',
    text: [
      {
        ru: 'Выдержка из итогового отчета по исследованию геймифицированного интерфейса (Интерфейс В), созданного мной для отработки гипотезы:',
        en: 'Excerpt from the final report on the exploration of the gamified interface (Interface B), which I designed to test a hypothesis:',
      },
      {
        ru: '«Хотя Интерфейс В потерпел закономерное поражение из-за повышенного визуального шума, его функциональное ядро (система быстрых фильтров, агрегированные числовые индикаторы статусов, готовые шаблоны реестров) представляет собой колоссальную ценность.',
        en: '“While Interface B predictably underperformed due to increased visual noise, its functional core, namely the quick filter system, aggregated numerical status indicators, and preconfigured registry templates, represents significant value.',
      },
      {
        ru: 'Рекомендуется интегрировать эти инструменты в спокойную архитектуру Интерфейса А, используя скрытые выпадающие панели или шторки.»',
        en: 'It is recommended to integrate these tools into the more restrained architecture of Interface A, using hidden dropdown panels or slide-out drawers.”',
      },
    ],
  },
  {
    name: { ru: 'Кира Сайко', en: 'Kira Sayko' },
    role: 'Senior UX designer',
    company: 'ex PlayStation',
    text: [
      {
        ru: '«Хочу порекомендовать Ирину, она очень работоспособная и вдумчивая, тщательно подходит к дизайн процессу.',
        en: '“I would like to recommend Irina. She is highly dedicated and thoughtful, approaching the design process with great care and attention to detail.',
      },
      { ru: 'С ней легко и приятно работать.»', en: 'She is easy and pleasant to work with.”' },
    ],
  },
  {
    name: 'Amurobird',
    role: 'Owner',
    company: 'Far Manor',
    text: [
      {
        ru: '«Ирина сделала редизайн ключевых экранов игры: создание персонажей, бой, профиль героя, подготовка к свиданию. Игре требовалось переосмысление во многих аспектах, поэтому могу отметить, что она внимательно разбиралась в механиках и ориентировалась на удобство для игрока.',
        en: '“Irina redesigned the key screens of the game: character creation, combat, hero profile, and date preparation. The game needed to be rethought in many ways, and I want to point out that she studied the mechanics carefully and always focused on usability for players.',
      },
      {
        ru: 'За время нашего сотрудничества игра обрела новую эстетичную дизайн-систему и стала заметно понятнее для пользователей.»',
        en: 'During our collaboration, the game got a new, attractive design system and became much easier for players to understand.”',
      },
    ],
  },
];
