'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useDemoAuth } from '@/providers/demo-auth-provider';
import { AuthBrandPanel } from '@/components/AuthBrandPanel';

export default function LoginPage() {
  const router = useRouter();
  const { loginWithPhone, loginWithGoogle, loginWithApple } = useDemoAuth();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handlePhoneSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = loginWithPhone(phone);
    if (!res.ok) {
      setError(res.error ?? 'Invalid phone number');
      return;
    }
    router.push('/verify-otp');
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col overflow-hidden rounded-2xl border border-brand-purple/10 bg-brand-white shadow-sm lg:flex-row">
        <AuthBrandPanel />

        {/* Right Authentication Panel (48% on desktop) */}
        <div className="flex w-full items-center justify-center p-8 sm:p-12 lg:w-[48%]">
          <div className="w-full max-w-md">
            <span className="inline-block rounded-full bg-brand-magenta/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-magenta">
              Reader Account
            </span>
            <h1 className="mt-3 font-editorial text-3xl font-bold text-brand-purple">
              Welcome Back
            </h1>
            <p className="mt-1 text-xs text-brand-purple/70">
              Sign in to bookmark stories, join conversations, and submit your voice.
            </p>

            <form onSubmit={handlePhoneSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-brand-purple">
                  Mobile Number (India)
                </label>
                <div className="mt-1 flex items-center rounded-xl border border-brand-purple/20 bg-brand-ivory px-3">
                  <span className="pr-2 text-sm font-semibold text-brand-purple">+91</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98765 43210"
                    className="w-full bg-transparent py-2.5 text-sm text-brand-purple focus:outline-none"
                  />
                </div>
              </div>
              {error && <p className="text-xs text-brand-magenta">{error}</p>}
              <button
                type="submit"
                className="w-full rounded-full bg-brand-magenta py-3 text-sm font-semibold text-brand-white transition hover:bg-brand-purple"
              >
                Continue
              </button>
            </form>

            <div className="my-6 flex items-center gap-3 text-xs text-brand-purple/50">
              <div className="h-px flex-1 bg-brand-purple/10" />
              OR
              <div className="h-px flex-1 bg-brand-purple/10" />
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  loginWithGoogle();
                  router.push('/');
                }}
                className="w-full rounded-full border border-brand-purple/20 py-2.5 text-sm font-semibold text-brand-purple transition hover:border-brand-magenta"
              >
                Continue with Google
              </button>
              <button
                type="button"
                onClick={() => {
                  loginWithApple();
                  router.push('/');
                }}
                className="w-full rounded-full bg-brand-purple py-2.5 text-sm font-semibold text-brand-white transition hover:bg-brand-magenta"
              >
                Continue with Apple
              </button>
            </div>

            <p className="mt-6 text-center text-xs text-brand-purple/75">
              New to PASS THE MIC?{' '}
              <Link href="/register" className="font-semibold text-brand-magenta underline">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
