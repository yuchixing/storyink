import type { Locale, TranslationKey } from './types';
import { defaultLocale, locales } from './types';
import { translations } from './translations';

export { defaultLocale, locales, translations };
export type { Locale, TranslationKey };

export function getLocaleFromPath(pathname: string): Locale {
  const segments = pathname.split('/').filter(Boolean);
  const firstSegment = segments[0];

  if (firstSegment && locales.includes(firstSegment as Locale)) {
    return firstSegment as Locale;
  }

  return defaultLocale;
}

export function t(locale: Locale, key: TranslationKey): string {
  const record = translations[locale];
  if (!record) {
    console.warn(`[i18n] Missing translations for locale: ${locale}`);
    return key;
  }

  const value = record[key];
  if (value === undefined) {
    console.warn(`[i18n] Missing key "${key}" for locale: ${locale}`);
    return key;
  }

  return value;
}

export function getAlternateLocalePath(pathname: string, targetLocale: Locale): string {
  const segments = pathname.split('/').filter(Boolean);
  const currentLocale = getLocaleFromPath(pathname);

  if (currentLocale === defaultLocale && !locales.includes(segments[0] as Locale)) {
    return `/${targetLocale}${pathname}`;
  }

  if (segments[0] === currentLocale) {
    const remainingPath = segments.slice(1).join('/');
    return remainingPath ? `/${targetLocale}/${remainingPath}` : `/${targetLocale}`;
  }

  return `/${targetLocale}${pathname}`;
}

export function generateLocalePaths<T extends { slug: string }>(
  items: T[],
  options?: { propName?: string; getSlug?: (item: T) => string }
): { params: { locale: string; slug: string }; props: Record<string, T> }[] {
  const propName = options?.propName ?? 'item';
  const paths: { params: { locale: string; slug: string }; props: Record<string, T> }[] = [];
  for (const locale of locales) {
    for (const item of items) {
      const slug = options?.getSlug ? options.getSlug(item) : item.slug;
      paths.push({ params: { locale, slug }, props: { [propName]: item } });
    }
  }
  return paths;
}


