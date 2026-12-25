export function AuthBrandPanel() {
  return (
    <div className="hidden flex-col justify-between bg-brand-purple p-10 text-brand-white lg:flex lg:w-[52%] lg:p-14">
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-magenta font-editorial text-lg font-bold text-brand-white">
          P
        </span>
        <span className="font-editorial text-xl font-bold tracking-tight">
          PASS THE <span className="text-brand-magenta">MIC</span>
        </span>
      </div>

      <div className="my-12">
        <span className="inline-block rounded-full bg-brand-magenta px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-white">
          BEYOND THE HEADLINES
        </span>
        <h2 className="mt-4 font-editorial text-3xl font-bold leading-tight sm:text-4xl">
          YOUR VOICE. YOUR STORY. YOUR PLATFORM.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-brand-ivory/85 sm:text-base">
          Independent bilingual journalism, unfiltered conversations, podcasts, and
          human-interest stories from Hyderabad, Telangana, and Andhra Pradesh.
        </p>
      </div>

      <div className="border-t border-brand-white/15 pt-5 text-xs text-brand-ivory/70">
        English · తెలుగు · Regional Digital Media
      </div>
    </div>
  );
}
