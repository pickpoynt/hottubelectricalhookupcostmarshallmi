import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import WhyUs from "@/components/landing/WhyUs";
import EjectorPumpInfo from "@/components/landing/EjectorPumpInfo";
import FAQ from "@/components/landing/FAQ";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";
import RandomLinks from "@/components/landing/RandomLinks";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Ejector pump repair Augusta GA | Augusta Ejector Pump Experts</title>
        <meta name="description" content="Professional ejector pump repair services in Augusta, Georgia. We provide expert sewage ejector pump repair, replacement, and emergency services. Licensed plumbers serving Richmond County. Call (877) 792-1410." />
        <meta name="keywords" content="ejector pump repair Augusta GA, sewage ejector pump Augusta, ejector pump replacement Augusta Georgia, basement pump repair Augusta, emergency pump repair Richmond County GA" />
        <link rel="canonical" href="https://ejector-pump-repair-augusta-ga.com/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Augusta Ejector Pump Experts",
            "image": "/ejector_pump_hero_1769781716278.png",
            "telephone": "+1-877-792-1410",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Augusta",
              "addressRegion": "GA",
              "postalCode": "30901",
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "33.4735",
              "longitude": "-82.0105"
            },
            "openingHours": "Mo-Su 00:00-23:59",
            "serviceArea": {
              "@type": "Place",
              "name": "Augusta, Georgia"
            },
            "priceRange": "$$",
            "description": "Professional ejector pump repair and replacement services in Augusta, Georgia. We provide emergency sewage ejector pump repair, maintenance, and installation for residential and commercial properties in Richmond County."
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Ejector Pump Repair",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Augusta Ejector Pump Experts",
              "telephone": "+1-877-792-1410"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Augusta, Georgia"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Ejector Pump Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Emergency Ejector Pump Repair"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Sewage Pump Replacement"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Pump Basin Cleaning"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Float Switch Repair"
                  }
                }
              ]
            }
          })}
        </script>

        {/* Open Graph Tags */}
        <meta property="og:title" content="Ejector pump repair Augusta GA | Augusta Ejector Pump Experts" />
        <meta property="og:description" content="Professional ejector pump repair services in Augusta, Georgia. Expert sewage pump repair and replacement." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ejector-pump-repair-augusta-ga.com/" />
        <meta property="og:image" content="/ejector_pump_hero_1769781716278.png" />

        {/* Twitter Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Ejector pump repair Augusta GA | Augusta Ejector Pump Experts" />
        <meta name="twitter:description" content="Professional ejector pump repair services in Augusta GA. Emergency sewage pump repair. Call (877) 792-1410." />
        <meta name="twitter:image" content="/ejector_pump_hero_1769781716278.png" />
      </Helmet>
      <Header />
      <Hero />
      <Services />
      <WhyUs />
      <EjectorPumpInfo />
      <FAQ />
      <RandomLinks />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
