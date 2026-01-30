import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I know if my ejector pump needs repair?",
    answer: "Common signs include strange grinding or humming noises, sewage odors in your basement, slow drainage from basement fixtures, visible sewage in the pump basin, or the pump running constantly. If you notice any of these issues in your Augusta home, call us immediately to prevent basement flooding."
  },
  {
    question: "How long does an ejector pump repair take?",
    answer: "Most ejector pump repairs can be completed in 2-4 hours. The exact time depends on the specific issue - float switch replacements are quick, while motor or impeller repairs may take longer. We work efficiently to restore your basement plumbing as quickly as possible."
  },
  {
    question: "What causes ejector pumps to fail?",
    answer: "Common causes include clogged impellers from debris, failed float switches, burned-out motors, check valve failures, and power outages. Regular maintenance can prevent many of these issues. We inspect all components during repairs to catch potential problems early."
  },
  {
    question: "Can I use my basement bathroom while the pump is broken?",
    answer: "No, you should avoid using basement plumbing fixtures when your ejector pump isn't working. Without a functioning pump, sewage cannot be removed from the basin and will overflow into your basement. Call us for emergency repair service in Augusta."
  },
  {
    question: "How often should ejector pumps be serviced?",
    answer: "We recommend annual ejector pump maintenance for Richmond County homes. Regular service includes cleaning the basin, testing the float switch, inspecting the check valve, and verifying proper pump operation. This preventive maintenance extends pump life and prevents emergency failures."
  },
  {
    question: "Do you offer emergency ejector pump repair?",
    answer: "Yes, we provide 24/7 emergency ejector pump repair services throughout Augusta and Richmond County. Sewage backup is a health hazard that requires immediate attention. Call (877) 792-1410 anytime for emergency service."
  },
  {
    question: "What's the difference between a sump pump and ejector pump?",
    answer: "Sump pumps handle clean groundwater, while ejector pumps handle sewage from basement bathrooms, laundry, and other fixtures. Ejector pumps have sealed basins and grind solid waste before pumping it to your main sewer line. They require specialized repair expertise."
  },
  {
    question: "How long do ejector pumps last?",
    answer: "With proper maintenance, ejector pumps typically last 7-10 years. Factors affecting lifespan include usage frequency, water quality, and maintenance. If your Augusta home's pump is over 7 years old and experiencing frequent issues, replacement may be more cost-effective than continued repairs."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
              Ejector Pump Repair FAQs
            </h2>
            <p className="text-lg text-slate-600">
              Common questions about ejector pump repair services in Augusta, GA.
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
