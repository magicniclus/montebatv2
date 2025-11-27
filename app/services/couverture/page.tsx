import { Metadata } from 'next';
import ServicePage from '@/components/ServicePage';

const couvertureConfig = {
  // SEO et métadonnées
  title: "Couverture Toiture - MONTEBAT | Couvreur Professionnel",
  description: "MONTEBAT, spécialiste couverture et toiture dans toute la France. Réparation, rénovation, pose toiture. Tuiles, ardoises, zinc. Devis gratuit et personnalisé. Garantie décennale.",
  keywords: ["couverture", "toiture", "couvreur", "tuiles", "ardoises", "zinc", "réparation toiture", "MONTEBAT", "devis gratuit couverture"],
  
  // Contenu principal
  serviceName: "Couverture",
  heroImage: "/prestation-4.png",
  heroTitle: "Couverture - Toiture et Étanchéité",
  heroSubtitle: "Spécialiste des travaux de couverture et toiture. Réparation, rénovation et pose complète. Tuiles, ardoises, zinc. Expertise dans tous types de couverture.",
  
  // Localisation
  sector: "Bâtiment - Couverture",
  location: "Toute la France",
  
  // Description détaillée
  mainDescription: "MONTEBAT met à votre service son expertise de 5 ans dans les travaux de couverture et toiture. Notre équipe de couvreurs qualifiés intervient sur tous types de toitures : tuiles, ardoises, zinc, bac acier, EPDM. De la simple réparation à la réfection complète, nous maîtrisons toutes les techniques traditionnelles et modernes. Chaque intervention fait l'objet d'un diagnostic précis pour vous proposer la solution la plus adaptée à votre bâtiment et votre budget. Nous respectons scrupuleusement les règles de l'art et les DTU en vigueur. Garantie décennale incluse.",
  
  // Sous-prestations
  subServices: [
    {
      title: "Toiture Tuiles",
      description: "Pose et réparation de toiture tuiles : terre cuite, béton, canal, plate. Remplacement, étanchéité et ventilation."
    },
    {
      title: "Toiture Ardoises",
      description: "Couverture en ardoises naturelles ou fibro-ciment. Pose traditionnelle au clou ou crochet selon région."
    },
    {
      title: "Couverture Zinc",
      description: "Couverture zinc : joint debout, tasseaux, bac à sertir. Travail artisanal du zinc pour longévité maximale."
    },
    {
      title: "Bac Acier",
      description: "Pose de bac acier et tôles profilées. Isolation intégrée et accessoires d'étanchéité pour bâtiments industriels."
    },
    {
      title: "Étanchéité Toiture",
      description: "Étanchéité toiture terrasse : EPDM, bitume, résine. Isolation thermique et évacuation des eaux pluviales."
    },
    {
      title: "Zinguerie",
      description: "Travaux de zinguerie : gouttières, chéneaux, descentes. Zinc, aluminium, PVC selon architecture."
    },
    {
      title: "Isolation Toiture",
      description: "Isolation sous toiture : laine de verre, roche, ouate de cellulose. Pare-vapeur et écran sous toiture."
    },
    {
      title: "Réparations",
      description: "Réparation de fuites, remplacement de tuiles cassées, réfection ponctuelle. Intervention rapide."
    }
  ],
  
  // Avantages
  advantages: [
    "Devis gratuit et personnalisé",
    "Expertise tous types de toitures",
    "Matériaux de qualité certifiés",
    "Respect des DTU",
    "Garantie décennale",
    "Intervention rapide",
    "Diagnostic précis inclus",
    "Travail soigné et durable",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Intervention dans toute la France",
    "Conseil technique personnalisé"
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
  title: couvertureConfig.title,
  description: couvertureConfig.description,
  keywords: couvertureConfig.keywords.join(", "),
  authors: [{ name: "MONTEBAT" }],
  creator: "MONTEBAT",
  publisher: "MONTEBAT",
  openGraph: {
    title: couvertureConfig.title,
    description: couvertureConfig.description,
    type: "website",
    locale: "fr_FR",
    siteName: "MONTEBAT - Entrepreneur du Bâtiment",
  },
  twitter: {
    card: "summary_large_image",
    title: couvertureConfig.title,
    description: couvertureConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function CouverturePage() {
  return <ServicePage {...couvertureConfig} />;
}
