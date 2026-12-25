import { SectionFeed } from '@/components/SectionFeed';
import { MobileReelsView } from '@/components/MobileReelsView';

export default function VideosPage() {
  return (
    <>
      <MobileReelsView />
      <div className="hidden md:block">
        <SectionFeed
          title="Videos"
          description="Ground reports, explainers, and visual stories."
          contentType="VIDEO"
          basePath="/news"
        />
      </div>
    </>
  );
}
