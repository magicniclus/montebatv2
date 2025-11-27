'use client';

import { AnimatePresence } from 'framer-motion';
import Hero from '@/components/Hero';
import ServicesSection from '@/components/ServicesSection';
import AboutSection from '@/components/AboutSection';
import TeamSection from '@/components/TeamSection';
import ProjectGallery from '@/components/ProjectGallery';
import ContactSection from '@/components/ContactSection';
import LogoCarousel from '@/components/LogoCarousel';
import ExitIntentPopup from '@/components/ExitIntentPopup';
import { useExitIntent } from '@/hooks/useExitIntent';
import { config } from '@/lib/config';
import { organizationSchema, servicesSchema } from '@/lib/seo-config';

export default function HomeClient() {
  const { showExitIntent, closeExitIntent } = useExitIntent({
    enabled: true,
    delay: 500,
    sensitivity: 20
  });
  
  const servicesData = [
    {
      title: "Gros Œuvre",
      subtitle: "Construction et structure",
      content: "Spécialiste du gros œuvre pour vos projets de construction. Fondations, murs porteurs, dalles et structure béton. Expertise technique et respect des normes pour tous vos projets.",
      image: "/prestation-1.png",
      gradientFrom: "#ff7e5f",
      gradientTo: "#feb47b",
      href: "/services/gros-oeuvre"
    },
    {
      title: "Carrelage",
      subtitle: "Pose et rénovation carrelage",
      content: "Pose professionnelle de carrelage intérieur et extérieur. Sol, mur, salle de bain, cuisine. Large choix de matériaux et finitions pour tous vos projets de carrelage.",
      image: "/prestation-2.png",
      gradientFrom: "#667eea",
      gradientTo: "#764ba2",
      href: "/services/carrelage"
    },
    {
      title: "Ravalement",
      subtitle: "Ravalement de façade",
      content: "Ravalement complet de façades. Nettoyage, réparation, enduits et peinture extérieure. Remise en état et embellissement de vos façades avec garantie décennale.",
      image: "/prestation-3.png",
      gradientFrom: "#28a745",
      gradientTo: "#20c997",
      href: "/services/ravalement"
    },
    {
      title: "Couverture",
      subtitle: "Toiture et couverture",
      content: "Travaux de couverture et toiture. Réparation, rénovation et pose de toiture. Tuiles, ardoises, zinc. Expertise dans tous types de couverture avec garantie décennale.",
      image: "/prestation-4.png",
      gradientFrom: "#e74c3c",
      gradientTo: "#f39c12",
      href: "/services/couverture"
    },
    {
      title: "Charpente",
      subtitle: "Charpente bois et métallique",
      content: "Conception et réalisation de charpentes traditionnelles et industrielles. Charpente bois, métallique, réparation et renforcement. Expertise technique garantie.",
      image: "/prestation-5.png",
      gradientFrom: "#3498db",
      gradientTo: "#2980b9",
      href: "/services/charpente"
    }
  ];

  const contactInfo = {
    address: "Yvelines (78) - Toute la France",
    phone: "06 95 52 53 72",
    email: "ose.varela92@outlook.fr",
    mapEmbedUrl: "https://maps.google.com/maps?q=Yvelines+France&t=&z=10&ie=UTF8&iwloc=&output=embed"
  };

  return (
    <div>
      {/* Données structurées JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesSchema),
        }}
      />
      
      <Hero config={config.hero} />
      <LogoCarousel config={config.partners} speed={30} />
      <AboutSection
        id="expertise"
        smallTitle={config.about.sections[0].smallTitle}
        title={config.about.sections[0].title}
        subtitle={config.about.sections[0].subtitle}
        content={config.about.sections[0].content}
        image={config.about.sections[0].image}
        gradientFrom={config.about.sections[0].gradientFrom}
        gradientTo={config.about.sections[0].gradientTo}
        buttonText={config.about.sections[0].buttonText}
        buttonHref={config.about.sections[0].buttonHref}
        reversed={config.about.sections[0].reversed}
      />
      <ServicesSection id="services" cards={servicesData} />
      <ProjectGallery id="realisations" config={config.gallery} />
      <AboutSection
        smallTitle={config.about.sections[1].smallTitle}
        title={config.about.sections[1].title}
        subtitle={config.about.sections[1].subtitle}
        content={config.about.sections[1].content}
        image={config.about.sections[1].image}
        gradientFrom={config.about.sections[1].gradientFrom}
        gradientTo={config.about.sections[1].gradientTo}
        buttonText={config.about.sections[1].buttonText}
        buttonHref={config.about.sections[1].buttonHref}
        reversed={config.about.sections[1].reversed}
      />
      <TeamSection config={config.team} />
      <ContactSection 
        title="Contactez-nous"
        subtitle="Parlons de vos besoins en gros œuvre, carrelage, ravalement, couverture, charpente ou rénovation dans toute la France"
        contactInfo={contactInfo} 
      />
      {/* Utilisation de la variable d'environnement pour le Place ID */}
      
      {/* Exit Intent Popup */}
      <AnimatePresence>
        {showExitIntent && (
          <ExitIntentPopup onClose={closeExitIntent} />
        )}
      </AnimatePresence>
    </div>
  );
}
