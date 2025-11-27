import { Metadata } from 'next';
import MerciClient from './merci-client';

// Métadonnées SEO pour la page merci
export const metadata: Metadata = {
  title: "Merci - MONTEBAT | Demande Reçue",
  description: "Merci pour votre demande de devis ! MONTEBAT vous recontactera rapidement pour votre projet de gros œuvre, carrelage, ravalement, couverture ou charpente dans toute la France.",
  keywords: "merci demande devis, confirmation contact MONTEBAT, demande reçue bâtiment, suivi projet construction",
  authors: [{ name: "MONTEBAT" }],
  creator: "MONTEBAT",
  publisher: "MONTEBAT",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MerciPage() {
  return <MerciClient />;
}
