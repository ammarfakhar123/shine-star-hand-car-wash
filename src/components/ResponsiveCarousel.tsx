import { useRef, useState, useEffect, type ReactNode } from 'react';
import { IconArrowLeft, IconArrowRight } from './PremiumIcons';

interface ResponsiveCarouselProps {
  children: ReactNode[];
  desktopGridClass: string;
  breakpoint?: 'md' | 'lg';
  slideWidthClass?: string;
}

/**
 * Renders a smooth horizontal snap-scrolling carousel with prev/next arrows & indicator dots
 * on smaller viewports (mobile / tablet), seamlessly switching to a multi-column grid on desktop.
 */
export default function ResponsiveCarousel({
  children,
  desktopGridClass,
  breakpoint = 'lg',
  slideWidthClass = 'w-[84%] sm:w-[62%]',
}: ResponsiveCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const count = children.length;

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const handleScroll = () => {
      const firstChild = el.firstElementChild as HTMLElement | null;
      if (!firstChild) return;
      const step = firstChild.offsetWidth + 16;
      if (step <= 0) return;
      const idx = Math.round(el.scrollLeft / step);
      setActiveIndex(Math.min(Math.max(idx, 0), count - 1));
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [count]);

  const scrollToSlide = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.min(Math.max(idx, 0), count - 1);
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      el.scrollTo({ left: child.offsetLeft, behavior: 'smooth' });
      setActiveIndex(clamped);
    }
  };

  const carouselHiddenClass = breakpoint === 'lg' ? 'lg:hidden' : 'md:hidden';
  const gridVisibleClass = breakpoint === 'lg' ? 'hidden lg:grid' : 'hidden md:grid';

  return (
    <div>
      {/* Mobile / Tablet Snap Carousel */}
      <div className={carouselHiddenClass}>
        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3 -mx-4 px-4"
        >
          {children.map((child, idx) => (
            <div key={idx} className={`${slideWidthClass} shrink-0 snap-start`}>
              {child}
            </div>
          ))}
        </div>

        {/* Carousel Controls: Prev / Dots / Next */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            {children.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-7 bg-[#EE3131]' : 'w-2 bg-zinc-300'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full border border-zinc-200 bg-white text-[#1E1E1E] hover:bg-[#EE3131] hover:text-white hover:border-[#EE3131] disabled:opacity-40 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <IconArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === count - 1}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full border border-zinc-200 bg-white text-[#1E1E1E] hover:bg-[#EE3131] hover:text-white hover:border-[#EE3131] disabled:opacity-40 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <IconArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Grid */}
      <div className={`${gridVisibleClass} ${desktopGridClass}`}>{children}</div>
    </div>
  );
}
