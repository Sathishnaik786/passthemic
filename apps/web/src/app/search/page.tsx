import Link from 'next/link';
import { fetchContentList } from '@/lib/api';
import { MobileExploreView } from '@/components/MobileExploreView';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = '' } = await searchParams;
  const results = q ? await fetchContentList({ q, limit: 20 }) : [];

  return (
    <>
      <MobileExploreView initialQuery={q} />
      <div className="mx-auto hidden max-w-4xl px-4 py-12 sm:px-6 md:block">
        <h1 className="font-editorial text-3xl font-bold text-brand-purple">Search</h1>
      <form className="mt-6 flex gap-3" action="/search" method="GET">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search stories, interviews, people..."
          className="w-full rounded-xl border border-brand-purple/20 bg-brand-white px-4 py-3 text-sm text-brand-purple focus:border-brand-magenta focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-xl bg-brand-magenta px-6 py-3 text-sm font-semibold text-brand-white hover:bg-brand-purple"
        >
          Search
        </button>
      </form>

      {q && (
        <div className="mt-8 space-y-4">
          <p className="text-sm text-brand-purple/70">
            Showing {results.length} result(s) for &ldquo;{q}&rdquo;
          </p>
          {results.map((item) => (
            <Link
              key={item.id}
              href={`/news/${item.slug}`}
              className="block rounded-xl border border-brand-purple/10 bg-brand-white p-5 hover:border-brand-magenta"
            >
              <h2 className="font-editorial text-lg font-bold text-brand-purple">{item.title}</h2>
              {item.summary && (
                <p className="mt-1 text-sm text-brand-purple/75">{item.summary}</p>
              )}
            </Link>
          ))}
        </div>
      )}
      </div>
    </>
  );
}
