'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

const servicesData = [
  {
    title: "Gros Œuvre",
    subtitle: "Construction et structure",
    content: "Spécialiste du gros œuvre pour vos projets de construction. Fondations, murs porteurs, dalles et structure béton. Expertise technique et respect des normes pour tous vos projets.",
    image: "/prestation-1.png",
    href: "/services/gros-oeuvre"
  },
  {
    title: "Carrelage",
    subtitle: "Pose et rénovation carrelage",
    content: "Pose professionnelle de carrelage intérieur et extérieur. Sol, mur, salle de bain, cuisine. Large choix de matériaux et finitions pour tous vos projets de carrelage.",
    image: "/prestation-2.png",
    href: "/services/carrelage"
  },
  {
    title: "Ravalement",
    subtitle: "Ravalement de façade",
    content: "Ravalement complet de façades. Nettoyage, réparation, enduits et peinture extérieure. Remise en état et embellissement de vos façades avec garantie décennale.",
    image: "/prestation-3.png",
    href: "/services/ravalement"
  },
  {
    title: "Couverture",
    subtitle: "Toiture et couverture",
    content: "Travaux de couverture et toiture. Réparation, rénovation et pose de toiture. Tuiles, ardoises, zinc. Expertise dans tous types de couverture avec garantie décennale.",
    image: "/prestation-4.png",
    href: "/services/couverture"
  },
  {
    title: "Charpente",
    subtitle: "Charpente bois et métallique",
    content: "Conception et réalisation de charpentes traditionnelles et industrielles. Charpente bois, métallique, réparation et renforcement. Expertise technique garantie.",
    image: "/prestation-5.png",
    href: "/services/charpente"
  }
];

export default function ServicesClient() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-orange-50 to-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Nos Services Entrepreneur Bâtiment
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-8">
              MONTEBAT vous propose une gamme complète de services d'entrepreneur du bâtiment en Île-de-France. 
              Devis gratuit et personnalisé pour tous vos projets de construction et rénovation.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <Link key={index} href={service.href} className="group">
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden h-full group-hover:scale-105">
                  <div className="relative h-48">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                      {service.title}
                    </h3>
                    <h4 className="text-lg font-medium text-orange-500 mb-3">
                      {service.subtitle}
                    </h4>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {service.content}
                    </p>
                    <div className="flex items-center text-orange-500 font-medium group-hover:text-orange-600 transition-colors">
                      <span>En savoir plus</span>
                      <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Besoin d'un devis gratuit ?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Contactez MONTEBAT pour obtenir un devis personnalisé et sans engagement pour vos travaux de bâtiment en Île-de-France.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:0695525372"
              className="inline-flex items-center justify-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors"
            >
              Appeler maintenant
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center px-8 py-4 border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white font-semibold rounded-lg transition-colors"
            >
              Demander un devis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
