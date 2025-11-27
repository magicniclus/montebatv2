import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurConflansSainteHonorine = {
  title: "Entrepreneur Bâtiment Conflans-Sainte-Honorine - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Conflans-Sainte-Honorine. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Yvelines.",
  keywords: [
    "entrepreneur bâtiment Conflans-Sainte-Honorine",
    "gros œuvre Conflans-Sainte-Honorine",
    "carrelage Conflans-Sainte-Honorine",
    "ravalement façade Conflans-Sainte-Honorine",
    "couverture toiture Conflans-Sainte-Honorine",
    "charpente Conflans-Sainte-Honorine",
    "construction Conflans-Sainte-Honorine",
    "rénovation Conflans-Sainte-Honorine",
    "devis gratuit entrepreneur Conflans-Sainte-Honorine",
    "travaux bâtiment Conflans-Sainte-Honorine"
  ],
  
  sectorName: "Conflans-Sainte-Honorine",
  heroImage: "/prestation-5.png",
  heroTitle: "Entrepreneur du bâtiment à Conflans-Sainte-Honorine",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Conflans-Sainte-Honorine et confluent Seine-Oise. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville fluviale des Yvelines.",
  
  location: "Conflans-Sainte-Honorine",
  
  mainDescription: "MONTEBAT intervient à Conflans-Sainte-Honorine pour tous vos travaux de bâtiment. Notre expertise couvre cette ville fluviale des Yvelines, capitale française de la batellerie située au confluent de la Seine et de l'Oise. Nous maîtrisons parfaitement les besoins de Conflans-Sainte-Honorine : des maisons de bateliers aux résidences modernes, en passant par les commerces du port et les bâtiments liés à l'activité fluviale.",

  mainServices: [
    {
      title: "Gros Œuvre Conflans-Sainte-Honorine",
      description: "Construction adaptée aux contraintes du terrain fluvial et zones inondables."
    },
    {
      title: "Carrelage Conflans-Sainte-Honorine",
      description: "Pose de carrelage résistant à l'humidité pour maisons et commerces du port."
    },
    {
      title: "Ravalement Façade Conflans-Sainte-Honorine",
      description: "Ravalement spécialisé pour bâtiments exposés à l'environnement fluvial."
    },
    {
      title: "Couverture Conflans-Sainte-Honorine",
      description: "Travaux de toiture étanche adaptés au climat humide des bords de Seine."
    },
    {
      title: "Charpente Conflans-Sainte-Honorine",
      description: "Charpente traitée contre l'humidité pour constructions en zone fluviale."
    },
    {
      title: "Rénovation Conflans-Sainte-Honorine",
      description: "Rénovation spécialisée pour habitat fluvial et maisons de bateliers."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Conflans-Sainte-Honorine",
    "Intervention rapide confluent Seine-Oise",
    "Expertise environnement fluvial",
    "Spécialiste contraintes humidité",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance réglementation zones inondables",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Conflans-Sainte-Honorine",
    "Équipe technique qualifiée",
    "Solutions adaptées habitat fluvial",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Rénovation maison de batelier",
      type: "Maison 100m² - Rénovation patrimoine",
      description: "Gros œuvre et carrelage pour maison traditionnelle de batelier près du port."
    },
    {
      title: "Construction résidence bords de Seine",
      type: "Résidence 25 logements - Construction neuve",
      description: "Charpente et couverture pour résidence moderne avec vue sur Seine."
    },
    {
      title: "Ravalement bâtiment commercial port",
      type: "Commerce 200m² - Ravalement",
      description: "Ravalement étanche pour commerce lié à l'activité fluviale du port."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Achères",
    "Saint-Germain-en-Laye",
    "Poissy",
    "Sartrouville",
    "Houilles",
    "Herblay",
    "La Frette-sur-Seine",
    "Cormeilles-en-Parisis",
    "Eragny",
    "Cergy",
    "Pontoise",
    "Maurecourt"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurConflansSainteHonorine.sectorName,
  entrepreneurConflansSainteHonorine.location,
  entrepreneurConflansSainteHonorine.description,
  entrepreneurConflansSainteHonorine.keywords
);

export default function EntrepreneurConflansSainteHonorine() {
  return <SectorPage {...entrepreneurConflansSainteHonorine} />;
}
