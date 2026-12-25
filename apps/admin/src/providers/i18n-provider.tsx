'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  getDictionary,
  getDirection,
  resolveLanguagePreference,
  type AppDictionary,
  type SupportedLocale,
} from '@passthemic/i18n';

const STORAGE_KEY = 'ptm_admin_locale';

interface AdminI18nContextValue {
  locale: SupportedLocale;
  setLocale: (locale: SupportedLocale) => void;
  dict: AppDictionary;
  dir: 'ltr' | 'rtl';
}

const AdminI18nContext = createContext<AdminI18nContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  dict: getDictionary(DEFAULT_LOCALE),
  dir: 'ltr',
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>(DEFAULT_LOCALE);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      const resolved = resolveLanguagePreference({
        userPreference: saved,
        deviceLocale: navigator.language,
      });
      setLocaleState(resolved);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    const dir = getDirection(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale]);

  const setLocale = (next: SupportedLocale) => {
    if (!(next in SUPPORTED_LOCALES)) return;
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <AdminI18nContext.Provider
      value={{
        locale,
        setLocale,
        dict: getDictionary(locale),
        dir: getDirection(locale),
      }}
    >
      {children}
    </AdminI18nContext.Provider>
  );
}

export function useAdminI18n() {
  return useContext(AdminI18nContext);
}
