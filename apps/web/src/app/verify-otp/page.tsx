'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { useDemoAuth } from '@/providers/demo-auth-provider';
import { AuthBrandPanel } from '@/components/AuthBrandPanel';

function maskPhone(phone: string | null): string {
  const digits = (phone ?? '+91 9876543210').replace(/\D/g, '');
  const last4 = digits.slice(-4) || '3210';
  return `+91 ••••••${last4}`;
}

export default function VerifyOtpPage() {
  const router = useRouter();
  const { pendingPhone, verifyOtp } = useDemoAuth();
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [resentMsg, setResentMsg] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  function handleDigitChange(index: number, value: string) {
    const clean = value.replace(/\D/g, '');
    if (!clean) {
      const next = [...digits];
      next[index] = '';
      setDigits(next);
      return;
    }

    if (clean.length > 1) {
      const pasted = clean.slice(0, 6).split('');
      const next = [...digits];
      pasted.forEach((char, i) => {
        if (index + i < 6) next[index + i] = char;
      });
      setDigits(next);
      setError(null);
      const nextFocus = Math.min(index + pasted.length, 5);
      inputRefs.current[nextFocus]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = clean;
    setDigits(next);
    setError(null);
    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < 6) {
      setError('Please enter all 6 digits.');
      return;
    }
    setVerifying(true);
    setError(null);
    setTimeout(() => {
      const res = verifyOtp(code);
      setVerifying(false);
      if (!res.ok) {
        setError('Invalid verification code. Please try again.');
        return;
      }
      setVerified(true);
      setTimeout(() => router.push('/'), 600);
    }, 300);
  }

  function handleResend() {
    if (secondsLeft > 0) return;
    setSecondsLeft(30);
    setResentMsg(true);
    setTimeout(() => setResentMsg(false), 3000);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col overflow-hidden rounded-2xl border border-brand-purple/10 bg-brand-white shadow-sm transition-all duration-300 lg:flex-row">
        <AuthBrandPanel />

        {/* Right OTP Panel (48% on desktop) */}
        <div className="flex w-full items-center justify-center p-8 sm:p-12 lg:w-[48%]">
          <div className="w-full max-w-md">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-magenta hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
            </Link>

            <div className="mt-5 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-magenta/10 text-brand-magenta">
              <ShieldCheck className="h-6 w-6" />
            </div>

            <h1 className="mt-4 font-editorial text-3xl font-bold text-brand-purple">
              Verify Your Number
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-brand-purple/75">
              Enter the 6-digit verification code for{' '}
              <strong className="text-brand-purple">{maskPhone(pendingPhone)}</strong>.{' '}
              <Link href="/login" className="font-semibold text-brand-magenta hover:underline">
                Change Mobile Number
              </Link>
            </p>

            {verified ? (
              <div className="mt-8 flex flex-col items-center rounded-2xl bg-brand-ivory p-6 text-center">
                <CheckCircle2 className="h-10 w-10 text-brand-magenta" />
                <p className="mt-2 font-editorial text-base font-bold text-brand-purple">
                  Verified! Redirecting...
                </p>
              </div>
            ) : (
              <form onSubmit={handleVerify} className="mt-6 space-y-5">
                <div className="flex justify-between gap-2">
                  {digits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        inputRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      aria-label={`OTP digit ${idx + 1}`}
                      value={digit}
                      onChange={(e) => handleDigitChange(idx, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(idx, e)}
                      className={`h-12 w-11 rounded-xl border bg-brand-ivory text-center text-lg font-bold text-brand-purple transition-all focus:scale-105 focus:border-brand-magenta focus:bg-brand-white focus:outline-none sm:h-14 sm:w-12 ${
                        error
                          ? 'border-brand-magenta'
                          : digit
                            ? 'border-brand-purple/40 bg-brand-white'
                            : 'border-brand-purple/20'
                      }`}
                    />
                  ))}
                </div>

                {error && <p className="text-xs font-semibold text-brand-magenta">{error}</p>}

                <button
                  type="submit"
                  disabled={verifying}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-magenta py-3 text-sm font-semibold text-brand-white transition hover:bg-brand-purple disabled:opacity-60"
                >
                  {verifying && <Loader2 className="h-4 w-4 animate-spin" />}
                  {verifying ? 'Verifying...' : 'Verify & Continue'}
                </button>
              </form>
            )}

            <div className="mt-5 text-center text-xs text-brand-purple/70">
              {secondsLeft > 0 ? (
                <span>
                  Resend code in <strong>00:{String(secondsLeft).padStart(2, '0')}</strong>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  className="font-semibold text-brand-magenta hover:underline"
                >
                  Resend Code
                </button>
              )}
              {resentMsg && (
                <p className="mt-1 text-xs font-semibold text-brand-purple">
                  A new verification code has been issued.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
