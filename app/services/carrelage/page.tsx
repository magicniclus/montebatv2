import { Metadata } from 'next';
import ServicePage from '@/components/ServicePage';

const carrelageConfig = {
  // SEO et métadonnées
  title: "Carrelage - MONTEBAT | Pose Carrelage Professionnel",
  description: "MONTEBAT, spécialiste pose carrelage dans toute la France. Carrelage sol, faïence murale, mosaïque, pierre naturelle. Devis gratuit et personnalisé. Garantie décennale.",
  keywords: ["carrelage", "pose carrelage", "faïence", "mosaïque", "pierre naturelle", "carreleur", "MONTEBAT", "devis gratuit carrelage", "étanchéité"],
  
  // Contenu principal
  serviceName: "Carrelage",
  heroImage: "/prestation-2.png",
  heroTitle: "Carrelage - Pose et Rénovation Professionnelle",
  heroSubtitle: "Spécialiste de la pose de carrelage intérieur et extérieur. Sol, mur, salle de bain, cuisine. Large choix de matériaux et finitions pour tous vos projets.",
  
  // Localisation
  sector: "Bâtiment - Carrelage",
  location: "Toute la France",
  
  // Description détaillée
  mainDescription: "MONTEBAT vous accompagne dans tous vos projets de carrelage avec une expertise reconnue depuis 5 ans. Notre équipe de carreleurs qualifiés maîtrise toutes les techniques de pose : carrelage sol, faïence murale, mosaïque et pierre naturelle. Nous intervenons sur tous types de supports et dans toutes les pièces de votre habitation ou local professionnel. De la préparation du support à la finition des joints, chaque étape est réalisée avec le plus grand soin pour un résultat durable et esthétique. Garantie décennale incluse.",
  
  // Sous-prestations
  subServices: [
    {
      title: "Carrelage Sol",
      description: "Pose de carrelage au sol : grès cérame, pierre naturelle, terre cuite. Préparation du support, ragréage et pose selon DTU."
    },
    {
      title: "Faïence Murale",
      description: "Pose de faïence et carrelage mural. Salle de bain, cuisine, WC. Découpes précises et finitions parfaites autour des équipements."
    },
    {
      title: "Mosaïque",
      description: "Pose de mosaïque décorative : verre, pierre, métal. Créations personnalisées et motifs sur mesure pour vos espaces."
    },
    {
      title: "Pierre Naturelle",
      description: "Pose de pierre naturelle : marbre, travertin, ardoise, granit. Traitement et protection adaptés à chaque matériau."
    },
    {
      title: "Grès Cérame",
      description: "Pose de grès cérame grand format, imitation bois, béton. Techniques de pose rectifiée pour joints fins."
    },
    {
      title: "Étanchéité",
      description: "Mise en œuvre de l'étanchéité sous carrelage. Système d'étanchéité liquide (SEL) et membranes pour pièces humides."
    },
    {
      title: "Joints et Finitions",
      description: "Réalisation de joints de carrelage : époxy, ciment, silicone. Finitions soignées et nettoyage complet."
    },
    {
      title: "Ragréage",
      description: "Préparation des supports par ragréage. Mise à niveau et lissage parfait avant pose du carrelage."
    }
  ],
  
  // Avantages
  advantages: [
    "Devis gratuit et personnalisé",
    "Pose professionnelle certifiée",
    "Matériaux haut de gamme",
    "Étanchéité garantie",
    "Finitions parfaites",
    "Conseil design et choix matériaux",
    "Respect des délais",
    "Garantie décennale",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Large gamme de matériaux",
    "Intervention dans toute la France"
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
  title: carrelageConfig.title,
  description: carrelageConfig.description,
  keywords: carrelageConfig.keywords.join(", "),
  authors: [{ name: "MONTEBAT" }],
  creator: "MONTEBAT",
  publisher: "MONTEBAT",
  openGraph: {
    title: carrelageConfig.title,
    description: carrelageConfig.description,
    type: "website",
    locale: "fr_FR",
    siteName: "MONTEBAT - Entrepreneur du Bâtiment",
  },
  twitter: {
    card: "summary_large_image",
    title: carrelageConfig.title,
    description: carrelageConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function CarrelagePage() {
  return <ServicePage {...carrelageConfig} />;
}
