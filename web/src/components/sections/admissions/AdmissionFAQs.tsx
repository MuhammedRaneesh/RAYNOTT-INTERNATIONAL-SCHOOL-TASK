import React from "react";
import { ADMISSION_FAQS } from "@/lib/admissions-data";
import { Container } from "@/components/ui/Container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function AdmissionFAQs() {
  return (
    <section
      id="faqs"
      className="py-11 lg:py-14 bg-white border-t border-line/70 scroll-mt-36"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Frequently Asked Questions
          </h2>
          <p className="text-[15.5px] leading-[1.65] text-muted-foreground">
            Clear answers to common questions about applying, documents, fees, and visiting our campus.
          </p>
        </div>

        <div className="lg:col-span-8 border-t border-line">
          <Accordion type="single" collapsible className="w-full">
            {ADMISSION_FAQS.map((faq, idx) => (
              <AccordionItem key={faq.question} value={`faq-${idx}`}>
                <AccordionTrigger className="py-4.5 text-[15.5px] font-semibold text-dark hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-[1.65] text-muted-foreground pb-5 max-w-[65ch]">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
}
