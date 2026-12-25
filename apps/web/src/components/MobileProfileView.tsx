'use client';

import Link from 'next/link';
import { Bookmark, CheckCircle2, ChevronRight, FileText, Heart, LogOut, Mic, PlusCircle } from 'lucide-react';
import { useDemoAuth } from '@/providers/demo-auth-provider';
import { useI18n } from '@/providers/i18n-provider';

const GUEST_BENEFITS = [
  'Save your favourite regional stories',
  'Like and comment on posts',
  'Publish your own posts',
  'Follow creators and communities',
  'Personalize your news feed',
];

export function MobileProfileView() {
  const { user, logout } = useDemoAuth();
  const { dict, dir } = useI18n();

  return (
    <div dir={dir} className="min-h-screen space-y-4 bg-[#F8F6F3] px-4 py-4 md:hidden">
      <h1 className="font-editorial text-xl font-extrabold text-[#281039]">
        {dict.navigation.profile}
      </h1>

      {user ? (
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#281039] text-xl font-bold text-white">
              {user.fullName[0]?.toUpperCase() ?? 'R'}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-bold text-[#281039]">{user.fullName}</span>
                <CheckCircle2 className="h-4 w-4 text-[#F00F68]" />
              </div>
              <p className="text-xs text-[#6E5E7A]">@{user.username}</p>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <Link
              href="/submit-story"
              className="flex-1 rounded-xl border border-[#281039] py-2 text-center text-xs font-bold text-[#281039]"
            >
              {dict.submitStory.title}
            </Link>
            <button
              type="button"
              onClick={logout}
              className="flex items-center justify-center gap-1 rounded-xl bg-[#F00F68]/10 px-4 py-2 text-xs font-bold text-[#F00F68]"
            >
              <LogOut className="h-3.5 w-3.5" />
              {dict.common.signOut}
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-white p-5 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#281039] text-white">
            <Mic className="h-7 w-7" />
          </div>
          <p className="mt-2 text-[11px] font-extrabold tracking-widest text-[#F00F68]">
            PASS THE MIC
          </p>
          <h2 className="mt-1 font-editorial text-lg font-extrabold text-[#281039]">
            Welcome to PASS THE MIC
          </h2>
          <p className="mt-1 text-xs text-[#6E5E7A]">Your voice, your stories, your region.</p>
          <div className="mt-4 flex gap-2">
            <Link
              href="/login"
              className="flex-1 rounded-xl bg-[#F00F68] py-2.5 text-xs font-bold text-white"
            >
              {dict.common.signIn}
            </Link>
            <Link
              href="/register"
              className="flex-1 rounded-xl border border-[#281039] py-2.5 text-xs font-bold text-[#281039]"
            >
              {dict.common.createAccount}
            </Link>
          </div>
          <ul className="mt-4 space-y-2 text-left text-xs text-[#281039]">
            {GUEST_BENEFITS.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <Heart className="h-3.5 w-3.5 shrink-0 text-[#F00F68]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="rounded-2xl bg-white p-3 shadow-sm">
        <Link href="/create" className="flex items-center gap-3 py-2.5 text-sm font-semibold text-[#281039]">
          <PlusCircle className="h-4 w-4" />
          <span className="flex-1">Create Post</span>
          <ChevronRight className="h-4 w-4 text-[#6E5E7A]" />
        </Link>
        <Link href="/submit-story" className="flex items-center gap-3 py-2.5 text-sm font-semibold text-[#281039]">
          <FileText className="h-4 w-4" />
          <span className="flex-1">{dict.submitStory.title}</span>
          <ChevronRight className="h-4 w-4 text-[#6E5E7A]" />
        </Link>
        <Link href="/bookmarks" className="flex items-center gap-3 py-2.5 text-sm font-semibold text-[#281039]">
          <Bookmark className="h-4 w-4" />
          <span className="flex-1">{dict.common.savedStories}</span>
          <ChevronRight className="h-4 w-4 text-[#6E5E7A]" />
        </Link>
      </div>
    </div>
  );
}
