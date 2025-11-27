import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurHouilles = {
  title: "Entrepreneur Bâtiment Houilles - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Houilles. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Yvelines.",
  keywords: [
    "entrepreneur bâtiment Houilles",
    "gros œuvre Houilles",
    "carrelage Houilles",
    "ravalement façade Houilles",
    "couverture toiture Houilles",
    "charpente Houilles",
    "construction Houilles",
    "rénovation Houilles",
    "devis gratuit entrepreneur Houilles",
    "travaux bâtiment Houilles"
  ],
  
  sectorName: "Houilles",
  heroImage: "/prestation-1.png",
  heroTitle: "Entrepreneur du bâtiment à Houilles",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Houilles et ses quartiers résidentiels. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville familiale des Yvelines.",
  
  location: "Houilles",
  
  mainDescription: "MONTEBAT intervient à Houilles pour tous vos travaux de bâtiment. Notre expertise couvre cette ville résidentielle des Yvelines, appréciée des familles pour sa proximité avec Paris et ses espaces verts. Nous maîtrisons parfaitement les besoins de Houilles : des pavillons individuels aux petits collectifs, en passant par les commerces de proximité et les équipements publics de cette commune dynamique.",

  mainServices: [
    {
      title: "Gros Œuvre Houilles",
      description: "Construction et extensions pour les projets résidentiels familiaux de Houilles."
    },
    {
      title: "Carrelage Houilles",
      description: "Pose de carrelage moderne pour pavillons et appartements des quartiers calmes."
    },
    {
      title: "Ravalement Façade Houilles",
      description: "Ravalement et embellissement des façades résidentielles et commerciales."
    },
    {
      title: "Couverture Houilles",
      description: "Travaux de toiture et entretien pour les maisons individuelles et petits immeubles."
    },
    {
      title: "Charpente Houilles",
      description: "Charpente bois pour extensions, surélévations et aménagements de combles."
    },
    {
      title: "Rénovation Houilles",
      description: "Rénovation complète adaptée aux besoins des familles modernes."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Houilles",
    "Intervention rapide quartiers résidentiels",
    "Expertise habitat familial",
    "Spécialiste pavillons individuels",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance réglementation locale",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Houilles",
    "Équipe technique qualifiée",
    "Solutions adaptées vie de famille",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Extension pavillon familial",
      type: "Pavillon 110m² - Extension 30m²",
      description: "Gros œuvre et carrelage pour extension cuisine-salon avec terrasse couverte."
    },
    {
      title: "Surélévation maison années 60",
      type: "Maison 90m² - Surélévation étage",
      description: "Charpente et couverture pour création d'étage avec chambres supplémentaires."
    },
    {
      title: "Rénovation appartement résidence",
      type: "Appartement T4 - Rénovation totale",
      description: "Carrelage, cloisons et finitions pour appartement dans petite résidence."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Sartrouville",
    "Maisons-Laffitte",
    "Bezons",
    "Carrières-sur-Seine",
    "Montesson",
    "Le Mesnil-le-Roi",
    "Colombes",
    "La Garenne-Colombes",
    "Cormeilles-en-Parisis",
    "La Frette-sur-Seine",
    "Herblay",
    "Conflans-Sainte-Honorine"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurHouilles.sectorName,
  entrepreneurHouilles.location,
  entrepreneurHouilles.description,
  entrepreneurHouilles.keywords
);

export default function EntrepreneurHouilles() {
  return <SectorPage {...entrepreneurHouilles} />;
}
