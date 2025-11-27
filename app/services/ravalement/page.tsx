import { Metadata } from 'next';
import ServicePage from '@/components/ServicePage';

const ravalementConfig = {
  // SEO et métadonnées
  title: "Ravalement Façade - MONTEBAT | Ravalement Professionnel",
  description: "MONTEBAT, spécialiste ravalement de façade dans toute la France. Nettoyage, réparation, enduits, peinture extérieure. Devis gratuit et personnalisé. Garantie décennale.",
  keywords: ["ravalement façade", "nettoyage façade", "enduit façade", "peinture extérieure", "rénovation façade", "MONTEBAT", "devis gratuit ravalement"],
  
  // Contenu principal
  serviceName: "Ravalement",
  heroImage: "/prestation-3.png",
  heroTitle: "Ravalement de Façade - Rénovation Complète",
  heroSubtitle: "Spécialiste du ravalement complet de façades. Nettoyage, réparation, enduits et peinture extérieure. Remise en état et embellissement avec garantie décennale.",
  
  // Localisation
  sector: "Bâtiment - Ravalement",
  location: "Toute la France",
  
  // Description détaillée
  mainDescription: "MONTEBAT réalise tous vos travaux de ravalement de façade avec une expertise de 5 ans dans le secteur du bâtiment. Notre équipe qualifiée maîtrise toutes les techniques de rénovation de façade : du diagnostic initial au choix des matériaux, en passant par la préparation des supports et l'application des finitions. Nous intervenons sur tous types de façades : crépi, enduit, brique, pierre, béton. Chaque chantier fait l'objet d'une étude personnalisée pour respecter l'architecture du bâtiment et les contraintes techniques. Garantie décennale incluse pour votre sérénité.",
  
  // Sous-prestations
  subServices: [
    {
      title: "Nettoyage Façade",
      description: "Nettoyage haute pression, sablage, gommage. Élimination des salissures, mousses, pollution et graffitis selon le type de support."
    },
    {
      title: "Réparation Fissures",
      description: "Traitement des fissures et désordres de façade. Rebouchage, pontage, renforcement selon l'origine des désordres."
    },
    {
      title: "Enduits Extérieurs",
      description: "Application d'enduits de façade : traditionnel, monocouche, décoratif. Finitions talochées, grattées, projetées."
    },
    {
      title: "Peinture Extérieure",
      description: "Peinture de façade : acrylique, siloxane, pliolite. Protection et décoration avec large choix de coloris."
    },
    {
      title: "Isolation Extérieure",
      description: "Pose d'isolation thermique par l'extérieur (ITE). Polystyrène, laine de roche, fibre de bois avec finitions."
    },
    {
      title: "Rejointoiement",
      description: "Réfection des joints de façade : pierre, brique, moellon. Mortier traditionnel ou moderne selon architecture."
    },
    {
      title: "Traitement Hydrofuge",
      description: "Application de traitement hydrofuge et anti-mousse. Protection longue durée contre l'humidité et les intempéries."
    },
    {
      title: "Échafaudage",
      description: "Montage et démontage d'échafaudage de façade. Sécurisation complète du chantier selon normes en vigueur."
    }
  ],
  
  // Avantages
  advantages: [
    "Devis gratuit et personnalisé",
    "Diagnostic façade complet",
    "Matériaux haute qualité",
    "Respect de l'architecture",
    "Garantie décennale",
    "Échafaudage inclus",
    "Finitions soignées",
    "Conseil couleurs et matériaux",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Intervention dans toute la France",
    "Suivi post-travaux"
  ],
  
  // Zone d'intervention
  serviceArea: [
    "Yvelines (78)",
    "Île-de-France",
    "Paris et petite couronne",
    "Hauts-de-Seine (92)",
    "Seine-et-Marne (77)",
    "Essonne (91)",
    "Val-de-Marne (94)",
    "Seine-Saint-Denis (93)",
    "Val-d'Oise (95)",
    "Toute la France"
  ],
  
  // Contact
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  }
};

// Métadonnées SEO
export const metadata: Metadata = {
  title: ravalementConfig.title,
  description: ravalementConfig.description,
  keywords: ravalementConfig.keywords.join(", "),
  authors: [{ name: "MONTEBAT" }],
  creator: "MONTEBAT",
  publisher: "MONTEBAT",
  openGraph: {
    title: ravalementConfig.title,
    description: ravalementConfig.description,
    type: "website",
    locale: "fr_FR",
    siteName: "MONTEBAT - Entrepreneur du Bâtiment",
  },
  twitter: {
    card: "summary_large_image",
    title: ravalementConfig.title,
    description: ravalementConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RavalementPage() {
  return <ServicePage {...ravalementConfig} />;
}
