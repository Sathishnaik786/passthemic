'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useDemoAuth } from '@/providers/demo-auth-provider';
import { useI18n } from '@/providers/i18n-provider';
import { AuthLayout } from '@/components/auth/AuthLayout';

export default function RegisterPage() {
  const router = useRouter();
  const { registerUser } = useDemoAuth();
  const { dict } = useI18n();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<'en' | 'te'>('en');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    registerUser({ fullName, phone, email: email || undefined, username, preferredLanguage });
    router.push('/');
  }

  return (
    <AuthLayout>
      <span className="inline-block rounded-full bg-brand-magenta/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-magenta">
        Reader Account
      </span>
      <h1 className="mt-3 font-editorial text-3xl font-bold text-brand-purple">
        {dict.common.createAccount}
      </h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Full Name"
          className="w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 text-sm"
        />
        <input
          type="text"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          className="w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 text-sm"
        />
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Mobile Number (+91)"
          className="w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 text-sm"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email (optional)"
          className="w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 text-sm"
        />
        <select
          value={preferredLanguage}
          onChange={(e) => setPreferredLanguage(e.target.value as 'en' | 'te')}
          className="w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 text-sm"
        >
          <option value="en">English</option>
          <option value="te">తెలుగు (Telugu)</option>
        </select>
        <button
          type="submit"
          className="w-full rounded-xl bg-brand-magenta py-3 text-sm font-bold text-white transition hover:opacity-95"
        >
          {dict.common.createAccount}
        </button>
      </form>
      <p className="mt-5 text-center text-xs text-brand-purple/70">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-brand-magenta hover:underline">
          {dict.common.signIn}
        </Link>
      </p>
    </AuthLayout>
  );
}
