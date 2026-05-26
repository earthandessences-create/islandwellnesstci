'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Star, ArrowRight } from 'lucide-react';
import { businesses } from '@/lib/data';

export default function FeaturedBusinesses() {
  const t = useTranslations('featured');
  const locale = useLocale();

  return (
    <section className="py-24 bg-cream" aria-labelledby="featured-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-cormorant text-lg italic text-gold tracking-wider">
            Our Partners
          </span>
          <h2 id="featured-heading" className="section-heading mt-2 mb-4">
            {t('title')}
          </h2>
          <p className="section-subheading mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Business Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {businesses.map((business, index) => (
            <motion.article
              key={business.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="card-luxury group"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={business.image}
                  alt={business.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm text-teal font-inter text-xs font-semibold rounded-full uppercase tracking-wide">
                    {business.category === 'yoga' ? 'Yoga & Fitness' :
                     business.category === 'spa' ? 'Spa & Wellness' :
                     business.category === 'water' ? 'Water Sports' : business.category}
                  </span>
                </div>
                {/* Rating */}
                <div className="absolute top-4 right-4">
                  <div className="flex items-center gap-1 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full">
                    <Star className="w-3.5 h-3.5 fill-gold text-gold" aria-hidden="true" />
                    <span className="font-inter text-xs font-bold text-charcoal">
                      {business.rating}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                <h3 className="font-playfair text-xl font-semibold text-charcoal mb-2">
                  {business.name}
                </h3>
                <p className="font-cormorant text-base italic text-gold mb-3">
                  {business.tagline}
                </p>
                <p className="font-inter text-sm text-charcoal/65 leading-relaxed mb-6 line-clamp-2">
                  {business.description}
                </p>

                {/* Services preview */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {business.services.slice(0, 3).map((service) => (
                    <span
                      key={service.id}
                      className="px-2.5 py-1 bg-teal/8 text-teal text-xs font-inter rounded-full"
                    >
                      {service.name}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <Link
                    href={`/${locale}/services/${business.slug}`}
                    className="flex-1 text-center py-2.5 bg-teal text-white font-inter text-sm font-medium rounded-full hover:bg-teal-600 transition-colors duration-200"
                  >
                    {t('bookNow')}
                  </Link>
                  <Link
                    href={`/${locale}/services/${business.slug}`}
                    className="flex items-center gap-1 text-teal font-inter text-sm font-medium hover:gap-2 transition-all duration-200"
                    aria-label={`Learn more about ${business.name}`}
                  >
                    {t('learnMore')}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
