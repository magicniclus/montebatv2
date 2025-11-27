import { Metadata } from 'next';
import SecteurIndexClient from './SecteurIndexClient';

export const metadata: Metadata = {
  title: 'Nos secteurs d\'intervention - MONTEBAT | Entrepreneur Bâtiment Île-de-France',
  description: 'Découvrez tous nos secteurs d\'intervention en Île-de-France. Travaux de bâtiment, gros œuvre, carrelage, ravalement, couverture et charpente dans 20 villes des Yvelines et Hauts-de-Seine.',
  keywords: 'entrepreneur bâtiment Île-de-France, secteurs intervention MONTEBAT, travaux bâtiment Yvelines, gros œuvre Hauts-de-Seine, entrepreneur construction Paris',
  openGraph: {
    title: 'Nos secteurs d\'intervention - MONTEBAT',
    description: 'Découvrez tous nos secteurs d\'intervention en Île-de-France. Travaux de bâtiment, gros œuvre, carrelage, ravalement, couverture et charpente dans 20 villes des Yvelines et Hauts-de-Seine.',
    type: 'website',
  },
};

export default function SecteurPage() {
  return <SecteurIndexClient />;
}
