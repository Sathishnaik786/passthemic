import { notFound } from 'next/navigation';
import { fetchContentBySlug } from '@/lib/api';
import { ContentBlockRenderer } from '@/components/ContentBlockRenderer';
import { ArticleInteractions } from '@/components/ArticleInteractions';
import { YouTubePlayer } from '@/components/YouTubePlayer';

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await fetchContentBySlug(slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="text-xs font-semibold uppercase tracking-wider text-brand-magenta">
        {article.region?.replace('_', ' ')} · {article.readingTimeMinutes} min read
      </div>
      <h1 className="mt-3 font-editorial text-3xl font-bold leading-tight text-brand-purple sm:text-4xl">
        {article.title}
      </h1>
      {article.subtitle && (
        <p className="mt-3 text-lg text-brand-purple/80">{article.subtitle}</p>
      )}
      {article.sourceAttribution &&
        (article.sourceAttribution.includes('youtube.com') ||
          article.sourceAttribution.includes('youtu.be')) && (
          <div className="mt-6">
            <YouTubePlayer url={article.sourceAttribution} title={article.title} />
          </div>
        )}
      <div className="mt-8 border-t border-brand-purple/10 pt-8">
        <ContentBlockRenderer blocks={article.blocks ?? []} />
      </div>
      <ArticleInteractions articleId={article.id} />
    </article>
  );
}
