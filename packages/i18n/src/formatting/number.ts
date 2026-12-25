import type { SupportedLocale } from '../locales';

export function formatNumber(
  value: number,
  locale: SupportedLocale = 'en-IN',
  options?: Intl.NumberFormatOptions
): string {
  return new Intl.NumberFormat(locale, options).format(value);
}
