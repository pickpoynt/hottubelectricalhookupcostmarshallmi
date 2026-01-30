import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How often do I need backflow testing in Boise?",
    answer: "Idaho DEQ requires annual testing for most commercial properties and high-risk residential applications. Some properties may require testing every 3-5 years based on risk classification. We'll help determine your specific testing schedule."
  },
  {
    question: "How long does a backflow test take?",
    answer: "Most backflow tests can be completed in 30-60 minutes. The exact time depends on the type of device, accessibility, and whether any issues are discovered during testing that require immediate attention."
  },
  {
    question: "Do I need a permit for backflow testing?",
    answer: "Backflow testing itself doesn't require a permit, but installation of new backflow prevention devices may require permits in Boise. We handle all permit requirements and ensure compliance with local codes."
  },
  {
    question: "What types of backflow devices do you test?",
    answer: "We test all types of backflow prevention devices including reduced pressure zone (RPZ) assemblies, pressure vacuum breakers (PVB), double check valve assemblies (DCVA), and atmospheric vacuum breakers (AVB)."
  },
  {
    question: "What happens if my device fails the test?",
    answer: "If your backflow device fails testing, we'll explain the specific issues and provide immediate repair options. In most cases, we can repair or replace the device during the same visit to restore compliance quickly."
  },
  {
    question: "Do you provide compliance documentation?",
    answer: "Yes, we provide complete certified test reports and compliance documentation that meets Idaho DEQ requirements. These documents are essential for municipal submission and maintaining your property's compliance status."
  },
  {
    question: "What are the signs of backflow problems?",
    answer: "Common signs include discolored water, unusual tastes or odors, reduced water pressure, or visible backflow prevention devices that appear damaged or leaking. If you notice any of these issues, contact us immediately."
  },
  {
    question: "Do residential properties need backflow testing?",
    answer: "Residential properties with irrigation systems, boilers, or other cross-connection risks typically require backflow prevention devices and testing. We can assess your specific property needs and recommend appropriate solutions."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
              Backflow Testing FAQs
            </h2>
            <p className="text-lg text-slate-600">
              Common questions about backflow testing services in Boise, ID.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-slate-200">
                <AccordionTrigger className="text-left font-heading font-semibold text-slate-900 hover:text-blue-600 py-4">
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
