import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function IconPhone({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M5.5 3.5h3.2l1.6 4.2-2.1 1.6a14 14 0 0 0 6.5 6.5l1.6-2.1 4.2 1.6v3.2a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.5 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

export function IconPin({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M12 21s-6.5-6.1-6.5-11.2a6.5 6.5 0 1 1 13 0C18.5 14.9 12 21 12 21Z" />
      <circle cx="12" cy="9.8" r="2.3" />
    </svg>
  );
}

export function IconClock({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.2V12l3.4 2" />
    </svg>
  );
}

export function IconWhatsApp({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.48 15L2 22l5.14-1.5A9.92 9.92 0 1 0 12.04 2Zm5.77 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.65-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.26.62.88 2.13.95 2.29.08.16.13.34.03.54-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.75.83 2.05.98.3.15.5.22.57.34.08.13.08.73-.16 1.4Z" />
    </svg>
  );
}

export function IconCheck({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="m5.5 12.5 4.2 4.2 8.8-9.2" />
    </svg>
  );
}

export function IconArrowRight({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function IconArrowLeft({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </svg>
  );
}

export function IconChevronRight({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function IconExpand({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6" />
    </svg>
  );
}

export function IconDirection({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M12 2.5 21.5 12 12 21.5 2.5 12 12 2.5Z" />
      <path d="M9.5 14.5v-3a1 1 0 0 1 1-1h4" />
      <path d="m12.5 8.5 2 2-2 2" />
    </svg>
  );
}

export function IconCar({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M5 16.5V18a1 1 0 0 0 1 1h1.5a1 1 0 0 0 1-1v-1.5h7V18a1 1 0 0 0 1 1H18a1 1 0 0 0 1-1v-1.5" />
      <path d="M3.5 13.5 5 8.8A2 2 0 0 1 6.9 7.5h10.2A2 2 0 0 1 19 8.8l1.5 4.7v2.8a.7.7 0 0 1-.7.7H4.2a.7.7 0 0 1-.7-.7v-2.8Z" />
      <circle cx="7" cy="13.5" r="1" fill="currentColor" />
      <circle cx="17" cy="13.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function IconQuote({ className = 'w-10 h-10', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" className={className} {...props}>
      <path d="M19.5 14H10a3 3 0 0 0-3 3v9.5a3 3 0 0 0 3 3h5.5c-.3 3.2-2.2 5.4-5.7 6.7l1.3 3.4c6.1-2 9.4-6.4 9.4-13.2V17a3 3 0 0 0-3-3Zm19 0H29a3 3 0 0 0-3 3v9.5a3 3 0 0 0 3 3h5.5c-.3 3.2-2.2 5.4-5.7 6.7l1.3 3.4c6.1-2 9.4-6.4 9.4-13.2V17a3 3 0 0 0-3-3Z" />
    </svg>
  );
}

export function IconCopy({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function IconMenu({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} {...props}>
      <path d="M4 7h16M4 12h12M4 17h16" />
    </svg>
  );
}

export function IconClose({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
