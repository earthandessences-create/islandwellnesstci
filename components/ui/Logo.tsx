import Link from 'next/link';
import { useLocale } from 'next-intl';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ variant = 'dark', size = 'md' }: LogoProps) {
  const locale = useLocale();
  const textColor = variant === 'light' ? '#FFFFFF' : '#1B5E75';
  const subTextColor = variant === 'light' ? 'rgba(255,255,255,0.85)' : '#D4A574';
  const iconColor = variant === 'light' ? '#D4A574' : '#1B5E75';
  const iconAccent = variant === 'light' ? '#FFFFFF' : '#2E7D6E';

  const sizes = {
    sm: { svg: 32, heading: 'text-lg', sub: 'text-xs' },
    md: { svg: 40, heading: 'text-xl', sub: 'text-xs' },
    lg: { svg: 52, heading: 'text-2xl', sub: 'text-sm' },
  };

  const s = sizes[size];

  return (
    <Link href={`/${locale}`} className="flex items-center gap-3 group" aria-label="Island Wellness TCI Home">
      {/* SVG Logo Mark */}
      <svg
        width={s.svg}
        height={s.svg}
        viewBox="0 0 52 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Circle background */}
        <circle cx="26" cy="26" r="26" fill={iconColor} opacity="0.12" />

        {/* Wave */}
        <path
          d="M8 32 C12 28 16 36 20 32 C24 28 28 36 32 32 C36 28 40 36 44 32"
          stroke={iconColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Palm tree trunk */}
        <path
          d="M26 38 C26 38 25 30 24 24"
          stroke={iconColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Palm leaf left */}
        <path
          d="M24 24 C20 20 14 22 12 18 C16 17 21 20 24 24"
          fill={iconAccent}
          opacity="0.9"
        />

        {/* Palm leaf right */}
        <path
          d="M24 24 C26 19 32 18 36 15 C35 20 29 22 24 24"
          fill={iconAccent}
          opacity="0.9"
        />

        {/* Palm leaf top */}
        <path
          d="M24 24 C22 18 24 12 22 8 C26 11 26 18 24 24"
          fill={iconAccent}
          opacity="0.8"
        />

        {/* Sun */}
        <circle cx="38" cy="14" r="4" fill="#D4A574" opacity="0.9" />
        <circle cx="38" cy="14" r="2.5" fill="#D4A574" />
      </svg>

      {/* Text */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-playfair font-semibold tracking-tight leading-tight ${s.heading}`}
          style={{ color: textColor }}
        >
          Island Wellness
        </span>
        <span
          className={`font-inter font-medium tracking-widest uppercase ${s.sub}`}
          style={{ color: subTextColor, letterSpacing: '0.18em' }}
        >
          TCI
        </span>
      </div>
    </Link>
  );
}
