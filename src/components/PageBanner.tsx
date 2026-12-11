import { Link } from 'react-router-dom';
import { IconChevronRight } from './PremiumIcons';

interface PageBannerProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
  backgroundImage: string;
}

export default function PageBanner({
  title,
  subtitle,
  breadcrumb,
  backgroundImage,
}: PageBannerProps) {
  return (
    <section className="relative pt-28 pb-16 sm:pt-44 sm:pb-24 bg-[#181725] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt={title}
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#181725] via-[#181725]/85 to-[#181725]/65" />
      </div>

      <div className="relative max-w-[1203px] mx-auto px-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] sm:text-[14px] font-medium mb-3 sm:mb-4">
          <Link to="/" className="text-white/75 hover:text-white transition-colors">
            Home
          </Link>
          <IconChevronRight className="w-4 h-4 text-[#EE3131]" />
          <span className="text-[#EE3131]">{breadcrumb}</span>
        </nav>

        <h1 className="text-[32px] sm:text-5xl lg:text-[56px] font-semibold text-white max-w-3xl leading-[1.15] tracking-[-0.5px]">
          {title}
        </h1>
        <p className="mt-3 sm:mt-4 text-[15px] sm:text-[19px] text-white/80 max-w-2xl leading-[26px] sm:leading-[30px]">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
