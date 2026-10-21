export const navItems = [
  { id: 'about', label: { ru: 'Обо мне', en: 'About' } },
  { id: 'skills', label: { ru: 'Навыки', en: 'Skills' } },
  { id: 'projects', label: { ru: 'Проекты', en: 'Projects' } },
  { id: 'testimonials', label: { ru: 'Отзывы', en: 'Feedback' } },
  { id: 'contacts', label: { ru: 'Контакты', en: 'Contacts' } },
] as const;

export const languages = [
  { locale: 'ru', label: 'RUS' },
  { locale: 'en', label: 'ENG' },
] as const;
