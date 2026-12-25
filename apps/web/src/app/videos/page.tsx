import { SectionFeed } from '@/components/SectionFeed';

export default function VideosPage() {
  return (
    <SectionFeed
      title="Videos"
      description="Ground reports, explainers, and visual stories."
      contentType="VIDEO"
      basePath="/news"
    />
  );
}
