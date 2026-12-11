interface ShineStarLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export default function ShineStarLogo({
  variant = 'dark',
  compact = false,
}: ShineStarLogoProps) {
  const titleColor = variant === 'light' ? 'text-white' : 'text-[#1E1E1E]';
  const subColor = variant === 'light' ? 'text-white/75' : 'text-[#666979]';
  const hubStroke = variant === 'light' ? '#FFFFFF' : '#FFFFFF';
  const ringFill = '#181725';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Custom Shine Star Emblem (Red #EE3131 + Dark #181725 + Sparkle Star) */}
      <svg
        viewBox="0 0 56 56"
        className={compact ? 'w-10 h-10 shrink-0' : 'w-11 h-11 sm:w-12 sm:h-12 shrink-0'}
        fill="none"
        aria-hidden="true"
      >
        {/* Foam / Spray Bubbles Crown */}
        <circle cx="15" cy="13" r="2.4" fill="#EE3131" />
        <circle cx="23" cy="8.5" r="3.2" fill="#EE3131" />
        <circle cx="33" cy="9" r="2.7" fill="#EE3131" />
        <circle cx="41" cy="14" r="2" fill="#EE3131" />

        {/* Crimson Outer Splash Ring */}
        <circle cx="28" cy="31" r="17.5" fill="#EE3131" />

        {/* Dark Steering / Gloss Wheel Inner Core */}
        <circle cx="28" cy="31" r="11" fill={ringFill} />
        <circle cx="28" cy="31" r="3.2" fill="#EE3131" />
        <path
          d="M28 20V27.8M18.2 28.4L25 30.6M37.8 28.4L31 30.6M22 39.5L26.2 33.8M34 39.5L29.8 33.8"
          stroke={hubStroke}
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Four-Point Shine Star Sparkle */}
        <path
          d="M44.5 18L46.2 22.3L50.5 24L46.2 25.7L44.5 30L42.8 25.7L38.5 24L42.8 22.3L44.5 18Z"
          fill="#EE3131"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>

      {/* Clean Rubik Wordmark matching Carspa Home Three */}
      <div className="leading-none">
        <span
          className={`block font-bold tracking-tight ${titleColor} ${
            compact ? 'text-xl' : 'text-[22px] sm:text-[25px]'
          }`}
        >
          Shine<span className="text-[#EE3131]">Star</span>
        </span>
        <span
          className={`block text-[10px] font-semibold uppercase tracking-[0.2em] mt-1 ${subColor}`}
        >
          Hand Car Wash
        </span>
      </div>
    </div>
  );
}
