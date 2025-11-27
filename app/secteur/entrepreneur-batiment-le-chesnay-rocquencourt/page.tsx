import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurLeChesnayRocquencourt = {
  title: "Entrepreneur Bâtiment Le Chesnay-Rocquencourt - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Le Chesnay-Rocquencourt. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Yvelines.",
  keywords: [
    "entrepreneur bâtiment Le Chesnay-Rocquencourt",
    "gros œuvre Le Chesnay-Rocquencourt",
    "carrelage Le Chesnay-Rocquencourt",
    "ravalement façade Le Chesnay-Rocquencourt",
    "couverture toiture Le Chesnay-Rocquencourt",
    "charpente Le Chesnay-Rocquencourt",
    "construction Le Chesnay-Rocquencourt",
    "rénovation Le Chesnay-Rocquencourt",
    "devis gratuit entrepreneur Le Chesnay-Rocquencourt",
    "travaux bâtiment Le Chesnay-Rocquencourt"
  ],
  
  sectorName: "Le Chesnay-Rocquencourt",
  heroImage: "/prestation-3.png",
  heroTitle: "Entrepreneur du bâtiment au Chesnay-Rocquencourt",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Le Chesnay-Rocquencourt et ses quartiers résidentiels. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette commune moderne des Yvelines.",
  
  location: "Le Chesnay-Rocquencourt",
  
  mainDescription: "MONTEBAT intervient au Chesnay-Rocquencourt pour tous vos travaux de bâtiment. Notre expertise couvre cette commune nouvelle des Yvelines, née de la fusion du Chesnay et de Rocquencourt, aux portes de Versailles. Nous maîtrisons parfaitement les besoins du Chesnay-Rocquencourt : des résidences modernes aux pavillons familiaux, en passant par les centres commerciaux et les équipements publics de cette ville dynamique.",

  mainServices: [
    {
      title: "Gros Œuvre Le Chesnay-Rocquencourt",
      description: "Construction moderne pour les nouveaux projets résidentiels et commerciaux."
    },
    {
      title: "Carrelage Le Chesnay-Rocquencourt",
      description: "Pose de carrelage contemporain pour appartements et maisons des quartiers récents."
    },
    {
      title: "Ravalement Façade Le Chesnay-Rocquencourt",
      description: "Ravalement et modernisation des façades résidentielles et tertiaires."
    },
    {
      title: "Couverture Le Chesnay-Rocquencourt",
      description: "Travaux de toiture moderne et traditionnelle pour tous types de bâtiments."
    },
    {
      title: "Charpente Le Chesnay-Rocquencourt",
      description: "Charpente contemporaine pour constructions neuves et extensions."
    },
    {
      title: "Rénovation Le Chesnay-Rocquencourt",
      description: "Rénovation et modernisation adaptées aux standards contemporains."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Le Chesnay-Rocquencourt",
    "Intervention rapide commune nouvelle",
    "Expertise constructions modernes",
    "Spécialiste habitat contemporain",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance normes actuelles",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Le Chesnay-Rocquencourt",
    "Équipe technique qualifiée",
    "Solutions adaptées vie moderne",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Construction résidence moderne",
      type: "Résidence 30 logements - Construction neuve",
      description: "Gros œuvre et carrelage pour résidence contemporaine avec parkings souterrains."
    },
    {
      title: "Rénovation pavillon années 80",
      type: "Pavillon 140m² - Rénovation énergétique",
      description: "Ravalement avec isolation et carrelage moderne pour amélioration énergétique."
    },
    {
      title: "Extension maison familiale",
      type: "Maison 120m² - Extension 50m²",
      description: "Charpente et couverture pour extension avec pièce de vie ouverte."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Versailles",
    "Viroflay",
    "Vélizy-Villacoublay",
    "Buc",
    "Les Loges-en-Josas",
    "Jouy-en-Josas",
    "Bièvres",
    "Igny",
    "Saclay",
    "Gif-sur-Yvette",
    "Saint-Rémy-lès-Chevreuse",
    "Chaville"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurLeChesnayRocquencourt.sectorName,
  entrepreneurLeChesnayRocquencourt.location,
  entrepreneurLeChesnayRocquencourt.description,
  entrepreneurLeChesnayRocquencourt.keywords
);

export default function EntrepreneurLeChesnayRocquencourt() {
  return <SectorPage {...entrepreneurLeChesnayRocquencourt} />;
}
