'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { useDemoAdmin } from '@/lib/demo-store';
import { DEMO_PASSWORD } from '@/lib/rbac';

const DEMO_ROLES = [
  {
    key: 'SUPER_ADMIN',
    label: 'Super Admin',
    email: 'admin@passthemic.in',
    description: 'Full unrestricted access.',
  },
  {
    key: 'EDITOR_IN_CHIEF',
    label: 'Editor-in-Chief',
    email: 'editor@passthemic.in',
    description: 'Editorial review and publishing.',
  },
  {
    key: 'FACT_CHECKER',
    label: 'Fact Checker',
    email: 'factcheck@passthemic.in',
    description: 'Fact-checking and verification.',
  },
  {
    key: 'JOURNALIST',
    label: 'Journalist',
    email: 'journalist@passthemic.in',
    description: 'Create and edit stories.',
  },
  {
    key: 'CONTRIBUTOR',
    label: 'Contributor',
    email: 'contributor@passthemic.in',
    description: 'Submit stories and drafts.',
  },
  {
    key: 'READER',
    label: 'Reader',
    email: 'reader@passthemic.in',
    description: 'Reader-level access.',
  },
];

export default function AdminLoginPage() {
  const router = useRouter();
  const { loginWithCredentials } = useDemoAdmin();
  const [email, setEmail] = useState('admin@passthemic.in');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState('SUPER_ADMIN');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const res = loginWithCredentials(email, password);
    if (!res.ok) {
      setSubmitting(false);
      setError(res.error ?? 'Invalid email or password. Please check your credentials.');
      return;
    }
    router.push('/admin/dashboard');
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F6F3] px-4 py-10">
      <div className="w-full max-w-[480px] rounded-2xl border border-[#E7E3DC] bg-white p-6 shadow-sm sm:p-8">
        {/* Branding */}
        <div className="text-center">
          <img
            src="/brand/logo-onlight.svg"
            alt="PASS THE MIC"
            className="mx-auto h-9 w-auto"
          />
          <h1 className="mt-4 text-2xl font-bold text-[#281039]">Admin Control Dashboard</h1>
          <span className="mt-2 inline-block rounded-full bg-[#F00F68]/10 px-3 py-1 text-[11px] font-semibold text-[#F00F68]">
            Standalone Demo Environment
          </span>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#281039]">
              Demo Staff Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                const val = e.target.value;
                setEmail(val);
                const matched = DEMO_ROLES.find(
                  (r) => r.email.toLowerCase() === val.trim().toLowerCase()
                );
                setSelectedRole(matched ? matched.key : '');
              }}
              placeholder="admin@passthemic.in"
              className="mt-1.5 w-full rounded-xl border border-[#E7E3DC] px-3.5 py-2.5 text-sm text-[#281039] focus:border-[#F00F68] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#281039]">Password</label>
            <div className="relative mt-1.5">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter demo password"
                className="w-full rounded-xl border border-[#E7E3DC] px-3.5 py-2.5 pr-10 text-sm text-[#281039] focus:border-[#F00F68] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#77727E]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-[#F00F68] py-2.5 text-sm font-bold text-white transition hover:opacity-95 disabled:opacity-60"
          >
            {submitting ? 'Signing in...' : 'Sign In to Demo'}
          </button>
        </form>

        {/* Quick Demo Role Selector */}
        <div className="mt-6 border-t border-[#E7E3DC] pt-5">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-[#77727E]">
            QUICK DEMO ROLE SELECTOR
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {DEMO_ROLES.map((r) => {
              const active = selectedRole === r.key;
              return (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => {
                    setSelectedRole(r.key);
                    setEmail(r.email);
                    setPassword(DEMO_PASSWORD);
                    setError(null);
                  }}
                  className={`rounded-xl border p-3 text-left transition ${
                    active
                      ? 'border-[#F00F68] bg-[#F00F68]/5'
                      : 'border-[#E7E3DC] bg-white hover:border-[#281039]/30'
                  }`}
                >
                  <p className="text-xs font-bold text-[#281039]">{r.label}</p>
                  <p className="mt-0.5 truncate text-[11px] text-[#77727E]">{r.email}</p>
                  <p className="mt-1 text-[11px] text-[#77727E]">{r.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-[11px] text-[#77727E]">
          Client-side demo authentication only. All data is stored locally in your browser.
        </p>
      </div>
    </div>
  );
}
