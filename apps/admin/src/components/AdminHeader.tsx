'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Bell, LogOut, User } from 'lucide-react';
import { useDemoAdmin } from '@/lib/demo-store';

export function AdminHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, notifications, logout } = useDemoAdmin();

  if (pathname === '/admin/login') return null;

  const unreadCount = notifications.filter((n) => !n.read).length;
  const pageTitle = pathname
    .replace('/admin/', '')
    .split('/')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' '))
    .join(' / ');

  return (
    <header className="flex items-center justify-between border-b border-brand-purple/10 bg-brand-white px-6 py-3.5">
      <div className="text-xs font-medium text-brand-purple/60">
        CMS <span className="mx-1.5">/</span>
        <span className="font-semibold text-brand-purple">{pageTitle || 'Dashboard'}</span>
      </div>

      <div className="flex items-center gap-4">
        <Link
          href="/admin/notifications"
          aria-label="Notifications"
          className="relative rounded-full p-2 text-brand-purple/75 hover:bg-brand-ivory hover:text-brand-magenta"
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-brand-magenta" />
          )}
        </Link>

        <Link
          href="/admin/profile"
          className="flex items-center gap-2 rounded-full bg-brand-ivory px-3 py-1.5 text-xs font-semibold text-brand-purple hover:text-brand-magenta"
        >
          <User className="h-3.5 w-3.5" />
          <span>{currentUser.displayName}</span>
          <span className="rounded bg-brand-purple/10 px-1.5 py-0.5 text-[10px] text-brand-purple">
            {currentUser.role.replace(/_/g, ' ')}
          </span>
        </Link>

        <button
          type="button"
          onClick={() => {
            logout();
            router.push('/admin/login');
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-brand-purple/20 px-3 py-1.5 text-xs font-semibold text-brand-purple hover:border-brand-magenta hover:text-brand-magenta"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>
    </header>
  );
}
