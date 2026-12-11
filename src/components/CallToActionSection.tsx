import { Link } from 'react-router-dom';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteData';
import { IconPhone, IconWhatsApp, IconArrowRight } from './PremiumIcons';

export default function CallToActionSection() {
  return (
    <section className="py-14 sm:py-20 bg-[#2B283B] text-white">
      <div className="max-w-[1203px] mx-auto px-4">
        <div className="bg-[#181725] border border-white/10 rounded-[8px] p-6 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7 shadow-2xl">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-[14px] sm:text-[16px] font-medium uppercase tracking-wider text-[#EE3131]">
              SHINE STAR HAND CAR WASH
            </span>
            <h2 className="text-[28px] sm:text-[42px] font-semibold text-white leading-[1.2] tracking-[-0.5px]">
              READY TO GIVE YOUR CAR A FRESH NEW LOOK?
            </h2>
            <p className="text-[#D1D1D3] text-[15px] sm:text-[18px] leading-[26px] sm:leading-[28px]">
              Visit Shine Star Hand Car Wash on Summer Lane, Birmingham. Get in touch for your
              car cleaning and valet service.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2.5 bg-[#EE3131] hover:bg-[#D31A1A] text-white font-medium text-[15px] px-7 py-4 rounded-[5px] transition-colors"
            >
              <span>CONTACT US TODAY</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
            <div className="grid grid-cols-2 sm:flex gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium text-[14px] px-5 py-4 rounded-[5px] border border-white/15 transition-colors"
              >
                <IconWhatsApp className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium text-[14px] px-5 py-4 rounded-[5px] border border-white/15 transition-colors"
              >
                <IconPhone className="w-4 h-4 text-[#EE3131]" />
                <span>Call</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
