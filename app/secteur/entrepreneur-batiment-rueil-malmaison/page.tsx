import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurRueilMalmaison = {
  title: "Entrepreneur Bâtiment Rueil-Malmaison - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Rueil-Malmaison. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Hauts-de-Seine.",
  keywords: [
    "entrepreneur bâtiment Rueil-Malmaison",
    "gros œuvre Rueil-Malmaison",
    "carrelage Rueil-Malmaison",
    "ravalement façade Rueil-Malmaison",
    "couverture toiture Rueil-Malmaison",
    "charpente Rueil-Malmaison",
    "construction Rueil-Malmaison",
    "rénovation Rueil-Malmaison",
    "devis gratuit entrepreneur Rueil-Malmaison",
    "travaux bâtiment Rueil-Malmaison"
  ],
  
  sectorName: "Rueil-Malmaison",
  heroImage: "/prestation-5.png",
  heroTitle: "Entrepreneur du bâtiment à Rueil-Malmaison",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Rueil-Malmaison et ses quartiers prestigieux. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville historique des Hauts-de-Seine.",
  
  location: "Rueil-Malmaison",
  
  mainDescription: "MONTEBAT intervient à Rueil-Malmaison pour tous vos travaux de bâtiment. Notre expertise couvre cette ville historique des Hauts-de-Seine, résidence de Napoléon et Joséphine, aujourd'hui siège de grandes entreprises. Nous maîtrisons parfaitement les besoins de Rueil-Malmaison : des propriétés de caractère aux résidences modernes, en passant par les sièges sociaux et les bâtiments du patrimoine historique.",

  mainServices: [
    {
      title: "Gros Œuvre Rueil-Malmaison",
      description: "Construction de prestige pour propriétés d'exception et sièges d'entreprises."
    },
    {
      title: "Carrelage Rueil-Malmaison",
      description: "Pose de carrelage haut de gamme pour maisons de maître et bureaux de prestige."
    },
    {
      title: "Ravalement Façade Rueil-Malmaison",
      description: "Ravalement respectueux du patrimoine architectural et des contraintes ABF."
    },
    {
      title: "Couverture Rueil-Malmaison",
      description: "Travaux de toiture traditionnelle et moderne pour bâtiments de caractère."
    },
    {
      title: "Charpente Rueil-Malmaison",
      description: "Charpente d'art et contemporaine pour propriétés d'exception."
    },
    {
      title: "Rénovation Rueil-Malmaison",
      description: "Rénovation de prestige préservant l'authenticité du patrimoine local."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Rueil-Malmaison",
    "Intervention rapide secteur Malmaison",
    "Expertise patrimoine historique",
    "Spécialiste propriétés de prestige",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance contraintes patrimoniales",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Rueil-Malmaison",
    "Équipe technique qualifiée",
    "Solutions adaptées habitat de caractère",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Rénovation maison de maître XIXe",
      type: "Propriété 300m² - Rénovation patrimoine",
      description: "Gros œuvre et charpente d'époque pour maison bourgeoise près du château."
    },
    {
      title: "Aménagement siège social",
      type: "Bureaux 2000m² - Aménagement prestige",
      description: "Carrelage et finitions haut de gamme pour siège d'entreprise internationale."
    },
    {
      title: "Ravalement villa moderne",
      type: "Villa 200m² - Ravalement contemporain",
      description: "Ravalement avec isolation pour villa contemporaine quartier résidentiel."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Nanterre",
    "Suresnes",
    "Puteaux",
    "Courbevoie",
    "Garches",
    "Saint-Cloud",
    "Boulogne-Billancourt",
    "Ville-d'Avray",
    "Marnes-la-Coquette",
    "Vaucresson",
    "La Celle-Saint-Cloud",
    "Le Chesnay-Rocquencourt"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurRueilMalmaison.sectorName,
  entrepreneurRueilMalmaison.location,
  entrepreneurRueilMalmaison.description,
  entrepreneurRueilMalmaison.keywords
);

export default function EntrepreneurRueilMalmaison() {
  return <SectorPage {...entrepreneurRueilMalmaison} />;
}
