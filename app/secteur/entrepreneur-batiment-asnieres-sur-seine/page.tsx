import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurAsnieresSurSeine = {
  title: "Entrepreneur Bâtiment Asnières-sur-Seine - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Asnières-sur-Seine. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Hauts-de-Seine.",
  keywords: [
    "entrepreneur bâtiment Asnières-sur-Seine",
    "gros œuvre Asnières-sur-Seine",
    "carrelage Asnières-sur-Seine",
    "ravalement façade Asnières-sur-Seine",
    "couverture toiture Asnières-sur-Seine",
    "charpente Asnières-sur-Seine",
    "construction Asnières-sur-Seine",
    "rénovation Asnières-sur-Seine",
    "devis gratuit entrepreneur Asnières-sur-Seine",
    "travaux bâtiment Asnières-sur-Seine"
  ],
  
  sectorName: "Asnières-sur-Seine",
  heroImage: "/prestation-4.png",
  heroTitle: "Entrepreneur du bâtiment à Asnières-sur-Seine",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Asnières-sur-Seine et ses quartiers résidentiels. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville familiale des Hauts-de-Seine.",
  
  location: "Asnières-sur-Seine",
  
  mainDescription: "MONTEBAT intervient à Asnières-sur-Seine pour tous vos travaux de bâtiment. Notre expertise couvre cette ville résidentielle des Hauts-de-Seine, appréciée des familles pour sa proximité avec Paris et ses espaces verts. Nous maîtrisons parfaitement les besoins d'Asnières-sur-Seine : des pavillons bourgeois aux résidences modernes, en passant par les commerces du centre-ville et les projets de rénovation des quartiers historiques.",

  mainServices: [
    {
      title: "Gros Œuvre Asnières-sur-Seine",
      description: "Construction résidentielle et extensions pour les projets familiaux d'Asnières."
    },
    {
      title: "Carrelage Asnières-sur-Seine",
      description: "Pose de carrelage de qualité pour pavillons et appartements familiaux."
    },
    {
      title: "Ravalement Façade Asnières-sur-Seine",
      description: "Ravalement et embellissement des façades résidentielles et commerciales."
    },
    {
      title: "Couverture Asnières-sur-Seine",
      description: "Travaux de toiture pour maisons individuelles et petits collectifs."
    },
    {
      title: "Charpente Asnières-sur-Seine",
      description: "Charpente traditionnelle pour extensions et aménagements de combles."
    },
    {
      title: "Rénovation Asnières-sur-Seine",
      description: "Rénovation complète adaptée aux besoins des familles modernes."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Asnières-sur-Seine",
    "Intervention rapide quartiers résidentiels",
    "Expertise habitat familial",
    "Spécialiste pavillons bourgeois",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance architecture locale",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Asnières-sur-Seine",
    "Équipe technique qualifiée",
    "Solutions adaptées vie de famille",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Rénovation pavillon années 30",
      type: "Pavillon 150m² - Rénovation patrimoine",
      description: "Gros œuvre et carrelage pour pavillon bourgeois près du centre-ville."
    },
    {
      title: "Extension maison familiale",
      type: "Maison 110m² - Extension 40m²",
      description: "Charpente et couverture pour extension cuisine-salon avec terrasse."
    },
    {
      title: "Ravalement résidence années 70",
      type: "Résidence 30 logements - Ravalement",
      description: "Ravalement complet avec isolation thermique pour résidence familiale."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Colombes",
    "Bois-Colombes",
    "Courbevoie",
    "Levallois-Perret",
    "Clichy",
    "Gennevilliers",
    "La Garenne-Colombes",
    "Villeneuve-la-Garenne",
    "Saint-Ouen",
    "Épinay-sur-Seine",
    "Argenteuil",
    "Bezons"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurAsnieresSurSeine.sectorName,
  entrepreneurAsnieresSurSeine.location,
  entrepreneurAsnieresSurSeine.description,
  entrepreneurAsnieresSurSeine.keywords
);

export default function EntrepreneurAsnieresSurSeine() {
  return <SectorPage {...entrepreneurAsnieresSurSeine} />;
}
