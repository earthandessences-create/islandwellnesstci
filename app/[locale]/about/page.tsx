import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { Heart, Award, Globe, Leaf } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Island Wellness TCI — Our Story & Mission',
  description:
    'Learn about Island Wellness TCI — the premium wellness marketplace connecting travelers with the finest yoga, spa, water sport, and wellness experiences in Turks & Caicos.',
};

export default async function AboutPage() {
  const t = await getTranslations('about');

  const values = [
    { icon: Heart, key: 'value1', titleKey: 'value1', descKey: 'value1Desc', color: 'bg-coral/15 text-coral-600' },
    { icon: Award, key: 'value2', titleKey: 'value2', descKey: 'value2Desc', color: 'bg-gold/15 text-gold-600' },
    { icon: Globe, key: 'value3', titleKey: 'value3', descKey: 'value3Desc', color: 'bg-teal/10 text-teal' },
    { icon: Leaf, key: 'value4', titleKey: 'value4', descKey: 'value4Desc', color: 'bg-emerald/10 text-emerald' },
  ] as const;

  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="relative h-96 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1600&q=80"
          alt="Beautiful Turks and Caicos Islands"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-teal-900/60 to-teal-900/75" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pt-20">
          <span className="font-cormorant text-gold text-xl italic tracking-wider mb-3">
            Our Story
          </span>
          <h1 className="font-playfair text-4xl sm:text-5xl text-white font-semibold">
            {t('title')}
          </h1>
          <p className="font-cormorant text-gold/90 text-xl italic mt-3">
            {t('subtitle')}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Story Text */}
            <div className="space-y-6">
              <p className="font-inter text-lg text-charcoal/75 leading-relaxed">
                {t('story1')}
              </p>
              <p className="font-inter text-base text-charcoal/65 leading-relaxed">
                {t('story2')}
              </p>
              <p className="font-inter text-base text-charcoal/65 leading-relaxed">
                {t('story3')}
              </p>
            </div>

            {/* Images Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-52 rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80"
                    alt="Yoga on the beach"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="relative h-36 rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80"
                    alt="Spa treatment"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="relative h-36 rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1530870110042-98b2cb110834?w=600&q=80"
                    alt="Water sports"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="relative h-52 rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&q=80"
                    alt="Grace Bay Beach"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-teal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-cormorant text-gold text-xl italic tracking-wider">
            What Drives Us
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl mt-2 mb-6 font-semibold">
            {t('missionTitle')}
          </h2>
          <p className="font-inter text-white/80 text-lg leading-relaxed">
            {t('missionDesc')}
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="font-cormorant text-gold text-lg italic tracking-wider">
              What We Believe
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl text-charcoal mt-2 font-semibold">
              {t('valuesTitle')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(({ icon: Icon, key, titleKey, descKey, color }) => (
              <div key={key} className="text-center">
                <div className={`w-16 h-16 rounded-2xl ${color} flex items-center justify-center mx-auto mb-5`}>
                  <Icon className="w-8 h-8" aria-hidden="true" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-charcoal mb-3">
                  {t(titleKey)}
                </h3>
                <p className="font-inter text-sm text-charcoal/60 leading-relaxed">
                  {t(descKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-12 bg-cream border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '3', label: 'Wellness Partners' },
              { value: '12+', label: 'Unique Services' },
              { value: '500+', label: 'Happy Guests' },
              { value: '5★', label: 'Average Rating' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-playfair text-4xl font-semibold text-teal mb-1">
                  {stat.value}
                </div>
                <div className="font-inter text-sm text-charcoal/55 uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
