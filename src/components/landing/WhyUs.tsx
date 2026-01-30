import { Shield, Droplets, Clock, Home, HardHat, DollarSign } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Licensed Plumbers",
    description: "Our ejector pump technicians are licensed Georgia plumbers with specialized training in sewage pump systems. We follow strict safety protocols when working with basement sewage systems to protect your health and home."
  },
  {
    icon: Droplets,
    title: "Sewage System Experts",
    description: "We specialize in ejector pump repair and sewage handling systems. Our team understands the critical importance of preventing basement flooding and sewage backup in Augusta homes."
  },
  {
    icon: Home,
    title: "Augusta Community Focused",
    description: "We understand Augusta's unique basement challenges, from high water tables to aging pump systems. Our local expertise ensures solutions tailored to Richmond County properties."
  },
  {
    icon: HardHat,
    title: "Emergency Response",
    description: "We provide 24/7 emergency ejector pump repair services because we know sewage backup can't wait. Fast response times to prevent basement flooding and minimize damage to your property."
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description: "We provide detailed written estimates before work begins with no hidden fees. Our competitive pricing includes all labor, parts, and proper disposal of sewage waste materials."
  },
  {
    icon: Clock,
    title: "Reliable Service",
    description: "We respect your time with punctual appointments and efficient pump repairs. Most ejector pump repairs can be completed in a few hours, with immediate testing to ensure proper operation."
  }
];

const stats = [
  { number: "500+", label: "Pumps Repaired" },
  { number: "100%", label: "Licensed Plumbers" },
  { number: "24/7", label: "Emergency Service" },
  { number: "Local", label: "Augusta" }
];

const WhyUs = () => {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Why Augusta Chooses Our Ejector Pump Repair Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Combining sewage system expertise with local knowledge to deliver reliable ejector pump repair that protects Augusta families and businesses from basement flooding.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="bg-white border border-slate-100 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-orange-50 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-heading font-bold text-slate-900 mb-3">
                  {reason.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-heading font-bold text-orange-600 mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
