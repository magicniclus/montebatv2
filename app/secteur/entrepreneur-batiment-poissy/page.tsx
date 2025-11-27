import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurPoissy = {
  title: "Entrepreneur Bâtiment Poissy - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Poissy. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Yvelines.",
  keywords: [
    "entrepreneur bâtiment Poissy",
    "gros œuvre Poissy",
    "carrelage Poissy",
    "ravalement façade Poissy",
    "couverture toiture Poissy",
    "charpente Poissy",
    "construction Poissy",
    "rénovation Poissy",
    "devis gratuit entrepreneur Poissy",
    "travaux bâtiment Poissy"
  ],
  
  sectorName: "Poissy",
  heroImage: "/prestation-2.png",
  heroTitle: "Entrepreneur du bâtiment à Poissy",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Poissy et la boucle de Seine. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville dynamique des Yvelines.",
  
  location: "Poissy",
  
  mainDescription: "MONTEBAT intervient à Poissy pour tous vos travaux de bâtiment. Notre expertise couvre cette ville industrielle et résidentielle des Yvelines, connue pour son usine PSA et ses quartiers en développement. Nous maîtrisons parfaitement les besoins de Poissy : des pavillons individuels aux résidences modernes, en passant par les bâtiments industriels et les projets de rénovation urbaine.",

  mainServices: [
    {
      title: "Gros Œuvre Poissy",
      description: "Construction et fondations pour les nouveaux projets résidentiels et industriels de Poissy."
    },
    {
      title: "Carrelage Poissy",
      description: "Pose de carrelage pour maisons individuelles et appartements des nouveaux quartiers."
    },
    {
      title: "Ravalement Façade Poissy",
      description: "Ravalement et rénovation de façades pour les bâtiments résidentiels et commerciaux."
    },
    {
      title: "Couverture Poissy",
      description: "Travaux de toiture adaptés aux constructions modernes et traditionnelles de Poissy."
    },
    {
      title: "Charpente Poissy",
      description: "Charpente bois et métallique pour constructions neuves et rénovations."
    },
    {
      title: "Rénovation Poissy",
      description: "Rénovation complète de pavillons et appartements dans tous les quartiers."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Poissy",
    "Intervention rapide boucle de Seine",
    "Expertise constructions modernes",
    "Spécialiste pavillons individuels",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance normes industrielles",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Poissy",
    "Équipe technique qualifiée",
    "Solutions adaptées habitat contemporain",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Construction pavillon neuf",
      type: "Pavillon 120m² - Construction complète",
      description: "Gros œuvre complet avec charpente et couverture pour pavillon familial moderne."
    },
    {
      title: "Rénovation appartement résidence",
      type: "Appartement T4 - Rénovation totale",
      description: "Carrelage, cloisons et finitions pour appartement dans résidence des années 80."
    },
    {
      title: "Ravalement bâtiment commercial",
      type: "Commerce 300m² - Ravalement façade",
      description: "Ravalement complet avec isolation thermique pour bâtiment commercial centre-ville."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Achères",
    "Saint-Germain-en-Laye",
    "Conflans-Sainte-Honorine",
    "Carrières-sous-Poissy",
    "Villennes-sur-Seine",
    "Médan",
    "Triel-sur-Seine",
    "Verneuil-sur-Seine",
    "Vernouillet",
    "Chanteloup-les-Vignes",
    "Sartrouville",
    "Chambourcy"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurPoissy.sectorName,
  entrepreneurPoissy.location,
  entrepreneurPoissy.description,
  entrepreneurPoissy.keywords
);

export default function EntrepreneurPoissy() {
  return <SectorPage {...entrepreneurPoissy} />;
}
