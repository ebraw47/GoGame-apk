'use client';

import { useRef } from 'react';
import Image from 'next/image';

type Shot = {
  src: string;
  alt: string;
  title: string;
};

export default function ScreenshotGallery({ shots }: { shots: Shot[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.min(280, Math.max(200, el.clientWidth * 0.7));
    el.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  return (
    <div className="relative container mx-auto px-4">
      <button
        type="button"
        onClick={() => scrollByAmount(-1)}
        aria-label="Previous screenshots"
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/90 border border-gray-700 text-accent hover:border-accent flex items-center justify-center shadow-lg"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path fillRule="evenodd" d="M7.72 12.53a.75.75 0 010-1.06l7.5-7.5a.75.75 0 111.06 1.06L9.31 12l6.97 6.97a.75.75 0 11-1.06 1.06l-7.5-7.5z" clipRule="evenodd" />
        </svg>
      </button>

      <div
        ref={scrollerRef}
        className="screenshot-gallery flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory px-12 md:px-16 py-2 pb-4"
        aria-label="GoGame app screenshots"
      >
        {shots.map((shot) => (
          <figure
            key={shot.src}
            className="screenshot-gallery-item bg-primary rounded-xl overflow-hidden border border-gray-800 shrink-0 snap-center w-[150px] sm:w-[180px] md:w-[200px] lg:w-[220px] hover:border-accent transition-colors"
          >
            <div className="relative w-full aspect-[9/16] bg-primary">
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 640px) 150px, (max-width: 768px) 180px, 220px"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="p-2.5 md:p-3 text-center text-xs md:text-sm text-accent font-semibold leading-snug">
              {shot.title}
            </figcaption>
          </figure>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scrollByAmount(1)}
        aria-label="Next screenshots"
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/90 border border-gray-700 text-accent hover:border-accent flex items-center justify-center shadow-lg"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 01-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 011.06-1.06l7.5 7.5z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
}
