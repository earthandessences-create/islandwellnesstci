'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const t = useTranslations('hero');
  const locale = useLocale();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-label="Hero">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=90"
          alt="Turks and Caicos Islands turquoise ocean"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-teal-900/70 via-teal-800/50 to-teal-900/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span className="inline-block font-cormorant text-gold text-xl italic tracking-widest mb-6">
            Turks & Caicos Islands
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-white leading-tight mb-6"
        >
          {t('tagline').split('. ').map((part, i) => (
            <span key={i}>
              {part}
              {i < t('tagline').split('. ').length - 1 && (
                <>
                  .<br className="hidden sm:block" />
                </>
              )}
            </span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="font-inter text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          {t('subtitle')}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href={`/${locale}/book`}
            className="inline-flex items-center justify-center px-10 py-4 bg-gold hover:bg-gold-500 text-white font-inter font-semibold text-base tracking-wide rounded-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 min-w-[200px]"
          >
            {t('ctaBook')}
          </Link>
          <Link
            href={`/${locale}/services`}
            className="inline-flex items-center justify-center px-10 py-4 bg-white/15 backdrop-blur-sm border-2 border-white/50 text-white hover:bg-white/25 font-inter font-medium text-base tracking-wide rounded-full transition-all duration-300 min-w-[200px]"
          >
            {t('ctaExplore')}
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex items-center justify-center gap-8 sm:gap-16 mt-16"
        >
          {[
            { value: '3+', label: 'Wellness Partners' },
            { value: '12+', label: 'Services' },
            { value: '500+', label: 'Happy Guests' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-playfair text-3xl sm:text-4xl font-semibold text-gold">
                {stat.value}
              </div>
              <div className="font-inter text-xs sm:text-sm text-white/60 mt-1 tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-6 h-6 text-white/50" aria-hidden="true" />
        </motion.div>
      </motion.div>
    </section>
  );
}
