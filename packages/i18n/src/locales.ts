export type SupportedLocale = 'en-IN' | 'hi-IN' | 'te-IN' | 'ar';

export interface LocaleMeta {
  code: SupportedLocale;
  shortCode: 'en' | 'hi' | 'te' | 'ar';
  name: string;
  nativeName: string;
  rtl: boolean;
}

export const SUPPORTED_LOCALES: Record<SupportedLocale, LocaleMeta> = {
  'en-IN': {
    code: 'en-IN',
    shortCode: 'en',
    name: 'English',
    nativeName: 'English',
    rtl: false,
  },
  'hi-IN': {
    code: 'hi-IN',
    shortCode: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    rtl: false,
  },
  'te-IN': {
    code: 'te-IN',
    shortCode: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    rtl: false,
  },
  ar: {
    code: 'ar',
    shortCode: 'ar',
    name: 'Arabic',
    nativeName: 'العربية',
    rtl: true,
  },
};

export const DEFAULT_LOCALE: SupportedLocale = 'en-IN';
