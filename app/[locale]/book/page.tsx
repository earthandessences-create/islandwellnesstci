'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { CheckCircle, ChevronDown } from 'lucide-react';
import { businesses } from '@/lib/data';

const serviceOptions = [
  { id: 'wayfarer-sunrise', label: 'Wayfarer Yoga TC — Sunrise Beach Yoga ($65)', business: 'wayfarer-yoga-tc' },
  { id: 'wayfarer-private', label: 'Wayfarer Yoga TC — Private Session ($150)', business: 'wayfarer-yoga-tc' },
  { id: 'wayfarer-couples', label: 'Wayfarer Yoga TC — Couples Yoga ($200)', business: 'wayfarer-yoga-tc' },
  { id: 'yl-swedish', label: 'YL Wellness — Swedish Massage ($175)', business: 'yl-wellness-on-call' },
  { id: 'yl-deep', label: 'YL Wellness — Deep Tissue Massage ($200)', business: 'yl-wellness-on-call' },
  { id: 'yl-facial', label: 'YL Wellness — Luxury Facial ($165)', business: 'yl-wellness-on-call' },
  { id: 'surf-paddle', label: 'Surfside — Paddle Boarding ($85)', business: 'surfside-water-sports' },
  { id: 'surf-kayak', label: 'Surfside — Kayak Tour ($75)', business: 'surfside-water-sports' },
  { id: 'surf-swim', label: 'Surfside — Swimming Lessons ($100)', business: 'surfside-water-sports' },
];

const calendarMap: Record<string, string> = {
  'wayfarer-yoga-tc': 'WAYFARER_YOGA_CALENDAR_ID',
  'yl-wellness-on-call': 'YL_WELLNESS_CALENDAR_ID',
  'surfside-water-sports': 'SURFSIDE_CALENDAR_ID',
};

export default function BookPage() {
  const t = useTranslations('book');
  const [selectedService, setSelectedService] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const selectedBusiness = serviceOptions.find((s) => s.id === selectedService)?.business || '';
  const calendarId = selectedBusiness ? calendarMap[selectedBusiness] : '';

  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="relative h-64 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1600&q=80"
          alt="Book a wellness service in Turks and Caicos"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-teal-900/70" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center px-4"
        >
          <span className="font-cormorant text-gold text-lg italic tracking-wider">Easy & Instant</span>
          <h1 className="font-playfair text-4xl md:text-5xl text-white mt-2 font-semibold">
            {t('title')}
          </h1>
          <p className="font-inter text-white/75 mt-3 max-w-xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {confirmed ? (
          // Confirmation
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center bg-white rounded-3xl p-12 shadow-lg"
          >
            <div className="w-16 h-16 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-emerald" aria-hidden="true" />
            </div>
            <h2 className="font-playfair text-3xl font-semibold text-charcoal mb-4">
              {t('confirmationTitle')}
            </h2>
            <p className="font-inter text-charcoal/65 leading-relaxed max-w-md mx-auto">
              {t('confirmationDesc')}
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Step 1: Select Service */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-teal text-white font-inter text-sm font-bold flex items-center justify-center">
                  1
                </div>
                <h2 className="font-playfair text-xl font-semibold text-charcoal">
                  {t('selectService')}
                </h2>
              </div>

              <div className="relative">
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full appearance-none px-5 py-4 bg-cream border border-gray-200 rounded-2xl font-inter text-base text-charcoal focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal/50 pr-12"
                  aria-label={t('selectService')}
                >
                  <option value="">— Choose a service —</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal/40 pointer-events-none" aria-hidden="true" />
              </div>
            </div>

            {/* Step 2: Calendar */}
            {selectedService && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-teal text-white font-inter text-sm font-bold flex items-center justify-center">
                    2
                  </div>
                  <h2 className="font-playfair text-xl font-semibold text-charcoal">
                    Select Date & Time
                  </h2>
                </div>

                {/*
                  ============================================================
                  GHL CALENDAR EMBED — REPLACE WITH YOUR GHL BOOKING CALENDAR
                  ============================================================
                  Replace the placeholder below with the GHL calendar iframe.
                  The calendar shown should match the selected service/business.

                  Example GHL calendar embed:
                  <iframe
                    src={`https://api.leadconnectorhq.com/widget/booking/${calendarId}`}
                    style={{ width: '100%', height: '600px', border: 'none', borderRadius: '12px' }}
                    scrolling="no"
                    title="Book Your Session"
                  />

                  Current Calendar ID: {calendarId}
                  ============================================================
                */}
                <div className="border-2 border-dashed border-teal/20 rounded-2xl p-12 text-center">
                  <div className="w-12 h-12 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="font-inter text-sm font-semibold text-charcoal/60 uppercase tracking-widest mb-2">
                    GHL Booking Calendar
                  </p>
                  <p className="font-inter text-xs text-charcoal/40 mb-1">
                    Calendar ID: <code className="bg-gray-100 px-1.5 py-0.5 rounded text-teal">{calendarId}</code>
                  </p>
                  <p className="font-inter text-xs text-charcoal/40">
                    Replace with GHL calendar iframe embed code
                  </p>

                  {/* Preview confirm button */}
                  <button
                    onClick={() => setConfirmed(true)}
                    className="mt-8 btn-primary text-sm"
                  >
                    Preview: Confirm Booking
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
