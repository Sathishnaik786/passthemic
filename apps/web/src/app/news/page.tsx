import { SectionFeed } from '@/components/SectionFeed';
import { MobileNewsView } from '@/components/MobileNewsView';

export default function NewsPage() {
  return (
    <>
      <MobileNewsView />
      <div className="hidden md:block">
        <SectionFeed
          title="News"
          description="Verified regional reporting across Hyderabad, Telangana, and Andhra Pradesh."
          contentType="NEWS"
          basePath="/news"
        />
      </div>
    </>
  );
}
