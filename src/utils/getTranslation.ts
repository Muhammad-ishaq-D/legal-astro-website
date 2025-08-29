import type { TranslationMap, TranslationRecord } from '../types/translations';

export default function getTranslation<T extends TranslationRecord = TranslationRecord>(
  translations: TranslationMap,
  currentLocale?: string,
  defaultLocale: string = 'en'
): T {
  const locale = currentLocale || defaultLocale;
  return translations[locale] || translations[defaultLocale] as T;
}
