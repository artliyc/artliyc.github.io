import thumbnail from '../../assets/images/projects/redoc.png';
import screen01 from '../../assets/images/projects/redoc/01.webp';
import screen02 from '../../assets/images/projects/redoc/02.webp';
import { sectionTitles } from '../../i18n/ui';
import type { ProjectData } from './types';

export const redoc: ProjectData = {
  slug: 'redoc',
  title: 'Re:Doc',
  description: [
    {
      ru: 'Я переработала два экрана для этой региональной платформы госуслуг, чтобы исследовать возможность внедрения геймифицированного интерфейса в данный проект.',
      en: 'I redesigned two screens of this regional public services platform to explore whether a gamified UI could work for the product.',
    },
    {
      ru: 'В ходе исследования проверялась гипотеза о том, может ли геймифицированный интерфейс эффективно снизить усталость от рутинных задач и повысить вовлеченность операторов платформы в долгосрочной перспективе.',
      en: 'The research focused on testing the hypothesis that a gamified interface could effectively reduce task-based fatigue and improve long-term user engagement for platform operators.',
    },
  ],
  tags: ['Saas', 'B2B', 'Gamification', 'UX/UI design'],
  thumbnail,
  crop: { top: 0.07, left: 0.08, width: 148.06, height: 99.93 },

  company: { ru: 'OOO «Интегрикс»', en: 'Integrix' },
  meta: {
    tags: 'saas, ux/ui design, gamification, B2B',
    about: {
      ru: 'Универсальная платформа для автоматизации бизнес-процессов, внедрённая в МФЦ нескольких российских регионов.',
      en: 'A universal platform for business process automation, used in public service centers in several Russian regions.',
    },
  },
  sections: [
    {
      title: {
        ru: 'Геймифицированный интерфейс: исследование гипотезы',
        en: 'Gamified Interface: Hypothesis Research',
      },
      blocks: [
        {
          paragraphs: [
            {
              ru: 'Компания обратилась с запросом на нестандартное переосмысление минималистичной системы.',
              en: 'The client requested a non-standard reimagining of a minimalist system.',
            },
            {
              ru: 'Задача: редизайн двух экранов и поиск новых пользовательских решений в тёмной теме с геймифицированным подходом. Референсы: Star Wars Battlefront II и ARC Raiders.',
              en: 'The task: redesign two screens and find new UX solutions for a dark theme, using a gamified approach. References: Star Wars Battlefront II and ARC Raiders.',
            },
            {
              ru: 'Концепция получила одобрение руководства, однако исследование выявило проблемы: декоративные элементы снижали скорость работы и рассеивали внимание операторов в условиях высокой когнитивной нагрузки.',
              en: 'Management approved the concept, but research showed problems: decorative elements slowed operators down and distracted them under high cognitive load.',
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
              ru: 'Два экрана Saas с интерфейсом в стиле современных компьютерных игр.',
              en: 'Two SaaS screens with a UI in the style of modern video games.',
            },
            {
              ru: 'От геймификации интерфейса заказчик отказался, но некоторые новые решения по фильтрации и организации информации, которые я реализовала в экспериментальных интерфейсах, вошли в финальный дизайн системы.',
              en: 'The client decided not to use a gamified UI, but some of my new solutions for filtering and organizing data from the experimental screens were included in the final product design.',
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
        images: [screen01, screen02].map((src) => ({ src, width: 370, height: 199 })),
        desktop: { width: 1387, height: 736, gap: 25, column: true },
      },
    ],
  ],
};
