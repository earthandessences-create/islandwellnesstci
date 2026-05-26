import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Star, Clock, MapPin, Globe, ArrowLeft, CheckCircle } from 'lucide-react';
import { businesses, getBusinessBySlug } from '@/lib/data';
import { formatPrice } from '@/lib/utils';

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return businesses.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const business = getBusinessBySlug(slug);
  if (!business) return {};
  return {
    title: `${business.name} — Island Wellness TCI`,
    description: business.description,
    openGraph: {
      title: business.name,
      description: business.description,
      images: [{ url: business.image, width: 1200, height: 630 }],
    },
  };
}

export default async function BusinessDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const business = getBusinessBySlug(slug);
  if (!business) notFound();

  const t = await getTranslations('services');

  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="relative h-96 md:h-[500px] overflow-hidden">
        <Image
          src={business.image}
          alt={business.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 via-teal-900/40 to-transparent" />

        {/* Back button */}
        <div className="absolute top-24 left-4 sm:left-8 z-10">
          <Link
            href={`/${locale}/services`}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white font-inter text-sm rounded-full hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Services
          </Link>
        </div>

        {/* Business Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="max-w-7xl mx-auto">
            <span className="inline-block px-3 py-1 bg-gold text-white text-xs font-inter font-semibold rounded-full uppercase tracking-wide mb-3">
              {business.category === 'yoga' ? 'Yoga & Fitness' :
               business.category === 'spa' ? 'Spa & Wellness' :
               business.category === 'water' ? 'Water Sports' : business.category}
            </span>
            <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl text-white font-semibold mb-2">
              {business.name}
            </h1>
            <p className="font-cormorant text-gold text-xl italic mb-3">{business.tagline}</p>
            <div className="flex items-center gap-6 text-white/80">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-gold text-gold" aria-hidden="true" />
                <span className="font-inter text-sm font-medium">{business.rating}</span>
                <span className="font-inter text-sm">({business.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span className="font-inter text-sm">Providenciales, TCI</span>
              </div>
              {business.website && (
                <a
                  href={business.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-gold transition-colors"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  <span className="font-inter text-sm">Website</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* About */}
            <section>
              <h2 className="font-playfair text-2xl font-semibold text-charcoal mb-4">
                About {business.name}
              </h2>
              <p className="font-inter text-charcoal/70 leading-relaxed text-base">
                {business.longDescription}
              </p>
            </section>

            {/* Photo Gallery */}
            <section>
              <h2 className="font-playfair text-2xl font-semibold text-charcoal mb-6">
                Gallery
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {business.gallery.map((img, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                    <Image
                      src={img}
                      alt={`${business.name} gallery ${i + 1}`}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Services List */}
            <section>
              <h2 className="font-playfair text-2xl font-semibold text-charcoal mb-6">
                Services & Pricing
              </h2>
              <div className="space-y-4">
                {business.services.map((service) => (
                  <div
                    key={service.id}
                    className="bg-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex gap-4">
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                          src={service.image}
                          alt={service.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-playfair text-lg font-semibold text-charcoal">
                            {service.name}
                          </h3>
                          {service.popular && (
                            <span className="px-2 py-0.5 bg-gold/15 text-gold text-xs font-inter font-semibold rounded-full">
                              Popular
                            </span>
                          )}
                        </div>
                        <p className="font-inter text-sm text-charcoal/60 mt-1 leading-relaxed">
                          {service.description}
                        </p>
                        <div className="flex items-center gap-1.5 mt-2 text-charcoal/50">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span className="font-inter text-xs">{service.duration}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="font-playfair text-2xl font-semibold text-teal">
                        {formatPrice(service.price)}
                      </div>
                      <div className="font-inter text-xs text-charcoal/40">per session</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              {/* Booking Card */}
              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <h2 className="font-playfair text-xl font-semibold text-charcoal mb-2">
                  Book Your Session
                </h2>
                <p className="font-inter text-sm text-charcoal/60 mb-6">
                  Select a date and time that works for you
                </p>

                {/*
                  ============================================================
                  GHL CALENDAR EMBED — REPLACE WITH YOUR GHL BOOKING CALENDAR
                  ============================================================
                  1. Log into GoHighLevel
                  2. Go to: Calendars > [Your Calendar] > Share/Embed
                  3. Copy the iframe embed code
                  4. Replace this placeholder div with your GHL calendar iframe

                  Example GHL calendar embed:
                  <iframe
                    src="https://api.leadconnectorhq.com/widget/booking/YOUR_CALENDAR_ID"
                    style={{ width: '100%', height: '600px', border: 'none', borderRadius: '12px' }}
                    scrolling="no"
                    id={`booking-${business.slug}`}
                    title={`Book ${business.name}`}
                  />

                  Calendar ID for this business: {business.ghlCalendarId}
                  ============================================================
                */}
                <div className="border-2 border-dashed border-teal/20 rounded-2xl p-8 text-center">
                  <div className="w-12 h-12 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="font-inter text-sm font-semibold text-charcoal/60 uppercase tracking-widest mb-2">
                    GHL Calendar Embed
                  </p>
                  <p className="font-inter text-xs text-charcoal/40 mb-1">
                    Calendar ID: {business.ghlCalendarId}
                  </p>
                  <p className="font-inter text-xs text-charcoal/40">
                    Replace with GHL booking calendar iframe
                  </p>
                </div>

                {/* Trust signals */}
                <ul className="mt-6 space-y-2.5">
                  {['Instant confirmation', 'Secure & encrypted payment', 'Free cancellation 24h+', 'In-villa service available'].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 font-inter text-sm text-charcoal/70">
                      <CheckCircle className="w-4 h-4 text-emerald flex-shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Card */}
              <div className="bg-teal/5 rounded-2xl p-6">
                <h3 className="font-playfair text-lg font-semibold text-charcoal mb-2">
                  Need Help?
                </h3>
                <p className="font-inter text-sm text-charcoal/65 mb-4">
                  Our team is here to help you book the perfect experience.
                </p>
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '16497001234'}?text=${encodeURIComponent(`Hi! I'd like to book with ${business.name}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-3 bg-[#25D366] text-white font-inter font-medium text-sm rounded-full hover:bg-[#20BA5A] transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
