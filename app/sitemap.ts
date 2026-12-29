import type { MetadataRoute } from 'next';
import { PRODUCTS, ARTICLES } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const rawUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.APP_URL ||
    'https://alluviretat.uk'
  ).trim().replace(/\/+$/, '');
  const baseUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;

  const staticRoutes = [
    '',
    '/products',
    '/coa',
    '/kit-builder',
    '/calculator',
    '/about',
    '/faqs',
    '/blog',
    '/contact',
    '/terms',
    '/privacy',
    '/shipping-returns',
    '/compliance',
    '/cookies',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === '' || route === '/products' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
    priority: route === '' ? 1 : route === '/products' ? 0.9 : 0.7,
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  const articleRoutes = ARTICLES.map((a) => ({
    url: `${baseUrl}/blog/${a.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes, ...articleRoutes];
}
