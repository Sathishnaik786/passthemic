import type { SupportedLanguage } from './translation.types';

const memoryCache = new Map<string, string>();
const inFlightRequests = new Map<string, Promise<string>>();

export function buildCacheKey(text: string, targetLang: SupportedLanguage): string {
  return `${targetLang}:${text.trim()}`;
}

export function getCachedTranslation(text: string, targetLang: SupportedLanguage): string | null {
  return memoryCache.get(buildCacheKey(text, targetLang)) ?? null;
}

export function setCachedTranslation(
  text: string,
  targetLang: SupportedLanguage,
  translated: string
): void {
  memoryCache.set(buildCacheKey(text, targetLang), translated);
}

export function getInFlightTranslation(key: string): Promise<string> | undefined {
  return inFlightRequests.get(key);
}

export function setInFlightTranslation(key: string, promise: Promise<string>): void {
  inFlightRequests.set(key, promise);
}

export function clearInFlightTranslation(key: string): void {
  inFlightRequests.delete(key);
}
