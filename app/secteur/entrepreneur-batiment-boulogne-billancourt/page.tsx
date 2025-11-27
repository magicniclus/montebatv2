import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurBoulogneBillancourt = {
  title: "Entrepreneur Bâtiment Boulogne-Billancourt - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Boulogne-Billancourt. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Hauts-de-Seine.",
  keywords: [
    "entrepreneur bâtiment Boulogne-Billancourt",
    "gros œuvre Boulogne-Billancourt",
    "carrelage Boulogne-Billancourt",
    "ravalement façade Boulogne-Billancourt",
    "couverture toiture Boulogne-Billancourt",
    "charpente Boulogne-Billancourt",
    "construction Boulogne-Billancourt",
    "rénovation Boulogne-Billancourt",
    "devis gratuit entrepreneur Boulogne-Billancourt",
    "travaux bâtiment Boulogne-Billancourt"
  ],
  
  sectorName: "Boulogne-Billancourt",
  heroImage: "/prestation-1.png",
  heroTitle: "Entrepreneur du bâtiment à Boulogne-Billancourt",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Boulogne-Billancourt et ses quartiers dynamiques. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville moderne des Hauts-de-Seine.",
  
  location: "Boulogne-Billancourt",
  
  mainDescription: "MONTEBAT intervient à Boulogne-Billancourt pour tous vos travaux de bâtiment. Notre expertise couvre cette ville dynamique des Hauts-de-Seine, ancien fief de Renault aujourd'hui reconvertie en pôle tertiaire et résidentiel moderne. Nous maîtrisons parfaitement les besoins de Boulogne-Billancourt : des immeubles contemporains aux lofts industriels, en passant par les bureaux modernes et les projets de rénovation urbaine.",

  mainServices: [
    {
      title: "Gros Œuvre Boulogne-Billancourt",
      description: "Construction moderne pour projets tertiaires et résidentiels contemporains."
    },
    {
      title: "Carrelage Boulogne-Billancourt",
      description: "Pose de carrelage design pour lofts, bureaux et appartements modernes."
    },
    {
      title: "Ravalement Façade Boulogne-Billancourt",
      description: "Ravalement et modernisation des façades industrielles et résidentielles."
    },
    {
      title: "Couverture Boulogne-Billancourt",
      description: "Travaux de toiture contemporaine pour bâtiments modernes et lofts."
    },
    {
      title: "Charpente Boulogne-Billancourt",
      description: "Charpente métallique et bois pour reconversions industrielles."
    },
    {
      title: "Rénovation Boulogne-Billancourt",
      description: "Rénovation urbaine et transformation de bâtiments industriels."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Boulogne-Billancourt",
    "Intervention rapide secteur Renault",
    "Expertise reconversion industrielle",
    "Spécialiste lofts et bureaux modernes",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance normes contemporaines",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Boulogne-Billancourt",
    "Équipe technique qualifiée",
    "Solutions adaptées habitat moderne",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Conversion loft industriel",
      type: "Loft 200m² - Conversion résidentielle",
      description: "Gros œuvre et carrelage pour transformation d'atelier en loft moderne."
    },
    {
      title: "Construction immeuble de bureaux",
      type: "Bureaux 1500m² - Construction BBC",
      description: "Charpente métallique et façade moderne pour immeuble tertiaire."
    },
    {
      title: "Rénovation appartement contemporain",
      type: "Appartement T4 - Rénovation design",
      description: "Carrelage et cloisons pour appartement dans résidence moderne."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Issy-les-Moulineaux",
    "Meudon",
    "Sèvres",
    "Saint-Cloud",
    "Rueil-Malmaison",
    "Suresnes",
    "Puteaux",
    "Vanves",
    "Malakoff",
    "Montrouge",
    "Clamart",
    "Chaville"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurBoulogneBillancourt.sectorName,
  entrepreneurBoulogneBillancourt.location,
  entrepreneurBoulogneBillancourt.description,
  entrepreneurBoulogneBillancourt.keywords
);

export default function EntrepreneurBoulogneBillancourt() {
  return <SectorPage {...entrepreneurBoulogneBillancourt} />;
}
