import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "MONTEBAT - Entrepreneur du Bâtiment Multi-Spécialités | Île-de-France",
  description: "MONTEBAT, entrepreneur du bâtiment spécialisé en gros œuvre, carrelage, ravalement, couverture et charpente. Plus de 5 ans d'expérience en Île-de-France. Devis gratuit.",
  keywords: "entrepreneur bâtiment Île-de-France, gros œuvre, carrelage, ravalement façade, couverture toiture, charpente, MONTEBAT, construction rénovation, devis gratuit, garantie décennale",
  authors: [{ name: "MONTEBAT" }],
  creator: "MONTEBAT",
  publisher: "MONTEBAT",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://montebat.fr"),
  alternates: {
    canonical: "https://montebat.fr",
  },
  openGraph: {
    title: "MONTEBAT - Entrepreneur du Bâtiment Multi-Spécialités",
    description: "MONTEBAT, entrepreneur du bâtiment spécialisé en gros œuvre, carrelage, ravalement, couverture et charpente. Plus de 5 ans d'expérience en Île-de-France.",
    url: "https://montebat.fr",
    siteName: "MONTEBAT - Entrepreneur du Bâtiment",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MONTEBAT - Entrepreneur du Bâtiment Multi-Spécialités",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MONTEBAT - Entrepreneur du Bâtiment",
    description: "Entrepreneur du bâtiment spécialisé en gros œuvre, carrelage, ravalement, couverture et charpente. Plus de 5 ans d'expérience en Île-de-France.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/icon.png" sizes="any" />
        <link rel="shortcut icon" href="/favicon.png" />
        
        {/* Google tag (gtag.js) */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=AW-17729745211" strategy="afterInteractive" />
        <Script id="google-ads" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17729745211');
          `}
        </Script>

      </head>
      <body className="antialiased prevent-horizontal-scroll" suppressHydrationWarning>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
