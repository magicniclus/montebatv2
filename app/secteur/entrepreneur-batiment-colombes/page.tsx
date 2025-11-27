import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurColombes = {
  title: "Entrepreneur Bâtiment Colombes - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Colombes. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Hauts-de-Seine.",
  keywords: [
    "entrepreneur bâtiment Colombes",
    "gros œuvre Colombes",
    "carrelage Colombes",
    "ravalement façade Colombes",
    "couverture toiture Colombes",
    "charpente Colombes",
    "construction Colombes",
    "rénovation Colombes",
    "devis gratuit entrepreneur Colombes",
    "travaux bâtiment Colombes"
  ],
  
  sectorName: "Colombes",
  heroImage: "/prestation-2.png",
  heroTitle: "Entrepreneur du bâtiment à Colombes",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Colombes et ses quartiers dynamiques. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville sportive des Hauts-de-Seine.",
  
  location: "Colombes",
  
  mainDescription: "MONTEBAT intervient à Colombes pour tous vos travaux de bâtiment. Notre expertise couvre cette ville dynamique des Hauts-de-Seine, connue pour son stade olympique et ses quartiers en pleine transformation. Nous maîtrisons parfaitement les besoins de Colombes : des pavillons traditionnels aux résidences modernes, en passant par les équipements sportifs et les projets de rénovation urbaine des différents quartiers.",

  mainServices: [
    {
      title: "Gros Œuvre Colombes",
      description: "Construction pour projets résidentiels et équipements sportifs de Colombes."
    },
    {
      title: "Carrelage Colombes",
      description: "Pose de carrelage pour pavillons, appartements et installations sportives."
    },
    {
      title: "Ravalement Façade Colombes",
      description: "Ravalement et embellissement des façades résidentielles et publiques."
    },
    {
      title: "Couverture Colombes",
      description: "Travaux de toiture pour maisons individuelles et bâtiments collectifs."
    },
    {
      title: "Charpente Colombes",
      description: "Charpente pour extensions, surélévations et équipements sportifs."
    },
    {
      title: "Rénovation Colombes",
      description: "Rénovation urbaine et amélioration de l'habitat dans tous les quartiers."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Colombes",
    "Intervention rapide tous quartiers",
    "Expertise habitat pavillonnaire",
    "Spécialiste équipements sportifs",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance rénovation urbaine",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Colombes",
    "Équipe technique qualifiée",
    "Solutions adaptées ville sportive",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Rénovation pavillon centre-ville",
      type: "Pavillon 120m² - Rénovation complète",
      description: "Gros œuvre, carrelage et charpente pour pavillon près du stade olympique."
    },
    {
      title: "Construction résidence moderne",
      type: "Résidence 40 logements - Construction neuve",
      description: "Charpente et couverture pour résidence contemporaine quartier Petit-Colombes."
    },
    {
      title: "Ravalement équipement sportif",
      type: "Gymnase municipal - Ravalement",
      description: "Ravalement et isolation pour gymnase dans le cadre de rénovation urbaine."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Asnières-sur-Seine",
    "Bois-Colombes",
    "La Garenne-Colombes",
    "Gennevilliers",
    "Nanterre",
    "Courbevoie",
    "Bezons",
    "Houilles",
    "Sartrouville",
    "Maisons-Laffitte",
    "Cormeilles-en-Parisis",
    "Argenteuil"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurColombes.sectorName,
  entrepreneurColombes.location,
  entrepreneurColombes.description,
  entrepreneurColombes.keywords
);

export default function EntrepreneurColombes() {
  return <SectorPage {...entrepreneurColombes} />;
}
