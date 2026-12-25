'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Newspaper, PlayCircle, Search, User } from 'lucide-react';
import { useI18n } from '@/providers/i18n-provider';

export function MobileBottomNav() {
  const pathname = usePathname();
  const { dict } = useI18n();

  const tabs = [
    { href: '/', label: dict.navigation.home, icon: Home },
    { href: '/news', label: dict.navigation.news, icon: Newspaper },
    { href: '/search', label: dict.navigation.explore, icon: Search },
    { href: '/videos', label: dict.navigation.videos, icon: PlayCircle },
    { href: '/profile', label: dict.navigation.profile, icon: User },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#281039]/10 bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="grid grid-cols-5">
        {tabs.map((tab) => {
          const active =
            tab.href === '/' ? pathname === '/' : pathname.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex flex-col items-center justify-center gap-1 py-2 text-[11px] font-semibold transition-colors"
              style={{ color: active ? '#F00F68' : '#6E5E7A' }}
            >
              <Icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
