import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO, SERVICES, buildWhatsAppUrl } from '../data/siteData';
import ShineStarLogo from './ShineStarLogo';
import {
  IconPin,
  IconPhone,
  IconClock,
  IconArrowRight,
  IconWhatsApp,
  IconDirection,
} from './PremiumIcons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const [carModel, setCarModel] = useState('');

  const handleQuickQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const modelText = carModel.trim() || '______';
    const msg = `Hi Shine Star Hand Car Wash, I would like to enquire about your car detailing services. My car model is ${modelText}.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="bg-white text-[#666979] pt-16 sm:pt-24 pb-8 border-t border-zinc-100">
      <div className="max-w-[1203px] mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-12 sm:pb-16">
          {/* Column 1: Brand & Contact Info */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <ShineStarLogo variant="dark" />
            </Link>

            <ul className="space-y-3.5 text-[15px] sm:text-[16px] leading-[26px] text-[#666979]">
              <li className="flex items-start gap-3">
                <IconPin className="w-5 h-5 text-[#EE3131] shrink-0 mt-1" />
                <span>
                  Yard &amp; Car Park, 314 Summer Lane,
                  <br />
                  Birmingham B19 3RH, United Kingdom
                </span>
              </li>
              <li className="flex items-center gap-3">
                <IconClock className="w-5 h-5 text-[#EE3131] shrink-0" />
                <span>{BUSINESS_INFO.openingHours}</span>
              </li>
              <li className="flex items-center gap-3">
                <IconPhone className="w-5 h-5 text-[#EE3131] shrink-0" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-[#EE3131] transition-colors font-medium"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Our Info */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[19px] font-bold text-[#141C2A]">Our Info</h3>
            <ul className="space-y-1 text-[15px] leading-[36px] text-[#666979]">
              <li>
                <Link to="/" className="hover:text-[#EE3131] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#EE3131] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#EE3131] transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#EE3131] transition-colors">
                  Work Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#EE3131] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[19px] font-bold text-[#141C2A]">Services</h3>
            <ul className="space-y-1 text-[15px] leading-[36px] text-[#666979]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services"
                    className="hover:text-[#EE3131] transition-colors inline-flex items-center gap-2"
                  >
                    <span>{service.name}</span>
                    <span className="text-[13px] font-semibold text-[#EE3131]">
                      ({service.priceDisplay})
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Car Quote Launcher */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <h3 className="text-[19px] font-bold text-[#141C2A]">Quick Car Quote</h3>

            <form
              onSubmit={handleQuickQuote}
              className="relative flex items-center bg-[#002260] rounded-full p-1.5 shadow-md max-w-sm"
            >
              <input
                type="text"
                value={carModel}
                onChange={(e) => setCarModel(e.target.value)}
                placeholder="Enter car model..."
                aria-label="Enter your car model for a WhatsApp quote"
                className="w-full bg-transparent text-white placeholder:text-[#7F90AF] text-[14px] pl-5 pr-3 py-2.5 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send WhatsApp Quote Enquiry"
                className="w-10 h-10 rounded-full bg-[#EE3131] hover:bg-[#D31A1A] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <IconArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.phoneHref}
                aria-label="Call Shine Star Hand Car Wash"
                className="w-10 h-10 rounded-full bg-[#181725] hover:bg-[#C3C0C0] text-white hover:text-black flex items-center justify-center transition-colors"
              >
                <IconPhone className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp"
                className="w-10 h-10 rounded-full bg-[#FE2A39] hover:bg-[#C3C0C0] text-white hover:text-black flex items-center justify-center transition-colors"
              >
                <IconWhatsApp className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps Directions"
                className="w-10 h-10 rounded-full bg-[#5F9CEB] hover:bg-[#C3C0C0] text-white hover:text-black flex items-center justify-center transition-colors"
              >
                <IconDirection className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Developer Credit */}
        <div className="border-t border-[#899097]/30 pt-7 text-center text-[14px] sm:text-[15px] text-[#899097]">
          <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span>&copy;{CURRENT_YEAR} {BUSINESS_INFO.name}</span>
            <span className="text-[#899097]/50">|</span>
            <span>
              Developed by{' '}
              <a
                href={BUSINESS_INFO.developerLinkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1E1E1E] hover:text-[#EE3131] underline decoration-[#EE3131]/40 underline-offset-4 transition-colors"
              >
                {BUSINESS_INFO.developerName}
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
