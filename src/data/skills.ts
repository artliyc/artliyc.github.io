import type { ImageMetadata } from 'astro';
import figma from '../assets/images/tools/figma.png';
import photoshop from '../assets/images/tools/photoshop.png';
import illustrator from '../assets/images/tools/illustrator.png';
import afterEffects from '../assets/images/tools/after-effects.png';
import unity from '../assets/images/tools/unity.png';
import claude from '../assets/images/ai/claude.png';
import chatgpt from '../assets/images/ai/chatgpt.png';
import gemini from '../assets/images/ai/gemini.png';
import perplexity from '../assets/images/ai/perplexity.png';

export interface Tool {
  name: string;
  /** Proficiency shown by the ring, 0–100. */
  level: number;
  icon: ImageMetadata;
  /** Icon box size in px, as in Figma. */
  width: number;
  height: number;
  /** Vertical nudge of the icon inside the circle, px. */
  offsetY?: number;
}

export const mainTools: Tool[] = [
  { name: 'Figma', level: 90, icon: figma, width: 63.46, height: 60.25 },
  { name: 'Photoshop', level: 90, icon: photoshop, width: 67.94, height: 67.94, offsetY: -3.24 },
  { name: 'Illustrator', level: 65, icon: illustrator, width: 70.13, height: 69.59 },
  { name: 'After Effects', level: 50, icon: afterEffects, width: 64.75, height: 64.75 },
  { name: 'Unity', level: 50, icon: unity, width: 64.75, height: 64.75 },
];

export const languageModels = [
  { name: 'Claude', icon: claude },
  { name: 'ChatGPT', icon: chatgpt },
  { name: 'Gemini', icon: gemini },
  { name: 'Perplexity', icon: perplexity },
];

export const generativeModels = ['Flux', 'Midjourney', 'Nano Banana', 'Seedream'];

export const workflowTools = ['Claude Design', 'Figma MCP', 'Figma agents', 'Claude Code'];

export const uxuiSkills = [
  { ru: 'UX-исследования', en: 'UX Research' },
  { ru: 'Пользовательские сценарии', en: 'User Flows' },
  { ru: 'Вайрфреймы', en: 'Wireframing' },
  { ru: 'Прототипирование', en: 'Prototyping' },
  { ru: 'Мокапы', en: 'UI Mockups' },
  { ru: 'Игровой интерфейс (меню, HUD, поп-апы)', en: 'Game UI Design: Menus, HUD, and Pop-ups' },
  { ru: 'Разработка дизайн-систем', en: 'Design Systems Development' },
  { ru: 'Визуальная иерархия', en: 'Visual Hierarchy' },
];

export const softSkills = [
  {
    ru: 'Фокус на бизнес-целях: дизайн-решения направлены на достижение конкретных задач.',
    en: 'Business-Goal Oriented: I focus on aligning design decisions with business objectives.',
  },
  {
    ru: 'Работа в ограничениях: сохраняю качество при жестких сроках и технических рамках.',
    en: 'Adept at Working Within Constraints: I can deliver high-quality results even under tight technical or time limitations.',
  },
  {
    ru: 'Открытость к фидбеку: использую критику как инструмент улучшения продукта.',
    en: 'Receptive to Feedback: I value constructive criticism as a tool for product improvement.',
  },
  {
    ru: 'Непрерывное развитие: регулярно развиваю навыки и углубляю экспертизу.',
    en: 'Committed to Continuous Growth: I am dedicated to ongoing self-education and professional development.',
  },
];

export const softSkillsNote = {
  ru: 'Кроме того, я обладаю более чем семилетним опытом в профессиональной фотографии, благодаря которому умею работать с композицией, цветами, визуальными приемами.',
  en: 'I also have over seven years of experience in professional photography, so I have a strong eye for composition, color, and visual techniques.',
};
