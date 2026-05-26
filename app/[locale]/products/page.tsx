import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { Leaf, Award, Heart } from 'lucide-react';
import ProductCard from '@/components/products/ProductCard';
import { products } from '@/lib/data';

export const metadata: Metadata = {
  title: 'WestIndies Skincraft — Handcrafted Caribbean Skincare | Island Wellness TCI',
  description:
    'Shop WestIndies Skincraft — luxury handcrafted skincare made with natural Caribbean ingredients. Body butters, sea salt scrubs, serums, and more.',
};

export default async function ProductsPage() {
  const t = await getTranslations('products');

  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative h-96 md:h-[480px]">
          <Image
            src="https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1600&q=80"
            alt="WestIndies Skincraft luxury skincare products"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-teal-900/60 to-teal-900/80" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pt-20">
            <span className="font-cormorant text-gold text-lg italic tracking-wider mb-3">
              By YL Wellness on Call
            </span>
            <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl text-white font-semibold mb-4">
              {t('title')}
            </h1>
            <p className="font-cormorant text-xl italic text-gold/90 mb-4">
              {t('tagline')}
            </p>
            <p className="font-inter text-white/75 max-w-xl leading-relaxed">
              {t('description')}
            </p>
          </div>
        </div>
      </section>

      {/* Badges */}
      <section className="bg-white py-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {[
              { icon: Leaf, label: t('naturalIngredients'), desc: 'No harsh chemicals' },
              { icon: Award, label: t('handcrafted'), desc: 'Small batch quality' },
              { icon: Heart, label: t('islandMade'), desc: 'Made with Caribbean love' },
            ].map((badge) => {
              const Icon = badge.icon;
              return (
                <div key={badge.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-emerald" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-inter text-sm font-semibold text-charcoal">{badge.label}</div>
                    <div className="font-inter text-xs text-charcoal/50">{badge.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl text-charcoal font-semibold mb-3">
              Our Collection
            </h2>
            <p className="font-inter text-charcoal/60 max-w-lg mx-auto">
              Each product is handcrafted in small batches using the finest natural Caribbean ingredients
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          {/*
            ============================================================
            GHL STORE EMBED — REPLACE WITH YOUR GHL PRODUCT STORE
            ============================================================
            Option A: Use individual GHL Buy Buttons on each product
            Option B: Embed the full GHL store/funnel here:

            <iframe
              src="https://YOUR_GHL_STORE_URL"
              style={{ width: '100%', height: '800px', border: 'none' }}
              title="WestIndies Skincraft Store"
            />

            To get your store URL: GHL > Payments > Products > Share
            ============================================================
          */}
        </div>
      </section>

      {/* Brand Story Strip */}
      <section className="py-16 bg-teal/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-cormorant text-lg italic text-gold tracking-wider">Our Promise</span>
          <h2 className="font-playfair text-3xl md:text-4xl text-charcoal mt-2 mb-6 font-semibold">
            Pure Caribbean Luxury
          </h2>
          <p className="font-inter text-charcoal/65 leading-relaxed text-base">
            WestIndies Skincraft was born from a deep love for the Caribbean and a belief that the islands' natural gifts — coconut, sea minerals, tropical botanicals — hold the secrets to radiant skin. Every product is free from parabens, sulfates, and synthetic fragrances. Just pure, island-made goodness.
          </p>
        </div>
      </section>
    </div>
  );
}
