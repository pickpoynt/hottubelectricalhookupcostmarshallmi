import { Phone, MapPin, Mail, Shield, Clock, ExternalLink } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Ejector pump repair Augusta GA | Augusta Ejector Pump Experts",
    "image": "/ejector_pump_hero_1769781716278.png",
    "telephone": "8777921410",
    "email": "service@augustaejectorpumpexperts.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Main Street",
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
    "url": "https://ejector-pump-repair-augusta-ga.com",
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
      "name": "Augusta",
      "containedInPlace": {
        "@type": "State",
        "name": "Georgia"
      }
    },
    "description": "Professional ejector pump repair and replacement services in Augusta, Georgia. We provide emergency sewage ejector pump repair, maintenance, and installation for residential and commercial properties in Richmond County.",
    "services": [
      "Ejector pump repair Augusta GA",
      "Sewage ejector pump replacement Augusta",
      "Emergency pump repair Richmond County",
      "Basement pump repair Augusta Georgia",
      "Float switch repair Augusta",
      "Pump basin cleaning",
      "Check valve replacement",
      "24/7 emergency pump service"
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
                <span className="text-white font-heading font-bold text-lg">AEP</span>
              </div>
              <span className="font-heading font-bold text-lg">Augusta Ejector Pump Experts</span>
            </div>
            <p className="text-slate-400 mb-4 text-sm leading-relaxed">
              Professional ejector pump repair services for Augusta and Richmond County. We provide emergency sewage pump repair to prevent basement flooding and protect your home.
            </p>
            <div className="flex items-center gap-2 text-orange-500">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">Licensed GA Plumbers</span>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>Emergency Pump Repair</li>
              <li>Sewage Pump Replacement</li>
              <li>Float Switch Repair</li>
              <li>Pump Basin Cleaning</li>
              <li>Check Valve Service</li>
              <li>Discharge Pipe Repair</li>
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
                <a href="mailto:service@augustaejectorpumpexperts.com" className="hover:text-white transition-colors">service@augustaejectorpumpexperts.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-500 mt-0.5" />
                <span>Augusta, Georgia<br />Richmond County</span>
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
              <li>Augusta, GA</li>
              <li>Martinez, GA</li>
              <li>Evans, GA</li>
              <li>Grovetown, GA</li>
              <li>Hephzibah, GA</li>
              <li>North Augusta, SC</li>
              <li>Richmond County</li>
              <li>Columbia County</li>
            </ul>
          </div>
        </div>

        {/* Related Services Links */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <h3 className="font-heading font-bold text-lg mb-4 text-center">Related Services</h3>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a href="https://sewercleanoutinstallationplanotx.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-orange-500 hover:bg-slate-800 transition-all duration-300">
              Sewer Cleanout Installation <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://toiletflangerepairtallahassee.netlify.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-orange-500 hover:bg-slate-800 transition-all duration-300">
              Toilet Flange Repair <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://greywatersysteminstallationtempe.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-orange-500 hover:bg-slate-800 transition-all duration-300">
              Greywater System Installation <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://atticmoldremediationjosephinetexas.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-orange-500 hover:bg-slate-800 transition-all duration-300">
              Attic Mold Remediation <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {currentYear} Augusta Ejector Pump Experts. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Ejector pump repair Augusta GA</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
