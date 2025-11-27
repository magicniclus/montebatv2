import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurVersailles = {
  title: "Entrepreneur Bâtiment Versailles - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Versailles. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Yvelines.",
  keywords: [
    "entrepreneur bâtiment Versailles",
    "gros œuvre Versailles",
    "carrelage Versailles",
    "ravalement façade Versailles",
    "couverture toiture Versailles",
    "charpente Versailles",
    "construction Versailles",
    "rénovation Versailles",
    "devis gratuit entrepreneur Versailles",
    "travaux bâtiment Versailles"
  ],
  
  sectorName: "Versailles",
  heroImage: "/prestation-2.png",
  heroTitle: "Entrepreneur du bâtiment à Versailles",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Versailles et ses quartiers prestigieux. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans la ville royale des Yvelines.",
  
  location: "Versailles",
  
  mainDescription: "MONTEBAT intervient à Versailles pour tous vos travaux de bâtiment. Notre expertise couvre cette ville royale des Yvelines, symbole du patrimoine français et de l'art de vivre à la française. Nous maîtrisons parfaitement les besoins de Versailles : des hôtels particuliers aux appartements haussmanniens, en passant par les commerces du centre historique et les bâtiments soumis aux contraintes patrimoniales des Bâtiments de France.",

  mainServices: [
    {
      title: "Gros Œuvre Versailles",
      description: "Construction respectueuse du patrimoine architectural pour les projets versaillais."
    },
    {
      title: "Carrelage Versailles",
      description: "Pose de carrelage haut de gamme pour appartements et maisons de prestige."
    },
    {
      title: "Ravalement Façade Versailles",
      description: "Ravalement conforme aux exigences des Bâtiments de France et ABF."
    },
    {
      title: "Couverture Versailles",
      description: "Travaux de toiture traditionnelle respectant l'architecture classique versaillaise."
    },
    {
      title: "Charpente Versailles",
      description: "Charpente d'art et traditionnelle pour bâtiments historiques et de prestige."
    },
    {
      title: "Rénovation Versailles",
      description: "Rénovation de prestige préservant l'authenticité du patrimoine versaillais."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Versailles",
    "Intervention rapide secteur royal",
    "Expertise patrimoine historique",
    "Spécialiste contraintes ABF",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance réglementation patrimoine",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Versailles",
    "Équipe technique qualifiée",
    "Solutions adaptées habitat de prestige",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Rénovation hôtel particulier XVIIIe",
      type: "Hôtel particulier 500m² - Rénovation patrimoine",
      description: "Gros œuvre, charpente et carrelage d'époque pour hôtel particulier classé."
    },
    {
      title: "Ravalement immeuble haussmannien",
      type: "Immeuble 8 étages - Ravalement ABF",
      description: "Ravalement façade pierre de taille conforme aux exigences patrimoniales."
    },
    {
      title: "Aménagement appartement royal",
      type: "Appartement 200m² - Rénovation luxe",
      description: "Carrelage marbre et finitions haut de gamme près du château."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Le Chesnay-Rocquencourt",
    "Viroflay",
    "Chaville",
    "Sèvres",
    "Saint-Cloud",
    "Garches",
    "Marnes-la-Coquette",
    "Ville-d'Avray",
    "Vélizy-Villacoublay",
    "Buc",
    "Les Loges-en-Josas",
    "Jouy-en-Josas"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurVersailles.sectorName,
  entrepreneurVersailles.location,
  entrepreneurVersailles.description,
  entrepreneurVersailles.keywords
);

export default function EntrepreneurVersailles() {
  return <SectorPage {...entrepreneurVersailles} />;
}
