'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export interface DemoUser {
  id: string;
  fullName: string;
  username: string;
  phone?: string;
  email?: string;
  bio?: string;
  location?: string;
  avatarDataUrl?: string;
  preferredLanguage: 'en' | 'te';
  role: string;
  provider: 'phone' | 'google' | 'apple' | 'register';
}

interface DemoAuthContextValue {
  user: DemoUser | null;
  isAuthenticated: boolean;
  pendingPhone: string | null;
  demoOtp: string;
  language: 'en' | 'te';
  setLanguage: (lang: 'en' | 'te') => void;
  loginWithPhone: (phone: string) => { ok: boolean; error?: string };
  verifyOtp: (otp: string) => { ok: boolean; error?: string };
  loginWithGoogle: () => void;
  loginWithApple: () => void;
  registerUser: (input: {
    fullName: string;
    phone: string;
    email?: string;
    username: string;
    preferredLanguage: 'en' | 'te';
  }) => void;
  updateProfile: (patch: Partial<Pick<DemoUser, 'fullName' | 'username' | 'email' | 'phone' | 'bio' | 'location' | 'avatarDataUrl' | 'preferredLanguage'>>) => void;
  logout: () => void;
}

const AUTH_KEY = 'ptm_web_demo_user';
const LANG_KEY = 'ptm_web_lang';

const DemoAuthContext = createContext<DemoAuthContextValue | null>(null);

export function DemoAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [pendingPhone, setPendingPhone] = useState<string | null>(null);
  const [demoOtp] = useState('123456');
  const [language, setLanguageState] = useState<'en' | 'te'>('en');

  useEffect(() => {
    try {
      const savedUser = window.localStorage.getItem(AUTH_KEY);
      if (savedUser) setUser(JSON.parse(savedUser));
      const savedLang = window.localStorage.getItem(LANG_KEY);
      if (savedLang === 'en' || savedLang === 'te') setLanguageState(savedLang);
    } catch {
      // Ignore malformed storage
    }
  }, []);

  function persistUser(next: DemoUser | null) {
    setUser(next);
    try {
      if (next) window.localStorage.setItem(AUTH_KEY, JSON.stringify(next));
      else window.localStorage.removeItem(AUTH_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  function setLanguage(lang: 'en' | 'te') {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore
    }
  }

  function loginWithPhone(phone: string) {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length < 10) {
      return { ok: false, error: 'Enter a valid 10-digit Indian mobile number.' };
    }
    setPendingPhone(`+91 ${cleaned.slice(-10)}`);
    return { ok: true };
  }

  function verifyOtp(otp: string) {
    if (otp.trim() !== demoOtp) {
      return { ok: false, error: `Invalid OTP. Use demo OTP: ${demoOtp}` };
    }
    persistUser({
      id: `demo-${Date.now()}`,
      fullName: 'Ananya Rao',
      username: 'ananya_rao',
      phone: pendingPhone ?? '+91 9876543210',
      preferredLanguage: language,
      role: 'Reader',
      provider: 'phone',
    });
    setPendingPhone(null);
    return { ok: true };
  }

  function loginWithGoogle() {
    persistUser({
      id: 'demo-google-1',
      fullName: 'Karthikeya Varma',
      username: 'karthikeya_v',
      email: 'karthikeya@gmail.com',
      preferredLanguage: language,
      role: 'Contributor',
      provider: 'google',
    });
  }

  function loginWithApple() {
    persistUser({
      id: 'demo-apple-1',
      fullName: 'Meghana Reddy',
      username: 'meghana_r',
      email: 'meghana@icloud.com',
      preferredLanguage: language,
      role: 'Journalist',
      provider: 'apple',
    });
  }

  function registerUser(input: {
    fullName: string;
    phone: string;
    email?: string;
    username: string;
    preferredLanguage: 'en' | 'te';
  }) {
    persistUser({
      id: `demo-reg-${Date.now()}`,
      fullName: input.fullName,
      username: input.username,
      phone: `+91 ${input.phone.replace(/\D/g, '').slice(-10)}`,
      email: input.email,
      preferredLanguage: input.preferredLanguage,
      role: 'Reader',
      provider: 'register',
    });
    setLanguage(input.preferredLanguage);
  }

  function updateProfile(
    patch: Partial<Pick<DemoUser, 'fullName' | 'username' | 'email' | 'phone' | 'bio' | 'location' | 'avatarDataUrl' | 'preferredLanguage'>>,
  ) {
    if (!user) return;
    const updated = { ...user, ...patch };
    persistUser(updated);
    if (patch.preferredLanguage) setLanguage(patch.preferredLanguage);
  }

  function logout() {
    persistUser(null);
  }

  return (
    <DemoAuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        pendingPhone,
        demoOtp,
        language,
        setLanguage,
        loginWithPhone,
        verifyOtp,
        loginWithGoogle,
        loginWithApple,
        registerUser,
        updateProfile,
        logout,
      }}
    >
      {children}
    </DemoAuthContext.Provider>
  );
}

export function useDemoAuth() {
  const ctx = useContext(DemoAuthContext);
  if (!ctx) throw new Error('useDemoAuth must be used inside DemoAuthProvider');
  return ctx;
}
