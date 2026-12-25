import { DEFAULT_LOCALE, SUPPORTED_LOCALES, type SupportedLocale } from './locales';

export interface LanguagePreferenceInput {
  userPreference?: string | null;
  orgDefault?: string | null;
  deviceLocale?: string | null;
}

export function normalizeLocale(input?: string | null): SupportedLocale | null {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (trimmed in SUPPORTED_LOCALES) {
    return trimmed as SupportedLocale;
  }
  const base = trimmed.split(/[-_]/)[0]?.toLowerCase();
  if (base === 'en') return 'en-IN';
  if (base === 'hi') return 'hi-IN';
  if (base === 'te') return 'te-IN';
  if (base === 'ar') return 'ar';
  return null;
}

/**
 * Resolves the active locale in priority order:
 * 1. Explicit authenticated user preference
 * 2. Organization/platform default
 * 3. Supported device locale
 * 4. English fallback ('en-IN')
 */
export function resolveLanguagePreference(input: LanguagePreferenceInput): SupportedLocale {
  return (
    normalizeLocale(input.userPreference) ??
    normalizeLocale(input.orgDefault) ??
    normalizeLocale(input.deviceLocale) ??
    DEFAULT_LOCALE
  );
}
