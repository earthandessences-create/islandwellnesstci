import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import HeroSection from '@/components/home/HeroSection';
import FeaturedBusinesses from '@/components/home/FeaturedBusinesses';
import ServiceCategories from '@/components/home/ServiceCategories';
import HowItWorks from '@/components/home/HowItWorks';
import Testimonials from '@/components/home/Testimonials';
import NewsletterSection from '@/components/home/NewsletterSection';

export async function generateMetadata(_: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return {
    title: 'Island Wellness TCI — Your Island. Your Wellness. On Demand.',
    description:
      'Premium wellness marketplace for Turks & Caicos Islands. Book yoga, spa, massage, water sports, and more — delivered to your villa or resort.',
    openGraph: {
      title: 'Island Wellness TCI',
      description: 'Your Island. Your Wellness. On Demand.',
      images: [{ url: '/og-home.jpg', width: 1200, height: 630 }],
    },
  };
}

export default function HomePage() {
  return (
    <>
      {/* JSON-LD LocalBusiness Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            name: 'Island Wellness TCI',
            description:
              'Premium wellness marketplace for Turks & Caicos Islands offering yoga, spa, massage, water sports, and skincare services.',
            url: 'https://islandwellnesstci.com',
            logo: 'https://islandwellnesstci.com/logo.svg',
            image: 'https://islandwellnesstci.com/og-home.jpg',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Providenciales',
              addressCountry: 'TC',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: 21.7740,
              longitude: -72.2657,
            },
            openingHoursSpecification: {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
              opens: '07:00',
              closes: '21:00',
            },
            sameAs: [
              'https://instagram.com/islandwellnesstci',
              'https://facebook.com/islandwellnesstci',
            ],
            priceRange: '$$-$$$',
            areaServed: {
              '@type': 'Place',
              name: 'Turks and Caicos Islands',
            },
          }),
        }}
      />

      <HeroSection />
      <FeaturedBusinesses />
      <ServiceCategories />
      <HowItWorks />
      <Testimonials />
      <NewsletterSection />
    </>
  );
}
