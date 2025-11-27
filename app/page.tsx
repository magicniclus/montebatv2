import { Metadata } from 'next';
import HomeClient from './home-client';

// Métadonnées SEO pour la page d'accueil
export const metadata: Metadata = {
  title: "MONTEBAT - Entrepreneur du Bâtiment Multi-Spécialités | Devis Gratuit",
  description: "MONTEBAT, entrepreneur du bâtiment spécialisé en gros œuvre, carrelage, ravalement, couverture et charpente. Plus de 5 ans d'expérience, intervention dans toute la France. Devis gratuit.",
  keywords: "entrepreneur bâtiment, gros œuvre, carrelage, ravalement façade, couverture toiture, charpente, MONTEBAT, construction rénovation, devis gratuit, garantie décennale",
  authors: [{ name: "MONTEBAT" }],
  creator: "MONTEBAT",
  publisher: "MONTEBAT",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "MONTEBAT - Entrepreneur du Bâtiment Multi-Spécialités",
    description: "Entrepreneur du bâtiment spécialisé en gros œuvre, carrelage, ravalement, couverture et charpente. Plus de 5 ans d'expérience, intervention dans toute la France.",
    type: "website",
    locale: "fr_FR",
    siteName: "MONTEBAT - Entrepreneur du Bâtiment",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MONTEBAT - Entrepreneur du Bâtiment Multi-Spécialités",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MONTEBAT - Entrepreneur du Bâtiment",
    description: "Entrepreneur du bâtiment spécialisé en gros œuvre, carrelage, ravalement, couverture et charpente. Intervention dans toute la France.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function Home() {
  return <HomeClient />;
}
