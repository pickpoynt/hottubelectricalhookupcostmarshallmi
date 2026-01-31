import { Phone, MapPin, Mail, Shield, Clock, ExternalLink } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Hot tub electrical hookup cost Marshall MI | Marshall Hot Tub Electricians",
    "image": "/hottub_electrical_hero.jpg",
    "telephone": "8777921410",
    "email": "service@marshallhottubelectricians.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Main Street",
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
    "url": "https://hottub-electrical-hookup-marshall-mi.com",
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "sameAs": [],
    "areaServed": {
      "@type": "City",
      "name": "Marshall",
      "containedInPlace": {
        "@type": "State",
        "name": "Michigan"
      }
    },
    "description": "Professional hot tub electrical installation and spa wiring services in Marshall, Michigan. We provide expert hot tub electrical hookup, GFCI protection, 220V wiring, and permit assistance for safe spa operation in Calhoun County.",
    "services": [
      "Hot tub electrical hookup Marshall MI",
      "GFCI spa wiring Marshall",
      "220V hot tub installation",
      "Hot tub electrical permit Marshall",
      "Existing hot tub upgrades",
      "Outdoor electrical solutions",
      "New construction wiring",
      "24/7 emergency electrical service"
    ]
  };

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />

      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center">
                <span className="text-white font-heading font-bold text-lg">MHE</span>
              </div>
              <span className="font-heading font-bold text-lg">Marshall Hot Tub Electricians</span>
            </div>
            <p className="text-slate-400 mb-4 text-sm leading-relaxed">
              Professional hot tub electrical installation services for Marshall and Calhoun County. We provide expert spa wiring and electrical solutions to ensure safe hot tub operation.
            </p>
            <div className="flex items-center gap-2 text-orange-500">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">Licensed MI Electricians</span>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>Hot Tub Electrical Hookup</li>
              <li>GFCI Spa Wiring</li>
              <li>220V Installation</li>
              <li>Permit Assistance</li>
              <li>Existing Hot Tub Upgrades</li>
              <li>Outdoor Electrical Solutions</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange-500" />
                <a href="tel:8777921410" className="hover:text-white transition-colors">(877) 792-1410</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-500" />
                <a href="mailto:service@marshallhottubelectricians.com" className="hover:text-white transition-colors">service@marshallhottubelectricians.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-500 mt-0.5" />
                <span>Marshall, Michigan<br />Calhoun County</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-500" />
                <span>24/7 Emergency Service</span>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Service Areas</h3>
            <ul className="space-y-1 text-slate-400 text-sm">
              <li>Marshall, MI</li>
              <li>Battle Creek, MI</li>
              <li>Athens, MI</li>
              <li>Albion, MI</li>
              <li>Tekonsha, MI</li>
              <li>Homer, MI</li>
              <li>Calhoun County</li>
              <li>Jackson County</li>
            </ul>
          </div>
        </div>

        {/* Related Services Links */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <h3 className="font-heading font-bold text-lg mb-4 text-center">Related Services</h3>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a href="https://generatorinterlockkitinstallationma.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-orange-500 hover:bg-slate-800 transition-all duration-300">
              Generator Interlock Kit <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://aluminumwiringreplacementnapervilleil.netlify.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-orange-500 hover:bg-slate-800 transition-all duration-300">
              Aluminum Wiring <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://backflowtestingserviceboise.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-orange-500 hover:bg-slate-800 transition-all duration-300">
              Backflow Testing <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://electricalpanelupgradelosaltoshills.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-orange-500 hover:bg-slate-800 transition-all duration-300">
              Electrical Panel Upgrade <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {currentYear} Marshall Hot Tub Electricians. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Hot tub electrical hookup Marshall MI</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
