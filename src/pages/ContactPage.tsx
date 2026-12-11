import { useState } from 'react';
import PageBanner from '../components/PageBanner';
import {
  BUSINESS_INFO,
  SERVICES,
  buildServiceQuoteUrl,
  buildWhatsAppUrl,
} from '../data/siteData';
import {
  IconPhone,
  IconPin,
  IconClock,
  IconWhatsApp,
  IconDirection,
  IconCopy,
  IconCheck,
  IconCar,
  IconArrowRight,
} from '../components/PremiumIcons';

const DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    navigator.clipboard?.writeText(BUSINESS_INFO.fullAddress);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="bg-white text-[#626472] overflow-x-hidden">
      <PageBanner
        title="Contact, Location & Opening Hours"
        subtitle="Visit Shine Star Hand Car Wash on Summer Lane, Birmingham — or call or WhatsApp us directly for an instant quote."
        breadcrumb="Contact"
        backgroundImage="/images/detailing-studio.jpg"
      />

      {/* Contact Information Grid (Info Only — No Contact Form) */}
      <section className="py-16 sm:py-24 bg-[#F5F5F5]">
        <div className="max-w-[1203px] mx-auto px-4 space-y-10 sm:space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Call Us Card */}
            <div className="bg-white rounded-[8px] p-7 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between space-y-6">
              <div className="space-y-3.5">
                <span className="text-xs font-medium uppercase tracking-wider text-[#EE3131]">
                  Direct Phone
                </span>
                <h2 className="text-2xl font-semibold text-[#1E1E1E]">Call Us Any Day</h2>
                <p className="text-sm text-[#666979] leading-relaxed">
                  Speak directly with our Summer Lane yard for availability, Full Valet enquiries,
                  or vehicle-specific pricing.
                </p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-2xl sm:text-3xl font-semibold text-[#1E1E1E] hover:text-[#EE3131] transition-colors"
                >
                  <IconPhone className="w-6 h-6 text-[#EE3131]" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#181725] hover:bg-[#EE3131] text-white font-medium text-sm py-3.5 px-5 rounded-[5px] transition-colors"
              >
                <IconPhone className="w-4 h-4" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* WhatsApp Direct Card */}
            <div className="bg-[#181725] text-white rounded-[8px] p-7 sm:p-8 shadow-xl flex flex-col justify-between space-y-6">
              <div className="space-y-3.5">
                <span className="text-xs font-medium uppercase tracking-wider text-[#25D366]">
                  Fastest Response
                </span>
                <h2 className="text-2xl font-semibold text-white">WhatsApp Enquiry</h2>
                <p className="text-sm text-[#D1D1D3] leading-relaxed">
                  Send us your car model on WhatsApp and we&apos;ll provide an exact price for your
                  Wash &amp; Dry, Inside &amp; Out, Mini Valet, or Full Valet.
                </p>
                <p className="text-xs text-[#9B9CA4] bg-white/5 border border-white/10 rounded-[5px] p-3 italic">
                  &ldquo;{BUSINESS_INFO.defaultWhatsAppMessage}&rdquo;
                </p>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-black font-semibold text-sm py-3.5 px-5 rounded-[5px] transition-colors"
              >
                <IconWhatsApp className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Address Card */}
            <div className="bg-white rounded-[8px] p-7 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between space-y-6">
              <div className="space-y-3.5">
                <span className="text-xs font-medium uppercase tracking-wider text-[#EE3131]">
                  Yard Address
                </span>
                <h2 className="text-2xl font-semibold text-[#1E1E1E]">
                  Visit Us in Birmingham
                </h2>
                <address className="not-italic text-sm sm:text-base text-[#666979] leading-relaxed flex items-start gap-2.5">
                  <IconPin className="w-5 h-5 text-[#EE3131] shrink-0 mt-1" />
                  <span>
                    <strong className="block text-[#1E1E1E] mb-1">{BUSINESS_INFO.name}</strong>
                    Yard &amp; Car Park,
                    <br />
                    314 Summer Lane,
                    <br />
                    Birmingham B19 3RH,
                    <br />
                    United Kingdom.
                  </span>
                </address>
              </div>

              <div className="flex gap-2.5">
                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#EE3131] hover:bg-[#D31A1A] text-white font-medium text-sm py-3.5 px-4 rounded-[5px] transition-colors"
                >
                  <IconDirection className="w-4 h-4" />
                  <span>Directions</span>
                </a>
                <button
                  type="button"
                  onClick={copyAddress}
                  className="inline-flex items-center justify-center gap-1.5 bg-[#F5F5F5] hover:bg-zinc-200 text-[#1E1E1E] font-medium text-sm py-3.5 px-4 rounded-[5px] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <IconCheck className="w-4 h-4 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <IconCopy className="w-4 h-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* 7-Day Opening Hours + 1-Tap Service Quotes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            <div className="lg:col-span-5 bg-white rounded-[8px] p-7 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,0.04)] space-y-5">
              <div className="flex items-center gap-3">
                <IconClock className="w-6 h-6 text-[#EE3131]" />
                <div>
                  <h2 className="text-2xl font-semibold text-[#1E1E1E]">Opening Hours</h2>
                  <p className="text-xs font-medium text-emerald-600 uppercase tracking-wider">
                    Open 7 Days a Week
                  </p>
                </div>
              </div>

              <div className="divide-y divide-zinc-100">
                {DAYS.map((day) => (
                  <div key={day} className="py-3 flex items-center justify-between text-sm">
                    <span className="font-medium text-[#1E1E1E]">{day}</span>
                    <span className="font-semibold text-[#666979]">9:00 AM – 7:00 PM</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#2B283B] text-white rounded-[8px] p-7 sm:p-8 shadow-xl flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-medium uppercase tracking-wider text-[#EE3131]">
                  1-Tap Service Quotes
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold">Ask for a price by service</h2>
                <p className="text-sm text-[#D1D1D3]">
                  Tap any service below to open a pre-filled WhatsApp message, or call{' '}
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-white font-semibold hover:text-[#EE3131]"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>{' '}
                  directly.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {SERVICES.map((service) => (
                  <a
                    key={service.id}
                    href={buildServiceQuoteUrl(service.name, service.priceDisplay)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-[#181725] hover:bg-[#1E1D2F] border border-white/10 hover:border-[#EE3131] rounded-[6px] p-4 flex items-center justify-between transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <IconCar className="w-5 h-5 text-[#EE3131] shrink-0" />
                      <div>
                        <p className="text-base font-semibold text-white">{service.name}</p>
                        <p className="text-xs text-[#9B9CA4]">{service.priceDisplay}</p>
                      </div>
                    </div>
                    <IconArrowRight className="w-4 h-4 text-[#9B9CA4] group-hover:text-[#EE3131] transition-colors" />
                  </a>
                ))}
              </div>

              <div className="bg-[#181725] border border-white/10 rounded-[6px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-[#D1D1D3]">
                  Simply drive into <strong className="text-white">314 Summer Lane, B19 3RH</strong>{' '}
                  or message us on WhatsApp.
                </p>
                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#EE3131] hover:text-white shrink-0"
                >
                  <span>Open Google Maps</span>
                  <IconArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Full-Width Interactive Google Map */}
          <div className="bg-white rounded-[12px] p-2.5 sm:p-3 shadow-lg">
            <iframe
              title="Shine Star Hand Car Wash - 314 Summer Lane, Birmingham B19 3RH"
              src={BUSINESS_INFO.mapsEmbedUrl}
              className="w-full h-[300px] sm:h-[420px] rounded-[8px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
