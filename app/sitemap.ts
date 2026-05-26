import { MetadataRoute } from 'next';
import { locales } from '@/i18n';
import { businesses, products } from '@/lib/data';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://islandwellnesstci.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ['', '/services', '/products', '/book', '/about', '/contact', '/partner'];

  const staticRoutes: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of staticPages) {
      staticRoutes.push({
        url: `${baseUrl}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === '' ? 'weekly' : 'monthly',
        priority: page === '' ? 1.0 : 0.8,
      });
    }
  }

  const businessRoutes: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const business of businesses) {
      businessRoutes.push({
        url: `${baseUrl}/${locale}/services/${business.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.9,
      });
    }
  }

  const productRoutes: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const product of products) {
      productRoutes.push({
        url: `${baseUrl}/${locale}/products/${product.id}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  }

  return [...staticRoutes, ...businessRoutes, ...productRoutes];
}
