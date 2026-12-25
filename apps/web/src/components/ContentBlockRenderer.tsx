import type { ContentBlock } from '@passthemic/types';

export function ContentBlockRenderer({ blocks }: { blocks: ContentBlock[] }) {
  if (!Array.isArray(blocks) || blocks.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6 text-base leading-relaxed text-brand-purple/90">
      {blocks.map((block) => {
        const text = typeof block.data.text === 'string' ? block.data.text : '';
        switch (block.type) {
          case 'heading':
            return (
              <h2 key={block.id} className="font-editorial text-2xl font-bold text-brand-purple">
                {text}
              </h2>
            );
          case 'quote':
            return (
              <blockquote
                key={block.id}
                className="border-l-4 border-brand-magenta bg-brand-white px-6 py-4 font-editorial text-lg italic text-brand-purple"
              >
                {text}
              </blockquote>
            );
          case 'callout':
            return (
              <div
                key={block.id}
                className="rounded-xl border border-brand-magenta/30 bg-brand-white p-5 text-sm text-brand-purple"
              >
                {text}
              </div>
            );
          case 'paragraph':
          default:
            return <p key={block.id}>{text}</p>;
        }
      })}
    </div>
  );
}
