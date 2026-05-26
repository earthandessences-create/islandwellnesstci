'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Star, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { type Service } from '@/lib/data';
import { formatPrice } from '@/lib/utils';

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const t = useTranslations('services');
  const locale = useLocale();

  const categoryLabel: Record<string, string> = {
    yoga: 'Yoga & Fitness',
    spa: 'Spa & Wellness',
    water: 'Water Sports',
    skincare: 'Skincare',
    nanny: 'Nanny',
    consultation: 'Wellness Consult',
  };

  const categoryColors: Record<string, string> = {
    yoga: 'bg-teal/10 text-teal',
    spa: 'bg-coral/20 text-coral-600',
    water: 'bg-blue-100 text-blue-700',
    skincare: 'bg-gold/15 text-gold-700',
    nanny: 'bg-emerald/10 text-emerald',
    consultation: 'bg-purple-100 text-purple-700',
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
      className="card-luxury group"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={service.image}
          alt={service.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        {service.popular && (
          <div className="absolute top-3 right-3">
            <span className="px-2.5 py-1 bg-gold text-white text-xs font-inter font-semibold rounded-full">
              Popular
            </span>
          </div>
        )}
        <div className="absolute bottom-3 left-3">
          <span className={`px-2.5 py-1 text-xs font-inter font-semibold rounded-full ${categoryColors[service.category] || 'bg-gray-100 text-gray-700'}`}>
            {categoryLabel[service.category] || service.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-1">
          <span className="font-inter text-xs text-charcoal/50 uppercase tracking-wide">
            {service.businessName}
          </span>
        </div>
        <h3 className="font-playfair text-lg font-semibold text-charcoal mb-2 leading-snug">
          {service.name}
        </h3>
        <p className="font-inter text-sm text-charcoal/60 leading-relaxed mb-4 line-clamp-2">
          {service.description}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-5">
          <div className="flex items-center gap-1.5 text-charcoal/50">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="font-inter text-xs">{service.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-gold text-gold" aria-hidden="true" />
            <span className="font-inter text-xs text-charcoal/50">4.9</span>
          </div>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="font-inter text-xs text-charcoal/40">{t('from')}</span>
            <span className="font-playfair text-2xl font-semibold text-teal ml-1">
              {formatPrice(service.price)}
            </span>
          </div>
          <Link
            href={`/${locale}/services/${service.businessSlug}`}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-teal text-white font-inter text-sm font-medium rounded-full hover:bg-teal-600 transition-colors duration-200"
          >
            {t('bookNow')}
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
