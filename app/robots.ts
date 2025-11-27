import { MetadataRoute } from 'next';
import { seoConfig } from '@/lib/seo-config';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/private/',
          '/admin/',
          '/_next/',
          '/api/',
          '/.well-known/',
          '/tmp/',
          '*.json$',
          '/node_modules/',
          '/merci',  // Page de remerciement non indexable
        ],
        crawlDelay: 1,
      },
      // Règles optimisées pour Googlebot (priorité SEO)
      {
        userAgent: 'Googlebot',
        allow: [
          '/',
          '/secteur/',
          '/services/',
          '/contact',
          '/avis-client',
        ],
        disallow: [
          '/api/',
          '/_next/',
          '/merci',
          '/private/',
          '/admin/',
        ],
        crawlDelay: 0.5,  // Plus rapide pour Google
      },
      // Règles pour Bingbot
      {
        userAgent: 'Bingbot',
        allow: [
          '/',
          '/secteur/',
          '/services/',
          '/contact',
          '/avis-client',
        ],
        disallow: [
          '/api/',
          '/_next/',
          '/merci',
          '/private/',
          '/admin/',
        ],
        crawlDelay: 1,
      },
      // Règles pour les autres moteurs de recherche
      {
        userAgent: 'Slurp',  // Yahoo
        allow: '/',
        disallow: ['/api/', '/_next/', '/merci'],
      },
      {
        userAgent: 'DuckDuckBot',  // DuckDuckGo
        allow: '/',
        disallow: ['/api/', '/_next/', '/merci'],
      },
    ],
    sitemap: `${seoConfig.siteUrl}/sitemap.xml`,
    host: seoConfig.siteUrl,
  };
}
