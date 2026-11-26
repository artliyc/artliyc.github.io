import type { ImageMetadata } from 'astro';
import type { L, Resolved } from '../../i18n';

/** Text that differs between languages, or a plain string that stays the same (names, tags). */
type Text = string | L;

/** A paragraph block or a bulleted list inside a text section. */
export type TextBlock = { paragraphs: L[] } | { list: L[] };

export interface TextSection {
  title: L;
  blocks: TextBlock[];
}

export interface GalleryImage {
  src: ImageMetadata;
  /** Slot size in px at the 402px frame; the slot scales down on narrower screens. */
  width: number;
  height: number;
  fit?: 'cover' | 'contain';
}

export interface GalleryItemData {
  caption?: Text;
  /**
   * list — captioned column of screens; single — one captioned image;
   * grid — two columns of phone screens.
   */
  layout: 'list' | 'single' | 'grid';
  images: GalleryImage[];
  /**
   * Desktop: size of each image in px of the 1920 frame and the gap between
   * them. Images line up in a row unless `column` is set.
   */
  desktop: { width: number; height: number; gap?: number; column?: boolean };
}

export interface ProjectLink {
  label: L;
  href: string;
  qr?: ImageMetadata;
  /** Placed under the results text (on desktop at the bottom of the column) instead of after the gallery. */
  inResults?: boolean;
}

export interface ProjectData {
  slug: string;

  /** Card on the main page. */
  title: Text;
  description: L[];
  tags: string[];
  thumbnail: ImageMetadata;
  /**
   * Crop of the thumbnail inside its 330×260 slot, in percent of the slot
   * (taken from the Figma image fill). Omitted when the image simply covers it.
   */
  crop?: { top: number; left: number; width: number; height: number };

  /** Project page. */
  pageTitle?: Text;
  company?: Text;
  meta: { tags: string; about: L };
  /** Desktop widths of the role and results columns in px of the 1920 frame; 748 and 590 by default. */
  desktopColumns?: { role: number; results: number };
  sections: TextSection[];
  /** Groups are separated by 30px, items inside a group by 16px. */
  gallery: GalleryItemData[][];
  link?: ProjectLink;
}

/** A project with the texts of one language, as the components receive it. */
export type Project = Resolved<ProjectData>;
export type GalleryItem = Resolved<GalleryItemData>;
