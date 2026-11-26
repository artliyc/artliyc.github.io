import { resolve, type Locale } from '../../i18n';
import { aliensZombiesRobots } from './aliens-zombies-robots';
import { avenueRose } from './avenue-rose';
import { farManor } from './far-manor';
import { marketplaceMvp } from './marketplace-mvp';
import { nda } from './nda';
import { redoc } from './redoc';
import type { Project, ProjectData } from './types';

export type { Project } from './types';

/** Order of the cards on the main page. */
const projects: ProjectData[] = [aliensZombiesRobots, redoc, nda, marketplaceMvp, farManor, avenueRose];

export function getProjects(locale: Locale): Project[] {
  return projects.map((project) => resolve(project, locale));
}
