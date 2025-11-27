import SectorPage from '@/components/SectorPage';
import { generateSectorMetadata } from '@/lib/sector-metadata';
import { Metadata } from 'next';

const entrepreneurMontignyLeBretonneux = {
  title: "Entrepreneur Bâtiment Montigny-le-Bretonneux - MONTEBAT",
  description: "Spécialiste entrepreneur du bâtiment Montigny-le-Bretonneux. Gros œuvre, carrelage, ravalement, couverture et charpente. Devis gratuit entreprise construction Yvelines.",
  keywords: [
    "entrepreneur bâtiment Montigny-le-Bretonneux",
    "gros œuvre Montigny-le-Bretonneux",
    "carrelage Montigny-le-Bretonneux",
    "ravalement façade Montigny-le-Bretonneux",
    "couverture toiture Montigny-le-Bretonneux",
    "charpente Montigny-le-Bretonneux",
    "construction Montigny-le-Bretonneux",
    "rénovation Montigny-le-Bretonneux",
    "devis gratuit entrepreneur Montigny-le-Bretonneux",
    "travaux bâtiment Montigny-le-Bretonneux"
  ],
  
  sectorName: "Montigny-le-Bretonneux",
  heroImage: "/prestation-4.png",
  heroTitle: "Entrepreneur du bâtiment à Montigny-le-Bretonneux",
  heroSubtitle: "Spécialiste entrepreneur du bâtiment Montigny-le-Bretonneux et Saint-Quentin-en-Yvelines. Solutions expertes pour gros œuvre, carrelage, ravalement, couverture et charpente dans cette ville nouvelle dynamique.",
  
  location: "Montigny-le-Bretonneux",
  
  mainDescription: "MONTEBAT intervient à Montigny-le-Bretonneux pour tous vos travaux de bâtiment. Notre expertise couvre cette ville nouvelle des Yvelines, cœur de l'agglomération de Saint-Quentin-en-Yvelines. Nous maîtrisons parfaitement les besoins de Montigny-le-Bretonneux : des résidences contemporaines aux bureaux modernes, en passant par les équipements sportifs et les centres commerciaux de cette ville innovante.",

  mainServices: [
    {
      title: "Gros Œuvre Montigny-le-Bretonneux",
      description: "Construction moderne pour les projets de la ville nouvelle et zones d'activité."
    },
    {
      title: "Carrelage Montigny-le-Bretonneux",
      description: "Pose de carrelage design pour appartements et bureaux contemporains."
    },
    {
      title: "Ravalement Façade Montigny-le-Bretonneux",
      description: "Ravalement et entretien des façades modernes et bâtiments tertiaires."
    },
    {
      title: "Couverture Montigny-le-Bretonneux",
      description: "Travaux de toiture innovante pour constructions contemporaines et écologiques."
    },
    {
      title: "Charpente Montigny-le-Bretonneux",
      description: "Charpente moderne et écologique pour bâtiments HQE et BBC."
    },
    {
      title: "Rénovation Montigny-le-Bretonneux",
      description: "Rénovation énergétique et modernisation des bâtiments des années 70-80."
    }
  ],
  
  advantages: [
    "Devis gratuit et personnalisé Montigny-le-Bretonneux",
    "Intervention rapide Saint-Quentin-en-Yvelines",
    "Expertise ville nouvelle",
    "Spécialiste bâtiments modernes",
    "Entrepreneur du bâtiment expérimenté",
    "Connaissance normes environnementales",
    "Tarification transparente",
    "Estimation gratuite et sans engagement",
    "Garantie décennale Montigny-le-Bretonneux",
    "Équipe technique qualifiée",
    "Solutions adaptées habitat innovant",
    "Respect délais convenus"
  ],
  
  projectExamples: [
    {
      title: "Construction immeuble BBC",
      type: "Immeuble 40 logements - Construction BBC",
      description: "Gros œuvre et charpente écologique pour immeuble basse consommation."
    },
    {
      title: "Rénovation bureaux années 80",
      type: "Bureaux 1000m² - Rénovation énergétique",
      description: "Ravalement avec isolation et carrelage moderne pour mise aux normes HQE."
    },
    {
      title: "Aménagement centre commercial",
      type: "Commerce 500m² - Aménagement",
      description: "Carrelage et cloisons pour aménagement de boutiques dans centre commercial."
    }
  ],
  
  contactInfo: {
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    address: "Yvelines (78) - Toute la France"
  },
  
  nearbyAreas: [
    "Guyancourt",
    "Voisins-le-Bretonneux",
    "Trappes",
    "Élancourt",
    "Plaisir",
    "Les Clayes-sous-Bois",
    "Villepreux",
    "Fontenay-le-Fleury",
    "Saint-Cyr-l'École",
    "Bois-d'Arcy",
    "Versailles",
    "Le Chesnay-Rocquencourt"
  ]
};

export const metadata: Metadata = generateSectorMetadata(
  "Entrepreneur Bâtiment " + entrepreneurMontignyLeBretonneux.sectorName,
  entrepreneurMontignyLeBretonneux.location,
  entrepreneurMontignyLeBretonneux.description,
  entrepreneurMontignyLeBretonneux.keywords
);

export default function EntrepreneurMontignyLeBretonneux() {
  return <SectorPage {...entrepreneurMontignyLeBretonneux} />;
}
