'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, Search, X, Globe, User } from 'lucide-react';
import { useDemoAuth } from '@/providers/demo-auth-provider';

const NAV_LINKS = [
  { href: '/', labelEn: 'Home', labelTe: 'హోమ్' },
  { href: '/news', labelEn: 'News', labelTe: 'వార్తలు' },
  { href: '/conversations', labelEn: 'Conversations', labelTe: 'సంభాషణలు' },
  { href: '/people', labelEn: 'People', labelTe: 'వ్యక్తులు' },
  { href: '/perspectives', labelEn: 'Perspectives', labelTe: 'దృక్కోణాలు' },
  { href: '/unfiltered', labelEn: 'Unfiltered', labelTe: 'అన్‌ఫిల్టర్డ్' },
  { href: '/videos', labelEn: 'Videos', labelTe: 'వీడియోలు' },
];

export function Navbar({ lang }: { lang?: 'en' | 'te' }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, logout, language, setLanguage } = useDemoAuth();
  const activeLang = lang ?? language;

  return (
    <header className="sticky top-0 z-50 border-b border-brand-purple/10 bg-brand-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <img
            src="/brand/logo-onlight.svg"
            alt="PASS THE MIC"
            className="h-8 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition ${
                  active ? 'font-semibold text-brand-magenta' : 'text-brand-purple/80 hover:text-brand-magenta'
                }`}
              >
                {activeLang === 'te' ? item.labelTe : item.labelEn}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/search"
            aria-label="Search"
            className="rounded-full p-2 text-brand-purple/80 transition hover:bg-brand-ivory hover:text-brand-magenta"
          >
            <Search className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setLanguage(activeLang === 'te' ? 'en' : 'te')}
            className="inline-flex items-center gap-1 rounded-full border border-brand-purple/20 px-2.5 py-1 text-xs font-semibold text-brand-purple transition hover:border-brand-magenta hover:text-brand-magenta"
          >
            <Globe className="h-3.5 w-3.5" />
            {activeLang === 'te' ? 'EN' : 'తెలుగు'}
          </button>

          {isAuthenticated && user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/profile"
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-ivory px-3 py-1.5 text-xs font-semibold text-brand-purple hover:text-brand-magenta"
              >
                <User className="h-3.5 w-3.5" />
                {user.fullName}
              </Link>
              <button
                type="button"
                onClick={logout}
                className="rounded-full border border-brand-magenta/40 px-3 py-1.5 text-xs font-semibold text-brand-magenta hover:bg-brand-magenta hover:text-brand-white"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/login"
                className="rounded-full border border-brand-purple/20 px-4 py-1.5 text-xs font-semibold text-brand-purple transition hover:border-brand-magenta hover:text-brand-magenta"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-brand-magenta px-4 py-1.5 text-xs font-semibold text-brand-white transition hover:bg-brand-purple"
              >
                Sign Up
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-brand-purple lg:hidden"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-brand-purple/10 bg-brand-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-brand-purple hover:text-brand-magenta"
              >
                {activeLang === 'te' ? item.labelTe : item.labelEn}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 border-t border-brand-purple/10 pt-3">
              {isAuthenticated ? (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setOpen(false)}
                    className="rounded-full bg-brand-ivory px-4 py-1.5 text-xs font-semibold text-brand-purple"
                  >
                    Profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setOpen(false);
                    }}
                    className="rounded-full border border-brand-magenta px-4 py-1.5 text-xs font-semibold text-brand-magenta"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-brand-purple/20 px-4 py-1.5 text-xs font-semibold text-brand-purple"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setOpen(false)}
                    className="rounded-full bg-brand-magenta px-4 py-1.5 text-xs font-semibold text-brand-white"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
