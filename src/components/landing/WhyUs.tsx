import { Shield, Zap, Clock, Home, HardHat, DollarSign } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Licensed Electricians",
    description: "Our hot tub electrical technicians are licensed Michigan electricians with specialized training in spa electrical systems. We follow strict safety protocols and National Electrical Code standards for your protection."
  },
  {
    icon: Zap,
    title: "Electrical Safety Experts",
    description: "We specialize in hot tub electrical installations with GFCI protection, proper grounding, and 220V wiring. Our team understands the critical importance of electrical safety for spa operation in Marshall homes."
  },
  {
    icon: Home,
    title: "Marshall Community Focused",
    description: "We understand Marshall's unique electrical challenges, from seasonal weather effects to local permitting requirements. Our local expertise ensures solutions tailored to Calhoun County properties."
  },
  {
    icon: HardHat,
    title: "Emergency Response",
    description: "We provide 24/7 emergency hot tub electrical repair services because electrical issues can compromise spa safety. Fast response times to restore safe operation and minimize downtime."
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description: "We provide detailed written estimates before work begins with no hidden fees. Our competitive pricing includes all labor, materials, and permit fees for complete electrical installations."
  },
  {
    icon: Clock,
    title: "Reliable Service",
    description: "We respect your time with punctual appointments and efficient electrical installations. Most hot tub hookups can be completed in one visit, with immediate testing to ensure proper operation."
  }
];

const stats = [
  { number: "200+", label: "Hot Tubs Wired" },
  { number: "100%", label: "Licensed Electricians" },
  { number: "24/7", label: "Emergency Service" },
  { number: "Local", label: "Marshall" }
];

const WhyUs = () => {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Why Marshall Chooses Our Hot Tub Electrical Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Combining electrical expertise with local knowledge to deliver reliable hot tub electrical installations that protect Marshall families and ensure safe spa operation.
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
