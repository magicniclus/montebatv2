import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurNanterre = {
  title: "Entrepreneur Bâtiment Nanterre - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Nanterre. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Hauts-de-Seine.",
  keywords: [
    "entrepreneur bâtiment Nanterre",
    "gros œuvre Nanterre",
    "carrelage Nanterre",
    "ravalement façade Nanterre",
    "couverture toiture Nanterre",
    "charpente Nanterre",
    "construction Nanterre",
    "rénovation Nanterre",
    "devis gratuit entrepreneur Nanterre",
    "travaux bâtiment Nanterre"
  ],
  
  sectorName: "Nanterre",
  heroImage: "/prestation-1.png",
  heroTitle: "Entrepreneur du bâtiment à Nanterre",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Nanterre et La Défense. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville dynamique des Hauts-de-Seine.",
  
  location: "Nanterre",
  
  mainDescription: "MONTEBAT intervient à Nanterre pour tous vos travaux de bâtiment. Notre expertise couvre cette ville stratégique des Hauts-de-Seine, préfecture du département et porte d'entrée de La Défense. Nous maîtrisons parfaitement les besoins de Nanterre : des tours de bureaux aux quartiers résidentiels, en passant par les projets de rénovation urbaine et les bâtiments universitaires de Paris Nanterre.",

  mainServices: [
    {
      title: "Gros Œuvre Nanterre",
      description: "Construction pour projets tertiaires, résidentiels et rénovation urbaine de Nanterre."
    },
    {
      title: "Carrelage Nanterre",
      description: "Pose de carrelage professionnel pour bureaux, logements et équipements publics."
    },
    {
      title: "Ravalement Façade Nanterre",
      description: "Ravalement de grande hauteur et rénovation de façades d'immeubles collectifs."
    },
    {
      title: "Couverture Nanterre",
      description: "Travaux de toiture pour bâtiments tertiaires et résidentiels de toutes hauteurs."
    },
    {
      title: "Charpente Nanterre",
      description: "Charpente métallique et bois pour constructions modernes et réhabilitations."
    },
    {
      title: "Rénovation Nanterre",
      description: "Rénovation urbaine et amélioration énergétique des bâtiments existants."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Nanterre",
    "Intervention rapide secteur La Défense",
    "Expertise bâtiments tertiaires",
    "Spécialiste rénovation urbaine",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance normes HQE",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Nanterre",
    "Équipe technique qualifiée",
    "Solutions adaptées habitat urbain",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Rénovation immeuble de bureaux",
      type: "Bureaux 2000m² - Rénovation énergétique",
      description: "Ravalement avec isolation et carrelage moderne pour mise aux normes BBC."
    },
    {
      title: "Construction résidence étudiante",
      type: "Résidence 150 logements - Construction neuve",
      description: "Gros œuvre et charpente pour résidence étudiante près de l'université."
    },
    {
      title: "Réhabilitation logements sociaux",
      type: "Cité 200 logements - Réhabilitation",
      description: "Ravalement, carrelage et amélioration énergétique dans le cadre ANRU."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Puteaux",
    "Suresnes",
    "Rueil-Malmaison",
    "Courbevoie",
    "La Défense",
    "Colombes",
    "Gennevilliers",
    "Asnières-sur-Seine",
    "Bois-Colombes",
    "La Garenne-Colombes",
    "Neuilly-sur-Seine",
    "Levallois-Perret"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurNanterre.sectorName,
  entrepreneurNanterre.location,
  entrepreneurNanterre.description,
  entrepreneurNanterre.keywords
);

export default function EntrepreneurNanterre() {
  return <SectorPage {...entrepreneurNanterre} />;
}
