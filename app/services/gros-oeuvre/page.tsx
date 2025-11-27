import { Metadata } from 'next';
import ServicePage from '@/components/ServicePage';

const grosOeuvreConfig = {
  // SEO et métadonnées
  title: "Gros Œuvre - MONTEBAT | Entrepreneur Bâtiment",
  description: "MONTEBAT, spécialiste du gros œuvre dans toute la France. Fondations, murs porteurs, dalles béton, structure. Devis gratuit et personnalisé. Garantie décennale.",
  keywords: ["gros œuvre", "fondations", "murs porteurs", "dalles béton", "structure bâtiment", "entrepreneur bâtiment", "construction", "MONTEBAT", "devis gratuit"],
  
  // Contenu principal
  serviceName: "Gros Œuvre",
  heroImage: "/prestation-1.png",
  heroTitle: "Gros Œuvre - Construction et Structure",
  heroSubtitle: "Spécialiste du gros œuvre pour tous vos projets de construction. Fondations, murs porteurs, dalles et structure béton avec expertise technique et respect des normes.",
  
  // Localisation
  sector: "Bâtiment - Gros Œuvre",
  location: "Toute la France",
  
  // Description détaillée
  mainDescription: "MONTEBAT est votre partenaire de confiance pour tous vos travaux de gros œuvre. Avec plus de 5 ans d'expérience dans le secteur du bâtiment, notre équipe de 2 à 5 collaborateurs qualifiés maîtrise parfaitement les techniques de construction et les normes en vigueur. Du terrassement aux finitions de structure, nous réalisons vos projets avec professionnalisme et garantie décennale. Notre expertise couvre tous les aspects du gros œuvre : fondations, murs porteurs, dalles, charpente béton et structure complète de votre bâtiment.",
  
  // Sous-prestations
  subServices: [
    {
      title: "Fondations",
      description: "Réalisation de fondations superficielles et profondes. Semelles filantes, plots béton, radiers. Étude de sol et dimensionnement selon normes DTU."
    },
    {
      title: "Murs Porteurs",
      description: "Construction de murs porteurs en béton armé, parpaings, briques. Respect des charges et contraintes structurelles avec calculs de résistance."
    },
    {
      title: "Dalles Béton",
      description: "Coulage de dalles béton armé, planchers hourdis, prédalle. Isolation intégrée et finitions selon cahier des charges."
    },
    {
      title: "Structure Béton",
      description: "Réalisation de structures béton armé : poteaux, poutres, voiles. Coffrage, ferraillage et coulage selon plans d'exécution."
    },
    {
      title: "Terrassement",
      description: "Travaux de terrassement et préparation de terrain. Excavation, remblaiement, nivellement et évacuation des terres."
    },
    {
      title: "Maçonnerie Générale",
      description: "Tous travaux de maçonnerie : élévation, cloisons, enduits. Matériaux traditionnels et modernes selon projet."
    },
    {
      title: "Chape et Ragréage",
      description: "Réalisation de chapes béton, chapes fluides, ragréage. Préparation parfaite pour revêtements de sol."
    },
    {
      title: "Étanchéité Structure",
      description: "Mise en œuvre d'étanchéité des fondations et murs enterrés. Protection contre l'humidité et infiltrations."
    }
  ],
  
  // Avantages
  advantages: [
    "Devis gratuit et personnalisé",
    "Expertise technique de 5 ans",
    "Équipe qualifiée de 2 à 5 collaborateurs",
    "Garantie décennale",
    "Respect des normes DTU",
    "Matériaux de qualité certifiés",
    "Suivi de chantier rigoureux",
    "Tarification transparente",
    "Intervention dans toute la France",
    "Estimation gratuite et sans engagement",
    "Conseil personnalisé",
    "Finitions soignées"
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
  title: grosOeuvreConfig.title,
  description: grosOeuvreConfig.description,
  keywords: grosOeuvreConfig.keywords.join(", "),
  authors: [{ name: "MONTEBAT" }],
  creator: "MONTEBAT",
  publisher: "MONTEBAT",
  openGraph: {
    title: grosOeuvreConfig.title,
    description: grosOeuvreConfig.description,
    type: "website",
    locale: "fr_FR",
    siteName: "MONTEBAT - Entrepreneur du Bâtiment",
  },
  twitter: {
    card: "summary_large_image",
    title: grosOeuvreConfig.title,
    description: grosOeuvreConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function GrosOeuvrePage() {
  return <ServicePage {...grosOeuvreConfig} />;
}
