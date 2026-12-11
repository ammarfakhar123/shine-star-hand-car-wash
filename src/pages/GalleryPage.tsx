import { useState } from 'react';
import PageBanner from '../components/PageBanner';
import CallToActionSection from '../components/CallToActionSection';
import ImageLightbox from '../components/ImageLightbox';
import ResponsiveCarousel from '../components/ResponsiveCarousel';
import { GALLERY_ITEMS, type GalleryItem } from '../data/siteData';
import { IconExpand } from '../components/PremiumIcons';

const CATEGORIES = [
  'All',
  'Snow Foam & Wash',
  'Interior Valeting',
  'Gloss & Finish',
] as const;

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeMedia, setActiveMedia] = useState<GalleryItem | null>(null);

  const items =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-white text-[#626472] overflow-x-hidden">
      <PageBanner
        title="Our Work & Photo Gallery"
        subtitle="Exterior hand car washes, snow foam pre-treatments, deep interior valeting, and showroom gloss finishes."
        breadcrumb="Gallery"
        backgroundImage="/images/wheel-wax-gloss.jpg"
      />

      {/* Filterable Photo Grid / Mobile Carousel */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1203px] mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8 sm:mb-10">
            <div>
              <span className="block text-[13px] font-medium uppercase text-[#EE3131]">
                SHINE STAR PORTFOLIO
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mt-1">
                Browse by Category
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 sm:px-4 py-2 rounded-[5px] text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-[#EE3131] text-white'
                      : 'bg-[#F5F5F5] hover:bg-zinc-200 text-[#1E1E1E]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <ResponsiveCarousel
            breakpoint="md"
            desktopGridClass="grid-cols-2 lg:grid-cols-3 gap-7"
            slideWidthClass="w-[84%] sm:w-[62%]"
          >
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveMedia(item)}
                className="h-full w-full group bg-white text-left shadow-[0px_12px_10px_#f1f1f1] border border-zinc-100 hover:border-zinc-200 transition-all cursor-pointer flex flex-col"
              >
                <div className="relative w-full h-[220px] sm:h-[247px] bg-[#181725] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-[#1E1E1E] group-hover:bg-[#EE3131] group-hover:text-white flex items-center justify-center transition-colors">
                    <IconExpand className="w-4 h-4" />
                  </span>
                </div>

                <div className="p-5 sm:p-6 pb-7 space-y-2">
                  <span className="block text-[12px] sm:text-[13px] font-medium uppercase text-[#EE3131]">
                    {item.category}
                  </span>
                  <h3 className="text-[19px] sm:text-[22px] font-medium text-[#1E1E1E] group-hover:text-[#EE3131] leading-[28px] sm:leading-[30px] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#666979] leading-[23px]">{item.description}</p>
                </div>
              </button>
            ))}
          </ResponsiveCarousel>
        </div>
      </section>

      <CallToActionSection />

      <ImageLightbox
        isOpen={Boolean(activeMedia)}
        onClose={() => setActiveMedia(null)}
        title={activeMedia?.title ?? ''}
        description={activeMedia?.description ?? ''}
        imageSrc={activeMedia?.src ?? ''}
        category={activeMedia?.category}
      />
    </div>
  );
}
