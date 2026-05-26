import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Leaf, ShoppingBag, CheckCircle } from 'lucide-react';
import { products } from '@/lib/data';
import { formatPrice } from '@/lib/utils';

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.id === slug);
  if (!product) return {};
  return {
    title: `${product.name} — WestIndies Skincraft | Island Wellness TCI`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image, width: 800, height: 800 }],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const product = products.find((p) => p.id === slug);
  if (!product) notFound();

  return (
    <div className="bg-cream min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <Link
          href={`/${locale}/products`}
          className="inline-flex items-center gap-2 text-teal font-inter text-sm font-medium mb-8 hover:gap-3 transition-all"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-3xl overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {product.badge && (
                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1.5 bg-gold text-white text-sm font-inter font-semibold rounded-full">
                    {product.badge}
                  </span>
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                    <Image
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="120px"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-2">
              <span className="font-inter text-xs text-charcoal/40 uppercase tracking-widest">
                {product.category} · {product.size}
              </span>
            </div>
            <h1 className="font-playfair text-3xl md:text-4xl font-semibold text-charcoal mb-3">
              {product.name}
            </h1>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-4 h-4 text-emerald" aria-hidden="true" />
              <span className="font-inter text-sm text-emerald font-medium">Natural Ingredients</span>
              <span className="text-charcoal/20">·</span>
              <span className="font-inter text-sm text-emerald font-medium">Handcrafted</span>
              <span className="text-charcoal/20">·</span>
              <span className="font-inter text-sm text-emerald font-medium">Island-Made</span>
            </div>

            <div className="font-playfair text-4xl font-semibold text-teal mb-6">
              {formatPrice(product.price)}
            </div>

            <p className="font-inter text-charcoal/70 leading-relaxed mb-8">
              {product.longDescription}
            </p>

            {/* Ingredients */}
            <div className="mb-8">
              <h3 className="font-playfair text-lg font-semibold text-charcoal mb-3">
                Key Ingredients
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="px-3 py-1.5 bg-emerald/8 text-emerald text-xs font-inter font-medium rounded-full border border-emerald/20"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Trust signals */}
            <ul className="space-y-2.5 mb-8">
              {[
                'Free from parabens, sulfates & synthetic fragrances',
                'Cruelty-free & vegan',
                'Handcrafted in small batches',
                'Ships worldwide from Turks & Caicos',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 font-inter text-sm text-charcoal/70">
                  <CheckCircle className="w-4 h-4 text-emerald flex-shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            {/*
              ============================================================
              GHL BUY BUTTON / CHECKOUT EMBED
              ============================================================
              Replace the button below with your GHL product checkout link or
              embed a GHL Buy Now button script.

              Option A: Direct link to GHL checkout page
              Option B: GHL Buy Button embed script

              To get your checkout URL:
              GHL > Payments > Products > [Product] > Share/Embed
              ============================================================
            */}
            <div className="space-y-3">
              <a
                href={process.env.NEXT_PUBLIC_GHL_STORE_URL || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 bg-gold hover:bg-gold-600 text-white font-inter font-semibold text-base rounded-full transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
                aria-label={`Buy ${product.name}`}
              >
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                {/* GHL EMBED: Buy Now — Replace href with your GHL checkout URL */}
                Buy Now — {formatPrice(product.price)}
              </a>
              <p className="text-center font-inter text-xs text-charcoal/40">
                Secure checkout powered by Stripe via GoHighLevel
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
