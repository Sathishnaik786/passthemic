import { SectionFeed } from '@/components/SectionFeed';

export default function ArticlesPage() {
  return (
    <SectionFeed
      title="Editorial Articles"
      description="Long-form journalism, investigative stories, and human-interest features."
      basePath="/articles"
    />
  );
}
