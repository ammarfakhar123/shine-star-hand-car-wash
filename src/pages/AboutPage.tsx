import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import CallToActionSection from '../components/CallToActionSection';
import ImageLightbox from '../components/ImageLightbox';
import ResponsiveCarousel from '../components/ResponsiveCarousel';
import { WHY_CHOOSE_US } from '../data/siteData';
import { IconCheck, IconArrowRight, IconClock, IconPin, IconExpand } from '../components/PremiumIcons';

const QUALITY_PILLARS = [
  {
    step: '01',
    title: 'Safe Snow Foam Pre-Wash',
    description:
      'Every exterior wash starts by softening surface grime and road salt so dirt lifts gently without abrasive scrubbing.',
    image: '/images/snow-foam-wash.jpg',
  },
  {
    step: '02',
    title: 'Careful Hand Washing',
    description:
      'Using soft wash mitts and clean rinse water, we clean bodywork, grilles, badges, and alloy wheels by hand.',
    image: '/images/hand-wash-mitt.jpg',
  },
  {
    step: '03',
    title: 'Clean Cabin Standards',
    description:
      'For Inside & Out, Mini Valet, and Full Valet packages, interiors are thoroughly vacuumed, wiped down, and glass is left streak-free.',
    image: '/images/dashboard-detailing.jpg',
  },
  {
    step: '04',
    title: 'Final Inspection & Finish',
    description:
      'Spray wax protection, dressed tyres, and a careful walk-around inspection ensure your car leaves looking fresh.',
    image: '/images/mini-valet-wax.jpg',
  },
];

export default function AboutPage() {
  const [lightbox, setLightbox] = useState<{
    title: string;
    description: string;
    imageSrc: string;
  } | null>(null);

  return (
    <div className="bg-white text-[#626472] overflow-x-hidden">
      <PageBanner
        title="About Shine Star Hand Car Wash"
        subtitle="Dedicated to careful hand car washing, reliable valeting, and honest pricing in the heart of Birmingham."
        breadcrumb="About Us"
        backgroundImage="/images/full-valet-prestige.jpg"
      />

      {/* About Shine Star + Our Story */}
      <section className="py-16 sm:py-28 bg-white">
        <div className="max-w-[1203px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="grid grid-cols-12 gap-3 sm:gap-4">
                <div className="col-span-7 rounded-[6px] overflow-hidden shadow-xl aspect-[4/5]">
                  <img
                    src="/images/snow-foam-wash.jpg"
                    alt="Snow foam hand car wash on SUV at Shine Star"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                  <div className="rounded-[6px] overflow-hidden shadow-lg aspect-square">
                    <img
                      src="/images/wheel-wax-gloss.jpg"
                      alt="Glossy alloy wheel and paint finish"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-[6px] bg-[#181725] text-white p-4 sm:p-6 flex-1 flex flex-col justify-center">
                    <p className="text-2xl sm:text-4xl font-semibold text-[#EE3131]">7 DAYS</p>
                    <p className="mt-1 text-[11px] sm:text-xs uppercase tracking-wider text-[#D1D1D3] font-medium">
                      Open Every Week
                      <br />
                      9:00 AM – 7:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <span className="block text-[14px] sm:text-[16px] font-medium uppercase text-[#EE3131]">
                OUR STORY
              </span>

              <h2 className="text-[28px] sm:text-[42px] font-semibold text-[#1E1E1E] leading-[1.2]">
                Birmingham hand car care built on trust &amp; detail
              </h2>

              <p className="text-[#626472] text-[15px] sm:text-[16px] leading-[26px] sm:leading-[28px]">
                Shine Star Hand Car Wash was established on Summer Lane, Birmingham with a clear
                purpose: to offer local motorists a dependable, thorough hand car wash and valeting
                service without automated brush damage or confusing pricing.
              </p>

              <p className="text-[#626472] text-[15px] sm:text-[16px] leading-[26px] sm:leading-[28px]">
                From compact city hatchbacks to large family SUVs and prestige vehicles, every car
                that pulls into our Yard &amp; Car Park at 314 Summer Lane receives focused,
                hands-on care.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-[6px] bg-[#F5F5F5] flex items-start gap-3">
                  <IconPin className="w-5 h-5 text-[#EE3131] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-[#1E1E1E]">Summer Lane Yard</p>
                    <p className="text-xs text-[#666979] mt-0.5">
                      314 Summer Lane, Birmingham B19 3RH
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-[6px] bg-[#F5F5F5] flex items-start gap-3">
                  <IconClock className="w-5 h-5 text-[#EE3131] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-[#1E1E1E]">Convenient Hours</p>
                    <p className="text-xs text-[#666979] mt-0.5">
                      Mon – Sun, 9:00 AM – 7:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 sm:py-24 bg-[#2B283B] text-white">
        <div className="max-w-[1203px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-[#181725] border border-white/10 rounded-[8px] p-7 sm:p-10 space-y-4">
              <span className="block text-[14px] sm:text-[15px] font-medium uppercase text-[#EE3131]">
                OUR MISSION
              </span>
              <h3 className="text-2xl sm:text-[30px] font-semibold leading-tight">
                Making quality vehicle care accessible every day
              </h3>
              <p className="text-[#D1D1D3] text-[15px] sm:text-[16px] leading-[26px] sm:leading-[28px]">
                Our mission is to deliver spotless hand-washed exteriors and refreshed, clean
                interiors at fair prices — giving every Birmingham driver pride in how their vehicle
                looks and feels on the road.
              </p>
            </div>

            <div className="bg-[#181725] border border-white/10 rounded-[8px] p-7 sm:p-10 space-y-4">
              <span className="block text-[14px] sm:text-[15px] font-medium uppercase text-[#EE3131]">
                CUSTOMER PROMISE
              </span>
              <h3 className="text-2xl sm:text-[30px] font-semibold leading-tight">
                Honest packages with zero guesswork
              </h3>
              <p className="text-[#D1D1D3] text-[15px] sm:text-[16px] leading-[26px] sm:leading-[28px]">
                From a quick £7 Wash &amp; Dry to our £50+ Full Valet, you always know what is
                included before we start. Simply share your car model for an exact quote tailored to
                your vehicle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment to Quality (Responsive Carousel on Mobile) */}
      <section className="py-16 sm:py-28 bg-[#F5F5F5]">
        <div className="max-w-[1203px] mx-auto px-4">
          <div className="text-center max-w-[640px] mx-auto mb-10 sm:mb-14">
            <span className="block text-[14px] sm:text-[16px] font-medium uppercase text-[#EE3131]">
              STANDARDS &amp; PROCESS
            </span>
            <h2 className="mt-2.5 sm:mt-3 text-[28px] sm:text-[42px] font-semibold text-[#1E1E1E] leading-[1.2]">
              Our commitment to quality
            </h2>
            <p className="mt-3 text-[#7A7C88] text-[15px] sm:text-[16px]">
              Every wash follows a structured hand-care routine to protect finishes and leave clean
              results.
            </p>
          </div>

          <ResponsiveCarousel
            breakpoint="lg"
            desktopGridClass="grid-cols-4 gap-6"
            slideWidthClass="w-[84%] sm:w-[48%]"
          >
            {QUALITY_PILLARS.map((pillar) => (
              <div
                key={pillar.step}
                className="h-full bg-white rounded-[8px] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.04)]"
              >
                <div className="relative h-40 bg-[#181725]">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 text-xs font-bold bg-[#EE3131] text-white px-2.5 py-0.5 rounded-[4px]">
                    {pillar.step}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-[19px] font-semibold text-[#1E1E1E]">{pillar.title}</h3>
                  <p className="mt-2 text-[14px] text-[#7A7C88] leading-[24px]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </ResponsiveCarousel>
        </div>
      </section>

      {/* Why Customers Choose Us */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1203px] mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
            <div>
              <span className="block text-[14px] sm:text-[16px] font-medium uppercase text-[#EE3131]">
                TRUSTED IN BIRMINGHAM
              </span>
              <h2 className="mt-2.5 text-[28px] sm:text-[42px] font-semibold text-[#1E1E1E] leading-[1.2]">
                Why customers choose us
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 bg-[#EE3131] hover:bg-[#D31A1A] text-white text-[14px] sm:text-[15px] font-medium px-6 py-3.5 rounded-[5px] transition-colors shrink-0 w-full sm:w-auto"
            >
              <span>Explore Packages &amp; Prices</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.id}
                className="bg-[#F6F6F6] rounded-[6px] p-6 flex items-start gap-3.5"
              >
                <span className="w-6 h-6 rounded-full bg-[#EE3131] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <IconCheck className="w-3.5 h-3.5" />
                </span>
                <div>
                  <h3 className="text-[19px] sm:text-[20px] font-semibold text-[#1E1E1E]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] sm:text-[15px] text-[#7A7C88] leading-[24px] sm:leading-[25px]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailing Photo Spotlight */}
      <section className="py-16 sm:py-24 bg-[#181725] text-white">
        <div className="max-w-[1203px] mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="block text-[14px] sm:text-[16px] font-medium uppercase text-[#EE3131]">
              OUR CRAFTSMANSHIP
            </span>
            <h2 className="mt-2.5 text-[28px] sm:text-[42px] font-semibold">
              Exterior shine &amp; spotless interiors
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  title: 'Full Interior & Leather Valeting',
                  description:
                    'Deep cabin vacuuming, stitched leather care, and spotless trim finishing.',
                  imageSrc: '/images/interior-valet.jpg',
                })
              }
              className="lg:col-span-7 group relative rounded-[8px] overflow-hidden bg-black min-h-[260px] sm:min-h-[320px] text-left cursor-pointer"
            >
              <img
                src="/images/interior-valet.jpg"
                alt="Interior vacuuming and valeting"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#1E1E1E] group-hover:bg-[#EE3131] group-hover:text-white flex items-center justify-center transition-colors">
                <IconExpand className="w-4 h-4" />
              </span>
              <div className="absolute bottom-5 left-5 right-5">
                <span className="text-xs font-medium uppercase tracking-wider text-[#EE3131]">
                  Cabin Care
                </span>
                <h3 className="text-xl sm:text-3xl font-semibold text-white mt-1">
                  Interior Vacuuming &amp; Deep Leather Cleaning
                </h3>
              </div>
            </button>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-6">
              <div className="relative rounded-[8px] overflow-hidden aspect-[16/9]">
                <img
                  src="/images/pressure-rinse.jpg"
                  alt="High-pressure snow foam rinse"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-lg sm:text-xl font-semibold">Hand Wash &amp; Foam Rinse</p>
                </div>
              </div>
              <div className="relative rounded-[8px] overflow-hidden aspect-[16/9]">
                <img
                  src="/images/hero-detailing.jpg"
                  alt="Hydrophobic gloss finish"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-lg sm:text-xl font-semibold">Mirror Gloss Finish</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CallToActionSection />

      <ImageLightbox
        isOpen={Boolean(lightbox)}
        onClose={() => setLightbox(null)}
        title={lightbox?.title ?? ''}
        description={lightbox?.description ?? ''}
        imageSrc={lightbox?.imageSrc ?? ''}
      />
    </div>
  );
}
