'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { locales, type Locale } from '@/i18n';

const languageNames: Record<Locale, { short: string; full: string; flag: string }> = {
  en: { short: 'EN', full: 'English', flag: '🇬🇧' },
  es: { short: 'ES', full: 'Español', flag: '🇪🇸' },
  fr: { short: 'FR', full: 'Français', flag: '🇫🇷' },
};

interface LanguageSwitcherProps {
  variant?: 'light' | 'dark';
}

export default function LanguageSwitcher({ variant = 'dark' }: LanguageSwitcherProps) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale(newLocale: Locale) {
    const segments = pathname.split('/');
    segments[1] = newLocale;
    router.push(segments.join('/'));
  }

  const textClass = variant === 'light' ? 'text-white/80 hover:text-white' : 'text-charcoal/70 hover:text-teal';
  const activeClass = variant === 'light' ? 'text-white font-semibold' : 'text-teal font-semibold';
  const dividerClass = variant === 'light' ? 'text-white/30' : 'text-charcoal/20';

  return (
    <div className="flex items-center gap-1 text-sm" aria-label="Language selector">
      {locales.map((l, i) => (
        <span key={l} className="flex items-center">
          <button
            onClick={() => switchLocale(l)}
            className={`px-1 py-0.5 rounded transition-colors duration-200 font-inter tracking-wide ${
              locale === l ? activeClass : textClass
            }`}
            aria-label={`Switch to ${languageNames[l].full}`}
            aria-pressed={locale === l}
          >
            {languageNames[l].short}
          </button>
          {i < locales.length - 1 && (
            <span className={`${dividerClass} text-xs mx-0.5`} aria-hidden="true">
              |
            </span>
          )}
        </span>
      ))}
    </div>
  );
}
