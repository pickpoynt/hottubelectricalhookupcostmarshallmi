import { Droplets, Home, Wrench, Shield, Settings, AlertTriangle, Clock, DollarSign } from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Backflow Device Testing",
    description: "Comprehensive testing of all backflow prevention devices to ensure proper operation and compliance with Idaho DEQ standards.",
    link: "#backflow-info"
  },
  {
    icon: Shield,
    title: "Annual Compliance Testing",
    description: "Mandatory annual testing services to meet Boise municipal requirements and maintain your property's water safety compliance.",
    link: "#backflow-info"
  },
  {
    icon: Settings,
    title: "Device Installation",
    description: "Professional installation of new backflow prevention devices for residential, commercial, and industrial applications.",
    link: "#backflow-info"
  },
  {
    icon: Wrench,
    title: "Repair & Maintenance",
    description: "Expert repair services and routine maintenance to keep your backflow prevention systems operating at peak efficiency.",
    link: "#backflow-info"
  },
  {
    icon: AlertTriangle,
    title: "Risk Assessment",
    description: "Comprehensive evaluation of your property's cross-connection risks and recommendations for appropriate backflow prevention solutions.",
    link: "#backflow-info"
  },
  {
    icon: Home,
    title: "Residential Services",
    description: "Specialized backflow testing services for homes, including irrigation systems, boilers, and other residential applications.",
    link: "#backflow-info"
  },
  {
    icon: Clock,
    title: "Emergency Testing",
    description: "24/7 emergency backflow testing services for urgent compliance needs and unexpected system failures.",
    link: "#backflow-info"
  },
  {
    icon: DollarSign,
    title: "Compliance Documentation",
    description: "Complete reporting services with certified test results and compliance documentation for municipal submission.",
    link: "#backflow-info"
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Backflow Testing Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Professional backflow testing and prevention services for Boise homes and businesses. Certified testing to protect your water supply from contamination.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 justify-center">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-slate-50 border border-slate-100 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block h-full pointer-events-none"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                  <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-heading font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
