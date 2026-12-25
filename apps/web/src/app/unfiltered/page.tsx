import { SectionFeed } from '@/components/SectionFeed';

export default function UnfilteredPage() {
  return (
    <SectionFeed
      title="Unfiltered"
      description="Open, honest, and unfiltered community discussions."
      contentType="UNFILTERED"
      basePath="/news"
    />
  );
}
