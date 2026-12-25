'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { useDemoAdmin } from '@/lib/demo-store';

export default function AdminLoginPage() {
  const router = useRouter();
  const { loginWithCredentials } = useDemoAdmin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = loginWithCredentials(email, password);
    if (!res.ok) {
      setError('Invalid email or password. Please check your credentials.');
      return;
    }
    router.push('/admin/dashboard');
  }

  return (
    <div className="flex min-h-screen w-full bg-brand-ivory">
      {/* Left Panel (55% on desktop) */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-brand-purple p-12 text-brand-white lg:flex lg:w-[55%]">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-magenta text-lg font-bold text-brand-white">
            P
          </span>
          <span className="text-xl font-bold tracking-tight">
            PASS THE <span className="text-brand-magenta">MIC</span>
          </span>
        </div>

        <div className="max-w-xl">
          <span className="inline-block rounded-full bg-brand-magenta px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-white">
            Beyond The Headlines
          </span>
          <h2 className="mt-5 text-4xl font-bold leading-tight">
            YOUR VOICE. YOUR STORY. YOUR PLATFORM.
          </h2>
          <p className="mt-4 text-base text-brand-ivory/80">
            Editorial Management System for regional journalism, bilingual publishing, fact-checking,
            and newsroom operations.
          </p>
        </div>

        <div className="border-t border-brand-white/15 pt-6 text-xs text-brand-ivory/60">
          © {new Date().getFullYear()} PASS THE MIC. Editorial &amp; Publishing Operations.
        </div>
      </div>

      {/* Right Panel (45% on desktop, 100% on mobile) */}
      <div className="flex w-full items-center justify-center px-6 py-12 lg:w-[45%]">
        <div className="w-full max-w-md rounded-2xl border border-brand-purple/10 bg-brand-white p-8 shadow-sm">
          <div className="flex items-center gap-2.5 lg:hidden">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-purple text-lg font-bold text-brand-white">
              P
            </span>
            <span className="text-xl font-bold tracking-tight text-brand-purple">
              PASS THE <span className="text-brand-magenta">MIC</span>
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold text-brand-purple lg:mt-0">Welcome back</h1>
          <p className="mt-1 text-xs text-brand-purple/70">
            Sign in to access the PASS THE MIC Editorial CMS
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-brand-purple">Work Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@passthemic.in"
                className="mt-1 w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 text-sm focus:border-brand-magenta focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-purple">Password</label>
              <div className="relative mt-1">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 pr-10 text-sm focus:border-brand-magenta focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-purple/60 hover:text-brand-magenta"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-brand-purple/80">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-brand-purple/30"
                />
                Remember me
              </label>
            </div>

            {error && <p className="text-xs font-semibold text-brand-magenta">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-full bg-brand-magenta py-3 text-sm font-semibold text-brand-white transition hover:bg-brand-purple"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 flex items-center justify-center gap-1.5 border-t border-brand-purple/10 pt-4 text-[11px] text-brand-purple/60">
            <Lock className="h-3.5 w-3.5" />
            <span>Authorized editorial &amp; administrative personnel only.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
