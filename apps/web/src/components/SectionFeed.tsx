import { fetchContentList } from '@/lib/api';
import { SectionGrid } from './SectionGrid';

export async function SectionFeed({
  title,
  description,
  contentType,
  basePath,
}: {
  title: string;
  description: string;
  contentType?: string;
  basePath: string;
}) {
  const items = await fetchContentList({ contentType, limit: 20 });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-brand-purple/10 pb-6">
        <h1 className="font-editorial text-3xl font-bold text-brand-purple sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-brand-purple/75">{description}</p>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-xl border border-brand-purple/10 bg-brand-white p-8 text-center">
          <p className="font-editorial text-lg font-semibold text-brand-purple">
            No stories found in this section.
          </p>
        </div>
      ) : (
        <SectionGrid items={items} basePath={basePath} />
      )}
    </div>
  );
}
