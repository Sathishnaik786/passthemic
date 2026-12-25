import { SectionFeed } from '@/components/SectionFeed';

export default function PodcastsPage() {
  return (
    <SectionFeed
      title="Podcasts"
      description="Audio conversations and regional storytelling."
      contentType="PODCAST"
      basePath="/news"
    />
  );
}
