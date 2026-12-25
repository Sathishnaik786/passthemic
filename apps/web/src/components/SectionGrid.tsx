'use client';

import { useState } from 'react';
import type { ContentSummary } from '@/lib/api';
import { ContentCard } from './ContentCard';

export function SectionGrid({ items, basePath }: { items: ContentSummary[]; basePath: string }) {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <ContentCard
          key={item.id}
          item={item}
          basePath={basePath}
          isPlaying={activeVideoId === item.id}
          onPlay={() => setActiveVideoId(item.id)}
          onClose={() => setActiveVideoId(null)}
        />
      ))}
    </div>
  );
}
