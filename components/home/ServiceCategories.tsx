'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { serviceCategories } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

const categoryKeys: Record<string, string> = {
  yoga: 'yoga',
  spa: 'spa',
  water: 'water',
  skincare: 'skincare',
  nanny: 'nanny',
  consultation: 'consultation',
};

export default function ServiceCategories() {
  const t = useTranslations('categories');
  const locale = useLocale();

  return (
    <section className="py-24 bg-white" aria-labelledby="categories-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-cormorant text-lg italic text-gold tracking-wider">
            Browse by Category
          </span>
          <h2 id="categories-heading" className="section-heading mt-2 mb-4">
            {t('title')}
          </h2>
          <p className="section-subheading mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {serviceCategories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Link
                href={`/${locale}/services?category=${cat.id}`}
                className="group flex flex-col items-center text-center p-4 rounded-2xl hover:bg-teal/5 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image Circle */}
                <div className="relative w-20 h-20 rounded-full overflow-hidden mb-3 ring-2 ring-transparent group-hover:ring-teal/30 transition-all duration-300">
                  <Image
                    src={cat.image}
                    alt={cat.label}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="80px"
                  />
                  <div className="absolute inset-0 bg-teal/20 group-hover:bg-teal/10 transition-colors duration-300" />
                  <span className="absolute inset-0 flex items-center justify-center text-2xl" aria-hidden="true">
                    {cat.icon}
                  </span>
                </div>
                {/* Label */}
                <span className="font-inter text-sm font-semibold text-charcoal group-hover:text-teal transition-colors duration-200 leading-tight">
                  {t(categoryKeys[cat.id] as any)}
                </span>
                <span className="font-inter text-xs text-charcoal/50 mt-1 leading-tight hidden sm:block">
                  {cat.description}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            href={`/${locale}/services`}
            className="inline-flex items-center gap-2 font-inter text-teal font-medium hover:gap-3 transition-all duration-200"
          >
            View All Services
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
