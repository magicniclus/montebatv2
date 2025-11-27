import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurGennevilliers = {
  title: "Entrepreneur Bâtiment Gennevilliers - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Gennevilliers. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Hauts-de-Seine.",
  keywords: [
    "entrepreneur bâtiment Gennevilliers",
    "gros œuvre Gennevilliers",
    "carrelage Gennevilliers",
    "ravalement façade Gennevilliers",
    "couverture toiture Gennevilliers",
    "charpente Gennevilliers",
    "construction Gennevilliers",
    "rénovation Gennevilliers",
    "devis gratuit entrepreneur Gennevilliers",
    "travaux bâtiment Gennevilliers"
  ],
  
  sectorName: "Gennevilliers",
  heroImage: "/prestation-4.png",
  heroTitle: "Entrepreneur du bâtiment à Gennevilliers",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Gennevilliers et zone portuaire. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville industrielle des Hauts-de-Seine.",
  
  location: "Gennevilliers",
  
  mainDescription: "MONTEBAT intervient à Gennevilliers pour tous vos travaux de bâtiment. Notre expertise couvre cette ville industrielle des Hauts-de-Seine, important port fluvial et zone d'activité économique. Nous maîtrisons parfaitement les besoins de Gennevilliers : des bâtiments industriels aux logements sociaux, en passant par les entrepôts et les projets de rénovation urbaine des différents quartiers.",

  mainServices: [
    {
      title: "Gros Œuvre Gennevilliers",
      description: "Construction industrielle et résidentielle pour projets de grande envergure."
    },
    {
      title: "Carrelage Gennevilliers",
      description: "Pose de carrelage industriel et résidentiel adapté aux contraintes urbaines."
    },
    {
      title: "Ravalement Façade Gennevilliers",
      description: "Ravalement pour bâtiments industriels et amélioration de l'habitat social."
    },
    {
      title: "Couverture Gennevilliers",
      description: "Travaux de toiture pour entrepôts, usines et bâtiments résidentiels."
    },
    {
      title: "Charpente Gennevilliers",
      description: "Charpente métallique et bois pour constructions industrielles et logements."
    },
    {
      title: "Rénovation Gennevilliers",
      description: "Rénovation urbaine et amélioration énergétique des bâtiments existants."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Gennevilliers",
    "Intervention rapide zone portuaire",
    "Expertise bâtiments industriels",
    "Spécialiste rénovation urbaine",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance normes industrielles",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Gennevilliers",
    "Équipe technique qualifiée",
    "Solutions adaptées zone d'activité",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Construction entrepôt logistique",
      type: "Entrepôt 2000m² - Construction industrielle",
      description: "Charpente métallique et couverture pour entrepôt zone portuaire."
    },
    {
      title: "Rénovation cité HLM",
      type: "Cité 100 logements - Rénovation urbaine",
      description: "Ravalement et isolation dans le cadre du programme de rénovation urbaine."
    },
    {
      title: "Aménagement local commercial",
      type: "Commerce 300m² - Aménagement",
      description: "Carrelage et cloisons pour commerce dans zone d'activité commerciale."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Colombes",
    "Asnières-sur-Seine",
    "Villeneuve-la-Garenne",
    "Clichy",
    "Saint-Ouen",
    "L'Île-Saint-Denis",
    "Épinay-sur-Seine",
    "Argenteuil",
    "Bezons",
    "Courbevoie",
    "Nanterre",
    "Bois-Colombes"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurGennevilliers.sectorName,
  entrepreneurGennevilliers.location,
  entrepreneurGennevilliers.description,
  entrepreneurGennevilliers.keywords
);

export default function EntrepreneurGennevilliers() {
  return <SectorPage {...entrepreneurGennevilliers} />;
}
