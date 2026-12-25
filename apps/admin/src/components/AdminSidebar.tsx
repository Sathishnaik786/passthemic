'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  Languages,
  Shield,
  BarChart3,
  Megaphone,
  CheckSquare,
  AlertTriangle,
  Bell,
  LifeBuoy,
  ScrollText,
  Settings,
  Users,
  LogIn,
} from 'lucide-react';
import { useDemoAdmin } from '@/lib/demo-store';
import { canAccessRoute } from '@/lib/rbac';

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/admin/notifications', label: 'Notifications', icon: Bell },
    ],
  },
  {
    label: 'Editorial',
    items: [
      { href: '/admin/content', label: 'Content Library', icon: FileText },
      { href: '/admin/content/create', label: 'Create Article', icon: PlusCircle },
      { href: '/admin/editorial/translations', label: 'Translations', icon: Languages },
      { href: '/admin/fact-checking', label: 'Fact Checking', icon: CheckSquare },
      { href: '/admin/submissions', label: 'Submissions', icon: FileText },
    ],
  },
  {
    label: 'Management',
    items: [
      { href: '/admin/users', label: 'Users', icon: Users },
      { href: '/admin/roles', label: 'Roles & Matrix', icon: Shield },
      { href: '/admin/moderation', label: 'Moderation', icon: AlertTriangle },
      { href: '/admin/support', label: 'Support', icon: LifeBuoy },
    ],
  },
  {
    label: 'Growth & System',
    items: [
      { href: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
      { href: '/admin/advertisements', label: 'Ads & Sponsors', icon: Megaphone },
      { href: '/admin/audit-logs', label: 'Audit Logs', icon: ScrollText },
      { href: '/admin/settings', label: 'Settings', icon: Settings },
    ],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { currentUser, rolePermissions } = useDemoAdmin();

  if (pathname === '/admin/login') return null;

  return (
    <aside className="hidden w-64 shrink-0 border-r border-brand-purple/10 bg-brand-white p-5 lg:block">
      <div className="mb-6">
        <div className="text-lg font-bold tracking-tight text-brand-purple">
          PASS THE <span className="text-brand-magenta">MIC</span>
        </div>
        <div className="mt-1 inline-block rounded bg-brand-magenta/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-magenta">
          {currentUser.role.replace(/_/g, ' ')}
        </div>
      </div>

      <nav className="space-y-5">
        {NAV_GROUPS.map((group) => {
          const visibleItems = group.items.filter((item) =>
            canAccessRoute(currentUser.role, item.href, rolePermissions),
          );
          if (visibleItems.length === 0) return null;
          return (
            <div key={group.label}>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-brand-purple/50">
                {group.label}
              </div>
              <ul className="space-y-1">
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                          active
                            ? 'bg-brand-purple text-brand-white'
                            : 'text-brand-purple/80 hover:bg-brand-ivory hover:text-brand-magenta'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}

        <div className="border-t border-brand-purple/10 pt-4">
          <Link
            href="/admin/login"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-brand-magenta hover:bg-brand-ivory"
          >
            <LogIn className="h-4 w-4" /> Switch Account / Login
          </Link>
        </div>
      </nav>
    </aside>
  );
}
