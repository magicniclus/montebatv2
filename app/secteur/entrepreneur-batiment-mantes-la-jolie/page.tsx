import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurMantesLaJolie = {
  title: "Entrepreneur Bâtiment Mantes-la-Jolie - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Mantes-la-Jolie. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Yvelines.",
  keywords: [
    "entrepreneur bâtiment Mantes-la-Jolie",
    "gros œuvre Mantes-la-Jolie",
    "carrelage Mantes-la-Jolie",
    "ravalement façade Mantes-la-Jolie",
    "couverture toiture Mantes-la-Jolie",
    "charpente Mantes-la-Jolie",
    "construction Mantes-la-Jolie",
    "rénovation Mantes-la-Jolie",
    "devis gratuit entrepreneur Mantes-la-Jolie",
    "travaux bâtiment Mantes-la-Jolie"
  ],
  
  sectorName: "Mantes-la-Jolie",
  heroImage: "/prestation-5.png",
  heroTitle: "Entrepreneur du bâtiment à Mantes-la-Jolie",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Mantes-la-Jolie et Mantois. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville historique des boucles de Seine.",
  
  location: "Mantes-la-Jolie",
  
  mainDescription: "MONTEBAT intervient à Mantes-la-Jolie pour tous vos travaux de bâtiment. Notre expertise couvre cette ville historique des Yvelines, porte d'entrée de l'Île-de-France vers la Normandie. Nous maîtrisons parfaitement les besoins de Mantes-la-Jolie : des quartiers de rénovation urbaine aux zones pavillonnaires, en passant par le patrimoine historique du centre-ville et les nouveaux projets de développement.",

  mainServices: [
    {
      title: "Gros Œuvre Mantes-la-Jolie",
      description: "Construction et rénovation pour les projets de renouvellement urbain et habitat neuf."
    },
    {
      title: "Carrelage Mantes-la-Jolie",
      description: "Pose de carrelage pour logements sociaux, pavillons et commerces du centre-ville."
    },
    {
      title: "Ravalement Façade Mantes-la-Jolie",
      description: "Ravalement dans le cadre de la rénovation urbaine et amélioration de l'habitat."
    },
    {
      title: "Couverture Mantes-la-Jolie",
      description: "Travaux de toiture pour bâtiments anciens et constructions contemporaines."
    },
    {
      title: "Charpente Mantes-la-Jolie",
      description: "Charpente traditionnelle et moderne pour réhabilitations et constructions neuves."
    },
    {
      title: "Rénovation Mantes-la-Jolie",
      description: "Rénovation urbaine et amélioration de l'habitat dans tous les quartiers."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Mantes-la-Jolie",
    "Intervention rapide Mantois",
    "Expertise rénovation urbaine",
    "Spécialiste habitat social",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance projets publics",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Mantes-la-Jolie",
    "Équipe technique qualifiée",
    "Solutions adaptées habitat diversifié",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Rénovation logement social",
      type: "Immeuble 50 logements - Rénovation",
      description: "Ravalement, isolation et carrelage dans le cadre du renouvellement urbain."
    },
    {
      title: "Construction maison individuelle",
      type: "Pavillon 130m² - Construction neuve",
      description: "Gros œuvre complet avec charpente traditionnelle en zone pavillonnaire."
    },
    {
      title: "Réhabilitation bâtiment historique",
      type: "Commerce centre-ville - Réhabilitation",
      description: "Charpente et couverture pour commerce dans le centre historique."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Mantes-la-Ville",
    "Limay",
    "Buchelay",
    "Rosny-sur-Seine",
    "Bonnières-sur-Seine",
    "Vernon",
    "Magnanville",
    "Issou",
    "Gargenville",
    "Juziers",
    "Mézy-sur-Seine",
    "Aubergenville"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurMantesLaJolie.sectorName,
  entrepreneurMantesLaJolie.location,
  entrepreneurMantesLaJolie.description,
  entrepreneurMantesLaJolie.keywords
);

export default function EntrepreneurMantesLaJolie() {
  return <SectorPage {...entrepreneurMantesLaJolie} />;
}
