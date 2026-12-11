import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteData';
import ShineStarLogo from './ShineStarLogo';
import {
  IconPhone,
  IconPin,
  IconClock,
  IconWhatsApp,
  IconMenu,
  IconClose,
} from './PremiumIcons';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const location = useLocation();
  const mobileOpen = openPath === location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Utility Bar */}
      <div
        className={`hidden lg:block transition-all duration-300 ${
          scrolled
            ? 'h-0 overflow-hidden opacity-0'
            : 'h-[66px] opacity-100 bg-transparent border-b border-white/25'
        }`}
      >
        <div className="max-w-[1203px] mx-auto px-4 h-full flex items-center justify-between text-[15px] text-white">
          <div className="flex items-center h-full">
            <a
              href={BUSINESS_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 pr-7 hover:text-[#EE3131] transition-colors"
            >
              <IconPin className="w-4 h-4 text-white/90" />
              <span>{BUSINESS_INFO.shortAddress}</span>
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex items-center gap-2.5 pl-8 pr-6 h-full border-l border-white/20 hover:text-[#EE3131] transition-colors"
            >
              <IconPhone className="w-4 h-4 text-white/90" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>

          <div className="flex items-center h-full">
            <span className="flex items-center gap-2 pr-6 text-white/90 text-[14px]">
              <IconClock className="w-4 h-4 text-white/80" />
              <span>{BUSINESS_INFO.openingHoursShort}</span>
            </span>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Enquiry"
              className="pr-5 text-white hover:text-[#25D366] transition-colors"
            >
              <IconWhatsApp className="w-4 h-4" />
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="h-full inline-flex items-center justify-center bg-[#EE3131] hover:bg-[#D31A1A] text-white font-medium text-[15px] uppercase tracking-wide px-9 border-l border-r border-white/20 transition-colors"
            >
              GET A QUOTE
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)] py-3 border-b border-zinc-200'
            : 'bg-black/30 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none py-3.5 lg:py-5'
        }`}
      >
        <div className="max-w-[1203px] mx-auto px-4 flex items-center justify-between gap-3">
          <Link to="/" className="shrink-0">
            <ShineStarLogo variant={scrolled ? 'dark' : 'light'} compact />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-7 lg:gap-10">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-[15px] lg:text-[16px] font-semibold transition-colors ${
                    scrolled
                      ? isActive
                        ? 'text-[#EE3131]'
                        : 'text-black hover:text-[#EE3131]'
                      : isActive
                        ? 'text-[#EE3131]'
                        : 'text-white hover:text-[#EE3131]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-2.5">
            <a
              href={BUSINESS_INFO.phoneHref}
              aria-label="Call Shine Star"
              className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[5px] border transition-colors ${
                scrolled
                  ? 'bg-zinc-100 text-[#1E1E1E] border-zinc-200'
                  : 'bg-white/10 text-white border-white/20'
              }`}
            >
              <IconPhone className="w-4 h-4" />
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-2 bg-[#EE3131] hover:bg-[#D31A1A] text-white text-[13px] lg:text-[14px] font-medium px-4 lg:px-5 py-2.5 rounded-[5px] transition-colors"
            >
              <span>Get a Quote</span>
            </a>

            <button
              type="button"
              onClick={() => setOpenPath(mobileOpen ? null : location.pathname)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[5px] border transition-colors cursor-pointer ${
                scrolled
                  ? 'bg-zinc-100 text-[#1E1E1E] border-zinc-200'
                  : 'bg-white/10 text-white border-white/20'
              }`}
            >
              {mobileOpen ? <IconClose className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-white text-[#1E1E1E] border-t border-zinc-200 shadow-2xl mt-3 px-4 py-5 space-y-4">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-[5px] text-[15px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#EE3131] text-white'
                        : 'text-[#1E1E1E] hover:bg-[#F5F5F5]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="pt-3 border-t border-zinc-200 space-y-2 text-[13px] text-[#666979]">
              <div className="flex items-start gap-2.5">
                <IconPin className="w-4 h-4 text-[#EE3131] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <IconClock className="w-4 h-4 text-[#EE3131] shrink-0" />
                <span>{BUSINESS_INFO.openingHours}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-[5px] bg-[#181725] text-white text-[13px] font-medium"
              >
                <IconPhone className="w-4 h-4 text-[#EE3131]" />
                <span>Call Us</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-[5px] bg-[#EE3131] text-white text-[13px] font-medium"
              >
                <IconWhatsApp className="w-4 h-4" />
                <span>Get a Quote</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
