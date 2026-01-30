import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import WhyUs from "@/components/landing/WhyUs";
import BackflowTestingInfo from "@/components/landing/BackflowTestingInfo";
import FAQ from "@/components/landing/FAQ";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";
import RandomLinks from "@/components/landing/RandomLinks";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Backflow testing service Boise | Boise Backflow Testing Experts</title>
        <meta name="description" content="Professional backflow testing services in Boise, Idaho. We provide certified backflow prevention testing to protect your water supply. Licensed technicians. Call (877) 792-1410." />
        <meta name="keywords" content="backflow testing Boise, backflow prevention testing Boise ID, backflow device testing Boise, certified backflow testing Boise, backflow inspection Boise" />
        <link rel="canonical" href="https://backflow-testing-service-boise.com/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Boise Backflow Testing Experts",
            "image": "https://images.unsplash.com/photo-1631016800696-5ea8801b3c1d?auto=format&fit=crop&q=80",
            "telephone": "+1-877-792-1410",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Boise",
              "addressRegion": "ID",
              "postalCode": "83701",
              "addressCountry": "US"
            },
            "openingHours": "Mo-Sa 07:00-19:00",
            "serviceArea": {
              "@type": "Place",
              "name": "Boise, Idaho"
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Backflow Testing Service",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Boise Backflow Testing Experts"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Boise, Idaho"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Backflow Testing Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Backflow Device Testing"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Backflow Prevention Installation"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Annual Backflow Inspection"
                  }
                }
              ]
            }
          })}
        </script>

        {/* Open Graph Tags */}
        <meta property="og:title" content="Backflow testing service Boise | Boise Backflow Testing Experts" />
        <meta property="og:description" content="Professional backflow testing services in Boise, Idaho. Certified testing to protect your water supply." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://backflow-testing-service-boise.com/" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1631016800696-5ea8801b3c1d?auto=format&fit=crop&q=80" />

        {/* Twitter Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Backflow testing service Boise | Boise Backflow Testing Experts" />
        <meta name="twitter:description" content="Professional backflow testing services in Boise ID. Certified testing and prevention services. Call (877) 792-1410." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1631016800696-5ea8801b3c1d?auto=format&fit=crop&q=80" />
      </Helmet>
      <Header />
      <Hero />
      <Services />
      <WhyUs />
      <BackflowTestingInfo />
      <FAQ />
      <RandomLinks />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
