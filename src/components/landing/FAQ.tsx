import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Do I need a permit for hot tub electrical installation in Marshall?",
    answer: "Yes, electrical permits are required for all hot tub installations in Calhoun County. We handle the complete permit process including application, inspections, and code compliance to ensure your installation meets Michigan electrical standards."
  },
  {
    question: "How long does hot tub electrical installation take?",
    answer: "Most hot tub electrical hookups can be completed in 4-6 hours for new installations. Existing hot tub upgrades typically take 2-3 hours. The exact time depends on site conditions, panel capacity, and permit requirements."
  },
  {
    question: "What electrical requirements do hot tubs have?",
    answer: "Hot tubs require dedicated 220V circuits with GFCI protection. Typical amperage ranges from 30-50 amps depending on tub size and features. We assess your electrical panel capacity and install proper wiring, conduit, and disconnect switches."
  },
  {
    question: "Can I install my own hot tub electrical system?",
    answer: "While DIY installation is possible, we strongly recommend hiring licensed electricians. Hot tub electrical work involves high voltage, GFCI requirements, and permit compliance. Professional installation ensures safety, code compliance, and warranty protection."
  },
  {
    question: "How much does hot tub electrical hookup cost in Marshall?",
    answer: "Costs vary based on installation complexity, distance from electrical panel, and permit requirements. Simple installations start around $800-1,200, while complex setups with panel upgrades can range from $1,500-3,000. We provide free detailed estimates."
  },
  {
    question: "Do you offer emergency hot tub electrical repair?",
    answer: "Yes, we provide 24/7 emergency electrical repair services throughout Marshall and Calhoun County. Electrical issues affecting hot tub safety require immediate attention. Call (877) 792-1410 anytime for emergency service."
  },
  {
    question: "What's included in your hot tub electrical service?",
    answer: "Our complete service includes site assessment, permit processing, electrical panel evaluation, proper wiring installation, GFCI protection, grounding, weatherproof connections, and final inspection. We ensure full code compliance and safe operation."
  },
  {
    question: "How do I prepare for hot tub electrical installation?",
    answer: "Clear access to your electrical panel and hot tub location. Ensure the area is dry and safe for work. Have your hot tub's electrical specifications available. We handle everything else including permits, materials, and cleanup."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
              Hot Tub Electrical FAQs
            </h2>
            <p className="text-lg text-slate-600">
              Common questions about hot tub electrical installation services in Marshall, MI.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-slate-200">
                <AccordionTrigger className="text-left font-heading font-semibold text-slate-900 hover:text-orange-600 py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 pb-4 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
