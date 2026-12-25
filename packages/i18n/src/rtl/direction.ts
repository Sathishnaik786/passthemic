import { SUPPORTED_LOCALES, type SupportedLocale } from '../locales';

export function isRtlLocale(locale: SupportedLocale): boolean {
  return SUPPORTED_LOCALES[locale]?.rtl ?? false;
}

export function getDirection(locale: SupportedLocale): 'ltr' | 'rtl' {
  return isRtlLocale(locale) ? 'rtl' : 'ltr';
}
