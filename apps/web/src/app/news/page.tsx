import { SectionFeed } from '@/components/SectionFeed';

export default function NewsPage() {
  return (
    <SectionFeed
      title="News"
      description="Verified regional reporting across Hyderabad, Telangana, and Andhra Pradesh."
      contentType="NEWS"
      basePath="/news"
    />
  );
}
