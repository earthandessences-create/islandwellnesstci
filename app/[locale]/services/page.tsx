'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import { Search, SlidersHorizontal } from 'lucide-react';
import Image from 'next/image';
import ServiceCard from '@/components/services/ServiceCard';
import { getAllServices, type Category } from '@/lib/data';

const categories: { id: string; label: string }[] = [
  { id: 'all', label: 'filterAll' },
  { id: 'yoga', label: 'filterYoga' },
  { id: 'spa', label: 'filterSpa' },
  { id: 'water', label: 'filterWater' },
  { id: 'skincare', label: 'filterSkincare' },
  { id: 'nanny', label: 'filterNanny' },
];

const sortOptions: { id: string; label: string }[] = [
  { id: 'popular', label: 'sortPopular' },
  { id: 'price_asc', label: 'sortPrice' },
  { id: 'rating', label: 'sortRating' },
];

export default function ServicesPage() {
  const t = useTranslations('services');
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sort, setSort] = useState('popular');

  const allServices = getAllServices();

  const filtered = useMemo(() => {
    let result = allServices;

    if (activeCategory !== 'all') {
      result = result.filter((s) => s.category === activeCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.businessName.toLowerCase().includes(q)
      );
    }

    if (sort === 'price_asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sort === 'popular') {
      result = [...result].sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
    }

    return result;
  }, [allServices, activeCategory, search, sort]);

  return (
    <>
      {/* Hero */}
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1600&q=80"
          alt="Wellness services in Turks and Caicos"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-teal-900/70" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center"
        >
          <span className="font-cormorant text-gold text-lg italic tracking-wider">
            Browse & Book
          </span>
          <h1 className="font-playfair text-4xl md:text-5xl text-white mt-2 font-semibold">
            {t('title')}
          </h1>
          <p className="font-inter text-white/75 mt-3 text-lg max-w-xl mx-auto px-4">
            {t('subtitle')}
          </p>
        </motion.div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" aria-hidden="true" />
              <input
                type="search"
                placeholder={t('searchPlaceholder')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 font-inter text-sm text-charcoal placeholder-charcoal/40 focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal/50"
                aria-label={t('searchPlaceholder')}
              />
            </div>

            {/* Category Filters */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1 sm:pb-0" role="group" aria-label="Filter by category">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full font-inter text-sm font-medium transition-all duration-200 ${
                    activeCategory === cat.id
                      ? 'bg-teal text-white shadow-sm'
                      : 'bg-gray-100 text-charcoal/70 hover:bg-gray-200'
                  }`}
                  aria-pressed={activeCategory === cat.id}
                >
                  {t(cat.label as any)}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2 ml-auto">
              <SlidersHorizontal className="w-4 h-4 text-charcoal/40" aria-hidden="true" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="font-inter text-sm text-charcoal border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal/30"
                aria-label={t('sortBy')}
              >
                {sortOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {t(opt.label as any)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((service, i) => (
                <ServiceCard key={service.id} service={service} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <div className="text-5xl mb-4" aria-hidden="true">🌊</div>
              <h3 className="font-playfair text-2xl text-charcoal mb-2">No services found</h3>
              <p className="font-inter text-charcoal/50">
                Try adjusting your search or filters
              </p>
              <button
                onClick={() => { setSearch(''); setActiveCategory('all'); }}
                className="mt-6 btn-secondary text-sm py-2.5 px-6"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
