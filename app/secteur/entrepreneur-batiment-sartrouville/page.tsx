import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurSartrouville = {
  title: "Entrepreneur Bâtiment Sartrouville - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Sartrouville. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Yvelines.",
  keywords: [
    "entrepreneur bâtiment Sartrouville",
    "gros œuvre Sartrouville",
    "carrelage Sartrouville",
    "ravalement façade Sartrouville",
    "couverture toiture Sartrouville",
    "charpente Sartrouville",
    "construction Sartrouville",
    "rénovation Sartrouville",
    "devis gratuit entrepreneur Sartrouville",
    "travaux bâtiment Sartrouville"
  ],
  
  sectorName: "Sartrouville",
  heroImage: "/prestation-4.png",
  heroTitle: "Entrepreneur du bâtiment à Sartrouville",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Sartrouville et la vallée de Seine. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville résidentielle des Yvelines.",
  
  location: "Sartrouville",
  
  mainDescription: "MONTEBAT intervient à Sartrouville pour tous vos travaux de bâtiment. Notre expertise couvre cette ville résidentielle des Yvelines, située entre Seine et forêt de Saint-Germain. Nous maîtrisons parfaitement les besoins de Sartrouville : des pavillons familiaux aux résidences modernes, en passant par les commerces du centre-ville et les projets de rénovation des quartiers historiques.",

  mainServices: [
    {
      title: "Gros Œuvre Sartrouville",
      description: "Construction et fondations pour les projets résidentiels et extensions de Sartrouville."
    },
    {
      title: "Carrelage Sartrouville",
      description: "Pose de carrelage pour pavillons et appartements des quartiers résidentiels."
    },
    {
      title: "Ravalement Façade Sartrouville",
      description: "Ravalement et isolation des façades pour améliorer l'habitat existant."
    },
    {
      title: "Couverture Sartrouville",
      description: "Travaux de toiture et réparations pour les maisons individuelles et immeubles."
    },
    {
      title: "Charpente Sartrouville",
      description: "Charpente traditionnelle pour extensions et rénovations de combles."
    },
    {
      title: "Rénovation Sartrouville",
      description: "Rénovation complète de pavillons et modernisation d'appartements."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Sartrouville",
    "Intervention rapide vallée de Seine",
    "Expertise habitat pavillonnaire",
    "Spécialiste rénovations familiales",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance quartiers résidentiels",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Sartrouville",
    "Équipe technique qualifiée",
    "Solutions adaptées habitat familial",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Extension pavillon années 70",
      type: "Pavillon 100m² - Extension 40m²",
      description: "Gros œuvre et charpente pour extension moderne avec carrelage contemporain."
    },
    {
      title: "Rénovation appartement centre-ville",
      type: "Appartement T3 - Rénovation complète",
      description: "Carrelage, cloisons et finitions pour appartement dans immeuble des années 60."
    },
    {
      title: "Ravalement résidence collective",
      type: "Résidence 20 logements - Ravalement",
      description: "Ravalement complet avec isolation thermique pour résidence des années 80."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Houilles",
    "Maisons-Laffitte",
    "Montesson",
    "Carrières-sur-Seine",
    "Bezons",
    "Cormeilles-en-Parisis",
    "La Frette-sur-Seine",
    "Herblay",
    "Conflans-Sainte-Honorine",
    "Achères",
    "Saint-Germain-en-Laye",
    "Poissy"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurSartrouville.sectorName,
  entrepreneurSartrouville.location,
  entrepreneurSartrouville.description,
  entrepreneurSartrouville.keywords
);

export default function EntrepreneurSartrouville() {
  return <SectorPage {...entrepreneurSartrouville} />;
}
