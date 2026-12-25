import type { SupportedLocale } from '../locales';

export function formatDate(
  date: Date | string | number,
  locale: SupportedLocale = 'en-IN',
  options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' }
): string {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat(locale, options).format(d);
}

export function formatRelativeTime(
  value: number,
  unit: Intl.RelativeTimeFormatUnit,
  locale: SupportedLocale = 'en-IN'
): string {
  return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(value, unit);
}
