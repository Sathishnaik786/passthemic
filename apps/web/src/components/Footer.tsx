import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-20 hidden bg-brand-purple text-brand-white md:block">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="font-editorial text-2xl font-bold tracking-tight">
            PASS THE <span className="text-brand-magenta">MIC</span>
          </div>
          <p className="mt-3 max-w-md text-sm text-brand-ivory/80">
            YOUR VOICE. YOUR STORY. YOUR PLATFORM. Independent bilingual journalism, conversations,
            podcasts, and community stories from Hyderabad, Telangana, and Andhra Pradesh.
          </p>
        </div>
        <div>
          <h3 className="font-editorial text-sm font-semibold uppercase tracking-wider text-brand-magenta">
            Sections
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-brand-ivory/80">
            <li><Link href="/news" className="hover:text-brand-white">News</Link></li>
            <li><Link href="/conversations" className="hover:text-brand-white">Conversations</Link></li>
            <li><Link href="/people" className="hover:text-brand-white">People</Link></li>
            <li><Link href="/perspectives" className="hover:text-brand-white">Perspectives</Link></li>
            <li><Link href="/podcasts" className="hover:text-brand-white">Podcasts</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-editorial text-sm font-semibold uppercase tracking-wider text-brand-magenta">
            Platform
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-brand-ivory/80">
            <li><Link href="/about" className="hover:text-brand-white">About Us</Link></li>
            <li><Link href="/editorial-policy" className="hover:text-brand-white">Editorial Policy</Link></li>
            <li><Link href="/submit-story" className="hover:text-brand-white">Submit a Story</Link></li>
            <li><Link href="/newsletter" className="hover:text-brand-white">Newsletter</Link></li>
            <li><Link href="/contact" className="hover:text-brand-white">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-white/10 px-4 py-6 text-center text-xs text-brand-ivory/60">
        © {new Date().getFullYear()} PASS THE MIC. All rights reserved.{' '}
        <Link href="/privacy" className="underline hover:text-brand-white">Privacy</Link> ·{' '}
        <Link href="/terms" className="underline hover:text-brand-white">Terms</Link>
      </div>
    </footer>
  );
}
