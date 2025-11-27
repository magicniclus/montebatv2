import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurCourbevoie = {
  title: "Entrepreneur Bâtiment Courbevoie - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Courbevoie. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Hauts-de-Seine.",
  keywords: [
    "entrepreneur bâtiment Courbevoie",
    "gros œuvre Courbevoie",
    "carrelage Courbevoie",
    "ravalement façade Courbevoie",
    "couverture toiture Courbevoie",
    "charpente Courbevoie",
    "construction Courbevoie",
    "rénovation Courbevoie",
    "devis gratuit entrepreneur Courbevoie",
    "travaux bâtiment Courbevoie"
  ],
  
  sectorName: "Courbevoie",
  heroImage: "/prestation-3.png",
  heroTitle: "Entrepreneur du bâtiment à Courbevoie",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Courbevoie et La Défense. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville d'affaires des Hauts-de-Seine.",
  
  location: "Courbevoie",
  
  mainDescription: "MONTEBAT intervient à Courbevoie pour tous vos travaux de bâtiment. Notre expertise couvre cette ville d'affaires des Hauts-de-Seine, aux portes de La Défense et du quartier d'affaires européen. Nous maîtrisons parfaitement les besoins de Courbevoie : des immeubles de bureaux aux résidences de standing, en passant par les commerces du centre-ville et les projets de rénovation des quartiers résidentiels.",

  mainServices: [
    {
      title: "Gros Œuvre Courbevoie",
      description: "Construction tertiaire et résidentielle pour projets d'envergure à Courbevoie."
    },
    {
      title: "Carrelage Courbevoie",
      description: "Pose de carrelage haut de gamme pour bureaux et appartements de standing."
    },
    {
      title: "Ravalement Façade Courbevoie",
      description: "Ravalement de prestige pour immeubles de bureaux et résidences."
    },
    {
      title: "Couverture Courbevoie",
      description: "Travaux de toiture moderne pour bâtiments tertiaires et résidentiels."
    },
    {
      title: "Charpente Courbevoie",
      description: "Charpente métallique et bois pour constructions contemporaines."
    },
    {
      title: "Rénovation Courbevoie",
      description: "Rénovation de prestige pour habitat et bureaux du secteur La Défense."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Courbevoie",
    "Intervention rapide secteur La Défense",
    "Expertise bâtiments de prestige",
    "Spécialiste immobilier tertiaire",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance normes HQE",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Courbevoie",
    "Équipe technique qualifiée",
    "Solutions adaptées quartier affaires",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Rénovation immeuble de bureaux La Défense",
      type: "Bureaux 3000m² - Rénovation HQE",
      description: "Ravalement et carrelage moderne pour immeuble tertiaire aux normes environnementales."
    },
    {
      title: "Construction résidence de standing",
      type: "Résidence 60 logements - Construction luxe",
      description: "Gros œuvre et charpente pour résidence haut de gamme près de La Défense."
    },
    {
      title: "Aménagement showroom automobile",
      type: "Showroom 800m² - Aménagement",
      description: "Carrelage et cloisons pour showroom de prestige avenue de l'Europe."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "La Défense",
    "Puteaux",
    "Nanterre",
    "Neuilly-sur-Seine",
    "Levallois-Perret",
    "Asnières-sur-Seine",
    "Colombes",
    "Bois-Colombes",
    "La Garenne-Colombes",
    "Suresnes",
    "Rueil-Malmaison",
    "Gennevilliers"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurCourbevoie.sectorName,
  entrepreneurCourbevoie.location,
  entrepreneurCourbevoie.description,
  entrepreneurCourbevoie.keywords
);

export default function EntrepreneurCourbevoie() {
  return <SectorPage {...entrepreneurCourbevoie} />;
}
