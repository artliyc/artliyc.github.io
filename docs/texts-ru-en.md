# Тексты сайта для английской версии

Здесь собраны все русские тексты сайта. Впишите перевод в строку `EN:` под каждой строкой `RU:`.

- Код в серых рамках (например, `intro.h1`) — это метка строки, по ней перевод вернётся на место. Её менять не нужно.
- В заголовках разделов указан файл, где лежит текст.
- Кавычки-ёлочки «…» в английском заменяются на “…”.
- Что уже написано по-английски и перевода не требует, перечислено в конце.

---

## 1. Общие строки

### Заголовок вкладки и описание для поисковиков — `src/pages/index.astro`, `src/pages/projects/[slug].astro`

`meta.home.title`
- RU: Ирина — UX/UI дизайнер
- EN: Irina — UX/UI Designer

`meta.home.description`
- RU: Портфолио UX/UI дизайнера: игры, мобильные приложения и SaaS.
- EN: UX/UI designer portfolio: game UI, mobile apps, and SaaS products.

`meta.project.title` — вместо `{название}` подставляется название проекта
- RU: {название} — Ирина, UX/UI дизайнер
- EN: {название} — Irina, UX/UI Designer

### Навигация — `src/data/nav.ts`, `src/components/Header.astro`

`nav.about`
- RU: Обо мне
- EN: About

`nav.skills`
- RU: Навыки
- EN: Skills

`nav.projects`
- RU: Проекты
- EN: Projects

`nav.testimonials`
- RU: Отзывы
- EN: Feedback

`nav.contacts`
- RU: Контакты
- EN: Contacts

`nav.menuButton` — кнопка в шапке на мобильной версии
- RU: Меню
- EN: Menu

### Подписи для экранных дикторов (на экране не видны) — `Header.astro`, `Menu.astro`, `ToolRing.astro`, `ContactCard.astro`

`a11y.mainNav`
- RU: Основная навигация
- EN: Main navigation

`a11y.menu`
- RU: Меню
- EN: Menu

`a11y.closeMenu`
- RU: Закрыть меню
- EN: Close menu

`a11y.toolLevel` — вместо `{N}` подставляется число
- RU: Уровень владения: {N}%
- EN: Skill level: {N}%

`a11y.qr`
- RU: QR-код
- EN: QR code

### Страницы проектов: общие подписи — `src/pages/projects/[slug].astro`, `src/components/ProjectMeta.astro`

`project.back`
- RU: ← Назад
- EN: ← Back

`project.meta.tags`
- RU: Теги
- EN: Tags

`project.meta.about`
- RU: О проекте
- EN: About the project

`project.section.role` — заголовок блока на пяти страницах проектов
- RU: Моя роль
- EN: My role

`project.section.results` — заголовок блока на всех шести страницах проектов
- RU: Результаты работы
- EN: Results

---

## 2. Главная страница

### Обо мне — `src/sections/Intro.astro`

`intro.h1`
- RU: Приветствую!
- EN: Hello

`intro.subtitle`
- RU: Меня зовут Ирина
- EN: My name is Irina

`intro.p1`
- RU: Я UX/UI дизайнер, который превращает сложные продукты в понятный и увлекательный пользовательский опыт.
- EN: I’m a UX/UI designer who turns complex products into clear, engaging user experiences.

`intro.p2`
- RU: Работаю на стыке геймдизайна и продуктового подхода: проектирую интерфейсы для игр, мобильных приложений и SaaS-сервисов, где важны не только удобство, но и вовлеченность.
- EN: I work at the intersection of game design and product thinking, crafting interfaces for games, mobile applications, and SaaS platforms — where usability is just the baseline, and engagement is the goal.

`intro.p3`
- RU: Особое внимание уделяю геймификации — внедряю игровые механики в неигровые продукты, чтобы усиливать интерес, удержание и эмоциональную связь с пользователем.
- EN: I’m particularly focused on gamification, bringing game mechanics into non-gaming products to increase engagement, retention, and emotional connection.

### Навыки — `src/sections/Skills.astro`, `src/data/skills.ts`

`skills.h2`
- RU: Навыки
- EN: Skills

`skills.mainTools`
- RU: Основные инструменты
- EN: Main tools

`skills.ai.languageModels`
- RU: Языковые модели
- EN: Language models (LLMs)

`skills.ai.generativeModels`
- RU: Генеративные модели
- EN: Image generation

`skills.ai.workflow`
- RU: Внедрение в workflow
- EN: AI in my design workflow

`skills.uxui.1`
- RU: UX-исследования
- EN: UX Research

`skills.uxui.2`
- RU: Пользовательские сценарии
- EN: User Flows

`skills.uxui.3`
- RU: Вайрфреймы
- EN: Wireframing

`skills.uxui.4`
- RU: Прототипирование
- EN: Prototyping

`skills.uxui.5`
- RU: Мокапы
- EN: UI Mockups

`skills.uxui.6`
- RU: Игровой интерфейс (меню, HUD, поп-апы)
- EN: Game UI Design: Menus, HUD, and Pop-ups

`skills.uxui.7`
- RU: Разработка дизайн-систем
- EN: Design Systems Development

`skills.uxui.8`
- RU: Визуальная иерархия
- EN: Visual Hierarchy

`skills.soft.1`
- RU: Фокус на бизнес-целях: дизайн-решения направлены на достижение конкретных задач.
- EN: Business-Goal Oriented: I focus on aligning design decisions with business objectives.

`skills.soft.2`
- RU: Работа в ограничениях: сохраняю качество при жестких сроках и технических рамках.
- EN: Adept at Working Within Constraints: I can deliver high-quality results even under tight technical or time limitations.

`skills.soft.3`
- RU: Открытость к фидбеку: использую критику как инструмент улучшения продукта.
- EN: Receptive to Feedback: I value constructive criticism as a tool for product improvement.

`skills.soft.4`
- RU: Непрерывное развитие: регулярно развиваю навыки и углубляю экспертизу.
- EN: Committed to Continuous Growth: I am dedicated to ongoing self-education and professional development.

`skills.soft.note`
- RU: Кроме того, я обладаю более чем семилетним опытом в профессиональной фотографии, благодаря которому умею работать с композицией, цветами, визуальными приемами.
- EN: I also have over seven years of experience in professional photography, so I have a strong eye for composition, color, and visual techniques.

### Проекты: заголовок раздела — `src/sections/Projects.astro`

`projects.h2`
- RU: Мои проекты
- EN: My Projects

Тексты карточек проектов — в разделе 3, у каждого проекта.

### Отзывы — `src/sections/Testimonials.astro`, `src/data/testimonials.ts`

`testimonials.h2`
- RU: Отзывы
- EN: Feedback

**Отзыв 1**

`testimonials.1.name`
- RU: Максим Бодриков
- EN: Maxim Bodrikov

`testimonials.1.p1`
- RU: «Ирина присоединилась к команде для работы над интерфейсом игры Aliens, Zombies, Robots и реализовала именно то, что нам было нужно.
- EN: “Irina joined the team to work on the interface for Aliens, Zombies, Robots and delivered exactly what we needed.

`testimonials.1.p2`
- RU: Вайрфреймы, ключевые экраны, поп-апы и иконки под её авторством сложились в единую систему с мощным визуальным стилем, идеально передающим атмосферу проекта.
- EN: The wireframes, key screens, pop-ups, and icons she created came together as a cohesive system with a strong visual identity that perfectly captures the atmosphere of the project.

`testimonials.1.p3`
- RU: Созданные и доработанные ею AI-арты уже интегрированы в игру, и мы с нетерпением ждем возможности задействовать их в промо-кампаниях по завершении бета-теста.»
- EN: The AI-generated artwork she developed and refined has already been integrated into the game, and we look forward to featuring it in upcoming promotional campaigns following the completion of beta testing.”

**Отзыв 2**

`testimonials.2.name`
- RU: Андрей Петров
- EN: Andrei Petrov

`testimonials.2.p1`
- RU: Выдержка из итогового отчета по исследованию геймифицированного интерфейса (Интерфейс В), созданного мной для отработки гипотезы:
- EN: Excerpt from the final report on the exploration of the gamified interface (Interface B), which I designed to test a hypothesis:

`testimonials.2.p2`
- RU: «Хотя Интерфейс В потерпел закономерное поражение из-за повышенного визуального шума, его функциональное ядро (система быстрых фильтров, агрегированные числовые индикаторы статусов, готовые шаблоны реестров) представляет собой колоссальную ценность.
- EN: “While Interface B predictably underperformed due to increased visual noise, its functional core, namely the quick filter system, aggregated numerical status indicators, and preconfigured registry templates, represents significant value.

`testimonials.2.p3`
- RU: Рекомендуется интегрировать эти инструменты в спокойную архитектуру Интерфейса А, используя скрытые выпадающие панели или шторки.»
- EN: It is recommended to integrate these tools into the more restrained architecture of Interface A, using hidden dropdown panels or slide-out drawers.”

**Отзыв 3**

`testimonials.3.name`
- RU: Кира Сайко
- EN: Kira Sayko

`testimonials.3.p1`
- RU: «Хочу порекомендовать Ирину, она очень работоспособная и вдумчивая, тщательно подходит к дизайн процессу.
- EN: “I would like to recommend Irina. She is highly dedicated and thoughtful, approaching the design process with great care and attention to detail.

`testimonials.3.p2`
- RU: С ней легко и приятно работать.»
- EN: She is easy and pleasant to work with.”

**Отзыв 4** (имя Amurobird уже латиницей)

`testimonials.4.p1`
- RU: «Ирина сделала редизайн ключевых экранов игры: создание персонажей, бой, профиль героя, подготовка к свиданию. Игре требовалось переосмысление во многих аспектах, поэтому могу отметить, что она внимательно разбиралась в механиках и ориентировалась на удобство для игрока.
- EN: “Irina redesigned the key screens of the game: character creation, combat, hero profile, and date preparation. The game needed to be rethought in many ways, and I want to point out that she studied the mechanics carefully and always focused on usability for players.

`testimonials.4.p2`
- RU: За время нашего сотрудничества игра обрела новую эстетичную дизайн-систему и стала заметно понятнее для пользователей.»
- EN: During our collaboration, the game got a new, attractive design system and became much easier for players to understand.”

### Контакты — `src/sections/Contacts.astro`, `src/data/contacts.ts`

`contacts.h2`
- RU: Всегда на связи
- EN: Always in touch

`contacts.email` — в макете в две строки: «Электронная» / «почта»
- RU: Электронная почта
- EN: E-mail

`contacts.phone`
- RU: Телефон
- EN: Phone

`contacts.telegram`
- RU: Телеграм
- EN: Telegram

---

## 3. Проекты

У каждого проекта есть карточка на главной (название и описание) и отдельная страница.

### 3.1. Aliens, Zombies, Robots — `src/data/projects/aliens-zombies-robots.ts`

**Карточка на главной** (название уже на английском)

`azr.card.p1`
- RU: Мобильная игра инди-разработчика, находящаяся на этапе открытого бета-тестирования.
- EN: A mobile game by an indie developer, currently in open beta.

`azr.card.p2`
- RU: В проекте я работала над интерфейсами и элементами игры в составе небольшой команды в условиях строгих ограничений.
- EN: I worked on the game UI and in-game elements in a small team under strict constraints.

`azr.card.p3`
- RU: Разработала ключевые экраны, поп-апы, а также создала нейроиллюстрации для промо.
- EN: I designed key screens and pop-ups and created AI-generated illustrations for promo materials.

**Страница проекта**

`azr.about`
- RU: Мобильная игра Idle Tower Defense, находящаяся на этапе открытого бета-тестирования.
- EN: Idle Tower Defense: Mobile Title in Open Beta

`azr.role.1`
- RU: Разработка и совершенствование цветовой палитры
- EN: Color Palette Development & Refinement

`azr.role.2`
- RU: Создание вайрфреймов
- EN: Wireframing

`azr.role.3`
- RU: UI дизайн основных экранов, pop-up окон и игровых иконок
- EN: UI Design: Core screens, pop-ups, and in-game icons

`azr.role.4`
- RU: Генерация и доработка иллюстраций с помощью нейросетей
- EN: AI-Generated Assets: Creation and post-processing of illustrations using AI tools

`azr.role.5`
- RU: Инструменты: Figma, Unity, Nano Banana, Flux, ChatGPT, Gemini, Photoshop
- EN: Tools: Figma, Unity, Nano Banana, Flux, ChatGPT, Gemini, Photoshop

`azr.results.1`
- RU: Разработала UI для основных игровых экранов
- EN: Designed the UI for core game screens

`azr.results.2`
- RU: Создала дизайн pop-up окон для промо-предложений и специальных игровых режимов
- EN: Designed pop-ups for promo offers and special game modes

`azr.results.3`
- RU: Сгенерировала и доработала серию иллюстраций для использования в игре и маркетинговых кампаниях.
- EN: Created and polished a series of AI-generated illustrations for in-game assets and marketing campaigns.

`azr.gallery.caption`
- RU: Скриншоты из игры
- EN: Game screenshots

`azr.link`
- RU: Игра на Google Play
- EN: View on Google Play

### 3.2. Re:Doc — `src/data/projects/redoc.ts`

**Карточка на главной** (название уже на английском)

`redoc.card.p1`
- RU: Я переработала два экрана для этой региональной платформы госуслуг, чтобы исследовать возможность внедрения геймифицированного интерфейса в данный проект.
- EN: I redesigned two screens of this regional public services platform to explore whether a gamified UI could work for the product.

`redoc.card.p2`
- RU: В ходе исследования проверялась гипотеза о том, может ли геймифицированный интерфейс эффективно снизить усталость от рутинных задач и повысить вовлеченность операторов платформы в долгосрочной перспективе.
- EN: The research focused on testing the hypothesis that a gamified interface could effectively reduce task-based fatigue and improve long-term user engagement for platform operators.

**Страница проекта**

`redoc.company`
- RU: OOO «Интегрикс»
- EN: Integrix

`redoc.about`
- RU: Универсальная платформа для автоматизации бизнес-процессов, внедрённая в МФЦ нескольких российских регионов.
- EN: A universal platform for business process automation, used in public service centers in several Russian regions.

`redoc.section1.title`
- RU: Геймифицированный интерфейс: исследование гипотезы
- EN: Gamified Interface: Hypothesis Research

`redoc.section1.p1`
- RU: Компания обратилась с запросом на нестандартное переосмысление минималистичной системы.
- EN: The client requested a non-standard reimagining of a minimalist system.

`redoc.section1.p2`
- RU: Задача: редизайн двух экранов и поиск новых пользовательских решений в тёмной теме с геймифицированным подходом. Референсы: Star Wars Battlefront II и ARC Raiders.
- EN: The task: redesign two screens and find new UX solutions for a dark theme, using a gamified approach. References: Star Wars Battlefront II and ARC Raiders.

`redoc.section1.p3`
- RU: Концепция получила одобрение руководства, однако исследование выявило проблемы: декоративные элементы снижали скорость работы и рассеивали внимание операторов в условиях высокой когнитивной нагрузки.
- EN: Management approved the concept, but research showed problems: decorative elements slowed operators down and distracted them under high cognitive load.

`redoc.results.p1`
- RU: Два экрана Saas с интерфейсом в стиле современных компьютерных игр.
- EN: Two SaaS screens with a UI in the style of modern video games.

`redoc.results.p2`
- RU: От геймификации интерфейса заказчик отказался, но некоторые новые решения по фильтрации и организации информации, которые я реализовала в экспериментальных интерфейсах, вошли в финальный дизайн системы.
- EN: The client decided not to use a gamified UI, but some of my new solutions for filtering and organizing data from the experimental screens were included in the final product design.

`redoc.gallery.caption`
- RU: Экраны
- EN: Screens

### 3.3. Far Manor — `src/data/projects/far-manor.ts`

**Карточка на главной** (название уже на английском)

`farmanor.card.p1`
- RU: Редизайн интерфейса игры инди-разработчика. Механики опережали интерфейс: сильные системы подавались без обратной связи, игрок не понимал, что происходит.
- EN: A UI redesign for an indie game. The game mechanics were ahead of the interface: strong systems gave no feedback, and players did not understand what was happening.

`farmanor.card.p2`
- RU: Переработала ключевые экраны, собрала дизайн-систему. Собрала параметры в группы и развела их по вкладкам. Благодаря такой переработке в игре появились видимые состояния, счётчики прогресса и явные условия.
- EN: I redesigned key screens and built a design system. I grouped the parameters and organized them into tabs. As a result, the game now has visible states, progress counters, and clear conditions.

**Страница проекта**

`farmanor.about`
- RU: Игра инди-разработчика, находящаяся на https://itch.io/ в открытом доступе. Разработка игры продолжается.
- EN: An indie game, publicly available on https://itch.io/. Development is ongoing.

`farmanor.role.1`
- RU: Аудит интерфейса: разбор игровых механик и сбор списка проблем до отрисовки
- EN: UX/UI audit: analyzing game mechanics and listing usability issues before starting the design

`farmanor.role.2`
- RU: Информационная архитектура экранов и переработка навигации
- EN: Information architecture and navigation redesign

`farmanor.role.3`
- RU: UI-дизайн ключевых экранов: создание героя, профиль героя, бой, сборы участников свидания
- EN: UI design of key screens: character creation, hero profile, combat, date preparation

`farmanor.role.4`
- RU: Проектирование состояний: активные, выбранные, заблокированные, недоступные элементы
- EN: UI states: active, selected, locked, and disabled elements

`farmanor.role.5`
- RU: Дизайн-система: цвета, отступы, типографика, компоненты
- EN: Design system: colors, spacing, typography, components

`farmanor.role.6`
- RU: Разработка набора игровых иконок
- EN: Game icon set

`farmanor.role.7`
- RU: Инструменты: Figma (+ Figma Agents), Claude Design
- EN: Tools: Figma (+ Figma Agents), Claude Design

`farmanor.results.p1`
- RU: Редизайн интерфейса игры, работа продолжается. Переработана структура некоторых ключевых экранов, выстроена визуальная иерархия, введена система индикаторов и состояний вместо числовых значений и формул.
- EN: Game UI redesign, still in progress. Reworked the structure of several key screens, built a clear visual hierarchy, and replaced numbers and formulas with a system of indicators and states.

`farmanor.results.p2`
- RU: Создан набор игровых иконок. Собрана дизайн-система, на которой строятся новые экраны проекта.
- EN: Created a set of game icons. Built a design system that all new screens are based on.

`farmanor.gallery.before` — подпись повторяется у трёх пар картинок
- RU: Предыдущий дизайн
- EN: Previous design

`farmanor.gallery.after` — подпись повторяется у трёх пар картинок
- RU: Скриншот нового реализованного интерфейса
- EN: Screenshot of the new UI, now live in the game

### 3.4. NDA — `src/data/projects/nda.ts`

**Карточка на главной** (название уже на английском)

`nda.card.p1`
- RU: Визуальная новелла инди-разработчика в жанре интерактивных историй, ориентированная на мобильные девайсы.
- EN: A visual novel with interactive stories by an indie developer, designed for mobile devices.

`nda.card.p2`
- RU: Проект в стадии разработки, я отвечаю полностью за интерфейс: ключевые экраны игры, масштабируемая дизайн-система. На сегодняшний день спроектировала UI читалки, каталог и карточку истории. Выстраиваю единый визуальный язык в футуристическом стиле.
- EN: The project is in development. I am responsible for the whole interface: key game screens and a scalable design system. So far, I have designed the reader UI, the catalog, and the story card. I am building a consistent visual language in a futuristic style.

**Страница проекта**

`nda.about`
- RU: Визуальная новелла инди-разработчика в жанре интерактивных историй.
- EN: A visual novel with interactive stories by an indie developer.

`nda.role.1`
- RU: UX/UI дизайн ключевых экранов
- EN: UX/UI design of key screens

`nda.role.2`
- RU: Проектирование дизайн-системы: компоненты, состояния, токены, единый визуальный язык
- EN: Design system: components, states, design tokens, and a consistent visual language

`nda.role.3`
- RU: Дизайн игровых иконок, валют, HUD-элементов и pop-up окон
- EN: Design of game icons, currencies, HUD elements, and pop-ups

`nda.role.4`
- RU: Проработка футуристического визуального стиля от концепта до финальных макетов
- EN: Futuristic visual style: from concept to final mockups

`nda.role.5`
- RU: Подготовка макетов и спецификаций для передачи в разработку
- EN: Preparing mockups and specifications for developer handoff

`nda.role.6`
- RU: Инструменты: Figma, Claude Design, Ideogram, ChatGPT
- EN: Tools: Figma, Claude Design, Ideogram, ChatGPT

`nda.results.intro`
- RU: Работа по проекту находится в активном процессе, но на сегодняшний день я уже сделала следующее:
- EN: The project is still in progress, but I have already done the following:

`nda.results.1`
- RU: Разработала часть масштабируемой дизайн-системы с компонентами, вариантами и состояниями
- EN: Built part of a scalable design system with components, variants, and states

`nda.results.2`
- RU: Создала UI каталога, читалки и карточек в едином футуристическом стиле
- EN: Designed the UI for the catalog, reader, and cards in a consistent futuristic style

`nda.results.3`
- RU: Создала серию игровых иконок и HUD-элементов, выдержанных как единый набор
- EN: Created a series of game icons and HUD elements that work as one consistent set

`nda.results.4`
- RU: Сформировала цветовую систему ролей и правила именования компонентов для консистентности
- EN: Created a color system for roles and naming rules for components to keep the design consistent

### 3.5. MVP Маркетплейса — `src/data/projects/marketplace-mvp.ts`

**Карточка на главной**

`marketplace.card.title`
- RU: MVP Маркетплейса
- EN: Marketplace MVP

`marketplace.card.p1`
- RU: Я спроектировала приложение с нуля в рамках учебного проекта. По итогу разработаны более 60+ экранов продукта в светлой и тёмной темах (всего 120+ экранов).
- EN: I designed this app from scratch as a student project. I created 60+ product screens in light and dark themes (120+ screens in total).

`marketplace.card.p2`
- RU: Работа велась по полному циклу дизайн-процесса, близкому к реальной продуктовой разработке: от аналитики и постановки задач до финального UI.
- EN: Throughout the project, I followed a full-cycle design process closely modeled after real-world product development, encompassing everything from initial analytics and task definition to the final UI.

**Страница проекта**

`marketplace.pageTitle` — на странице проекта название написано иначе, чем на карточке
- RU: Маркетплейс MVP
- EN: Marketplace MVP

`marketplace.about`
- RU: MVP мобильного приложения для маркетплейса одежды (учебный проект)
- EN: MVP of a mobile application for a clothing marketplace (student project)

`marketplace.role.1`
- RU: Спроектировала интерфейс маркетплейса одежды «с нуля» до финальных макетов.
- EN: Designed a clothing marketplace app from scratch to final mockups.

`marketplace.role.2`
- RU: Обосновывала решения данными исследований и бенчмаркингом конкурентов.
- EN: Based design decisions on research data and competitive benchmarking.

`marketplace.role.3`
- RU: Подготовила интерактивные прототипы и детализированный дизайн для iOS.
- EN: Created interactive prototypes and detailed UI designs for iOS.

`marketplace.role.4`
- RU: Собрала масштабируемый UI-кит, упрощающий дальнейшую разработку.
- EN: Built a scalable UI kit to make future development easier.

`marketplace.role.5`
- RU: Улучшала продукт на основе тестов и фидбека реальных пользователей.
- EN: Improved the product based on usability testing and feedback from real users.

`marketplace.role.6`
- RU: Инструменты: Figma, Midjourney, Photoshop, ChatGPT
- EN: Tools: Figma, Midjourney, Photoshop, ChatGPT

`marketplace.results.p1`
- RU: В результате работы было создано 120+ экранов: 60+ уникальных экранов в темной и светлой темах, а также разработана основная часть дизайн-системы.
- EN: Created 120+ screens: 60+ unique screens in dark and light themes. Also built most of the design system.

`marketplace.gallery.variables`
- RU: Дизайн-система | Variables
- EN: Design System | Variables

`marketplace.gallery.components`
- RU: Дизайн-система | Компоненты
- EN: Design System | Components

`marketplace.gallery.wireframes`
- RU: Вайрфреймы
- EN: Wireframes

`marketplace.gallery.concept`
- RU: Визуальная концепция
- EN: Visual concept

`marketplace.link`
- RU: Ссылка на проект в Figma
- EN: Figma link

### 3.6. Авеню Розе — `src/data/projects/avenue-rose.ts`

**Карточка на главной**

`avenue.card.title`
- RU: Авеню Розе
- EN: Blush Avenue

`avenue.card.p1`
- RU: Концептуальный проект, разработанный для компании, специализирующейся на сезонных игровых активациях для брендов.
- EN: A concept project for a company that creates seasonal game campaigns for brands.

`avenue.card.p2`
- RU: Разработала концепцию геймифицированного опыта для ритейл-бренда с целью привлечения молодой аудитории и стимулирования покупок в офлайн-магазинах.
- EN: I created a gamification concept for a retail brand to attract a younger audience and increase sales in physical stores.

**Страница проекта**

`avenue.about`
- RU: Концептуальный проект, разработанный для компании, специализирующейся на сезонных игровых активациях для брендов.
- EN: A concept project for a company that creates seasonal game campaigns for brands.

`avenue.role.1`
- RU: Разработка концепции игры на основе механики Block Puzzle с системой, включающей комбо-награды, еженедельный рейтинг и нарративный слой с персонажем
- EN: Designed a Block Puzzle game concept with a combo reward system, weekly leaderboard, and a narrative character layer

`avenue.role.2`
- RU: Проведение конкурентного анализа
- EN: Conducted competitive analysis

`avenue.role.3`
- RU: Проработка информационной архитектуры
- EN: Defined information architecture

`avenue.role.4`
- RU: Создание вайрфреймов
- EN: Created wireframes

`avenue.role.5`
- RU: UI дизайн нескольких экранов и формирование компонентов дизайн-системы
- EN: Designed the UI for several screens and created design system components

`avenue.role.6`
- RU: Генерация и доработка иллюстраций с помощью нейросетей
- EN: Generated and refined illustrations using AI tools

`avenue.role.7`
- RU: Инструменты: Figma, Nano Banana, Gemini, Claude Design, Photoshop
- EN: Tools: Figma, Nano Banana, Gemini, Claude Design, Photoshop

`avenue.results.1`
- RU: Разработала игровую концепцию для бренда: механики вовлечения, прогрессию и систему наград, ориентированные на молодую аудиторию и стимулирование офлайн-покупок.
- EN: Developed a branded game concept encompassing engagement mechanics, progression system, and reward structure targeting a younger audience and driving in-store purchases.

`avenue.results.2`
- RU: Проработала структуру приложения, пользовательские сценарии и engagement-механики, органично встраивающие знакомство с ассортиментом бренда в игровой процесс.
- EN: Defined the application structure, user flows, and engagement mechanics that organically introduce the brand’s product range within the game experience.

`avenue.results.3`
- RU: Разработала UI и базовые компоненты дизайн-системы
- EN: Designed the UI and basic design system components

`avenue.gallery.caption`
- RU: Экраны
- EN: Screens

---

## 4. Уже на английском — перевод не нужен

Проверьте только, что написание вас устраивает.

- **Переключатель языка:** RUS, ENG
- **Кнопки в блоке «Обо мне»:** Mobile Apps, Games, Saas
- **Соцсети:** Behance, LinkedIn, Telegram
- **Заголовки в «Навыках»:** AI, UX/UI, Soft Skills
- **Инструменты:** Figma, Photoshop, Illustrator, After Effects, Unity, Claude, ChatGPT, Gemini, Perplexity, Flux, Midjourney, Nano Banana, Seedream, Claude Design, Figma MCP, Figma agents, Claude Code
- **Названия проектов:** Aliens, Zombies, Robots; Re:Doc; Far Manor; NDA
- **Компании на страницах проектов:** AKPublish ltd, DL Games, Indie developer, Indie studio
- **Теги на карточках:** Game Interface, Mobile, Mobile App, Web, Saas, B2C, B2B, Gamification, UX/UI design
- **Теги на страницах проектов:** game interface, mobile, mobile app, web, saas, gamification, ux/ui design, B2C, B2B
- **Отзывы — должности и компании:** CEO, AKPublish ltd; Product Owner, Integrix; Senior UX designer, ex PlayStation; Owner, Far Manor
- **Отзывы — имя:** Amurobird
- **Подпись в галерее маркетплейса:** User Flow
- **Контакты:** artliyc@gmail.com, +381617305766, @Artliyc
