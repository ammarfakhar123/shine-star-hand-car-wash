import { useState } from 'react';
import PageBanner from '../components/PageBanner';
import CallToActionSection from '../components/CallToActionSection';
import ImageLightbox from '../components/ImageLightbox';
import { BUSINESS_INFO, SERVICES, buildServiceQuoteUrl, type ServiceItem } from '../data/siteData';
import { IconCheck, IconWhatsApp, IconPhone, IconExpand, IconCar } from '../components/PremiumIcons';

export default function ServicesPage() {
  const [previewService, setPreviewService] = useState<ServiceItem | null>(null);

  return (
    <div className="bg-white text-[#626472] overflow-x-hidden">
      <PageBanner
        title="Hand Car Wash & Valeting Services"
        subtitle="Transparent, honest pricing for hatchbacks, saloons, and SUVs at 314 Summer Lane, Birmingham."
        breadcrumb="Services"
        backgroundImage="/images/snow-foam-wash.jpg"
      />

      {/* Exact Price Note Banner */}
      <section className="bg-[#2B283B] text-white py-5 sm:py-6">
        <div className="max-w-[1203px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm sm:text-base font-medium text-white text-center md:text-left">
            Send us your car model and we&apos;ll provide an exact price.
          </p>
          <div className="flex flex-col sm:flex-row w-full md:w-auto items-center gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-medium px-4 py-2.5 rounded-[5px] transition-colors"
            >
              <IconPhone className="w-3.5 h-3.5 text-[#EE3131]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={buildServiceQuoteUrl('a Car Wash / Valet')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#EE3131] hover:bg-[#D31A1A] text-white text-xs font-medium px-4 py-2.5 rounded-[5px] transition-colors"
            >
              <IconWhatsApp className="w-3.5 h-3.5" />
              <span>Message Car Model on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Detailed Service Packages */}
      <section className="py-16 sm:py-28 bg-[#F5F5F5]">
        <div className="max-w-[1203px] mx-auto px-4 space-y-8 sm:space-y-10">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              className="bg-white rounded-[8px] overflow-hidden border border-zinc-200 shadow-[0_10px_28px_rgba(0,0,0,0.04)] grid grid-cols-1 lg:grid-cols-12"
            >
              <div
                className={`lg:col-span-5 relative min-h-[240px] sm:min-h-[340px] bg-[#181725] ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <span className="absolute top-4 left-4 bg-[#EE3131] text-white text-xs font-medium uppercase px-3.5 py-1.5 rounded-[5px]">
                  {service.badge}
                </span>

                <button
                  type="button"
                  onClick={() => setPreviewService(service)}
                  aria-label={`Enlarge ${service.name} photo`}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-[#EE3131] text-[#1E1E1E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <IconExpand className="w-4 h-4" />
                </button>

                <div className="absolute bottom-4 left-4">
                  <p className="text-[11px] uppercase tracking-wider text-white/75">Service Rate</p>
                  <p className="text-3xl sm:text-4xl font-semibold text-white">
                    {service.priceDisplay}
                  </p>
                </div>
              </div>

              <div
                className={`lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6 ${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wider text-[#EE3131]">
                        0{index + 1} / {service.tagline}
                      </span>
                      <h2 className="text-2xl sm:text-[36px] font-semibold text-[#1E1E1E] mt-1">
                        {service.name}
                      </h2>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {service.pricingBreakdown.map((tier) => (
                        <div
                          key={tier.label}
                          className="bg-[#181725] text-white px-3.5 py-2 rounded-[5px] flex items-center gap-2"
                        >
                          <IconCar className="w-4 h-4 text-[#EE3131]" />
                          <span className="text-xs text-[#D1D1D3]">{tier.label}:</span>
                          <span className="text-base sm:text-lg font-semibold text-white">
                            {tier.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-[#626472] text-[15px] sm:text-[16px] leading-[26px] sm:leading-[28px]">
                    {service.description}
                  </p>

                  <div className="pt-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1E1E1E] mb-3">
                      What&apos;s Included
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                      {service.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 bg-[#F5F5F5] rounded-[5px] px-3.5 py-2.5"
                        >
                          <IconCheck className="w-4 h-4 text-[#EE3131] shrink-0" />
                          <span className="text-sm font-medium text-[#1E1E1E]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#7A7C88]">
                    Send us your car model and we&apos;ll provide an exact price.
                  </p>
                  <div className="grid grid-cols-2 sm:flex gap-3">
                    <a
                      href={buildServiceQuoteUrl(service.name, service.priceDisplay)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#EE3131] hover:bg-[#D31A1A] text-white font-medium text-[13px] sm:text-[14px] px-5 py-3.5 rounded-[5px] transition-colors"
                    >
                      <IconWhatsApp className="w-4 h-4" />
                      <span>Get a Quote</span>
                    </a>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 bg-[#F5F5F5] hover:bg-zinc-200 text-[#1E1E1E] font-medium text-[13px] sm:text-[14px] px-5 py-3.5 rounded-[5px] transition-colors"
                    >
                      <IconPhone className="w-4 h-4 text-[#EE3131]" />
                      <span>Call Us</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CallToActionSection />

      <ImageLightbox
        isOpen={Boolean(previewService)}
        onClose={() => setPreviewService(null)}
        title={previewService?.name ?? ''}
        description={previewService?.description ?? ''}
        imageSrc={previewService?.image ?? ''}
        category={previewService?.tagline}
      />
    </div>
  );
}
