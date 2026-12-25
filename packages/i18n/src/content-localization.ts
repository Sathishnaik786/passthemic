import type { SupportedLocale } from './locales';

export interface LocalizableContent {
  id: string;
  title: string;
  titleTe?: string | null;
  summary?: string | null;
  translations?: Partial<
    Record<
      SupportedLocale,
      {
        title?: string;
        summary?: string;
        status?: 'machine' | 'reviewed' | 'published';
        provider?: string;
      }
    >
  >;
}

export interface TranslationProvider {
  name: string;
  translate(
    text: string,
    targetLocale: SupportedLocale,
    sourceLocale?: SupportedLocale
  ): Promise<string>;
}

export interface LocalizedContentResult {
  title: string;
  summary: string | null;
  isTranslated: boolean;
  provider?: string;
}

export async function getLocalizedContent(
  content: LocalizableContent,
  targetLocale: SupportedLocale,
  provider?: TranslationProvider
): Promise<LocalizedContentResult> {
  if (targetLocale === 'en-IN') {
    return { title: content.title, summary: content.summary ?? null, isTranslated: false };
  }

  const existing = content.translations?.[targetLocale];
  if (existing?.title) {
    return {
      title: existing.title,
      summary: existing.summary ?? content.summary ?? null,
      isTranslated: true,
      provider: existing.provider ?? 'editorial',
    };
  }

  if (targetLocale === 'te-IN' && content.titleTe) {
    return {
      title: content.titleTe,
      summary: content.summary ?? null,
      isTranslated: true,
      provider: 'editorial',
    };
  }

  if (provider) {
    const translatedTitle = await provider.translate(content.title, targetLocale, 'en-IN');
    return {
      title: translatedTitle,
      summary: content.summary ?? null,
      isTranslated: translatedTitle !== content.title,
      provider: provider.name,
    };
  }

  return { title: content.title, summary: content.summary ?? null, isTranslated: false };
}
