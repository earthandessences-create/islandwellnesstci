'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

export default function NewsletterSection() {
  const t = useTranslations('newsletter');

  return (
    <section className="py-24 bg-cream" aria-labelledby="newsletter-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="font-cormorant text-lg italic text-gold tracking-wider">
            Stay Connected
          </span>
          <h2 id="newsletter-heading" className="section-heading mt-2 mb-4">
            {t('title')}
          </h2>
          <p className="section-subheading mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        {/*
          ============================================================
          GHL NEWSLETTER FORM EMBED — REPLACE THIS DIV WITH YOUR GHL FORM
          ============================================================
          1. Log into GoHighLevel
          2. Go to: Sites > Forms > [Your Newsletter Form] > Embed
          3. Copy the iframe embed code and replace this div
          4. Adjust height as needed

          Example GHL form embed:
          <iframe
            src="https://api.leadconnectorhq.com/widget/form/YOUR_FORM_ID"
            style={{ width: '100%', height: '280px', border: 'none', borderRadius: '12px' }}
            id="newsletter-form"
            data-layout="{'id':'LAYOUT_2'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-form-name="Newsletter Signup"
            data-height="280"
            data-layout-iframe-id="newsletter-form"
            data-form-id="YOUR_FORM_ID"
            title="Newsletter Signup"
          />
          ============================================================
        */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-8 shadow-sm"
        >
          {/* GHL FORM EMBED: Newsletter - Replace with your GHL form iframe */}
          <div className="border-2 border-dashed border-teal/20 rounded-2xl p-12 text-center">
            <div className="w-12 h-12 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="font-inter text-sm font-semibold text-charcoal/60 uppercase tracking-widest mb-2">
              GHL Newsletter Form
            </p>
            <p className="font-inter text-xs text-charcoal/40 max-w-sm mx-auto">
              Replace this placeholder with your GHL form embed code.
              Go to GHL → Sites → Forms → Embed
            </p>
          </div>

          <p className="font-inter text-xs text-charcoal/40 text-center mt-4">
            {t('privacy')}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
