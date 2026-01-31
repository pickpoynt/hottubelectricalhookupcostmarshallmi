import { Zap, Home, Wrench, Shield, Settings, ThermometerSun, Clock, DollarSign } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Hot Tub Electrical Hookup",
    description: "Complete 220V electrical installation for new and existing hot tubs in Marshall homes. Professional wiring with GFCI protection for safe spa operation.",
    link: "#hottub-info"
  },
  {
    icon: Shield,
    title: "GFCI Spa Wiring",
    description: "Ground Fault Circuit Interrupter installation required for all hot tubs. Protects against electrical shock and meets Michigan electrical codes.",
    link: "#hottub-info"
  },
  {
    icon: Settings,
    title: "Electrical Permit Assistance",
    description: "Full permit application and inspection coordination for hot tub electrical installations. We handle all paperwork with Calhoun County building department.",
    link: "#hottub-info"
  },
  {
    icon: Wrench,
    title: "Existing Hot Tub Upgrades",
    description: "Upgrade older hot tub electrical systems to current safety standards. GFCI retrofitting and panel capacity improvements for enhanced safety.",
    link: "#hottub-info"
  },
  {
    icon: ThermometerSun,
    title: "Outdoor Electrical Solutions",
    description: "Weatherproof electrical connections and conduit installation for outdoor hot tub setups. Proper grounding and protection from Michigan winters.",
    link: "#hottub-info"
  },
  {
    icon: Home,
    title: "New Construction Wiring",
    description: "Pre-planning electrical infrastructure for hot tubs during home construction. Rough-in services and dedicated circuit installation.",
    link: "#hottub-info"
  },
  {
    icon: Clock,
    title: "24/7 Emergency Service",
    description: "Emergency electrical repairs for hot tub malfunctions. Fast response to restore safe spa operation when electrical issues arise.",
    link: "#hottub-info"
  },
  {
    icon: DollarSign,
    title: "Free Cost Estimates",
    description: "Detailed written estimates for all hot tub electrical projects. Transparent pricing with no hidden fees. Competitive rates for Marshall homeowners.",
    link: "#hottub-info"
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Hot Tub Electrical Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Professional hot tub electrical installation and spa wiring services for Marshall homes and businesses. Expert electrical solutions for safe, code-compliant hot tub operation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 justify-center">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-slate-50 border border-slate-100 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <a href={service.link}>
                  <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4 group-hover:bg-orange-600 transition-colors">
                    <Icon className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
