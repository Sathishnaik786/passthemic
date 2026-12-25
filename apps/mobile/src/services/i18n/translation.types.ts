export type SupportedLanguage = 'en' | 'te';

export interface TranslationResult {
  originalText: string;
  translatedText: string;
  sourceLang: SupportedLanguage;
  targetLang: SupportedLanguage;
  fromCache: boolean;
  failed?: boolean;
}
