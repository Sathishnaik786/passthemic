export interface ActiveAd {
  id: string;
  title: string;
  advertiserName: string;
  creativeUrl: string;
  targetUrl: string;
}

export function AdSlot({ ad }: { ad: ActiveAd | null }) {
  if (!ad) return null;

  return (
    <aside className="my-6 rounded-xl border border-brand-purple/15 bg-brand-white p-4">
      <div className="mb-2 text-[10px] font-bold uppercase tracking-widest text-brand-purple/60">
        Advertisement · {ad.advertiserName}
      </div>
      <a href={ad.targetUrl} target="_blank" rel="noopener noreferrer sponsored" className="block">
        <div className="font-editorial text-base font-semibold text-brand-purple hover:text-brand-magenta">
          {ad.title}
        </div>
      </a>
    </aside>
  );
}
