import { createContext, useContext, type ReactNode } from 'react';
import type { Locale, TranslationKey } from './types';
import { defaultLocale } from './types';
import { translations } from './translations';

const I18nContext = createContext<Locale>(defaultLocale);

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <I18nContext.Provider value={locale}>{children}</I18nContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(I18nContext);
}

export function useT(): (key: TranslationKey) => string {
  const locale = useContext(I18nContext);
  return (key: TranslationKey) => {
    const record = translations[locale];
    if (!record) return key;
    return record[key] ?? key;
  };
}
