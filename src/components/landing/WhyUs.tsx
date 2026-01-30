import { Shield, Droplets, Clock, Home, HardHat, DollarSign } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Certified Technicians",
    description: "Our backflow testing technicians are certified by the American Backflow Prevention Association and maintain current Idaho DEQ certifications. We follow strict testing protocols to ensure accurate results and regulatory compliance."
  },
  {
    icon: Droplets,
    title: "Water Safety Focus",
    description: "We specialize exclusively in backflow prevention and water safety protection. Our team understands the critical importance of preventing cross-contamination in Boise's water supply system."
  },
  {
    icon: Home,
    title: "Boise Community Focused",
    description: "We understand Boise's unique water infrastructure challenges, from seasonal irrigation demands to commercial development pressures. Our local expertise ensures solutions tailored to your specific property needs."
  },
  {
    icon: HardHat,
    title: "Licensed Professionals",
    description: "Our technicians hold current Idaho plumbing licenses and specialized backflow prevention certifications. We maintain ongoing education on the latest testing equipment and prevention technologies."
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description: "We provide detailed written estimates before testing begins with no hidden fees. Our competitive pricing includes all testing, documentation, and reporting services required for compliance."
  },
  {
    icon: Clock,
    title: "Efficient Service",
    description: "We respect your time with punctual appointments and efficient testing procedures. Most backflow tests can be completed in under an hour, with immediate results and documentation provided."
  }
];

const stats = [
  { number: "1000+", label: "Devices Tested" },
  { number: "100%", label: "Certified Technicians" },
  { number: "Licensed", label: "ID Plumbers" },
  { number: "Local", label: "Boise" }
];

const WhyUs = () => {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Why Boise Chooses Our Backflow Testing Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Combining water safety expertise with local knowledge to deliver certified backflow testing that protects Boise families and businesses from water contamination.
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
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-600" />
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
              <div className="text-3xl md:text-4xl font-heading font-bold text-blue-600 mb-2">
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
