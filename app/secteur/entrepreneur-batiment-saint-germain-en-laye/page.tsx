import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurSaintGermainEnLaye = {
  title: "Entrepreneur Bâtiment Saint-Germain-en-Laye - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Saint-Germain-en-Laye. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Yvelines.",
  keywords: [
    "entrepreneur bâtiment Saint-Germain-en-Laye",
    "gros œuvre Saint-Germain-en-Laye",
    "carrelage Saint-Germain-en-Laye",
    "ravalement façade Saint-Germain-en-Laye",
    "couverture toiture Saint-Germain-en-Laye",
    "charpente Saint-Germain-en-Laye",
    "construction Saint-Germain-en-Laye",
    "rénovation Saint-Germain-en-Laye",
    "devis gratuit entrepreneur Saint-Germain-en-Laye",
    "travaux bâtiment Saint-Germain-en-Laye"
  ],
  
  sectorName: "Saint-Germain-en-Laye",
  heroImage: "/prestation-1.png",
  heroTitle: "Entrepreneur du bâtiment à Saint-Germain-en-Laye",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Saint-Germain-en-Laye et ses environs. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville historique des Yvelines.",
  
  location: "Saint-Germain-en-Laye",
  
  mainDescription: "MONTEBAT intervient à Saint-Germain-en-Laye pour tous vos travaux de bâtiment. Notre expertise couvre cette ville prestigieuse des Yvelines avec son château royal et ses quartiers résidentiels de standing. Nous maîtrisons parfaitement les besoins de Saint-Germain-en-Laye : des maisons bourgeoises aux appartements familiaux, en passant par les commerces du centre-ville et les bâtiments du patrimoine historique.",

  mainServices: [
    {
      title: "Gros Œuvre Saint-Germain-en-Laye",
      description: "Construction et structure pour les projets résidentiels et commerciaux de Saint-Germain-en-Laye."
    },
    {
      title: "Carrelage Saint-Germain-en-Laye",
      description: "Pose de carrelage haut de gamme pour les maisons bourgeoises et appartements de standing."
    },
    {
      title: "Ravalement Façade Saint-Germain-en-Laye",
      description: "Ravalement respectueux du patrimoine architectural de Saint-Germain-en-Laye."
    },
    {
      title: "Couverture Saint-Germain-en-Laye",
      description: "Travaux de toiture et couverture adaptés aux bâtiments historiques et modernes."
    },
    {
      title: "Charpente Saint-Germain-en-Laye",
      description: "Charpente traditionnelle et moderne pour les projets de construction et rénovation."
    },
    {
      title: "Rénovation Saint-Germain-en-Laye",
      description: "Rénovation complète respectueuse du cachet architectural de la ville royale."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Saint-Germain-en-Laye",
    "Intervention rapide secteur château",
    "Expertise bâtiments historiques",
    "Spécialiste maisons bourgeoises",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance réglementation patrimoine",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Saint-Germain-en-Laye",
    "Équipe technique qualifiée",
    "Solutions adaptées habitat de prestige",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Rénovation maison bourgeoise centre-ville",
      type: "Maison 200m² - Rénovation complète",
      description: "Gros œuvre, carrelage et ravalement d'une maison bourgeoise près du château royal."
    },
    {
      title: "Extension moderne villa",
      type: "Villa 150m² - Extension contemporaine",
      description: "Construction d'extension avec charpente moderne et couverture zinc dans quartier résidentiel."
    },
    {
      title: "Ravalement immeuble haussmannien",
      type: "Immeuble 6 étages - Ravalement patrimoine",
      description: "Ravalement façade respectueux de l'architecture haussmannienne du centre historique."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Le Pecq",
    "Mareil-Marly",
    "Le Vésinet",
    "Chatou",
    "Poissy",
    "Maisons-Laffitte",
    "Achères",
    "Conflans-Sainte-Honorine",
    "Sartrouville",
    "Houilles",
    "Carrières-sur-Seine",
    "Montesson"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurSaintGermainEnLaye.sectorName,
  entrepreneurSaintGermainEnLaye.location,
  entrepreneurSaintGermainEnLaye.description,
  entrepreneurSaintGermainEnLaye.keywords
);

export default function EntrepreneurSaintGermainEnLaye() {
  return <SectorPage {...entrepreneurSaintGermainEnLaye} />;
}
