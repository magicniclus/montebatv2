/**
 * Configuration centralisée pour le sitemap
 * Facilite la maintenance et les mises à jour
 */

export interface SitemapPage {
  url: string;
  changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
}

export interface SitemapConfig {
  staticPages: SitemapPage[];
  sectors: string[];
  services: string[];
}

export const sitemapConfig: SitemapConfig = {
  // Pages statiques avec leurs priorités et fréquences de mise à jour
  staticPages: [
    {
      url: '/',
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: '/contact',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: '/secteur',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: '/services',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: '/avis-client',
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: '/mentions-legales',
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: '/cgv',
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: '/merci',
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ],

  // Secteurs géographiques MONTEBAT (Yvelines 78 + Hauts-de-Seine 92)
  sectors: [
    // Yvelines (78)
    'entrepreneur-batiment-saint-germain-en-laye',
    'entrepreneur-batiment-poissy',
    'entrepreneur-batiment-maisons-laffitte',
    'entrepreneur-batiment-sartrouville',
    'entrepreneur-batiment-mantes-la-jolie',
    'entrepreneur-batiment-houilles',
    'entrepreneur-batiment-versailles',
    'entrepreneur-batiment-le-chesnay-rocquencourt',
    'entrepreneur-batiment-montigny-le-bretonneux',
    'entrepreneur-batiment-conflans-sainte-honorine',
    // Hauts-de-Seine (92)
    'entrepreneur-batiment-nanterre',
    'entrepreneur-batiment-colombes',
    'entrepreneur-batiment-courbevoie',
    'entrepreneur-batiment-asnieres-sur-seine',
    'entrepreneur-batiment-rueil-malmaison',
    'entrepreneur-batiment-boulogne-billancourt',
    'entrepreneur-batiment-levallois-perret',
    'entrepreneur-batiment-suresnes',
    'entrepreneur-batiment-gennevilliers',
    'entrepreneur-batiment-clichy',
  ],

  // Services MONTEBAT (entrepreneur du bâtiment multi-spécialités)
  services: [
    'gros-oeuvre',
    'carrelage',
    'ravalement',
    'couverture',
    'charpente',
  ],
};

/**
 * Génère les URLs complètes pour les secteurs
 */
export function getSectorUrls(baseUrl: string): SitemapPage[] {
  return sitemapConfig.sectors.map(sector => ({
    url: `/secteur/${sector}`,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));
}

/**
 * Génère les URLs complètes pour les services
 */
export function getServiceUrls(baseUrl: string): SitemapPage[] {
  return sitemapConfig.services.map(service => ({
    url: `/services/${service}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));
}

/**
 * Valide qu'une URL est bien formée
 */
export function validateUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Compte le nombre total de pages dans le sitemap
 */
export function getTotalPagesCount(): number {
  return (
    sitemapConfig.staticPages.length +
    sitemapConfig.sectors.length +
    sitemapConfig.services.length
  );
}
