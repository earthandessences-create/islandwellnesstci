import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { Calendar, Bot, Phone, Users, TrendingUp, CreditCard, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Partner With Us — List Your Wellness Business | Island Wellness TCI',
  description:
    'Join Island Wellness TCI as a wellness partner. Get free online booking, AI chatbot, CRM, and reach thousands of premium travelers in Turks & Caicos.',
};

export default async function PartnerPage() {
  const t = await getTranslations('partner');

  const benefits = [
    {
      icon: Calendar,
      titleKey: 'benefit1',
      descKey: 'benefit1Desc',
      color: 'bg-teal/10 text-teal',
    },
    {
      icon: Bot,
      titleKey: 'benefit2',
      descKey: 'benefit2Desc',
      color: 'bg-gold/15 text-gold-600',
    },
    {
      icon: Phone,
      titleKey: 'benefit3',
      descKey: 'benefit3Desc',
      color: 'bg-coral/15 text-coral-600',
    },
    {
      icon: Users,
      titleKey: 'benefit4',
      descKey: 'benefit4Desc',
      color: 'bg-emerald/10 text-emerald',
    },
    {
      icon: TrendingUp,
      titleKey: 'benefit5',
      descKey: 'benefit5Desc',
      color: 'bg-purple-100 text-purple-700',
    },
    {
      icon: CreditCard,
      titleKey: 'benefit6',
      descKey: 'benefit6Desc',
      color: 'bg-blue-100 text-blue-700',
    },
  ] as const;

  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative h-96 md:h-[480px]">
          <Image
            src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1600&q=80"
            alt="Partner with Island Wellness TCI"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-teal-900/70 to-teal-900/80" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pt-20">
            <span className="inline-block px-4 py-1.5 bg-gold/20 border border-gold/30 text-gold font-inter text-sm font-semibold rounded-full mb-4 uppercase tracking-widest">
              Free to Join
            </span>
            <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl text-white font-semibold mb-4">
              {t('title')}
            </h1>
            <p className="font-inter text-white/75 max-w-xl text-lg leading-relaxed">
              {t('subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="font-cormorant text-gold text-lg italic tracking-wider">
              Everything You Need
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl text-charcoal mt-2 font-semibold">
              {t('benefitsTitle')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map(({ icon: Icon, titleKey, descKey, color }) => (
              <div key={titleKey} className="flex gap-5 p-6 bg-cream rounded-2xl hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-playfair text-lg font-semibold text-charcoal mb-2">
                    {t(titleKey)}
                  </h3>
                  <p className="font-inter text-sm text-charcoal/60 leading-relaxed">
                    {t(descKey)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What makes us different */}
      <section className="py-16 bg-teal/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { value: '1,000+', label: 'Monthly Visitors', desc: 'Premium travelers & tourists' },
              { value: '0%', label: 'Commission', desc: 'Keep 100% of your revenue' },
              { value: '48h', label: 'Onboarding', desc: 'Live within 48 hours of approval' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="font-playfair text-4xl font-semibold text-teal mb-1">
                  {stat.value}
                </div>
                <div className="font-playfair text-lg font-semibold text-charcoal mb-2">
                  {stat.label}
                </div>
                <div className="font-inter text-sm text-charcoal/55">
                  {stat.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="font-cormorant text-gold text-lg italic tracking-wider">
              Ready to Grow?
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl text-charcoal mt-2 mb-3 font-semibold">
              {t('applyTitle')}
            </h2>
            <p className="font-inter text-charcoal/60">
              {t('applySubtitle')}
            </p>
          </div>

          {/*
            ============================================================
            GHL PARTNER APPLICATION FORM EMBED
            ============================================================
            1. Log into GoHighLevel
            2. Go to: Sites > Forms > [Partner Application Form] > Embed
            3. Copy the iframe embed code and replace this div

            Example:
            <iframe
              src="https://api.leadconnectorhq.com/widget/form/YOUR_PARTNER_FORM_ID"
              style={{ width: '100%', height: '700px', border: 'none', borderRadius: '16px' }}
              id="partner-form"
              title="Partner Application"
            />
            ============================================================
          */}
          <div className="bg-cream border-2 border-dashed border-teal/20 rounded-3xl p-14 text-center">
            <div className="w-16 h-16 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="font-inter text-sm font-semibold text-charcoal/60 uppercase tracking-widest mb-3">
              GHL Partner Application Form
            </p>
            <p className="font-inter text-xs text-charcoal/40 max-w-sm mx-auto">
              Replace this placeholder with your GHL partner application form embed code.
              <br />
              Go to GHL → Sites → Forms → Embed
            </p>
          </div>

          {/* Trust signals below form */}
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {[
              'Free to join — no setup fees',
              'No commission on bookings',
              'Cancel anytime',
              '24/7 tech support',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald flex-shrink-0" aria-hidden="true" />
                <span className="font-inter text-sm text-charcoal/60">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
