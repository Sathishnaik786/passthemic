import { en } from '../../locales/en';
import { te } from '../../locales/te';
import {
  buildCacheKey,
  clearInFlightTranslation,
  getCachedTranslation,
  getInFlightTranslation,
  setCachedTranslation,
  setInFlightTranslation,
} from './translation-cache.service';
import type { SupportedLanguage, TranslationResult } from './translation.types';

const LOCALES = { en, te } as const;

export function getUiStrings(lang: SupportedLanguage) {
  return LOCALES[lang] ?? en;
}

/**
 * Translates dynamic text using cached results first, deduplicating concurrent
 * requests, and falling back to the original text if offline or unavailable.
 * Never overwrites the original text.
 */
export async function translateText(
  text: string,
  targetLang: SupportedLanguage,
  sourceLang: SupportedLanguage = 'en'
): Promise<TranslationResult> {
  const trimmed = text.trim();
  if (!trimmed || targetLang === sourceLang) {
    return {
      originalText: text,
      translatedText: text,
      sourceLang,
      targetLang,
      fromCache: true,
    };
  }

  const cached = getCachedTranslation(trimmed, targetLang);
  if (cached) {
    return {
      originalText: text,
      translatedText: cached,
      sourceLang,
      targetLang,
      fromCache: true,
    };
  }

  const key = buildCacheKey(trimmed, targetLang);
  const existing = getInFlightTranslation(key);
  if (existing) {
    const translatedText = await existing;
    return {
      originalText: text,
      translatedText,
      sourceLang,
      targetLang,
      fromCache: false,
    };
  }

  const requestPromise = (async () => {
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        trimmed
      )}&langpair=${sourceLang}|${targetLang}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as {
        responseData?: { translatedText?: string };
      };
      const translated = json?.responseData?.translatedText?.trim();
      if (translated && translated.length > 0) {
        setCachedTranslation(trimmed, targetLang, translated);
        return translated;
      }
      return text;
    } catch {
      return text;
    } finally {
      clearInFlightTranslation(key);
    }
  })();

  setInFlightTranslation(key, requestPromise);
  const translatedText = await requestPromise;

  return {
    originalText: text,
    translatedText,
    sourceLang,
    targetLang,
    fromCache: false,
    failed: translatedText === text,
  };
}
