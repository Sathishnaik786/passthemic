import { SectionFeed } from '@/components/SectionFeed';

export default function ConversationsPage() {
  return (
    <SectionFeed
      title="Conversations"
      description="In-depth interviews and candid dialogues with leaders, creators, and changemakers."
      contentType="CONVERSATION"
      basePath="/news"
    />
  );
}
