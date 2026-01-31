import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import WhyUs from "@/components/landing/WhyUs";
import HotTubWiringInfo from "@/components/landing/HotTubWiringInfo";
import FAQ from "@/components/landing/FAQ";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";
import RandomLinks from "@/components/landing/RandomLinks";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Hot tub electrical hookup cost Marshall MI | Marshall Hot Tub Electricians</title>
        <meta name="description" content="Professional hot tub electrical hookup services in Marshall, Michigan. We provide expert hot tub wiring, electrical installation, and GFCI protection for safe spa operation. Licensed electricians serving Calhoun County. Call (877) 792-1410." />
        <meta name="keywords" content="hot tub electrical hookup Marshall MI, spa wiring Marshall Michigan, hot tub electrician Calhoun County, GFCI hot tub installation Marshall, 220V hot tub wiring Marshall, hot tub electrical permit Marshall" />
        <link rel="canonical" href="https://hottub-electrical-hookup-marshall-mi.com/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Marshall Hot Tub Electricians",
            "image": "/hottub_electrical_hero.jpg",
            "telephone": "+1-877-792-1410",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Marshall",
              "addressRegion": "MI",
              "postalCode": "49068",
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "42.2695",
              "longitude": "-85.2172"
            },
            "openingHours": "Mo-Su 00:00-23:59",
            "serviceArea": {
              "@type": "Place",
              "name": "Marshall, Michigan"
            },
            "priceRange": "$$",
            "description": "Professional hot tub electrical hookup and spa wiring services in Marshall, Michigan. We provide expert hot tub electrical installation, GFCI protection, 220V wiring, and permit assistance for safe spa operation in Calhoun County."
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Hot Tub Electrical Installation",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Marshall Hot Tub Electricians",
              "telephone": "+1-877-792-1410"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Marshall, Michigan"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Hot Tub Electrical Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Hot Tub Electrical Hookup"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "GFCI Spa Wiring"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "220V Hot Tub Installation"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Electrical Permit Assistance"
                  }
                }
              ]
            }
          })}
        </script>

        {/* Open Graph Tags */}
        <meta property="og:title" content="Hot tub electrical hookup cost Marshall MI | Marshall Hot Tub Electricians" />
        <meta property="og:description" content="Professional hot tub electrical hookup services in Marshall, Michigan. Expert spa wiring and GFCI installation." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://hottub-electrical-hookup-marshall-mi.com/" />
        <meta property="og:image" content="/hottub_electrical_hero.jpg" />

        {/* Twitter Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hot tub electrical hookup cost Marshall MI | Marshall Hot Tub Electricians" />
        <meta name="twitter:description" content="Professional hot tub electrical hookup services in Marshall MI. Safe spa wiring and GFCI protection. Call (877) 792-1410." />
        <meta name="twitter:image" content="/hottub_electrical_hero.jpg" />
      </Helmet>
      <Header />
      <Hero />
      <Services />
      <WhyUs />
      <HotTubWiringInfo />
      <FAQ />
      <RandomLinks />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
