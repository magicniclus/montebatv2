import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurSuresnes = {
  title: "Entrepreneur Bâtiment Suresnes - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Suresnes. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Hauts-de-Seine.",
  keywords: [
    "entrepreneur bâtiment Suresnes",
    "gros œuvre Suresnes",
    "carrelage Suresnes",
    "ravalement façade Suresnes",
    "couverture toiture Suresnes",
    "charpente Suresnes",
    "construction Suresnes",
    "rénovation Suresnes",
    "devis gratuit entrepreneur Suresnes",
    "travaux bâtiment Suresnes"
  ],
  
  sectorName: "Suresnes",
  heroImage: "/prestation-3.png",
  heroTitle: "Entrepreneur du bâtiment à Suresnes",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Suresnes et Mont-Valérien. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville résidentielle des Hauts-de-Seine.",
  
  location: "Suresnes",
  
  mainDescription: "MONTEBAT intervient à Suresnes pour tous vos travaux de bâtiment. Notre expertise couvre cette ville résidentielle des Hauts-de-Seine, située sur les coteaux du Mont-Valérien avec vue sur Paris. Nous maîtrisons parfaitement les besoins de Suresnes : des pavillons de caractère aux résidences modernes, en passant par les commerces du centre-ville et les projets de rénovation des quartiers historiques.",

  mainServices: [
    {
      title: "Gros Œuvre Suresnes",
      description: "Construction résidentielle adaptée aux terrains en pente du Mont-Valérien."
    },
    {
      title: "Carrelage Suresnes",
      description: "Pose de carrelage de qualité pour maisons et appartements avec vue sur Paris."
    },
    {
      title: "Ravalement Façade Suresnes",
      description: "Ravalement et embellissement des façades résidentielles et patrimoniales."
    },
    {
      title: "Couverture Suresnes",
      description: "Travaux de toiture pour maisons de caractère et résidences modernes."
    },
    {
      title: "Charpente Suresnes",
      description: "Charpente traditionnelle et contemporaine pour constructions sur coteaux."
    },
    {
      title: "Rénovation Suresnes",
      description: "Rénovation respectueuse du cachet résidentiel et des vues panoramiques."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Suresnes",
    "Intervention rapide Mont-Valérien",
    "Expertise terrains en pente",
    "Spécialiste maisons de caractère",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance contraintes topographiques",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Suresnes",
    "Équipe technique qualifiée",
    "Solutions adaptées coteaux",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Construction maison contemporaine",
      type: "Maison 180m² - Construction sur pente",
      description: "Gros œuvre et charpente pour maison moderne avec vue sur Paris."
    },
    {
      title: "Rénovation pavillon années 50",
      type: "Pavillon 130m² - Rénovation complète",
      description: "Carrelage et ravalement pour pavillon familial quartier résidentiel."
    },
    {
      title: "Extension villa bourgeoise",
      type: "Villa 200m² - Extension 60m²",
      description: "Charpente et couverture pour extension respectant l'architecture existante."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Puteaux",
    "Rueil-Malmaison",
    "Nanterre",
    "Courbevoie",
    "Saint-Cloud",
    "Boulogne-Billancourt",
    "Garches",
    "Ville-d'Avray",
    "Marnes-la-Coquette",
    "Vaucresson",
    "La Celle-Saint-Cloud",
    "Chaville"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurSuresnes.sectorName,
  entrepreneurSuresnes.location,
  entrepreneurSuresnes.description,
  entrepreneurSuresnes.keywords
);

export default function EntrepreneurSuresnes() {
  return <SectorPage {...entrepreneurSuresnes} />;
}
