import React, { createContext, useContext, useEffect, useState } from 'react';
import { I18nManager } from 'react-native';
import {
  DEFAULT_LOCALE,
  getDictionary,
  getDirection,
  isRtlLocale,
  type AppDictionary,
  type SupportedLocale,
} from '@passthemic/i18n';
import { apiRequest, getStoredToken, setStoredToken } from '../lib/api';

interface AuthUser {
  id: string;
  email: string;
  roles: string[];
}

export interface MobileComment {
  id: string;
  authorName: string;
  body: string;
  createdAt: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  language: 'en' | 'te';
  setLanguage: (lang: 'en' | 'te') => void;
  locale: SupportedLocale;
  setLocale: (locale: SupportedLocale) => void;
  dict: AppDictionary;
  dir: 'ltr' | 'rtl';
  bookmarks: string[];
  toggleBookmark: (id: string) => void;
  likes: string[];
  toggleLike: (id: string) => void;
  comments: Record<string, MobileComment[]>;
  addComment: (contentId: string, body: string) => void;
  deleteComment: (contentId: string, commentId: string) => void;
  login: (email: string, password: string) => Promise<string | null>;
  register: (displayName: string, email: string, password: string) => Promise<string | null>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguageState] = useState<'en' | 'te'>('en');
  const [locale, setLocaleState] = useState<SupportedLocale>(DEFAULT_LOCALE);

  const setLanguage = (lang: 'en' | 'te') => {
    setLanguageState(lang);
    setLocaleState(lang === 'te' ? 'te-IN' : 'en-IN');
  };

  const setLocale = (next: SupportedLocale) => {
    setLocaleState(next);
    setLanguageState(next === 'te-IN' ? 'te' : 'en');
    const rtl = isRtlLocale(next);
    if (I18nManager.isRTL !== rtl) {
      I18nManager.allowRTL(rtl);
      I18nManager.forceRTL(rtl);
    }
  };
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [likes, setLikes] = useState<string[]>([]);
  const [comments, setComments] = useState<Record<string, MobileComment[]>>({});

  function toggleBookmark(id: string) {
    setBookmarks((prev) => (prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]));
  }

  function toggleLike(id: string) {
    setLikes((prev) => (prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]));
  }

  function addComment(contentId: string, body: string) {
    const clean = body.trim();
    if (!clean) return;
    const item: MobileComment = {
      id: `mc-${Date.now()}`,
      authorName: user?.email.split('@')[0] ?? 'Reader',
      body: clean,
      createdAt: new Date().toLocaleDateString(),
    };
    setComments((prev) => ({
      ...prev,
      [contentId]: [item, ...(prev[contentId] ?? [])],
    }));
  }

  function deleteComment(contentId: string, commentId: string) {
    setComments((prev) => ({
      ...prev,
      [contentId]: (prev[contentId] ?? []).filter((c) => c.id !== commentId),
    }));
  }

  useEffect(() => {
    (async () => {
      const token = await getStoredToken();
      if (token) {
        const res = await apiRequest<{ userId: string; email: string; roles: string[] }>('/auth/me');
        if (res.success && res.data) {
          setUser({ id: res.data.userId, email: res.data.email, roles: res.data.roles });
        } else {
          await setStoredToken(null);
        }
      }
      setLoading(false);
    })();
  }, []);

  async function login(email: string, password: string) {
    const res = await apiRequest<{ accessToken: string; user: AuthUser }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (res.success && res.data) {
      await setStoredToken(res.data.accessToken);
      setUser(res.data.user);
      return null;
    }
    return res.error?.message ?? 'Login failed';
  }

  async function register(displayName: string, email: string, password: string) {
    const res = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ displayName, email, password, preferredLanguage: language }),
    });
    return res.success ? null : (res.error?.message ?? 'Registration failed');
  }

  async function logout() {
    await apiRequest('/auth/logout', { method: 'POST' });
    await setStoredToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        language,
        setLanguage,
        bookmarks,
        toggleBookmark,
        likes,
        toggleLike,
        comments,
        addComment,
        deleteComment,
        login,
        register,
        logout,
        locale,
        setLocale,
        dict: getDictionary(locale),
        dir: getDirection(locale),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
