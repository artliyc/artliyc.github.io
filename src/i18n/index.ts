import type { ImageMetadata } from 'astro';
import { url } from '../utils/url';

export type Locale = 'ru' | 'en';

/** A value given in both languages: `{ ru: 'Назад', en: 'Back' }`. */
export type L<T = string> = { ru: T; en: T };

/** The same shape with every `L` replaced by the value for one language. */
export type Resolved<T> =
  T extends L<infer U>
    ? U
    : T extends ImageMetadata
      ? T
      : T extends readonly (infer E)[]
        ? Resolved<E>[]
        : T extends object
          ? { [K in keyof T]: Resolved<T[K]> }
          : T;

export function getLocale(astro: { currentLocale?: string }): Locale {
  return astro.currentLocale === 'en' ? 'en' : 'ru';
}

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && Object.getPrototypeOf(value) === Object.prototype;

const isLocalized = (value: Record<string, unknown>) => {
  const keys = Object.keys(value);
  return keys.length === 2 && 'ru' in value && 'en' in value;
};

/** Imported images are passed through untouched: Astro relies on the original object. */
const isImage = (value: Record<string, unknown>) => 'src' in value && 'format' in value;

/** Picks the texts of one language out of data that mixes plain and `L` values. */
export function resolve<T>(value: T, locale: Locale): Resolved<T> {
  if (Array.isArray(value)) return value.map((item) => resolve(item, locale)) as Resolved<T>;
  if (isPlainObject(value) && !isImage(value)) {
    if (isLocalized(value)) return value[locale] as Resolved<T>;
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, resolve(item, locale)])) as Resolved<T>;
  }
  return value as Resolved<T>;
}

/**
 * Internal link inside one language version; Russian lives at the root.
 *
 *   localeUrl('en', '/projects/nda/') → '/en/projects/nda/'
 */
export function localeUrl(locale: Locale, path: string): string {
  return url(locale === 'ru' ? path : `/${locale}${path}`);
}

/**
 * The current page without the base path and the language prefix, so it can
 * be opened in the other language: '/en/projects/nda/' → '/projects/nda/'.
 */
export function pagePath(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const path = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return path.replace(/^\/en(?=\/|$)/, '') || '/';
}
