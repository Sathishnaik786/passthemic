import { SectionFeed } from '@/components/SectionFeed';

export default function PerspectivesPage() {
  return (
    <SectionFeed
      title="Perspectives"
      description="Editorial columns, essays, and informed viewpoints beyond the daily headlines."
      contentType="PERSPECTIVE"
      basePath="/news"
    />
  );
}
