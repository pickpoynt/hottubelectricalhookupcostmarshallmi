import { Zap, AlertTriangle, Wrench, CheckCircle, Home, Shield, Clock, ThermometerSun, FileText, DollarSign } from "lucide-react";

const infoData = [
    {
        icon: AlertTriangle,
        title: "Safety Requirements",
        description: "All hot tubs require GFCI (Ground Fault Circuit Interrupter) protection, dedicated 220V circuits, and proper grounding. Michigan electrical codes mandate specific safety standards that must be met for legal operation. Professional installation ensures compliance and insurance coverage.",
    },
    {
        icon: Zap,
        title: "Electrical Specifications",
        description: "Hot tubs typically require 30-50 amp dedicated circuits depending on size and features. Voltage requirements are usually 220V, though some smaller spas may use 120V. Proper wire gauge selection prevents overheating and electrical hazards.",
    },
    {
        icon: Wrench,
        title: "Installation Process",
        description: "Professional hot tub electrical installation includes panel evaluation, permit acquisition, proper wiring with conduit, GFCI breaker installation, weatherproof connections, and final inspection. Each step follows National Electrical Code standards for safety.",
    },
];

const benefitsData = [
    "Ensures electrical safety and prevents shock hazards",
    "Meets Michigan code requirements for legal operation",
    "Protects your investment with proper installation",
    "Maintains manufacturer warranties and insurance coverage",
    "Provides reliable power for optimal spa performance",
    "Includes permit compliance and professional inspection",
];

const marshallFactors = [
    {
        icon: ThermometerSun,
        title: "Michigan Weather Considerations",
        description: "Marshall's cold winters require weatherproof electrical connections and freeze protection. Outdoor electrical components must be rated for temperature extremes and moisture exposure typical in Michigan's climate conditions.",
    },
    {
        icon: Clock,
        title: "Seasonal Usage Patterns",
        description: "Many Marshall residents use hot tubs year-round despite seasonal changes. Electrical systems must accommodate continuous operation and the increased electrical load during winter months when heating demands are highest.",
    },
    {
        icon: FileText,
        title: "Local Permit Requirements",
        description: "Calhoun County has specific electrical permit processes and inspection schedules. We handle all paperwork, scheduling, and code compliance to ensure your installation meets local requirements without delays.",
    },
];

const maintenanceTips = [
    "Test GFCI outlets monthly using the test button",
    "Inspect electrical connections annually for corrosion",
    "Keep electrical panels and disconnect switches accessible",
    "Monitor for unusual sounds or tripped breakers",
    "Schedule professional inspection before each season",
    "Ensure covers are secure to protect from weather",
];

const HotTubWiringInfo = () => {
    return (
        <section id="hottub-info" className="py-24 bg-gradient-to-br from-slate-50 to-orange-50">
            <div className="container mx-auto px-4">
                {/* Main Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-block px-4 py-2 bg-orange-100 border border-orange-300 rounded-full text-orange-700 text-sm font-semibold mb-4">
                        Hot Tub Electrical Installation in Marshall MI
                    </span>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
                        Professional Hot Tub Electrical Services in Marshall
                    </h2>
                    <p className="text-slate-600 text-lg leading-relaxed">
                        If you're installing a hot tub in your Marshall home, proper electrical hookup is critical for safety and code compliance.
                        Our licensed electricians provide complete hot tub electrical installation services including permits, GFCI protection, and inspection coordination.
                        We serve Calhoun County with expert electrical solutions for safe spa operation.
                    </p>
                </div>

                {/* Info Cards */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {infoData.map((info, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl p-8 shadow-lg border border-slate-200 hover:border-orange-300 hover:shadow-xl transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mb-6 shadow-md">
                                <info.icon className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="text-xl font-heading font-bold text-slate-900 mb-3">
                                {info.title}
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                {info.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Marshall-Specific Factors */}
                <div className="mb-16">
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-slate-900 mb-8 text-center">
                        Marshall-Specific Electrical Considerations
                    </h3>
                    <div className="grid md:grid-cols-3 gap-8">
                        {marshallFactors.map((factor, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl p-6 shadow-md border border-slate-200"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                                        <factor.icon className="w-5 h-5 text-orange-600" />
                                    </div>
                                    <h4 className="font-heading font-bold text-slate-900">{factor.title}</h4>
                                </div>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    {factor.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Two Column Content */}
                <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
                    <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-xl border border-slate-200">
                        <div className="flex items-center gap-3 mb-6">
                            <Shield className="w-8 h-8 text-orange-600" />
                            <h3 className="text-2xl font-heading font-bold text-slate-900">
                                Professional Installation Standards
                            </h3>
                        </div>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            Hot tub electrical work requires specialized knowledge of National Electrical Code requirements and Michigan state regulations.
                            Our licensed electricians follow strict safety protocols to ensure your installation meets all code requirements for safe operation.
                        </p>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            We evaluate your electrical panel capacity, install proper GFCI protection, run appropriate gauge wiring in conduit,
                            and coordinate all necessary permits and inspections with Calhoun County building department.
                            Every installation includes comprehensive testing to verify safe operation.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            Our workmanship is backed by guarantees and meets manufacturer requirements to preserve your hot tub warranty.
                            We provide detailed documentation of all electrical work performed and recommendations for ongoing maintenance.
                        </p>
                    </div>

                    <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-2xl p-8 lg:p-10 shadow-xl">
                        <h3 className="text-2xl font-heading font-bold text-white mb-6">
                            Why Professional Installation Matters
                        </h3>
                        <ul className="space-y-4 mb-8">
                            {benefitsData.map((benefit, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <CheckCircle className="w-6 h-6 text-orange-200 flex-shrink-0 mt-0.5" />
                                    <span className="text-white text-lg">
                                        {benefit}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                            <p className="text-white text-sm leading-relaxed">
                                <strong className="text-orange-100">Marshall Homeowner Tip:</strong> Improper hot tub electrical installation can void warranties, invalidate insurance, and create serious safety hazards.
                                Professional installation ensures peace of mind and years of trouble-free spa enjoyment.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Maintenance Tips Section */}
                <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-xl border border-slate-200 mb-16">
                    <h3 className="text-2xl font-heading font-bold text-slate-900 mb-6 text-center">
                        Hot Tub Electrical Maintenance Tips for Marshall Owners
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        {maintenanceTips.map((tip, index) => (
                            <div key={index} className="flex items-start gap-3">
                                <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <span className="text-orange-600 font-bold text-sm">{index + 1}</span>
                                </div>
                                <p className="text-slate-600">{tip}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Cost Information */}
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 lg:p-10 shadow-xl border border-slate-200 mb-16">
                    <div className="text-center mb-8">
                        <DollarSign className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                        <h3 className="text-2xl font-heading font-bold text-slate-900 mb-2">
                            Hot Tub Electrical Installation Costs in Marshall
                        </h3>
                        <p className="text-slate-600">
                            Transparent pricing for all hot tub electrical services
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                            <h4 className="font-heading font-bold text-lg text-slate-900 mb-2">Basic Installation</h4>
                            <div className="text-2xl font-bold text-orange-600 mb-2">$800 - $1,200</div>
                            <p className="text-slate-600 text-sm">Standard 220V hookup with existing panel capacity</p>
                        </div>
                        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                            <h4 className="font-heading font-bold text-lg text-slate-900 mb-2">Complex Installation</h4>
                            <div className="text-2xl font-bold text-orange-600 mb-2">$1,500 - $2,500</div>
                            <p className="text-slate-600 text-sm">Panel upgrades, long runs, or special requirements</p>
                        </div>
                        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                            <h4 className="font-heading font-bold text-lg text-slate-900 mb-2">Permit & Inspection</h4>
                            <div className="text-2xl font-bold text-orange-600 mb-2">$150 - $300</div>
                            <p className="text-slate-600 text-sm">Included in our complete service packages</p>
                        </div>
                    </div>
                    <div className="mt-6 text-center">
                        <p className="text-slate-600 italic">
                            *Prices include all materials, labor, permits, and inspections. Free detailed estimates provided for your specific project.
                        </p>
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="text-center">
                    <div className="inline-flex items-center gap-4 bg-orange-600 rounded-full px-8 py-4 shadow-lg hover:bg-orange-700 transition-colors">
                        <Home className="w-6 h-6 text-white" />
                        <span className="text-white font-bold text-lg">
                            Hot tub electrical installation Marshall MI. Call (877) 792-1410 now.
                        </span>
                    </div>
                    <p className="text-slate-600 mt-4 text-sm">
                        Serving Marshall, Battle Creek, Athens, and all of Calhoun County
                    </p>
                </div>
            </div>
        </section>
    );
};

export default HotTubWiringInfo;