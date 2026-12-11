import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteData';
import { IconPin, IconClock, IconPhone, IconDirection, IconWhatsApp } from './PremiumIcons';

export default function LocationSection() {
  return (
    <section className="py-14 sm:py-[67px] bg-[#181725] text-white">
      <div className="max-w-[1203px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="block text-[14px] sm:text-[16px] font-medium uppercase text-[#EE3131]">
                FIND US
              </span>
              <h2 className="mt-2.5 sm:mt-4 text-[30px] sm:text-[42px] font-semibold text-white leading-[1.2] tracking-[-0.5px]">
                Visit Shine Star in Birmingham
              </h2>
            </div>

            <div className="space-y-4 text-[15px] sm:text-[16px] text-[#D1D1D3]">
              <div className="flex items-start gap-3">
                <IconPin className="w-5 h-5 text-[#EE3131] mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-white">{BUSINESS_INFO.name}</p>
                  <p>Yard &amp; Car Park, 314 Summer Lane, Birmingham B19 3RH, United Kingdom.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <IconClock className="w-5 h-5 text-[#EE3131] mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-white">{BUSINESS_INFO.openingHours}</p>
                  <p className="text-[14px] text-[#9B9CA4]">Open 7 Days a Week — Drive-in welcome</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <IconPhone className="w-5 h-5 text-[#EE3131] mt-0.5 shrink-0" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-white hover:text-[#EE3131] transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 pt-1 text-[14px] sm:text-[15px] text-[#D1D1D3]">
              {[
                'Summer Lane B19',
                'Birmingham City',
                'Wash & Dry (£7)',
                'Inside & Out',
                'Mini Valet',
                'Full Valet',
                'Small Cars',
                'SUVs & 4x4s',
                'Open 7 Days',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EE3131] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-md">
              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#EE3131] hover:bg-[#D31A1A] text-white font-medium text-[15px] px-6 py-3.5 rounded-[5px] transition-colors"
              >
                <IconDirection className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium text-[15px] px-6 py-3.5 rounded-[5px] border border-white/15 transition-colors"
              >
                <IconWhatsApp className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>

          {/* Right Column: Rounded Google Map */}
          <div className="lg:col-span-6 lg:pl-8">
            <div className="rounded-[12px] overflow-hidden shadow-2xl border border-white/10 bg-[#12141A]">
              <iframe
                title="Shine Star Hand Car Wash Location Map - 314 Summer Lane, Birmingham B19 3RH"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="w-full h-[290px] sm:h-[380px] lg:h-[473px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
