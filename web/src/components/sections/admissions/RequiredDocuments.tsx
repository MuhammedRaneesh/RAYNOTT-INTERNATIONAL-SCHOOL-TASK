import React from "react";
import { FileTextIcon, InfoIcon } from "lucide-react";
import { REQUIRED_DOCUMENTS } from "@/lib/admissions-data";
import { Container } from "@/components/ui/Container";

export function RequiredDocuments() {
  return (
    <section
      id="documents"
      className="py-11 lg:py-14 bg-white border-t border-line/70 scroll-mt-36"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Documents Required for Admission
          </h2>
          <p className="text-[16px] leading-[1.65] text-muted-foreground max-w-[44ch]">
            Keep the necessary documents ready to help us process your child&apos;s application smoothly.
          </p>
          <div className="rounded-btn bg-mist border border-line p-4 flex items-start gap-3 text-[13.5px] leading-[1.55] text-ink mt-1">
            <InfoIcon className="size-4.5 text-primary shrink-0 mt-0.5" />
            <p>
              Additional documents may be required depending on the class and admission category.
            </p>
          </div>
        </div>

        <ul className="lg:col-span-7 border-t border-line divide-y divide-line">
          {REQUIRED_DOCUMENTS.map((doc) => (
            <li key={doc} className="py-4.5 flex items-center gap-3.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-btn bg-mist text-primary">
                <FileTextIcon className="size-4" />
              </span>
              <span className="text-[15.5px] font-medium text-dark">{doc}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
