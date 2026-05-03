import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import BrandValue from "@/components/BrandValue";
import ExpertiseSection from "@/components/ExpertiseSection";
import Process from "@/components/Process";
import Gallery from "@/components/Gallery";
import TrustSignals from "@/components/TrustSignals";
import ServiceRegions from "@/components/ServiceRegions";
import MaterialQuality from "@/components/MaterialQuality";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

const schemaOrg = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://pimapensineklik.com.tr/#organization",
      "name": "Fenetre Systems",
      "url": "https://pimapensineklik.com.tr",
      "logo": {
        "@type": "ImageObject",
        "url": "https://pimapensineklik.com.tr/logo.png"
      },
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+90-540-336-3873",
          "contactType": "customer service",
          "areaServed": ["TR", "DE", "FR", "NL", "AT", "BE"],
          "availableLanguage": ["Turkish", "English", "German"]
        }
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Cumhuriyet Mah. 2233 Sok. No:4/A",
        "addressLocality": "Gebze",
        "addressRegion": "Kocaeli",
        "addressCountry": "TR"
      },
      "sameAs": [
        "https://www.facebook.com/FenetreSystems/",
        "https://www.instagram.com/fenetresystems/",
        "https://x.com/FenetreSystems",
        "https://www.linkedin.com/company/fenetresystems/",
        "https://tr.pinterest.com/fenetresystems/",
        "https://www.youtube.com/@FenetreSystems"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://pimapensineklik.com.tr/#website",
      "url": "https://pimapensineklik.com.tr",
      "name": "Pimapen Sineklik | Fenetre Systems",
      "publisher": {
        "@id": "https://pimapensineklik.com.tr/#organization"
      },
      "inLanguage": "tr-TR"
    },
    {
      "@type": "LocalBusiness",
      "name": "Fenetre Systems – Pimapen Sineklik",
      "image": "https://pimapensineklik.com.tr/og-image.jpg",
      "telephone": "+90-540-336-3873",
      "email": "info@fenetresystems.com",
      "url": "https://pimapensineklik.com.tr",
      "priceRange": "₺₺",
      "servesCuisine": null,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Cumhuriyet Mah. 2233 Sok. No:4/A",
        "addressLocality": "Gebze",
        "addressRegion": "Kocaeli",
        "addressCountry": "TR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 40.8026,
        "longitude": 29.4430
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
          "opens": "08:00",
          "closes": "18:00"
        }
      ]
    }
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
      />
      <Header />
      <main>
        <Hero />
        <Products />
        <BrandValue />
        <ExpertiseSection />
        <Process />
        <Gallery />
        <TrustSignals />
        <ServiceRegions />
        <MaterialQuality />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
