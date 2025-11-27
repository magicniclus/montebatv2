import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurClichy = {
  title: "Entrepreneur Bâtiment Clichy - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Clichy. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Hauts-de-Seine.",
  keywords: [
    "entrepreneur bâtiment Clichy",
    "gros œuvre Clichy",
    "carrelage Clichy",
    "ravalement façade Clichy",
    "couverture toiture Clichy",
    "charpente Clichy",
    "construction Clichy",
    "rénovation Clichy",
    "devis gratuit entrepreneur Clichy",
    "travaux bâtiment Clichy"
  ],
  
  sectorName: "Clichy",
  heroImage: "/prestation-5.png",
  heroTitle: "Entrepreneur du bâtiment à Clichy",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Clichy et ses quartiers en transformation. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville dynamique des Hauts-de-Seine.",
  
  location: "Clichy",
  
  mainDescription: "MONTEBAT intervient à Clichy pour tous vos travaux de bâtiment. Notre expertise couvre cette ville en pleine transformation des Hauts-de-Seine, aux portes de Paris et en plein renouvellement urbain. Nous maîtrisons parfaitement les besoins de Clichy : des nouveaux quartiers résidentiels aux zones d'activité, en passant par les projets de rénovation urbaine et les constructions contemporaines.",

  mainServices: [
    {
      title: "Gros Œuvre Clichy",
      description: "Construction moderne pour projets de renouvellement urbain et habitat neuf."
    },
    {
      title: "Carrelage Clichy",
      description: "Pose de carrelage contemporain pour logements neufs et rénovations urbaines."
    },
    {
      title: "Ravalement Façade Clichy",
      description: "Ravalement et modernisation dans le cadre du renouvellement urbain."
    },
    {
      title: "Couverture Clichy",
      description: "Travaux de toiture moderne pour constructions neuves et réhabilitations."
    },
    {
      title: "Charpente Clichy",
      description: "Charpente contemporaine pour nouveaux quartiers et rénovations."
    },
    {
      title: "Rénovation Clichy",
      description: "Rénovation urbaine et amélioration de l'habitat dans tous les quartiers."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Clichy",
    "Intervention rapide tous quartiers",
    "Expertise renouvellement urbain",
    "Spécialiste constructions neuves",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance projets urbains",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Clichy",
    "Équipe technique qualifiée",
    "Solutions adaptées ville en transformation",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Construction résidence moderne",
      type: "Résidence 80 logements - Construction neuve",
      description: "Gros œuvre et charpente pour résidence contemporaine nouveau quartier."
    },
    {
      title: "Rénovation immeuble années 60",
      type: "Immeuble 40 logements - Rénovation énergétique",
      description: "Ravalement avec isolation et carrelage pour amélioration énergétique."
    },
    {
      title: "Aménagement bureaux modernes",
      type: "Bureaux 600m² - Aménagement contemporain",
      description: "Carrelage et cloisons pour bureaux dans zone d'activité rénovée."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Levallois-Perret",
    "Asnières-sur-Seine",
    "Saint-Ouen",
    "Gennevilliers",
    "Colombes",
    "Bois-Colombes",
    "Courbevoie",
    "Neuilly-sur-Seine",
    "La Garenne-Colombes",
    "Villeneuve-la-Garenne",
    "Épinay-sur-Seine",
    "Montmartre"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurClichy.sectorName,
  entrepreneurClichy.location,
  entrepreneurClichy.description,
  entrepreneurClichy.keywords
);

export default function EntrepreneurClichy() {
  return <SectorPage {...entrepreneurClichy} />;
}
