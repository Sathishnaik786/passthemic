'use client';

import React from 'react';
import { useI18n } from '@/providers/i18n-provider';

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const { dir } = useI18n();

  return (
    <div dir={dir} className="mx-auto grid min-h-[calc(100vh-140px)] max-w-7xl grid-cols-1 lg:grid-cols-2">
      {/* Left Branding Panel */}
      <div className="flex flex-col justify-between bg-[#281039] p-8 text-white sm:p-12 lg:rounded-s-3xl">
        <div>
          <img
            src="/brand/logo-ondark.svg"
            alt="PASS THE MIC"
            className="h-9 w-auto"
          />
          <span className="mt-8 inline-block rounded-full bg-[#F00F68] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            BEYOND THE HEADLINES
          </span>
          <h2 className="mt-5 font-editorial text-3xl font-bold leading-tight sm:text-4xl">
            YOUR VOICE. YOUR STORY. YOUR PLATFORM.
          </h2>
          <p className="mt-4 max-w-md text-sm text-white/80">
            Independent bilingual journalism, unfiltered conversations, podcasts, and human-interest
            stories from Hyderabad, Telangana, and Andhra Pradesh.
          </p>
        </div>
        <p className="mt-8 border-t border-white/15 pt-4 text-xs text-white/60">
          English · తెలుగు · हिन्दी · العربية · Regional Digital Media
        </p>
      </div>

      {/* Right Authentication Panel */}
      <div className="flex items-center justify-center bg-[#F8F6F3] p-6 sm:p-10 lg:rounded-e-3xl">
        <div className="w-full max-w-md rounded-2xl border border-[#281039]/10 bg-white p-8 shadow-sm">
          {children}
        </div>
      </div>
    </div>
  );
}
