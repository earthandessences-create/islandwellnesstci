'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Search, CalendarCheck, Waves } from 'lucide-react';

const steps = [
  {
    icon: Search,
    step: '01',
    bgColor: 'bg-teal/10',
    iconColor: 'text-teal',
    lineColor: 'bg-teal/20',
  },
  {
    icon: CalendarCheck,
    step: '02',
    bgColor: 'bg-gold/10',
    iconColor: 'text-gold',
    lineColor: 'bg-gold/20',
  },
  {
    icon: Waves,
    step: '03',
    bgColor: 'bg-emerald/10',
    iconColor: 'text-emerald',
    lineColor: null,
  },
];

export default function HowItWorks() {
  const t = useTranslations('howItWorks');

  const stepData = [
    { titleKey: 'step1Title', descKey: 'step1Desc' },
    { titleKey: 'step2Title', descKey: 'step2Desc' },
    { titleKey: 'step3Title', descKey: 'step3Desc' },
  ] as const;

  return (
    <section className="py-24 bg-cream" aria-labelledby="how-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="font-cormorant text-lg italic text-gold tracking-wider">
            Simple. Seamless. Luxurious.
          </span>
          <h2 id="how-heading" className="section-heading mt-2 mb-4">
            {t('title')}
          </h2>
          <p className="section-subheading mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-teal/20 via-gold/20 to-emerald/20 z-0" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            const data = stepData[index];

            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative flex flex-col items-center text-center z-10"
              >
                {/* Step Number */}
                <div className="font-cormorant text-6xl font-bold text-charcoal/8 absolute -top-4 left-1/2 -translate-x-1/2 select-none" aria-hidden="true">
                  {step.step}
                </div>

                {/* Icon Container */}
                <div className={`relative w-20 h-20 rounded-full ${step.bgColor} flex items-center justify-center mb-6 ring-4 ring-white shadow-md`}>
                  <Icon className={`w-9 h-9 ${step.iconColor}`} aria-hidden="true" />
                </div>

                {/* Content */}
                <h3 className="font-playfair text-xl font-semibold text-charcoal mb-3">
                  {t(data.titleKey)}
                </h3>
                <p className="font-inter text-sm text-charcoal/65 leading-relaxed max-w-xs">
                  {t(data.descKey)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
