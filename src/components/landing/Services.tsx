import { Droplets, Home, Wrench, Shield, Settings, AlertTriangle, Clock, DollarSign } from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Emergency Pump Repair",
    description: "24/7 emergency ejector pump repair services for Augusta homes. Fast response to prevent basement flooding and sewage backup disasters.",
    link: "#pump-info"
  },
  {
    icon: Shield,
    title: "Sewage Pump Replacement",
    description: "Complete ejector pump replacement with high-quality pumps designed for reliable sewage handling in Richmond County basements.",
    link: "#pump-info"
  },
  {
    icon: Settings,
    title: "Float Switch Repair",
    description: "Expert float switch diagnosis and replacement to restore automatic pump operation and prevent overflow emergencies.",
    link: "#pump-info"
  },
  {
    icon: Wrench,
    title: "Pump Basin Cleaning",
    description: "Professional basin cleaning and debris removal to prevent clogs, odors, and pump failure in your ejector system.",
    link: "#pump-info"
  },
  {
    icon: AlertTriangle,
    title: "Check Valve Service",
    description: "Check valve inspection, repair, and replacement to prevent sewage backflow into your basement pump basin.",
    link: "#pump-info"
  },
  {
    icon: Home,
    title: "Discharge Pipe Repair",
    description: "Discharge line inspection and repair to ensure proper sewage flow from your basement to the main sewer line.",
    link: "#pump-info"
  },
  {
    icon: Clock,
    title: "Preventive Maintenance",
    description: "Regular ejector pump maintenance to extend equipment life and catch problems before they cause basement flooding.",
    link: "#pump-info"
  },
  {
    icon: DollarSign,
    title: "System Upgrades",
    description: "Pump system upgrades including battery backup installation and alarm systems for added protection and peace of mind.",
    link: "#pump-info"
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Ejector Pump Repair Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Professional ejector pump repair and replacement services for Augusta homes and businesses. Expert sewage pump solutions to protect your basement from flooding.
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
                <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4 group-hover:bg-orange-600 transition-colors">
                  <Icon className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-heading font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors">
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
