import { Metadata } from 'next';
import ContactClient from './contact-client';

// Métadonnées SEO pour la page contact
export const metadata: Metadata = {
  title: "Contact - MONTEBAT | Devis Gratuit Entrepreneur Bâtiment",
  description: "Contactez MONTEBAT pour vos travaux de bâtiment : gros œuvre, carrelage, ravalement, couverture et charpente dans toute la France. Devis gratuit et personnalisé.",
  keywords: "contact MONTEBAT, devis gratuit bâtiment, contact entrepreneur bâtiment, devis gros œuvre, contact travaux bâtiment, entrepreneur construction",
  authors: [{ name: "MONTEBAT" }],
  creator: "MONTEBAT",
  publisher: "MONTEBAT",
  openGraph: {
    title: "Contact MONTEBAT - Devis Gratuit Entrepreneur Bâtiment",
    description: "Contactez nos experts en travaux de bâtiment pour votre projet. Devis gratuit et personnalisé dans toute la France.",
    type: "website",
    locale: "fr_FR",
    siteName: "MONTEBAT - Entrepreneur du Bâtiment",
  },
  twitter: {
    card: "summary",
    title: "Contact MONTEBAT - Devis Gratuit Bâtiment",
    description: "Contactez nos experts en travaux de bâtiment pour votre projet dans toute la France.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactPage() {
  return <ContactClient />;
}