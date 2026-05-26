import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://islandwellnesstci.com'),
  title: {
    default: 'Island Wellness TCI — Your Island. Your Wellness. On Demand.',
    template: '%s | Island Wellness TCI',
  },
  description:
    'Premium wellness marketplace for Turks & Caicos Islands. Book yoga, spa, massage, water sports, and more — delivered to your villa or resort.',
  keywords: ['wellness turks and caicos', 'yoga TCI', 'spa turks and caicos', 'water sports TCI', 'massage turks caicos', 'island wellness'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://islandwellnesstci.com',
    siteName: 'Island Wellness TCI',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Island Wellness TCI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@islandwellnesstci',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
