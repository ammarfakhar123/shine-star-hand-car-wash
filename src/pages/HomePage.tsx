import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BUSINESS_INFO,
  SERVICES as BASE_SERVICES,
  WHY_CHOOSE_US,
  PROCESS_SHOWCASE_IMAGES,
  GALLERY_ITEMS,
  buildServiceQuoteUrl,
  buildWhatsAppUrl,
  type GalleryItem,
} from '../data/siteData';
import {
  IconCheck,
  IconArrowRight,
  IconWhatsApp,
  IconPhone,
  IconExpand,
} from '../components/PremiumIcons';
import ImageLightbox from '../components/ImageLightbox';
import ResponsiveCarousel from '../components/ResponsiveCarousel';
import CallToActionSection from '../components/CallToActionSection';
import LocationSection from '../components/LocationSection';

const GALLERY_CATEGORIES = [
  'All',
  'Snow Foam & Wash',
  'Interior Valeting',
  'Gloss & Finish',
] as const;

/* ------------------------------------------------------------------
   PRICES — exactly as on the banner. Edit prices ONLY here.
   Images are taken from your existing siteData SERVICES (by position),
   falling back to the hero image if there are fewer than 5.
------------------------------------------------------------------- */
const FALLBACK_IMAGE = '/images/hero-banner.jpg';

const SERVICES = [
  {
    id: 'wash-and-go',
    name: 'Wash & Go',
    tagline: 'Quick exterior clean',
    small: 5,
    medLarge: 7,
    description: 'A fast hand wash to get your car looking fresh before you head off.',
    highlights: [
      'Hand wash + premium snow foam',
      'Wheels & tyres clean',
      'Dust off',
    ],
  },
  {
    id: 'wash-and-dry',
    name: 'Wash & Dry',
    tagline: 'Wash, windows & shine',
    small: 6,
    medLarge: 8,
    description: 'Hand wash with window clean and a dry finish, plus tyre shine.',
    highlights: [
      'Hand wash + premium snow foam',
      'Window clean & dry',
      'Clean + dust off & dry + tyre shine',
    ],
  },
  {
    id: 'mini-valet',
    name: 'Mini Valet',
    tagline: 'Inside & out refresh',
    small: 15,
    medLarge: 18,
    description: 'Hand wash with a vacuum and interior wipe-down for a fresh cabin.',
    highlights: [
      'Hand wash + vacuum',
      'Windows clean & dry',
      'Dashboard & seats wiped',
      'Tyre shine',
    ],
  },
  {
    id: 'extra-mini-valet',
    name: 'Extra Mini Valet',
    tagline: 'Mini valet + polish',
    small: 20,
    medLarge: 25,
    description: 'Everything in the mini valet with an added polish for extra gloss.',
    highlights: [
      'Hand wash + vacuum + polish',
      'Windows clean & dry + tyre shine',
      'Clean in & out',
      'Dashboard clean + polish',
    ],
  },
  {
    id: 'golden-valet',
    name: 'Golden Valet',
    tagline: 'Our full premium valet',
    small: 55,
    medLarge: 65,
    description: 'Our most complete package, a full interior and exterior deep clean.',
    highlights: [
      'Full interior & exterior',
      'Hand polish & wax finish',
      'Seats steamed & shampooed',
      'Doors matt, engine clean & boot',
      'Carpets shampooed',
    ],
  },
].map((s, i) => ({
  ...s,
  image: (BASE_SERVICES as Array<{ image?: string }>)[i]?.image ?? FALLBACK_IMAGE,
  priceDisplay: `From £${s.small}`,
  pricingBreakdown: [
    { label: 'Small', price: `£${s.small}` },
    { label: 'Medium & Large', price: `£${s.medLarge}` },
  ],
}));

const MEMBERSHIP = {
  name: 'Monthly Membership',
  tag: 'Best Value',
  subtitle: 'Unlimited Mini Valet',
  small: 55,
  large: 60,
};

const ADD_ONS = [
  { name: 'Gloss Cream Polish', price: 10 },
  { name: 'Ceramic Hybrid Wax', price: 15 },
];

const lowestPrice = Math.min(...SERVICES.map((s) => s.small));
const cheapest = SERVICES.find((s) => s.small === lowestPrice)!;

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<(typeof GALLERY_CATEGORIES)[number]>('All');
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);
  const [lightboxMedia, setLightboxMedia] = useState<{
    title: string;
    description: string;
    imageSrc: string;
    category?: string;
  } | null>(null);

  // Auto-scrolling services carousel (JS based) with drag/swipe + arrow buttons.
  // It does NOT pause on hover. It only pauses while you are dragging.
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const marqueeXRef = useRef(0);
  const marqueeNudgeRef = useRef(0); // pending px to glide after an arrow click
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartPosRef = useRef(0);
  const dragMovedRef = useRef(false);

  useEffect(() => {
    const SPEED = 0.03; // pixels per millisecond (0.03 = 30px/sec). Lower = slower.
    let last = performance.now();
    let raf = 0;

    const step = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      const el = marqueeTrackRef.current;

      if (el) {
        if (!draggingRef.current) {
          marqueeXRef.current += dt * SPEED;

          // smooth glide for arrow clicks
          const pending = marqueeNudgeRef.current;
          if (pending !== 0) {
            if (Math.abs(pending) < 0.5) {
              marqueeXRef.current += pending;
              marqueeNudgeRef.current = 0;
            } else {
              const part = pending * 0.14;
              marqueeXRef.current += part;
              marqueeNudgeRef.current -= part;
            }
          }
        }

        // seamless wrap (works for both directions)
        const half = el.scrollWidth / 2;
        if (half > 0) {
          marqueeXRef.current = ((marqueeXRef.current % half) + half) % half;
        }
        el.style.transform = `translate3d(${-marqueeXRef.current}px, 0, 0)`;
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const nudgeMarquee = (direction: 1 | -1) => {
    const cardStep = window.innerWidth >= 640 ? 354 : 314; // card width + gap
    marqueeNudgeRef.current += direction * cardStep;
  };

  const handleMarqueePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    draggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartPosRef.current = marqueeXRef.current;
    marqueeNudgeRef.current = 0;
  };

  const handleMarqueePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (!dragMovedRef.current && Math.abs(dx) > 6) {
      dragMovedRef.current = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
    if (dragMovedRef.current) {
      marqueeXRef.current = dragStartPosRef.current - dx;
    }
  };

  const handleMarqueePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };

  // stop accidental link click right after a drag
  const handleMarqueeClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragMovedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      dragMovedRef.current = false;
    }
  };

  const filteredGallery =
    activeCategory === 'All'
      ? GALLERY_ITEMS.slice(0, 6)
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeProcessPhoto = PROCESS_SHOWCASE_IMAGES[activeProcessIdx];

  const openGalleryLightbox = (item: GalleryItem) => {
    setLightboxMedia({
      title: item.title,
      description: item.description,
      imageSrc: item.src,
      category: item.category,
    });
  };

  return (
    <div className="bg-white text-[#626472] overflow-x-hidden">
      {/* HERO BANNER (100% inspired by dlcarspa.droitlab.com/home-three/) */}
      <section className="relative bg-[#181725] pt-[122px] sm:pt-[180px] lg:pt-[235px] pb-[90px] sm:pb-[140px] lg:pb-[160px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-banner.jpg"
            alt="Shine Star Hand Car Wash in Birmingham"
            className="w-full h-full object-cover object-[72%_center] sm:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#14131E] via-[#14131E]/85 sm:via-[#14131E]/75 to-[#14131E]/40 sm:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/45" />
        </div>

        <div className="relative max-w-[1203px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-[680px]"
          >
            <h1 className="text-[36px] sm:text-[56px] lg:text-[72px] font-medium text-white leading-[1.13] tracking-[-0.8px] sm:tracking-[-1px]">
              Give your car the shine it deserves
            </h1>

            <p className="mt-4 sm:mt-5 text-[16px] sm:text-[20px] font-normal text-white/85 leading-[26px] sm:leading-[32px] max-w-[560px]">
              Professional hand car wash and valeting services in Birmingham. Careful hand
              washing, snow foam, and spotless inside &amp; out care.
            </p>

            {/* Action Row */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-10">
              <Link
                to="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center bg-[#EE3131] hover:bg-[#D31A1A] text-white text-[15px] sm:text-[16px] font-medium leading-[24px] px-8 sm:px-9 py-4 sm:py-[18px] rounded-[5px] transition-colors shadow-lg"
              >
                Explore Our Services
              </Link>

              <a href={BUSINESS_INFO.phoneHref} className="group inline-flex sm:block items-center gap-3">
                <span className="block text-[13px] sm:text-[14px] text-white/75 sm:mb-1">
                  Call us
                </span>
                <span className="inline-flex items-center gap-2 text-[16px] font-medium sm:font-normal text-white group-hover:text-[#EE3131] transition-colors">
                  <IconPhone className="w-5 h-5 text-[#EE3131] sm:text-white group-hover:text-[#EE3131] transition-colors" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </span>
              </a>
            </div>

            {/* Bottom Verified Info Strip */}
            <div className="mt-9 sm:mt-12 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-5 text-[13px] sm:text-[15px] text-white">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-white hover:text-[#25D366] transition-colors"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#25D366]" />
                <span>Get a Quote on WhatsApp</span>
              </a>
              <span className="hidden sm:inline text-white/30">|</span>
              <span className="text-white/90 font-medium">{BUSINESS_INFO.openingHours}</span>
              <span className="hidden sm:inline text-white/30">|</span>
              <span className="text-white/80">314 Summer Lane, Birmingham B19 3RH</span>
            </div>
          </motion.div>
        </div>

        {/* Ragged Torn-Paper White Edge Transition */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none leading-none">
          <svg
            viewBox="0 0 1440 36"
            preserveAspectRatio="none"
            className="w-full h-5 sm:h-8 fill-white block"
          >
            <path d="M0,36 L0,20 L55,24 L110,14 L175,26 L245,16 L310,25 L390,12 L465,24 L540,17 L620,27 L700,13 L785,25 L860,16 L945,26 L1025,14 L1110,24 L1190,15 L1275,26 L1360,16 L1440,22 L1440,36 Z" />
          </svg>
        </div>
      </section>

      {/* TWO-COLUMN FEATURE BANNER CARDS */}
      <section className="bg-white pt-10 sm:pt-[90px] pb-4">
        <div className="max-w-[1203px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
            <div className="relative rounded-[6px] overflow-hidden min-h-[230px] sm:min-h-[265px] bg-[#181725] p-6 sm:p-9 flex flex-col justify-between group">
              <img
                src="/images/hand-wash-mitt.jpg"
                alt="Professional Hand Car Wash"
                className="absolute inset-0 w-full h-full object-cover object-right opacity-65 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#181725]/95 via-[#181725]/88 to-[#181725]/45" />

              <div className="relative z-10 space-y-2.5 sm:max-w-[65%]">
                <span className="inline-block text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider text-[#EE3131]">
                  Birmingham Hand Car Wash
                </span>
                <h3 className="text-[22px] sm:text-[26px] font-medium text-white leading-tight">
                  Welcome to Shine Star
                </h3>
                <p className="text-[14px] sm:text-[15px] text-white/90 leading-[24px] sm:leading-[26px]">
                  Hand car washing and valeting built on careful cleaning, affordable rates, and
                  customer satisfaction.
                </p>
              </div>

              <Link
                to="/about"
                className="relative z-10 mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-[#EE3232] hover:text-white transition-colors"
              >
                <span>Learn More</span>
                <IconArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative rounded-[6px] overflow-hidden min-h-[230px] sm:min-h-[265px] bg-[#EE3131] p-6 sm:p-9 flex flex-col justify-between group">
              <img
                src="/images/detailing-studio.jpg"
                alt="Complete Valeting Studio"
                className="absolute inset-0 w-full h-full object-cover object-right opacity-50 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#C81919]/95 via-[#EE3131]/90 to-[#EE3131]/55" />

              <div className="relative z-10 space-y-2.5 sm:max-w-[65%]">
                <span className="inline-block text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider text-white/85">
                  314 Summer Lane, B19 3RH
                </span>
                <h3 className="text-[22px] sm:text-[26px] font-medium text-white leading-tight">
                  Open 7 Days a Week
                </h3>
                <p className="text-[14px] sm:text-[15px] text-white/95 leading-[24px] sm:leading-[26px]">
                  Drive in anytime Monday to Sunday from 9:00 AM – 7:00 PM or message us for a
                  quick quote.
                </p>
              </div>

              <Link
                to="/contact"
                className="relative z-10 mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-white hover:text-[#181725] transition-colors"
              >
                <span>Get Directions</span>
                <IconArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION (Auto-scrolling carousel with arrows + drag/swipe) */}
      <section className="bg-white py-16 sm:py-[110px]">
        <div className="max-w-[1203px] mx-auto px-4">
          <div className="relative text-center max-w-[650px] mx-auto mb-10 sm:mb-14">
            <span
              aria-hidden="true"
              className="hidden sm:block text-[64px] lg:text-[78px] font-bold uppercase tracking-wider text-[#F5F5F5] leading-none select-none -mb-7"
            >
              CAR WASHING
            </span>
            <span className="relative z-10 block text-[14px] sm:text-[16px] font-medium uppercase text-[#EE3131]">
              OUR SERVICES
            </span>
            <h2 className="relative z-10 mt-2.5 sm:mt-3 text-[28px] sm:text-[42px] font-semibold text-[#1E1E1E] leading-[1.2]">
              Professional hand car wash &amp; valeting packages
            </h2>
            <p className="mt-3 sm:mt-4 text-[15px] sm:text-[16px] text-[#7A7C88] leading-[26px] sm:leading-[28px]">
              Clear, affordable pricing for small cars and SUVs. Send us your car model on WhatsApp
              for an exact quote.
            </p>
          </div>

          <div className="relative -mx-4">
            {/* Left arrow */}
            <button
              type="button"
              onClick={() => nudgeMarquee(-1)}
              aria-label="Previous services"
              className="absolute left-2 sm:left-4 top-[110px] sm:top-[125px] z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-[#1E1E1E] shadow-lg border border-zinc-200 hover:bg-[#EE3131] hover:text-white hover:border-[#EE3131] flex items-center justify-center transition-colors cursor-pointer"
            >
              <IconArrowRight className="w-5 h-5 rotate-180" />
            </button>

            {/* Right arrow */}
            <button
              type="button"
              onClick={() => nudgeMarquee(1)}
              aria-label="Next services"
              className="absolute right-2 sm:right-4 top-[110px] sm:top-[125px] z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-[#1E1E1E] shadow-lg border border-zinc-200 hover:bg-[#EE3131] hover:text-white hover:border-[#EE3131] flex items-center justify-center transition-colors cursor-pointer"
            >
              <IconArrowRight className="w-5 h-5" />
            </button>

            <div
              className="overflow-hidden py-3 px-4 cursor-grab active:cursor-grabbing select-none"
              style={{ touchAction: 'pan-y' }}
              onPointerDown={handleMarqueePointerDown}
              onPointerMove={handleMarqueePointerMove}
              onPointerUp={handleMarqueePointerEnd}
              onPointerCancel={handleMarqueePointerEnd}
              onClickCapture={handleMarqueeClickCapture}
              onDragStart={(e) => e.preventDefault()}
            >
              <div ref={marqueeTrackRef} className="flex w-max items-stretch will-change-transform">
                {[...SERVICES, ...SERVICES].map((service, idx) => (
                  <div
                    key={`${service.id}-${idx}`}
                    aria-hidden={idx >= SERVICES.length}
                    className="w-[290px] sm:w-[330px] mr-6 shrink-0 group bg-white hover:bg-[#F7F7F7] border border-zinc-200 rounded-[8px] overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.04)] hover:shadow-xl"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-[#181725] overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.name}
                          draggable={false}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                          <span className="text-[24px] font-bold text-white leading-none">
                            {service.priceDisplay}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 sm:p-6 pb-4">
                        <h3 className="text-[21px] sm:text-[22px] font-semibold text-[#1E1E1E]">
                          {service.name}
                        </h3>
                        <p className="text-[12px] font-medium uppercase tracking-wider text-[#EE3131] mt-0.5">
                          {service.tagline}
                        </p>

                        <div className="mt-4 bg-[#F5F5F5] rounded-[6px] px-3.5 py-2.5 space-y-1">
                          {service.pricingBreakdown.map((tier) => (
                            <div
                              key={tier.label}
                              className="flex items-center justify-between text-[14px]"
                            >
                              <span className="text-[#666979]">{tier.label}</span>
                              <span className="font-semibold text-[#1E1E1E]">{tier.price}</span>
                            </div>
                          ))}
                        </div>

                        <p className="mt-4 text-[14px] text-[#7A7C88] leading-[23px]">
                          {service.description}
                        </p>

                        <ul className="mt-4 space-y-1.5">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-[13px] text-[#626472]"
                            >
                              <IconCheck className="w-4 h-4 text-[#EE3131] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 pt-2">
                      <a
                        href={buildServiceQuoteUrl(service.name, service.priceDisplay)}
                        target="_blank"
                        rel="noopener noreferrer"
                        draggable={false}
                        tabIndex={idx >= SERVICES.length ? -1 : 0}
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#EE3131] hover:bg-[#D31A1A] text-white font-medium text-[15px] py-3 px-4 rounded-[5px] transition-colors"
                      >
                        <IconWhatsApp className="w-4 h-4" />
                        <span>Get a Quote</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* MONTHLY MEMBERSHIP + ADD-ONS (from banner) */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
            <div className="bg-[#181725] rounded-[8px] p-6 sm:p-8 text-white flex flex-col justify-between">
              <div>
                <span className="inline-block bg-[#EE3131] text-white text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-[4px]">
                  {MEMBERSHIP.tag}
                </span>
                <h3 className="mt-3 text-[24px] sm:text-[28px] font-semibold">
                  {MEMBERSHIP.name}
                </h3>
                <p className="mt-1 text-[13px] font-medium uppercase tracking-wider text-[#EE3131]">
                  {MEMBERSHIP.subtitle}
                </p>

                <div className="mt-5 bg-white/10 rounded-[6px] px-4 py-3 space-y-1.5">
                  <div className="flex items-center justify-between text-[15px]">
                    <span className="text-white/80">Small</span>
                    <span className="font-semibold">£{MEMBERSHIP.small}</span>
                  </div>
                  <div className="flex items-center justify-between text-[15px]">
                    <span className="text-white/80">Large</span>
                    <span className="font-semibold">£{MEMBERSHIP.large}</span>
                  </div>
                </div>
              </div>

              <a
                href={buildServiceQuoteUrl(MEMBERSHIP.name, `£${MEMBERSHIP.small} / £${MEMBERSHIP.large}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#EE3131] hover:bg-[#D31A1A] text-white font-medium text-[15px] py-3 px-4 rounded-[5px] transition-colors"
              >
                <IconWhatsApp className="w-4 h-4" />
                <span>Ask About Membership</span>
              </a>
            </div>

            <div className="bg-[#F5F5F5] rounded-[8px] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="block text-[13px] font-semibold uppercase tracking-wider text-[#EE3131]">
                  Extras
                </span>
                <h3 className="mt-2 text-[24px] sm:text-[28px] font-semibold text-[#1E1E1E]">
                  Add-ons
                </h3>

                <div className="mt-5 space-y-3">
                  {ADD_ONS.map((addOn) => (
                    <div
                      key={addOn.name}
                      className="flex items-center justify-between bg-white rounded-[6px] px-4 py-3 border border-zinc-200"
                    >
                      <span className="text-[15px] font-medium text-[#1E1E1E]">{addOn.name}</span>
                      <span className="text-[20px] font-bold text-[#EE3131]">£{addOn.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 border border-[#EE3131] text-[#EE3131] hover:bg-[#EE3131] hover:text-white font-medium text-[15px] py-3 px-4 rounded-[5px] transition-colors"
              >
                <IconWhatsApp className="w-4 h-4" />
                <span>Add to Your Wash</span>
              </a>
            </div>
          </div>

          <div className="mt-10 sm:mt-14 text-center">
            <Link
              to="/services"
              className="inline-flex items-center justify-center bg-white hover:bg-[#EE3131] text-[#EE3131] hover:text-white border border-[#EE3131] font-bold text-[15px] sm:text-[16px] uppercase px-9 sm:px-10 py-4 sm:py-[18px] rounded-[5px] transition-colors"
            >
              ALL SERVICES
            </Link>
          </div>
        </div>
      </section>

      {/* OUR PROCESS & PHOTO SHOWCASE (#2B283B) */}
      <section className="bg-[#2B283B] py-16 sm:py-[100px] text-white">
        <div className="max-w-[1203px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 sm:space-y-7">
              <div>
                <span className="block text-[14px] sm:text-[16px] font-medium uppercase text-[#EE3131]">
                  OUR WORK &amp; PROCESS
                </span>
                <h2 className="mt-2.5 sm:mt-3 text-[28px] sm:text-[42px] font-semibold text-white leading-[1.2]">
                  Easy and sure process towards clean cars
                </h2>
                <p className="mt-3 sm:mt-4 text-[15px] sm:text-[16px] text-[#9B9CA4] leading-[26px] sm:leading-[28px] max-w-lg">
                  From snow foam pre-wash to final microfibre drying, see how Shine Star Hand Car
                  Wash delivers consistent showroom care at 314 Summer Lane.
                </p>
              </div>

              <div className="space-y-5 pt-1">
                {[
                  {
                    num: '01',
                    title: 'Snow Foam & Gentle Hand Wash',
                    desc: 'Thick snow foam loosens dirt before soft hand washing protects paintwork.',
                  },
                  {
                    num: '02',
                    title: 'Deep Interior Vacuum & Wipe-Down',
                    desc: 'Thorough cabin vacuuming, brush detailing, and streak-free interior glass.',
                  },
                  {
                    num: '03',
                    title: 'Spray Wax & Tyre Shine Finish',
                    desc: 'Protective spray wax and crisp tyre dressing for a lasting Birmingham shine.',
                  },
                ].map((step) => (
                  <div key={step.num} className="flex items-start gap-4 sm:gap-5">
                    <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#EE3131]/15 border border-[#EE3131]/30 text-white text-[18px] sm:text-[20px] font-medium flex items-center justify-center shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="text-[18px] sm:text-[20px] font-medium text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[14px] sm:text-[16px] text-[#9B9CA4] leading-[24px] sm:leading-[26px]">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3.5 sm:space-y-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxMedia({
                    title: activeProcessPhoto.title,
                    description: activeProcessPhoto.description,
                    imageSrc: activeProcessPhoto.src,
                    category: activeProcessPhoto.category,
                  })
                }
                className="group relative w-full rounded-[8px] overflow-hidden aspect-video bg-[#181725] shadow-2xl border border-white/10 text-left cursor-pointer"
              >
                <img
                  src={activeProcessPhoto.src}
                  alt={activeProcessPhoto.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <span className="absolute top-3.5 right-3.5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 text-[#1E1E1E] group-hover:bg-[#EE3131] group-hover:text-white flex items-center justify-center transition-colors">
                  <IconExpand className="w-4 h-4" />
                </span>

                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-black/75 backdrop-blur-sm px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-[5px]">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#EE3131] font-semibold">
                    {activeProcessPhoto.category}
                  </p>
                  <p className="text-[14px] sm:text-[16px] font-medium text-white mt-0.5">
                    {activeProcessPhoto.title}
                  </p>
                </div>
              </button>

              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {PROCESS_SHOWCASE_IMAGES.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActiveProcessIdx(idx)}
                    aria-label={`View ${photo.title}`}
                    className={`rounded-[6px] overflow-hidden border transition-all cursor-pointer ${
                      idx === activeProcessIdx
                        ? 'border-[#EE3131] ring-2 ring-[#EE3131]/50 opacity-100'
                        : 'border-white/15 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-video bg-[#181725]">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US (Carousel on Mobile + 3-Col Grid on Desktop + Red Stats) */}
      <section className="bg-white py-16 sm:py-[115px]">
        <div className="max-w-[1203px] mx-auto px-4">
          <div className="text-center max-w-[640px] mx-auto mb-10 sm:mb-14">
            <span className="block text-[14px] sm:text-[16px] font-medium uppercase text-[#EE3131]">
              WHY CHOOSE US
            </span>
            <h2 className="mt-2.5 sm:mt-3 text-[28px] sm:text-[42px] font-semibold text-[#1E1E1E] leading-[1.2]">
              Quality hand car care trusted across Birmingham
            </h2>
          </div>

          <ResponsiveCarousel
            breakpoint="md"
            desktopGridClass="grid-cols-2 lg:grid-cols-3 gap-7"
            slideWidthClass="w-[84%] sm:w-[62%]"
          >
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.id}
                className="h-full group bg-[#F6F6F6] hover:bg-white border border-transparent hover:border-zinc-200 rounded-[8px] overflow-hidden transition-all duration-300 hover:shadow-lg"
              >
                <div className="relative h-44 bg-[#181725] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 text-[13px] font-bold uppercase tracking-wider bg-[#EE3131] text-white px-2.5 py-0.5 rounded-[4px]">
                    {item.num}
                  </span>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="text-[20px] sm:text-[21px] font-semibold text-[#1E1E1E] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] sm:text-[15px] text-[#7A7C88] leading-[24px] sm:leading-[25px]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </ResponsiveCarousel>

          {/* 4-Column Red Stats Counter Row */}
          <div className="mt-14 sm:mt-20 pt-10 sm:pt-14 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
            {[
              { value: `£${lowestPrice}`, label: `${cheapest.name} From` },
              { value: '7 Days', label: 'Open Every Week' },
              { value: String(SERVICES.length), label: 'Valet Packages' },
              { value: '9AM–7PM', label: 'Daily Opening Hours' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-[36px] sm:text-[54px] font-medium text-[#EE3131] leading-[1.15] tracking-[-1px]">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[15px] sm:text-[18px] font-medium text-[#1E1E1E]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR WORK GALLERY (Carousel on Mobile + 3-Col Grid on Desktop) */}
      <section className="bg-white py-16 sm:py-[115px]">
        <div className="max-w-[1203px] mx-auto px-4">
          <div className="text-center max-w-[654px] mx-auto mb-8 sm:mb-10">
            <span className="block text-[14px] sm:text-[16px] font-medium uppercase text-[#EE3131]">
              OUR GALLERY
            </span>
            <h2 className="mt-2.5 sm:mt-3 text-[28px] sm:text-[42px] font-semibold text-[#1E1E1E] leading-[1.2] tracking-[-0.5px]">
              Our latest washes, valets &amp; detailing results
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-12">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 sm:px-4 py-2 rounded-[5px] text-[12px] sm:text-[13px] font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                  activeCategory === category
                    ? 'bg-[#EE3131] text-white'
                    : 'bg-[#F5F5F5] hover:bg-zinc-200 text-[#1E1E1E]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <ResponsiveCarousel
            breakpoint="md"
            desktopGridClass="grid-cols-2 lg:grid-cols-3 gap-7"
            slideWidthClass="w-[84%] sm:w-[62%]"
          >
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openGalleryLightbox(item)}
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

          <div className="mt-10 sm:mt-12 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center bg-white hover:bg-[#EE3131] text-[#EE3131] hover:text-white border border-[#EE3131] font-bold text-[14px] sm:text-[15px] uppercase px-8 sm:px-9 py-4 rounded-[5px] transition-colors"
            >
              VIEW FULL GALLERY
            </Link>
          </div>
        </div>
      </section>

      <CallToActionSection />
      <LocationSection />

      <ImageLightbox
        isOpen={Boolean(lightboxMedia)}
        onClose={() => setLightboxMedia(null)}
        title={lightboxMedia?.title ?? ''}
        description={lightboxMedia?.description ?? ''}
        imageSrc={lightboxMedia?.imageSrc ?? ''}
        category={lightboxMedia?.category}
      />
    </div>
  );
}