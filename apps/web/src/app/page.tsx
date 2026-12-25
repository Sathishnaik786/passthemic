import Link from 'next/link';
import { Mic, Play, Newspaper } from 'lucide-react';
import { fetchContentList } from '@/lib/api';
import { ContentCard } from '@/components/ContentCard';
import { HeroCarousel } from '@/components/HeroCarousel';
import { MobileHomeFeed } from '@/components/MobileHomeFeed';

export default async function HomePage() {
  const [latestStories, conversations] = await Promise.all([
    fetchContentList({ language: 'en', limit: 6 }),
    fetchContentList({ contentType: 'CONVERSATION', language: 'en', limit: 3 }),
  ]);

  return (
    <>
      <MobileHomeFeed />
      <div className="mx-auto hidden max-w-7xl px-4 py-10 sm:px-6 md:block lg:px-8">
        <HeroCarousel />

      {/* Top Stories Grid */}
      <section className="mt-12">
        <div className="flex items-center justify-between border-b border-brand-purple/10 pb-3">
          <h2 className="font-editorial text-2xl font-bold text-brand-purple">Top Stories</h2>
          <Link href="/news" className="text-xs font-semibold text-brand-magenta hover:underline">
            View all →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latestStories.map((story) => (
            <ContentCard key={story.id} item={story} basePath="/news" />
          ))}
        </div>
      </section>

      {/* Conversations */}
      <section className="mt-12">
        <div className="flex items-center justify-between border-b border-brand-purple/10 pb-3">
          <h2 className="font-editorial text-2xl font-bold text-brand-purple">Conversations</h2>
          <Link href="/conversations" className="text-xs font-semibold text-brand-magenta hover:underline">
            View all →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {conversations.map((item) => (
            <ContentCard key={item.id} item={item} basePath="/news" />
          ))}
        </div>
      </section>

      {/* Core Editorial Pillars */}
      <section className="mt-12 grid gap-6 md:grid-cols-3">
        <Link
          href="/news"
          className="group rounded-xl border border-brand-purple/10 bg-brand-white p-6 transition hover:border-brand-magenta"
        >
          <Newspaper className="h-7 w-7 text-brand-magenta" />
          <h2 className="mt-4 font-editorial text-xl font-bold text-brand-purple group-hover:text-brand-magenta">
            Regional News &amp; Analysis
          </h2>
          <p className="mt-2 text-sm text-brand-purple/75">
            Verified reporting across Hyderabad, Telangana, and Andhra Pradesh in English and Telugu.
          </p>
        </Link>

        <Link
          href="/conversations"
          className="group rounded-xl border border-brand-purple/10 bg-brand-white p-6 transition hover:border-brand-magenta"
        >
          <Mic className="h-7 w-7 text-brand-magenta" />
          <h2 className="mt-4 font-editorial text-xl font-bold text-brand-purple group-hover:text-brand-magenta">
            Conversations &amp; Podcasts
          </h2>
          <p className="mt-2 text-sm text-brand-purple/75">
            Long-form interviews, unfiltered discussions, and audio stories with changemakers.
          </p>
        </Link>

        <Link
          href="/videos"
          className="group rounded-xl border border-brand-purple/10 bg-brand-white p-6 transition hover:border-brand-magenta"
        >
          <Play className="h-7 w-7 text-brand-magenta" />
          <h2 className="mt-4 font-editorial text-xl font-bold text-brand-purple group-hover:text-brand-magenta">
            Video Spotlight
          </h2>
          <p className="mt-2 text-sm text-brand-purple/75">
            Visual storytelling, ground reports, and community spotlights.
          </p>
        </Link>
      </section>
      </div>
    </>
  );
}
