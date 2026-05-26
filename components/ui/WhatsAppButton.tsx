'use client';

import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
  label?: string;
  className?: string;
}

export default function WhatsAppButton({
  phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '16497001234',
  message = 'Hello! I found you on Island Wellness TCI and would like to inquire about your services.',
  label = 'Chat on WhatsApp',
  className = '',
}: WhatsAppButtonProps) {
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#20BA5A] text-white font-inter font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${className}`}
      aria-label="Open WhatsApp chat"
    >
      <MessageCircle className="w-5 h-5" aria-hidden="true" />
      {label}
    </a>
  );
}
