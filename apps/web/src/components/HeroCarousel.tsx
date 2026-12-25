'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    label: 'BEYOND THE HEADLINES',
    heading: 'YOUR VOICE. YOUR STORY. YOUR PLATFORM.',
    description:
      'Independent bilingual journalism, unfiltered conversations, podcasts, and human-interest stories from Hyderabad, Telangana, and Andhra Pradesh.',
    ctaLabel: 'Explore Latest News',
    ctaHref: '/news',
    image: 'https://picsum.photos/seed/news-1/1200/600',
  },
  {
    label: 'REGIONAL VOICES',
    heading: 'Stories That Deserve To Be Heard.',
    description: 'Discover in-depth conversations and perspectives from across Telangana and Andhra Pradesh.',
    ctaLabel: 'Explore Conversations',
    ctaHref: '/conversations',
    image: 'https://picsum.photos/seed/conv-1/1200/600',
  },
  {
    label: 'COMMUNITY',
    heading: 'Every Voice Has A Story.',
    description: 'Share your perspective, pitch local stories, and become part of the regional conversation.',
    ctaLabel: 'Submit Your Story',
    ctaHref: '/submit-story',
    image: 'https://picsum.photos/seed/people-1/1200/600',
  },
  {
    label: 'WATCH AND LISTEN',
    heading: 'Beyond Reading. Experience Every Story.',
    description: 'Discover regional video shorts, ground reports, interviews, and podcast episodes.',
    ctaLabel: 'Explore Videos',
    ctaHref: '/videos',
    image: 'https://picsum.photos/seed/persp-1/1200/600',
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = SLIDES[index];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden rounded-2xl bg-brand-purple text-brand-white shadow-sm"
    >
      <img
        src={slide.image}
        alt={slide.heading}
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-purple/95 via-brand-purple/80 to-brand-purple/40" />

      <div className="relative z-10 flex min-h-[340px] flex-col justify-center p-8 md:min-h-[400px] md:p-14">
        <span className="inline-block w-fit rounded-full bg-brand-magenta px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-white">
          {slide.label}
        </span>
        <h1 className="mt-4 max-w-3xl font-editorial text-3xl font-bold leading-tight sm:text-5xl">
          {slide.heading}
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-brand-ivory/90 sm:text-lg">
          {slide.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href={slide.ctaHref}
            className="inline-flex items-center gap-2 rounded-full bg-brand-magenta px-6 py-3 text-sm font-semibold text-brand-white transition hover:bg-brand-white hover:text-brand-purple"
          >
            {slide.ctaLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white transition hover:bg-brand-magenta"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={() => setIndex((prev) => (prev + 1) % SLIDES.length)}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white transition hover:bg-brand-magenta"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              i === index ? 'w-7 bg-brand-magenta' : 'w-2.5 bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
