import { Metadata } from 'next';
import ServicePage from '@/components/ServicePage';

const charpenteConfig = {
  // SEO et métadonnées
  title: "Charpente - MONTEBAT | Charpentier Professionnel",
  description: "MONTEBAT, spécialiste charpente bois et métallique dans toute la France. Conception, réalisation, réparation, renforcement. Devis gratuit et personnalisé. Garantie décennale.",
  keywords: ["charpente", "charpentier", "charpente bois", "charpente métallique", "réparation charpente", "renforcement", "MONTEBAT", "devis gratuit charpente"],
  
  // Contenu principal
  serviceName: "Charpente",
  heroImage: "/prestation-5.png",
  heroTitle: "Charpente - Bois et Métallique",
  heroSubtitle: "Spécialiste de la conception et réalisation de charpentes traditionnelles et industrielles. Charpente bois, métallique, réparation et renforcement avec expertise technique.",
  
  // Localisation
  sector: "Bâtiment - Charpente",
  location: "Toute la France",
  
  // Description détaillée
  mainDescription: "MONTEBAT vous accompagne dans tous vos projets de charpente avec une expertise technique reconnue depuis 5 ans. Notre équipe de charpentiers qualifiés maîtrise toutes les techniques : charpente traditionnelle, industrielle, métallique. De la conception sur plans à la pose, en passant par la taille et l'assemblage, chaque étape est réalisée selon les règles de l'art. Nous intervenons sur constructions neuves, rénovations, extensions et réparations. Calculs de charges, respect des normes parasismiques et choix des essences de bois adaptées à votre projet. Garantie décennale incluse.",
  
  // Sous-prestations
  subServices: [
    {
      title: "Charpente Traditionnelle",
      description: "Charpente bois traditionnelle : taille, assemblage tenon-mortaise, chevilles bois. Savoir-faire artisanal et essences nobles."
    },
    {
      title: "Charpente Industrielle",
      description: "Fermettes industrielles, connecteurs métalliques, bois abouté. Optimisation des portées et économie de matière."
    },
    {
      title: "Charpente Métallique",
      description: "Structure métallique : poutres IPE, HEA, tubes. Soudure, boulonnage, traitement anticorrosion."
    },
    {
      title: "Réparation Charpente",
      description: "Réparation de charpente : remplacement de pièces, traitement insectes, consolidation. Diagnostic préalable."
    },
    {
      title: "Renforcement",
      description: "Renforcement de charpente existante : ajout de poutres, contreventement, reprise de charges."
    },
    {
      title: "Traitement Bois",
      description: "Traitement préventif et curatif du bois : insectes xylophages, champignons, humidité."
    },
    {
      title: "Isolation Charpente",
      description: "Isolation entre chevrons, sous rampants. Laine de verre, bois, ouate de cellulose avec pare-vapeur."
    },
    {
      title: "Aménagement Combles",
      description: "Modification de charpente pour aménagement de combles. Création de trémies, renforcement plancher."
    }
  ],
  
  // Avantages
  advantages: [
    "Devis gratuit et personnalisé",
    "Expertise technique garantie",
    "Charpentiers qualifiés",
    "Calculs de charges inclus",
    "Garantie décennale",
    "Bois certifiés PEFC/FSC",
    "Respect des normes",
    "Finitions soignées",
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
  title: charpenteConfig.title,
  description: charpenteConfig.description,
  keywords: charpenteConfig.keywords.join(", "),
  authors: [{ name: "MONTEBAT" }],
  creator: "MONTEBAT",
  publisher: "MONTEBAT",
  openGraph: {
    title: charpenteConfig.title,
    description: charpenteConfig.description,
    type: "website",
    locale: "fr_FR",
    siteName: "MONTEBAT - Entrepreneur du Bâtiment",
  },
  twitter: {
    card: "summary_large_image",
    title: charpenteConfig.title,
    description: charpenteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function CharpentePage() {
  return <ServicePage {...charpenteConfig} />;
}
