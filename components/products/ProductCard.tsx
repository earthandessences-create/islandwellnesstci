'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Leaf, ShoppingBag } from 'lucide-react';
import { type Product } from '@/lib/data';
import { formatPrice } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const t = useTranslations('products');
  const locale = useLocale();

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
      className="card-luxury group"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        {product.badge && (
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-gold text-white text-xs font-inter font-semibold rounded-full">
              {product.badge}
            </span>
          </div>
        )}
        {/* Natural badge */}
        <div className="absolute top-4 right-4">
          <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-emerald text-xs font-inter font-medium rounded-full flex items-center gap-1">
            <Leaf className="w-3 h-3" aria-hidden="true" />
            {t('naturalIngredients')}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-1">
          <span className="font-inter text-xs text-charcoal/40 uppercase tracking-wider">
            {product.category} · {product.size}
          </span>
        </div>
        <h3 className="font-playfair text-lg font-semibold text-charcoal mb-2 leading-snug">
          {product.name}
        </h3>
        <p className="font-inter text-sm text-charcoal/60 leading-relaxed mb-5 line-clamp-2">
          {product.description}
        </p>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <span className="font-playfair text-2xl font-semibold text-teal">
            {formatPrice(product.price)}
          </span>
          {/*
            GHL STORE EMBED: Buy Now Button
            Replace the href below with your GHL product checkout URL
            Or embed a GHL Buy Button script here
          */}
          <Link
            href={`/${locale}/products/${product.id}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-white font-inter text-sm font-medium rounded-full hover:bg-gold-600 transition-all duration-200 hover:shadow-md"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            {t('buyNow')}
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
