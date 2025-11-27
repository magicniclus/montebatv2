import { Metadata } from 'next';
import { generateMetadata as generateSEOMetadata } from '@/lib/seo-config';
import ServicesClient from './services-client';

export const metadata: Metadata = generateSEOMetadata(
  'Services Entrepreneur Bâtiment - MONTEBAT | Tous nos Services',
  'Découvrez tous nos services d\'entrepreneur du bâtiment : gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit partout en France.',
  '/og-services.jpg',
  '/services'
);

export default function ServicesPage() {
  return <ServicesClient />;
}
