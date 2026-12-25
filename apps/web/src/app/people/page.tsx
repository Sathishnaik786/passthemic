import { SectionFeed } from '@/components/SectionFeed';

export default function PeoplePage() {
  return (
    <SectionFeed
      title="People"
      description="Human-interest stories and community profiles from across the Telugu-speaking world."
      contentType="PEOPLE_PROFILE"
      basePath="/news"
    />
  );
}
