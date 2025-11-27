import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurMaisonsLaffitte = {
  title: "Entrepreneur Bâtiment Maisons-Laffitte - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Maisons-Laffitte. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Yvelines.",
  keywords: [
    "entrepreneur bâtiment Maisons-Laffitte",
    "gros œuvre Maisons-Laffitte",
    "carrelage Maisons-Laffitte",
    "ravalement façade Maisons-Laffitte",
    "couverture toiture Maisons-Laffitte",
    "charpente Maisons-Laffitte",
    "construction Maisons-Laffitte",
    "rénovation Maisons-Laffitte",
    "devis gratuit entrepreneur Maisons-Laffitte",
    "travaux bâtiment Maisons-Laffitte"
  ],
  
  sectorName: "Maisons-Laffitte",
  heroImage: "/prestation-3.png",
  heroTitle: "Entrepreneur du bâtiment à Maisons-Laffitte",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Maisons-Laffitte et ses propriétés d'exception. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville hippique prestigieuse.",
  
  location: "Maisons-Laffitte",
  
  mainDescription: "MONTEBAT intervient à Maisons-Laffitte pour tous vos travaux de bâtiment. Notre expertise couvre cette ville prestigieuse des Yvelines, réputée pour ses propriétés d'exception et son hippodrome. Nous maîtrisons parfaitement les besoins de Maisons-Laffitte : des maisons de maître aux appartements de standing, en passant par les propriétés équestres et les bâtiments du patrimoine architectural.",

  mainServices: [
    {
      title: "Gros Œuvre Maisons-Laffitte",
      description: "Construction et structure pour les propriétés d'exception et maisons de maître."
    },
    {
      title: "Carrelage Maisons-Laffitte",
      description: "Pose de carrelage haut de gamme pour les intérieurs de prestige et propriétés hippiques."
    },
    {
      title: "Ravalement Façade Maisons-Laffitte",
      description: "Ravalement respectueux du patrimoine architectural des maisons bourgeoises."
    },
    {
      title: "Couverture Maisons-Laffitte",
      description: "Travaux de toiture traditionnelle et moderne pour propriétés de caractère."
    },
    {
      title: "Charpente Maisons-Laffitte",
      description: "Charpente d'exception pour maisons de maître et bâtiments équestres."
    },
    {
      title: "Rénovation Maisons-Laffitte",
      description: "Rénovation de prestige préservant le cachet des propriétés historiques."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Maisons-Laffitte",
    "Intervention rapide secteur hippique",
    "Expertise propriétés d'exception",
    "Spécialiste maisons de maître",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance patrimoine architectural",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Maisons-Laffitte",
    "Équipe technique qualifiée",
    "Solutions adaptées habitat de prestige",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Rénovation maison de maître XIXe",
      type: "Propriété 400m² - Rénovation patrimoine",
      description: "Gros œuvre, carrelage et charpente pour maison de maître près de l'hippodrome."
    },
    {
      title: "Construction écuries modernes",
      type: "Bâtiment équestre - Construction neuve",
      description: "Charpente bois et couverture pour écuries privées avec boxes de prestige."
    },
    {
      title: "Ravalement villa bourgeoise",
      type: "Villa 250m² - Ravalement complet",
      description: "Ravalement façade avec isolation pour villa bourgeoise du centre historique."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Sartrouville",
    "Le Mesnil-le-Roi",
    "Montesson",
    "Carrières-sur-Seine",
    "Houilles",
    "Bezons",
    "Colombes",
    "La Frette-sur-Seine",
    "Cormeilles-en-Parisis",
    "Herblay",
    "Saint-Germain-en-Laye",
    "Le Pecq"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurMaisonsLaffitte.sectorName,
  entrepreneurMaisonsLaffitte.location,
  entrepreneurMaisonsLaffitte.description,
  entrepreneurMaisonsLaffitte.keywords
);

export default function EntrepreneurMaisonsLaffitte() {
  return <SectorPage {...entrepreneurMaisonsLaffitte} />;
}
