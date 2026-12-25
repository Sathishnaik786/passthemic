'use client';

import Link from 'next/link';
import { FileText, CheckCircle, Clock, Shield, BarChart3, Users } from 'lucide-react';
import { getAnalyticsSummary } from '@passthemic/mock-data';
import { useDemoAdmin } from '@/lib/demo-store';

const MODULES = [
  { href: '/admin/content', label: 'Content Library', icon: FileText, desc: 'Create, edit, and manage articles, videos, and podcasts.' },
  { href: '/admin/editorial/translations', label: 'Translation Queue', icon: CheckCircle, desc: 'Manage English & Telugu translations.' },
  { href: '/admin/content/create', label: 'Create New Article', icon: Clock, desc: 'Draft and publish new bilingual stories.' },
  { href: '/admin/roles', label: 'RBAC & Permissions', icon: Shield, desc: 'View 15 editorial & admin roles.' },
  { href: '/admin/analytics', label: 'Analytics & Reports', icon: BarChart3, desc: 'Readership and language distribution metrics.' },
  { href: '/admin/advertisements', label: 'Ads & Sponsorships', icon: Users, desc: 'Manage ad placements and sponsorships.' },
];

export default function AdminDashboardPage() {
  const { currentUser, articles, submissions } = useDemoAdmin();
  const summary = getAnalyticsSummary(articles);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <header className="flex items-center justify-between border-b border-brand-purple/10 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-magenta">
            {currentUser.role.replace(/_/g, ' ')} WORKSPACE
          </span>
          <h1 className="mt-1 text-3xl font-bold text-brand-purple">Editorial Dashboard</h1>
        </div>
        <Link
          href="/admin/content/create"
          className="rounded-full bg-brand-magenta px-5 py-2.5 text-sm font-semibold text-brand-white hover:bg-brand-purple"
        >
          + New Article
        </Link>
      </header>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-brand-purple/10 bg-brand-white p-4">
          <div className="text-xs text-brand-purple/70">Total Articles</div>
          <div className="mt-1 text-2xl font-bold text-brand-purple">{summary.totalArticles}</div>
        </div>
        <div className="rounded-xl border border-brand-purple/10 bg-brand-white p-4">
          <div className="text-xs text-brand-purple/70">Published</div>
          <div className="mt-1 text-2xl font-bold text-brand-magenta">{summary.publishedArticles}</div>
        </div>
        <div className="rounded-xl border border-brand-purple/10 bg-brand-white p-4">
          <div className="text-xs text-brand-purple/70">Drafts</div>
          <div className="mt-1 text-2xl font-bold text-brand-purple">{summary.draftArticles}</div>
        </div>
        <div className="rounded-xl border border-brand-purple/10 bg-brand-white p-4">
          <div className="text-xs text-brand-purple/70">Pending Submissions</div>
          <div className="mt-1 text-2xl font-bold text-brand-purple">
            {submissions.filter((s) => s.status === 'PENDING').length}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MODULES.map((mod) => {
          const Icon = mod.icon;
          return (
            <Link
              key={mod.href}
              href={mod.href}
              className="group rounded-xl border border-brand-purple/10 bg-brand-white p-6 transition hover:border-brand-magenta"
            >
              <Icon className="h-6 w-6 text-brand-magenta" />
              <h2 className="mt-4 text-lg font-bold text-brand-purple group-hover:text-brand-magenta">
                {mod.label}
              </h2>
              <p className="mt-1 text-sm text-brand-purple/75">{mod.desc}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
