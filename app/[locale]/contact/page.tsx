import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { MessageCircle, ChevronDown } from 'lucide-react';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

export const metadata: Metadata = {
  title: 'Contact Island Wellness TCI — Get in Touch',
  description: 'Contact Island Wellness TCI for wellness bookings, inquiries, and support. Chat with us on WhatsApp or use our contact form.',
};

export default async function ContactPage() {
  const t = await getTranslations('contact');

  const faqs = [
    { q: t('faq1Q'), a: t('faq1A') },
    { q: t('faq2Q'), a: t('faq2A') },
    { q: t('faq3Q'), a: t('faq3A') },
    { q: t('faq4Q'), a: t('faq4A') },
    { q: t('faq5Q'), a: t('faq5A') },
  ];

  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="relative h-64 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1600&q=80"
          alt="Contact Island Wellness TCI"
          fill
          className="object-cover object-top"
          priority
        />
        <div className="absolute inset-0 bg-teal-900/70" />
        <div className="relative z-10 text-center px-4 pt-20">
          <span className="font-cormorant text-gold text-lg italic tracking-wider">We&apos;d Love to Hear From You</span>
          <h1 className="font-playfair text-4xl sm:text-5xl text-white mt-2 font-semibold">
            {t('title')}
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: WhatsApp + Contact Form */}
          <div className="space-y-10">
            {/* WhatsApp CTA */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-[#25D366]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-[#25D366]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-playfair text-xl font-semibold text-charcoal">
                    {t('whatsapp')}
                  </h2>
                  <p className="font-inter text-sm text-charcoal/60 mt-1">
                    {t('whatsappDesc')}
                  </p>
                </div>
              </div>
              <WhatsAppButton className="w-full justify-center" />
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h2 className="font-playfair text-xl font-semibold text-charcoal mb-2">
                Send Us a Message
              </h2>
              <p className="font-inter text-sm text-charcoal/55 mb-6">
                Fill out the form below and we&apos;ll respond within 24 hours
              </p>

              {/*
                ============================================================
                GHL CONTACT FORM EMBED — REPLACE WITH YOUR GHL FORM
                ============================================================
                1. Log into GoHighLevel
                2. Go to: Sites > Forms > [Your Contact Form] > Embed
                3. Copy the iframe embed code and replace this div

                Example:
                <iframe
                  src="https://api.leadconnectorhq.com/widget/form/YOUR_FORM_ID"
                  style={{ width: '100%', height: '500px', border: 'none' }}
                  id="contact-form"
                  title="Contact Us"
                />
                ============================================================
              */}
              <div className="border-2 border-dashed border-teal/20 rounded-2xl p-10 text-center">
                <div className="w-12 h-12 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="font-inter text-sm font-semibold text-charcoal/60 uppercase tracking-widest mb-2">
                  GHL Contact Form
                </p>
                <p className="font-inter text-xs text-charcoal/40">
                  Replace with GHL form iframe embed code
                </p>
              </div>
            </div>
          </div>

          {/* Right: FAQ */}
          <div>
            <div className="mb-8">
              <span className="font-cormorant text-gold text-lg italic tracking-wider">
                Quick Answers
              </span>
              <h2 className="font-playfair text-3xl text-charcoal mt-1 font-semibold">
                {t('faqTitle')}
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <details
                  key={i}
                  className="group bg-white rounded-2xl shadow-sm overflow-hidden"
                >
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-playfair text-base font-semibold text-charcoal hover:text-teal transition-colors">
                    {faq.q}
                    <ChevronDown
                      className="w-5 h-5 text-charcoal/40 group-open:rotate-180 transition-transform duration-300 flex-shrink-0 ml-4"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-6 pb-6 -mt-1">
                    <p className="font-inter text-sm text-charcoal/65 leading-relaxed border-t border-gray-50 pt-4">
                      {faq.a}
                    </p>
                  </div>
                </details>
              ))}
            </div>

            {/* Location Card */}
            <div className="mt-10 bg-teal/5 rounded-2xl p-6">
              <h3 className="font-playfair text-lg font-semibold text-charcoal mb-3">
                Based in Paradise
              </h3>
              <p className="font-inter text-sm text-charcoal/65 leading-relaxed">
                Island Wellness TCI serves Providenciales, Grace Bay, and all of the Turks & Caicos Islands. We&apos;re available 7 days a week, 7am–9pm.
              </p>
              <div className="mt-4 pt-4 border-t border-teal/10">
                <p className="font-inter text-sm text-teal font-medium">
                  📍 Providenciales, Turks & Caicos Islands
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
