import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurLevalloisPerret = {
  title: "Entrepreneur Bâtiment Levallois-Perret - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Levallois-Perret. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Hauts-de-Seine.",
  keywords: [
    "entrepreneur bâtiment Levallois-Perret",
    "gros œuvre Levallois-Perret",
    "carrelage Levallois-Perret",
    "ravalement façade Levallois-Perret",
    "couverture toiture Levallois-Perret",
    "charpente Levallois-Perret",
    "construction Levallois-Perret",
    "rénovation Levallois-Perret",
    "devis gratuit entrepreneur Levallois-Perret",
    "travaux bâtiment Levallois-Perret"
  ],
  
  sectorName: "Levallois-Perret",
  heroImage: "/prestation-2.png",
  heroTitle: "Entrepreneur du bâtiment à Levallois-Perret",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Levallois-Perret et ses quartiers d'affaires. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville dynamique des Hauts-de-Seine.",
  
  location: "Levallois-Perret",
  
  mainDescription: "MONTEBAT intervient à Levallois-Perret pour tous vos travaux de bâtiment. Notre expertise couvre cette ville d'affaires des Hauts-de-Seine, siège de nombreuses entreprises et médias français. Nous maîtrisons parfaitement les besoins de Levallois-Perret : des immeubles de bureaux aux résidences haut de gamme, en passant par les sièges sociaux et les projets de rénovation des quartiers tertiaires.",

  mainServices: [
    {
      title: "Gros Œuvre Levallois-Perret",
      description: "Construction tertiaire et résidentielle haut de gamme pour Levallois-Perret."
    },
    {
      title: "Carrelage Levallois-Perret",
      description: "Pose de carrelage de prestige pour bureaux et appartements de standing."
    },
    {
      title: "Ravalement Façade Levallois-Perret",
      description: "Ravalement moderne pour immeubles de bureaux et résidences de prestige."
    },
    {
      title: "Couverture Levallois-Perret",
      description: "Travaux de toiture contemporaine pour bâtiments tertiaires et résidentiels."
    },
    {
      title: "Charpente Levallois-Perret",
      description: "Charpente moderne pour sièges sociaux et résidences de standing."
    },
    {
      title: "Rénovation Levallois-Perret",
      description: "Rénovation de prestige pour bureaux et habitat haut de gamme."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Levallois-Perret",
    "Intervention rapide quartiers d'affaires",
    "Expertise bâtiments tertiaires",
    "Spécialiste sièges sociaux",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance normes HQE",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Levallois-Perret",
    "Équipe technique qualifiée",
    "Solutions adaptées ville d'affaires",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Aménagement siège média",
      type: "Bureaux 1200m² - Aménagement moderne",
      description: "Carrelage et cloisons pour siège de groupe média français."
    },
    {
      title: "Construction résidence de prestige",
      type: "Résidence 45 logements - Construction luxe",
      description: "Gros œuvre et charpente pour résidence haut de gamme centre-ville."
    },
    {
      title: "Rénovation immeuble de bureaux",
      type: "Bureaux 800m² - Rénovation énergétique",
      description: "Ravalement et carrelage pour mise aux normes environnementales."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Neuilly-sur-Seine",
    "Courbevoie",
    "Asnières-sur-Seine",
    "Clichy",
    "Saint-Ouen",
    "Bois-Colombes",
    "La Garenne-Colombes",
    "Colombes",
    "Gennevilliers",
    "Villeneuve-la-Garenne",
    "Épinay-sur-Seine",
    "Argenteuil"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurLevalloisPerret.sectorName,
  entrepreneurLevalloisPerret.location,
  entrepreneurLevalloisPerret.description,
  entrepreneurLevalloisPerret.keywords
);

export default function EntrepreneurLevalloisPerret() {
  return <SectorPage {...entrepreneurLevalloisPerret} />;
}
